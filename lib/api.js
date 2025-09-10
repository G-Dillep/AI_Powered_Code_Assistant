const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api"

async function apiRequest(endpoint, options = {}) {
  try {
    const url = `${API_BASE_URL}${endpoint}`
    const config = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    }

    const response = await fetch(url, config)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error)
    return { error: error.message }
  }
}

export async function submitCode(code, language) {
  return apiRequest("/submit", {
    method: "POST",
    body: JSON.stringify({ code, language }),
  })
}

export async function saveApiKey(apiKey) {
  return apiRequest("/settings/key", {
    method: "POST",
    body: JSON.stringify({ apiKey }),
  })
}
