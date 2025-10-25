import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { authStore } from "@/store/authStore";

function MobileMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = authStore();
  const [open, setOpen] = useState(false); // track sheet open state

  // helper: close sheet and navigate
  const handleNavigate = (path) => {
    navigate(path);
    setOpen(false);
  };

  // helper: close + logout
  const handleLogout = () => {
    logout();
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className=" text-white  active:scale-95 transition-transform">
        <img src="/menu.svg" className="h-7 w-8"></img>
      </SheetTrigger>

      <SheetContent className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-700 text-white border-l border-gray-600 shadow-2xl">
        <SheetHeader>
          <SheetTitle className="text-2xl font-bold text-center text-indigo-300">
            Nitro Menu
          </SheetTitle>
          <SheetDescription>
            {user ? (
              <div className="flex flex-col gap-4 mt-6">
                {/* Home / Saved toggle */}
                {location.pathname === "/saved" ? (
                  <div
                    className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-600/50 transition-all bg-gray-600"
                    onClick={() => handleNavigate("/")}
                  >
                    <img src="/home-icon.svg" className="h-5 w-5" />
                    <span className="font-semibold text-lg ">Home</span>
                  </div>
                ) : (
                  <div
                    className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-600/50 bg-gray-600 transition-all"
                    onClick={() => handleNavigate("/saved")}
                  >
                    <img src="/bookmark1.svg" className="h-5 w-5" />
                    <span className="font-semibold text-lg">Saved</span>
                  </div>
                )}

                {/* Logout */}
                <div
                  className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-red-600/60 bg-red-600 transition-all"
                  onClick={handleLogout}
                >
                  <img src="/logout.svg" className="h-5 w-5" />
                  <span className="font-semibold text-lg text-red-300">
                    Log Out
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3 mt-6">
                <Button
                  className=" bg-gray-500 hover:bg-gray-500/30 transition-colors"
                  onClick={() => handleNavigate("/login")}
                >
                  Login
                </Button>
                <Button
                  className="bg-indigo-300/30 hover:bg-indigo-300/50 transition-colors"
                  onClick={() => handleNavigate("/signIn")}
                >
                  Sign Up
                </Button>
              </div>
            )}
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}

export default MobileMenu;
