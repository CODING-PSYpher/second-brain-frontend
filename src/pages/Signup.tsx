import { useRef } from "react";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { BACKEND_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Signup() {
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();


  async function signup() {
    const username = usernameRef.current?.value;
    const password = passwordRef.current?.value;

    if (!username || !password) {
      alert("Please enter both username and password");
      return;
    }

    try {
      await axios.post(`${BACKEND_URL}/signup`, {
        username,
        password,
      });
      alert("Signup successful!");
      navigate("/signin")
    } catch (err: any) {
      alert("Signup failed");
    }
  }

  return (
    <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
      <div className="bg-white rounded-xl border min-w-48 p-8">
        <p className="px-20 font-bold text-size-xl text-indigo-600">SIGNUP</p>
        <Input ref={usernameRef} placeholder="Username" />
        <Input ref={passwordRef} placeholder="Password" />
        <div className="flex justify-center p-2">
          <Button onClick={signup} variant="primary" text="SignUp" fullwidth />
        </div>
      </div>
    </div>
  );
}
