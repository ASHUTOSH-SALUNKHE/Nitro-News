import React , {useReducer} from 'react'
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
import toast from "react-hot-toast";
import {authStore} from "../store/authStore";

const auth = { 
    email : "email",
    password : "password"
}

function reducer(state,action){
    switch(action.type){
        case auth.email :
            return {...state , email : action.payload};
        case auth.password :
            return {...state , password : action.payload};
        default :
            return state;
    }
}

export default function SignInpage() {
    const navigate = useNavigate();
    const [state,dispatch] = useReducer(reducer , {email : "" , password : ""});
    const {user , setUser , signIn} = authStore();
    if (user) navigate("/");
    console.log(state);

    function signInFunc(){
       const auth =  AuthenticateData(state.email , state.password);
       if(!auth) return;

      signIn({email : state.email , password : state.password});
       
    }

  return (
    <div>
      <div className = "absolute top-22 right-5 border-2 px-4  bg-gray-100 cursor-pointer" onClick = {()=> navigate('/')}>Back To Homepage</div>
    <div className="w-full flex justify-center items-center mt-[10vh]">
      <Card className="w-full max-w-sm ">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Enter your email below to create your account
          </CardDescription>
          <CardAction>
            <Button variant="link" onClick={() => navigate("/login")}>
              Login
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
                  value={state.email}
                  onChange={(e) =>
                    dispatch({ type: auth.email, payload: e.target.value })
                  }
                
                  required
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
                <Input
                  id="password"
                  type="password"
                  required
                  value={state.password}
                  onChange={(e) =>
                    dispatch({ type: auth.password, payload: e.target.value })
                  }
                />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button className="bg-gray-200 hover:bg-gray-300 " onClick = {signInFunc}>Sign In</Button>
        </CardFooter>
      </Card>
    </div>
    </div>
  );
}

function AuthenticateData(email , password){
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
