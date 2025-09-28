import { useState } from "react";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm"
import type { LoginInput, RegisterInput } from "./types";
import { Toaster } from "@/components/ui/sonner";
export function AuthForm({ onLogin, onRegister, defaultMode = "login"}: { onLogin: ({username, password} : LoginInput) => void ;
  onRegister :({email, username, password, confirmPassword} : RegisterInput) =>void;
  defaultMode?: "login" | "register"
}) {
  const [mode, setMode] = useState<"login" | "register">(defaultMode);


  return (
<div className="w-full h-full rounded-2xl flex items-center justify-center bg-[#2980F4]">
    <div className="flex  justify-center items-center rounded-[10px] bg-white w-[500px] h-[500px]">
      <Toaster position="top-center" expand = {true} richColors></Toaster>
       {mode === "login" ? ( 
          <LoginForm
            onSubmit={onLogin}
            onSwitch={() => setMode("register")}
          />
        ) : (
          <RegisterForm
            onSubmit={onRegister}
            onSwitch={() => setMode("login")}
          />
        )}
        </div>
        </div>
  );
}
