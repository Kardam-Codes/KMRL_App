const API_BASE_URL = "http://localhost:5000/api";


export async function apiRequest(
  endpoint: string,
  method: string = "GET",
  body?: any,
  token?: string
) {
  const headers: any = { "Content-Type": "application/json" };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Request failed: ${res.status}`);
  }

  return res.json();
}

// export async function apiRequest(
//   endpoint: string,
//   method: string = "GET",
//   body?: any,
//   token?: string
// ) {
//   const headers: Record<string, string> = {
//     "Content-Type": "application/json",
//   };

//   if (token) headers["Authorization"] = `Bearer ${token}`;

//   const response = await fetch(`${API_BASE_URL}${endpoint}`, {
//     method,
//     headers,
//     body: body ? JSON.stringify(body) : undefined,
//   });

//   if (!response.ok) {
//     const error = await response.json().catch(() => ({}));
//     throw new Error(error.message || "API request failed");
//   }

//   return response.json();
// }
