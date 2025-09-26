import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { useEffect, useState } from "react";
import { YOUTUBE_SEARCH_API } from "../utils/constants";
import { CiSearch } from "react-icons/ci";
import { cachedResults } from "../utils/searchSlice";

const Head = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showsuggestions, setShowSuggestions] = useState(false);

  const searchCache=useSelector((store)=>store.search)

  useEffect(() => {
    // Make an Api call after each key press
    // But if the difference between two api calls is less then 200ms then don't make the api call
    const timer = setTimeout(() => {
      if(searchCache[searchQuery]){
        setSuggestions(searchCache[searchQuery])
      }
      else{
        getSearchSuggestions();
      }
    }, 200);

    return () => {
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const getSearchSuggestions = async () => {
    const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
    const json = await data.json();
    setSuggestions(json[1]);

    // Update Cache
    dispatch(cachedResults({[searchQuery]:json[1]}))
  };

  const dispatch = useDispatch();

  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  };
  return (
    <div className="grid grid-flow-col p-5 m-2 shadow-md">
      <div className="flex col-span-1">
        <img
          onClick={toggleMenuHandler}
          className="h-8 cursor-pointer"
          alt="menu"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjr9TZDivJqObVEMGVOX-0P8q5T71YrRUSzFe9iw_sCkvMp8T0yPklrAMvEhr9MU2S2Ng&usqp=CAU"
        ></img>
        <a href="/">
          <img
            className="h-10 mx-2"
            alt="logo"
            src="https://upload.wikimedia.org/wikipedia/commons/2/20/YouTube_2024.svg"
          ></img>
        </a>
      </div>

      <div className="col-span-10 pl-40 relative">
        <div>
          <input
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setShowSuggestions(false)}
            onChange={(e) => setSearchQuery(e.target.value)}
            value={searchQuery}
            className="w-1/2 border border-gray-700 p-2 rounded-l-full"
            type="text"
            placeholder="Search"
          />
          <button className="border border-gray-600 rounded-r-full bg-gray-300 py-[12px] px-4">
            <CiSearch />
          </button>
        </div>

        {showsuggestions &&
          suggestions.length > 0 &&
          searchQuery.length > 0 && (
            <div className="absolute border border-gray-400 shadow-lg rounded-lg bg-white py-2 px-2 w-[28rem]">
              <ul>
                {suggestions.map((s) => (
                  <li key={s} className="py-2 hover:bg-gray-100 shadow-sm">
                    <span className="flex items-center">
                      <CiSearch className="mr-1" /> {s}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
      </div>

      <div className="col-span-1">
        <img
          className="h-10"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtRs_rWILOMx5-v3aXwJu7LWUhnPceiKvvDg&s"
          alt="user"
        ></img>
      </div>
    </div>
  );
};

export default Head;
