import {create} from 'zustand';
import {axiosInstance} from '../lib/axios.js';
import toast from 'react-hot-toast';


export const authStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem("user")) || null, 
  loading: false,
  error: null,

  signIn: async (authData) => {
    try {
      set({ loading: true });
      const res = await axiosInstance.post("/signin", authData);
      set({ user: res.data.user });
      localStorage.setItem("user" , JSON.stringify(res.data.user));
      toast.success(res.data.message);
    } catch (err) {
      set({ error: err });
      toast.error(err?.response?.data?.message || "Sign in Failed");
      console.log(err);
    } finally {
      set({ loading: false });
    }
  },

  logIn: async (authData) => {
    try {
      set({ loading: true });
      const res = await axiosInstance.post("/login", authData);
      set({ user: res.data.user });
      localStorage.setItem("user" , JSON.stringify(res.data.user));
      toast.success(res.data.message);
    } catch (err) {
      set({ error: err });
      toast.error(err?.response?.data?.message || "Login Failed");
      console.log(err);
    } finally {
      set({ loading: false });
    }
  },

  logout: () => {
    try{
        set({ loading: true , user : null });
        localStorage.removeItem("user");
        toast.success("Logged out successfully");
    }
    catch(err){
        set({ error: err });
        toast.error("Logout Failed");
        console.log(err);
    }
    finally{
        set({ loading: false });
    }
}
}));