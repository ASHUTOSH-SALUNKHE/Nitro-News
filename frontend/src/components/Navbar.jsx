import React from 'react'
import { Button} from "@/components/ui/button";
import { useNavigate } from 'react-router-dom';
import { authStore } from '../store/authStore';
import { useLocation } from 'react-router-dom';
import MobileMenu from './MobileMenu';
import { motion } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = authStore();
  const location = useLocation();

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex justify-between items-center px-6 py-4 
                 border-b border-gray-400/30 shadow-lg sticky top-0 z-50 
                 backdrop-blur-xl bg-gray-200 text-white"
    >
      {/* Logo */}
      <motion.div
        className="text-3xl font-extrabold cursor-pointer text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-900"
        whileHover={{ scale: 1.05 }}
        onClick={() => navigate("/")}
      >
        Nitro News ⚡
      </motion.div>

      {/* Desktop Menu */}
      {user ? (
        <div className="hidden md:flex items-center gap-4">
          {/* Home / Saved Toggle */}
          {location.pathname === "/saved" ? (
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl 
                         bg-gray-600/40 hover:bg-gray-500/50 border border-gray-400/50 
                         transition-all shadow-sm"
            >
              <img src="/home-icon.svg" alt="Home" className="h-5 w-5" />
              <span className="font-semibold">Home</span>
            </button>
          ) : (
            <button
              onClick={() => navigate("/saved")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl 
                         bg-gray-300 hover:bg-gray-400 border border-gray-500/40 
                         transition-all shadow-sm"
            >
              <img src="/bookmark1.svg" alt="Saved" className="h-5 w-5" />
              <span className="font-semibold text-black">Saved</span>
            </button>
          )}

          {/* Logout */}
          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl 
                        transition-all shadow-sm bg-gray-300 hover:bg-gray-400 text-black font-semibold"
          >
            <img src="/logout.svg" alt="Logout" className="h-5 w-5" />
            <span className="font-semibold">Logout</span>
          </button>
        </div>
      ) : (
        <div className="hidden md:flex items-center gap-4">
          <Button
            onClick={() => navigate("/login")}
            className="bg-gray-300 hover:bg-gray-300/60 border border-gray-500/40 text-black transition-all"
          >
            Login
          </Button>
          <Button
            onClick={() => navigate("/signIn")}
            className="bg-gray-400 hover:bg-gray-400/60 text-black font-semibold transition-all shadow-md"
          >
            Sign Up
          </Button>
        </div>
      )}

      {/* Mobile Drawer */}
      <div className="md:hidden flex">
        <MobileMenu />
      </div>
    </motion.nav>
  );
}

export default Navbar;
