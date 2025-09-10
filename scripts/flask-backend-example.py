"""
Simplified Flask backend implementation for the Gemini Code Assistant API
With real LLM integration (no history tracking)
Run this with: python app.py
"""



"""
Simplified Flask backend implementation for the Gemini Code Assistant API
With real LLM integration (no history tracking)
Run this with: python app.py
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv
import google.generativeai as genai
import json
import re
from datetime import datetime
import os

load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///gemini_assistant.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key')

db = SQLAlchemy(app)

class Settings(db.Model):
    __tablename__ = 'settings'
    
    id = db.Column(db.Integer, primary_key=True)
    api_key = db.Column(db.Text, nullable=False)

with app.app_context():
    db.create_all()

def get_api_key():
    setting = Settings.query.first()
    api_key=setting.api_key if setting else None
    if api_key:
        return api_key
    else:
        api_key=os.getenv('GEMINI_API_KEY')
    
    return api_key

def call_gemini_api(code, language, api_key):
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-1.5-flash')
        
        prompt = f"""You are an AI coding assistant. 
Task: Analyze the given code and provide:

1. Variable suggestions → suggest more meaningful names.
2. At least 3 test cases → each with input and expected output.
3. Corrected code → fix bugs, improve readability, but keep same language.

Return JSON in this exact format:
{{
  "variable_suggestions": {{"oldName": "newName", ...}},
  "test_cases": [{{"input": "string", "expected_output": "string"}}, ...],
  "corrected_code": "string"
}}

Code:
{code}

Language: {language}"""
        
        response = model.generate_content(prompt)
        print(response)
        return response.text
        
    except Exception as e:
        raise Exception(f"Gemini API error: {str(e)}")

def clean_and_parse_llm_response(raw_response):
    try:
        cleaned = re.sub(r'``````', '', raw_response.strip())
        
        cleaned = cleaned.strip()
        
        json_match = re.search(r'\{.*\}', cleaned, re.DOTALL)
        if json_match:
            json_str = json_match.group()
        else:
            json_str = cleaned
        
        parsed_response = json.loads(json_str)
        
        cleaned_response = {
            "variable_suggestions": parsed_response.get("variable_suggestions", {}),
            "test_cases": parsed_response.get("test_cases", []),
            "corrected_code": parsed_response.get("corrected_code", "")
        }
        
        if not isinstance(cleaned_response["test_cases"], list):
            cleaned_response["test_cases"] = []
        
        for i, test_case in enumerate(cleaned_response["test_cases"]):
            if not isinstance(test_case, dict):
                cleaned_response["test_cases"][i] = {
                    "input": "N/A",
                    "expected_output": "N/A"
                }
            else:
                if "input" not in test_case:
                    test_case["input"] = "N/A"
                if "expected_output" not in test_case:
                    test_case["expected_output"] = "N/A"
        
        while len(cleaned_response["test_cases"]) < 3:
            cleaned_response["test_cases"].append({
                "input": f"test_input_{len(cleaned_response['test_cases']) + 1}",
                "expected_output": f"expected_output_{len(cleaned_response['test_cases']) + 1}"
            })
        
        return cleaned_response
        
    except (json.JSONDecodeError, ValueError, AttributeError) as e:
        return {
            "variable_suggestions": {},
            "test_cases": [
                {"input": "test_input_1", "expected_output": "expected_output_1"},
                {"input": "test_input_2", "expected_output": "expected_output_2"},
                {"input": "test_input_3", "expected_output": "expected_output_3"}
            ],
            "corrected_code": f"# Error parsing LLM response: {str(e)}\n# Original code:\n{raw_response[:200]}..."
        }

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "timestamp": datetime.now().isoformat()})

@app.route('/api/submit', methods=['POST'])
def submit_code():
    try:
        data = request.get_json()
        code = data.get('code', '')
        language = data.get('language', '')

        if not code or not language:
            return jsonify({"error": "Code and language are required"}), 400

        api_key = get_api_key()
        if not api_key:
            return jsonify({"error": "Gemini API key not configured. Please save your API key first."}), 400

        print(code, language, api_key)
        raw_response = call_gemini_api(code, language, api_key)

        cleaned_response = clean_and_parse_llm_response(raw_response)

        return jsonify(cleaned_response)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/settings/key', methods=['POST'])
def save_api_key():
    """Save Gemini API key"""
    try:
        data = request.get_json()
        api_key = data.get('api_key', '')
        
        if not api_key:
            return jsonify({"error": "API key is required"}), 400

        if not api_key.startswith('AIza') or len(api_key) < 35:
            return jsonify({"error": "Invalid Gemini API key format. Should start with 'AIza'"}), 400

        
        try:
            genai.configure(api_key=api_key)
            model = genai.GenerativeModel('gemini-1.5-flash')
            test_response = model.generate_content("Say 'API key works'")
            if not test_response.text:
                raise Exception("No response from API")
        except Exception as e:
            return jsonify({"error": f"API key validation failed: {str(e)}"}), 400
        
        setting = Settings.query.first()
        if setting:
            setting.api_key = api_key
        else:
            setting = Settings(api_key=api_key)
            db.session.add(setting)
        
        db.session.commit()
        
        return jsonify({"status": "saved"})
        
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500

@app.route('/api/settings/key', methods=['GET'])
def get_api_key_status():
    """Check if API key is configured"""
    try:
        api_key = get_api_key()
        return jsonify({
            "configured": bool(api_key),
            "key_preview": f"{api_key[:10]}..." if api_key else None
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("=" * 50)
    print("🚀 Starting Gemini Code Assistant Backend")
    print("=" * 50)
    print("📍 Server: http://localhost:5000")
    print("📍 API Base: http://localhost:5000/api/")
    print("📍 Database: SQLite (only for API key storage)")
    print("📍 Health Check: http://localhost:5000/api/health")
    print("=" * 50)
    print("📝 Available endpoints:")
    print("   • POST /api/submit - Submit code for analysis")
    print("   • POST /api/settings/key - Save Gemini API key")
    print("   • GET  /api/settings/key - Check API key status")
    print("   • GET  /api/health - Health check")
    print("=" * 50)
    print("📝 First time setup:")
    print("   1. Install: pip install google-generativeai")
    print("   2. Save your Gemini API key via POST /api/settings/key")
    print("   3. Test with POST /api/submit")
    print("=" * 50)
    app.run(debug=True, host='0.0.0.0', port=5000)
