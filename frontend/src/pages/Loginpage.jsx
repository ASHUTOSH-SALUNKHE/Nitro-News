import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from 'react-router-dom';
import {toast} from "react-hot-toast";
import {authStore} from "../store/authStore";
import {useState} from "react";
export default function Loginpage() {

    const [state,setState] = useState({email : "" , password : ""});
    const navigate = useNavigate();
    const {logIn , user} = authStore();
    if(user) navigate('/');
    
    function LoginFunc(){
        const auth = AuthenticateData(state.email, state.password);
        if (!auth) return;

        logIn({ email: state.email, password: state.password });
    }
  return (
    <div>
      <div className = "absolute top-22 right-5 border-2 px-4  bg-gray-100 cursor-pointer" onClick = {()=> navigate('/')}>Back To Homepage</div>
      <div className="w-full flex justify-center items-center mt-[10vh]">
        <Card className="w-full max-w-sm ">
          <CardHeader>
            <CardTitle>Log in into existant account</CardTitle>
            <CardDescription>
              Enter your email below to log in your account
            </CardDescription>
            <CardAction>
              <Button variant="link" onClick={() => navigate("/signIn")}>
                sign in
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <form>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={state.email}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <a
                      href="#"
                      className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input id="password" type="password" required value = {state.password} onChange = {(e)=> (setState((prev)=> ({...prev , password : e.target.value})))} />
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button className="bg-gray-200 hover:bg-gray-300" onClick={LoginFunc}>Log In</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}



function AuthenticateData(email, password) {
  if (email.trim() === "" || password.trim() === "") {
    toast.error("Please fill in all fields");
    return;
  }

  // Strict email format check using regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    toast.error("Please enter a valid email address");
    return;
  }

  // Strong password check (minimum 8 chars, one uppercase, one lowercase, one number)
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
  if (!passwordRegex.test(password)) {
    toast.error(
      " Password must be at least 8 characters, include uppercase, lowercase, and a number"
    );
    return;
  }

  // If all checks pass

  return true;
}
