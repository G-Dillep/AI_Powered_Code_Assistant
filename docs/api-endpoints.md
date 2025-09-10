# Flask Backend API Endpoints

Base URL: `http://localhost:5000/api`

## 1. Submit Code for Analysis

**Endpoint:** `POST /api/submit`

**Request Body:**
\`\`\`json
{
  "code": "def hello_world():\n    print('Hello, World!')",
  "language": "python"
}
\`\`\`

**Response (Success):**
\`\`\`json
{
  "suggestions": "Consider adding type hints and docstrings for better code documentation.",
  "testCases": [
    {
      "input": "",
      "expectedOutput": "Hello, World!",
      "description": "Test basic function execution"
    }
  ],
  "corrections": [
    {
      "line": 1,
      "issue": "Missing type hints",
      "suggestion": "def hello_world() -> None:"
    }
  ],
  "executionTime": 0.045
}
\`\`\`

**Response (Error):**
\`\`\`json
{
  "error": "Invalid language specified"
}
\`\`\`

## 2. Save Code History

**Endpoint:** `POST /api/history/save`

**Request Body:**
\`\`\`json
{
  "code": "def hello_world():\n    print('Hello, World!')",
  "language": "python",
  "aiResponse": {
    "suggestions": "Consider adding type hints...",
    "testCases": [...],
    "corrections": [...]
  }
}
\`\`\`

**Response (Success):**
\`\`\`json
{
  "id": "hist_123456789",
  "message": "History saved successfully",
  "timestamp": "2024-01-15T10:30:00Z"
}
\`\`\`

**Response (Error):**
\`\`\`json
{
  "error": "Failed to save history"
}
\`\`\`

## 3. Get All History

**Endpoint:** `GET /api/history/all`

**Response (Success):**
\`\`\`json
{
  "history": [
    {
      "id": "hist_123456789",
      "code": "def hello_world():\n    print('Hello, World!')",
      "language": "python",
      "timestamp": "2024-01-15T10:30:00Z",
      "preview": "def hello_world()..."
    },
    {
      "id": "hist_987654321",
      "code": "function greet(name) {\n    console.log(`Hello, ${name}!`);\n}",
      "language": "javascript",
      "timestamp": "2024-01-15T09:15:00Z",
      "preview": "function greet(name)..."
    }
  ],
  "total": 2
}
\`\`\`

**Response (Error):**
\`\`\`json
{
  "error": "Failed to retrieve history"
}
\`\`\`

## 4. Get History by ID

**Endpoint:** `GET /api/history/{id}`

**Response (Success):**
\`\`\`json
{
  "id": "hist_123456789",
  "code": "def hello_world():\n    print('Hello, World!')",
  "language": "python",
  "aiResponse": {
    "suggestions": "Consider adding type hints and docstrings for better code documentation.",
    "testCases": [
      {
        "input": "",
        "expectedOutput": "Hello, World!",
        "description": "Test basic function execution"
      }
    ],
    "corrections": [
      {
        "line": 1,
        "issue": "Missing type hints",
        "suggestion": "def hello_world() -> None:"
      }
    ]
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
\`\`\`

**Response (Error):**
\`\`\`json
{
  "error": "History not found"
}
\`\`\`

## 5. Delete History

**Endpoint:** `DELETE /api/history/{id}`

**Response (Success):**
\`\`\`json
{
  "message": "History deleted successfully"
}
\`\`\`

**Response (Error):**
\`\`\`json
{
  "error": "History not found"
}
\`\`\`

## 6. Save API Key

**Endpoint:** `POST /api/settings/key`

**Request Body:**
\`\`\`json
{
  "apiKey": "your-gemini-api-key-here"
}
\`\`\`

**Response (Success):**
\`\`\`json
{
  "message": "API key saved successfully"
}
\`\`\`

**Response (Error):**
\`\`\`json
{
  "error": "Invalid API key format"
}
\`\`\`

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200`: Success
- `400`: Bad Request (invalid input)
- `404`: Not Found
- `500`: Internal Server Error

Error responses always include an `error` field with a descriptive message.

## CORS Configuration

The Flask backend should be configured with CORS to allow requests from the frontend:

\`\`\`python
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])
