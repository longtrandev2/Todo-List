import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import type { LoginInput } from "./types";

export function LoginForm({ onSubmit, onSwitch }: { onSubmit: ({username, password} :LoginInput) => void ;
    onSwitch: ()=>void;

}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({username, password});
      }}
      className="flex flex-col h-full w-full justify-center items-center gap-1.5"
      >
        <CardContent className="text-3xl font-semibold pb-2.5">Sign-in</CardContent>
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
      <div className="pt-3 ">

      <Button type="submit"
      className="w-[300px] h-[50px] rounded-4xl "
      >Login</Button>
      </div>
      <div className="text-[14px] flex justify-end w-[300px]">   <a href="#" onClick={(e) =>{
        e.preventDefault();
        onSwitch();
      }} className="font-medium text-indigo-600 hover:underline">
    Create an account
  </a> </div>
    </form>
    
  );
}
