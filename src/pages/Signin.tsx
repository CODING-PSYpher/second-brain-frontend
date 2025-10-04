import axios from "axios";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { BACKEND_URL } from "../config";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

export function Signin() {
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  async function signin() {
    const username = usernameRef.current?.value;
    const password = passwordRef.current?.value;

    if (!username || !password) {
      alert("Please enter both username and password");
      return;
    }

    try {
      const response = await axios.post(`${BACKEND_URL}/signin`, {
        username,
        password,
      });

      const token = response.data.token; 
      localStorage.setItem("token", token); 
      alert("Signin successful!");
      navigate("/dashboard")
    } catch (err: any) {
      alert("Signin failed");
      console.error(err);
    }
  }

  return (
    <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
      <div className="bg-white rounded-xl border min-w-48 p-8">
        <p className="px-20 font-bold text-size-xl text-indigo-600">SIGNIN</p>
        <Input ref={usernameRef} placeholder="Username" />
        <Input ref={passwordRef} placeholder="Password" />
        <div className="flex justify-center p-2">
          <Button
            onClick={signin}
            variant="primary"
            text="SignIn"
            fullwidth={true}
          />
        </div>
      </div>
    </div>
  );
}
