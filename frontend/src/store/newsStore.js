import {axiosInstance} from '../lib/axios.js';
import axios from 'axios';
import {create} from 'zustand';
 import toast from 'react-hot-toast';
export const newsStore = create((set, get) => ({

  newsData: null,
  loading: false,
  error: null,
  category: "general",
  savedNews : null,
  savedNewsIds : null,

  setCategory: (cat) => {
    set({ category: cat });
    console.log(get().category);
  },

  getNews: async () => {
    try {
      if (get().newsData) return;

      set({ loading: true });

      const res1 = await axios.get(
         `https://api.thenewsapi.com/v1/news/top?api_token=${import.meta.env.VITE_NEWS_API}&locale=us&limit=3`
      ); 

      const res2 = await axios.get(
        `/JSON/newsData.json`
      );

      set({newsData : [...res1.data.data , ...res2.data.data]})
      
    } catch (err) {
    } finally {
      set({ loading: false });
    }
  },

  saveNews: async (userId, news) => {
    try {
      set({ loading: true });
      const res = await axiosInstance.put(`/setnews/${userId}`, news);

      toast.success(res.data.message);
    } catch (err) {
      console.log(err);
      toast.error(
        err?.response?.data?.message || "Error in saving/removing news"
      );
    } finally {
      set({ loading: false });
    }
  },

  getSavedNews: async (userId) => {
    try {
    
      set({ loading: true });
      const res = await axiosInstance.get(`/getnews/${userId}`);
      
        set({ savedNews: res.data.news });
      

    } catch (err) {
      console.log(err);
      toast.error(
        err?.response?.data?.message || "Error in saving/removing news"
      );
    } finally {
      set({ loading: false });
    }
  },


  getSavedNewsId: async (userId) => {
    try {
        set({ loading: true });
        const res = await axiosInstance.get(`getsavednews/${userId}`);
        set({ savedNewsIds: res.data.newsIds });
        return res.data.newsIds
    } catch (err) {
        console.log(err);
        toast.error(
            err?.response?.data?.message || "Error in fetching saved news"
        );
    } finally {
        set({ loading: false });
    }
  }
}));