import React from "react";

const commentsData = [
  {
    name: "Vishal",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
    replies: [
      {
        name: "Akshay",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
        replies: [
          {
            name: "Harsh",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
          },
        ],
      },
      {
        name: "Harsh",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
        replies: [
          {
            name: "Harsh",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
          },
        ],
      },
    ],
  },

  {
    name: "Chakshu",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
    replies: [
      {
        name: "Harsh",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
      },
    ],
  },
  {
    name: "harminder",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
  },
];

const Comment = ({ data }) => {
  const { name, text, replies } = data;
  return (
    <div className="flex shadow-lg rounded-l my-2">
      <img
        className="w-8 h-8"
        alt="user"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtRs_rWILOMx5-v3aXwJu7LWUhnPceiKvvDg&s"
      ></img>
      <div className="px-3">
        <p className="font-bold">{name}</p>
        <p>{text}</p>
      </div>
    </div>
  );
};

const CommentList = ({ comments }) => {
  return comments.map((comment) => (
    <div key={comment.name}>
      <Comment data={comment}></Comment>
      {comment.replies && (
        <div className="pl-5 ml-5 border border-l-black">
          <CommentList comments={comment.replies}></CommentList>
        </div>
      )}
    </div>
  ));
};

const CommentsContainer = () => {
  return (
    <div className="m-5 p-2">
      <h1 className="text-2xl font-bold">Comments</h1>
      <CommentList comments={commentsData}></CommentList>
    </div>
  );
};

export default CommentsContainer;
