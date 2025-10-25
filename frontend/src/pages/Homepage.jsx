import React , {useEffect, useState} from 'react'
import { newsStore }  from "../store/newsStore.js"
import { authStore } from '../store/authStore.js';
import {toast} from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
function Homepage() {
  const {
    newsData,
    loading,
    error,
    getNews,
    category,
    saveNews,
    getSavedNewsId,
    savedNewsIds,
  } = newsStore();
  const {user} = authStore();
  const navigate = useNavigate();
  const [stateSavedNewsIds, setStateSavedNewsIds] = useState([]);

  console.log(stateSavedNewsIds)
  useEffect(() => {
    (async () => {
      if (user) {
        const ids = await getSavedNewsId(user.id);
        setStateSavedNewsIds(ids.map((id) => id.uuid));
        console.log(stateSavedNewsIds);
      }
    })();
  }, [user]);
  

  useEffect(()=>{
    getNews();
  },[])
  

  function bookmarkNews(e,data){
    
    e.preventDefault();
    e.stopPropagation();
    
    if(!user){
      toast.error("Please login/signUp to bookmark news");
      return navigate("/signin");
    }

    saveNews(user.id , data);

    if(stateSavedNewsIds.includes(data.uuid)){
      setStateSavedNewsIds((prev) => prev.filter((id) => id != data.uuid))
    }
    else{
      setStateSavedNewsIds((prev) => [...prev,  data.uuid ]);
    }
    
  }


  if(loading && !newsData) return <div>Loading...</div>

  return (
    <div className="mt-5 grid grid-col-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4 gap-5 p-5 ">
      {newsData &&
        newsData
          .filter((data) => data.categories.includes(category))
          .map((data, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 shadow-md hover:shadow-lg transition duration-300 bg-white"
            >
              <img
                src={data.image_url}
                alt={data.title}
                className="h-48 w-full object-cover rounded-md"
              />
              <div className="grid grid-cols-[90%_10%] mt-2">
                <div className="font-semibold  line-clamp-2">{data.title}</div>
                {stateSavedNewsIds.includes(data.uuid) ? (
                  <img
                    src="bookmark1.svg"
                    className="h-6 w-8"
                    onClick={(e) => bookmarkNews(e,data)}
                  ></img>
                ) : (
                  <img
                    src="bookmark.svg"
                    className="h-6 w-8"
                    onClick={(e) => bookmarkNews(e,data)}
                  ></img>
                )}
              </div>
              <div className="text-sm text-gray-600 mt-1 line-clamp-3">
                {data.description}
              </div>
              <a
                href={data.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-medium mt-2 inline-block hover:underline"
              >
                Read More →
              </a>
            </div>
          ))}
    </div>
  );
}

export default Homepage