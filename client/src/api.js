export async function api(method, url, body) {
  const form = body instanceof FormData;
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: body && !form ? { 'content-type': 'application/json' } : {},
      body: form ? body : body && JSON.stringify(body),
    });
  } catch {
    throw new Error('Cannot reach the server. Check your connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'The request failed. Try again.'), { status: res.status });
  return data;
}
