import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import type { RegisterInput } from "./types";

export function RegisterForm({ onSubmit, onSwitch }: { onSubmit: ({email, username, password, confirmPassword} : RegisterInput) => void;
  onSwitch: ()=>void;
}) {
  // const [nickname, ]
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("")
  return (
    
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({email,username, password,confirmPassword});
      }}
      className="flex flex-col h-full w-full justify-center items-center gap-1.5"
      >
        <CardContent className="text-3xl font-semibold pb-2.5">Sign-up</CardContent>
           <label htmlFor="email" className="text-left">
        <p className="text-[18px]">Email:</p>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="" 
      className="border-b-2 border-black w-[300px] pt-0.5 focus:outline-none focus:bg-[#E9F0FF] focus:border-sky-400 transition-all duration-200 ease-in-out" id ="email"
      />
      </label>
        <label htmlFor="username" className="text-left">
        <p className="text-[18px]">Username:</p>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="" 
      className="border-b-2 border-black w-[300px] pt-0.5 focus:outline-none focus:bg-[#E9F0FF] focus:border-sky-400 transition-all duration-200 ease-in-out" id ="username"
      />
      </label>
      <label htmlFor="password" className="text-left">
              <p className="text-[18px]">Password:</p>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="" 
        className="border-b-2 border-black w-[300px] pt-0.5 focus:outline-none focus:bg-[#E9F0FF] focus:border-b-2 focus:border-sky-400  transition-all duration-200 ease-in-out" id = "password"
      />
      </label>
       <label htmlFor="confirmPassword" className="text-left">
              <p className="text-[18px]">Confirm Password:</p>
      <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="" 
        className="border-b-2 border-black w-[300px] pt-0.5 focus:outline-none focus:bg-[#E9F0FF] focus:border-b-2 focus:border-sky-400  transition-all duration-200 ease-in-out" id = "confirmPassword"
      />
      </label>
      <div className="pt-3 ">

      <Button type="submit"
      className="w-[300px] h-[50px] rounded-4xl "
      >Register</Button>
      </div>
      <div className="text-[14px] flex justify-end w-[300px]">   <a href="#" onClick={(e) =>{
        e.preventDefault();
        onSwitch();
      }}  className="font-medium text-indigo-600 hover:underline">
    Sign-in
  </a> </div>
    </form>
    
  );
}
