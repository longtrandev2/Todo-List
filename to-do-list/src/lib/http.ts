// const API_BASE = import.meta.env.VITE_API_BASE_URL;
const API_BASE = ""
export function getToken() {
  return localStorage.getItem("token");
}
export async function http(path: string, init: RequestInit = {}) {
  //Tạo header
  const headers = new Headers(init.headers);
  //Set type cho content (JSON)
  headers.set("Content-Type", "application/json");
  //Lấy ra token
  const token = getToken();
  //Nếu có token thì xác thực
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const res = await fetch(API_BASE + path, { ...init, headers });
  const text = await res.text();
  let data: any = null;
  try { data = text ? JSON.parse(text) : null; } catch {}
  if (!res.ok) throw new Error((data?.message ?? res.statusText) as string);
  return data?.result ?? data;

}
