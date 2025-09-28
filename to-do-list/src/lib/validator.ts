import type { RegisterInput } from "@/features/auth/types";


export function validateEmail(email : string){
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  return regex.test(email);
}

export function validateRegister(input : RegisterInput){
    if(!validateEmail(input.email)) 
      return "Email không hợp lệ!";
    if(!input.username?.trim()) 
       return "Username không được để trống"
    if (!input.password || input.password.length < 6) {
    return "Mật khẩu tối thiểu 6 ký tự.";
    }
     if (input.password !== input.confirmPassword) {
    return "Confirm password không khớp.";
  }
    return null
}