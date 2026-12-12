// All requests to the back-end go through here; credentials sends the JWT cookie
export async function api(path, method = 'GET', data) {
  const res = await fetch('http://localhost:3000' + path, {
    method,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: data ? JSON.stringify(data) : undefined,
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.error || 'Request failed')
  return json
}
