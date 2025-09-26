import React from 'react'

const ChatMessage = ({name,message}) => {
  return (
    <div className='flex items-center shadow-md p-2'>
         <img
          className="h-6 mr-2"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtRs_rWILOMx5-v3aXwJu7LWUhnPceiKvvDg&s"
          alt="user"
        ></img>
        <span className='font-bold mr-2'>{name}</span>
        <span>{message}</span>
    </div>
  )
}

export default ChatMessage