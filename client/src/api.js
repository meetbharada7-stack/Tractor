const API_URL = "http://localhost:2020/api/tractors";

// Read the response as JSON and show a useful message when a request fails.
export async function requestTractors(path = "", options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "The request failed.");
  return data;
}

