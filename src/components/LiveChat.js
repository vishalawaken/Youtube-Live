import React, { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/chatSlice";
import { generateRandomNames, makeid } from "../utils/helper";

const LiveChat = () => {
  const dispatch = useDispatch();
  const formSubmitHandler=(e)=>{
    e.preventDefault();
    console.log("form not submitted")
    dispatch(addMessage({
        name:"Vishal Singh",
        message:liveMessage
    }))
    setLiveMessage("")
  }
  const [liveMessage, setLiveMessage] = useState("");
  const chatMessages = useSelector((store) => store.chat.messages);
  useEffect(() => {
    const i = setInterval(() => {
      console.log("API Polling");
      dispatch(
        addMessage({
          name: generateRandomNames(),
          message: makeid(20),
        })
      );
    }, 1500);
    return () => {
      clearInterval(i);
    };
  }, []);
  return (
    <>
      <div className="ml-2 w-full overflow-y-scroll h-[500px]  p-2 border border-black bg-gray-200 rounded-lg">
        <div>
          {chatMessages.map((chatMessage, index) => (
            <ChatMessage
              key={index}
              name={chatMessage.name}
              message={chatMessage.message}
            ></ChatMessage>
          ))}
        </div>
      </div>
      <form
        onSubmit={formSubmitHandler}
        className="w-full p-2 flex ml-2 border border-black"
      >
        <input
          value={liveMessage}
          onChange={(e) => setLiveMessage(e.target.value)}
          className="w-96"
          type="text"
          placeholder="Enter your message"
        />
        <button className="px-2 mx-2 bg-green-100">Submit</button>
      </form>
    </>
  );
};

export default LiveChat;
