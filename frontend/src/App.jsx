import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Route , Routes} from "react-router-dom";
import Homepage from "./pages/Homepage";
import Navbar from './components/Navbar';
import AppMenubar from './components/AppMenubar';
import Loginpage from './pages/Loginpage';
import SignInpage from './pages/SignInpage';
import { useLocation } from 'react-router-dom';
import toast, { Toaster } from "react-hot-toast";
import SavedPage from './components/SavedPage';
import { authStore } from './store/authStore';
function App() {
  const [category, setCategory] = useState("general");
  const location = useLocation();
  const {user} = authStore();

  return (
    <>
      <Navbar />
      {location.pathname === "/" && (
        <AppMenubar category={category} setCategory={setCategory}  />
      )}

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/SignIn" element={<SignInpage />} />
        {user && <Route path="/saved" element={<SavedPage />} />}
      </Routes>

      <Toaster position="top-center" reverseOrder={false} />
    </>
  );
}

export default App
