// src/api/auth.ts
import type { LoginInput, RegisterInput } from "@/features/auth/types";
import { http } from "@/lib/http";

export async function login({username, password} :LoginInput) {
  const result = await http("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  const token = result?.token;
  if (!token) throw new Error("No token in response");
  localStorage.setItem("token", token);
  return token;
}

export async function register({email, username, password} : RegisterInput){
  const result = await  http("api/auth/register", {
    method : "POST",
    body: JSON.stringify({username, password, email})
  })
  if(!result.ok) return false;
  return true;
}

export function logout() {
  localStorage.removeItem("token");
}
