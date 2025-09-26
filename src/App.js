import React from "react";
import Head from "./components/Head";
import Body from "./components/Body";
import { Provider } from "react-redux";
import store from "./utils/store";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainContainer from "./components/MainContainer";
import WatchPage from "./components/WatchPage";
import Demo from "./components/Demo";
import Demo2 from "./components/Demo2";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Body></Body>,
    children:[
      {
        path:"/",
        element:<MainContainer></MainContainer>
      },
      {
        path:"/watch",
        element:<WatchPage></WatchPage>
      },
      {
        path:"/demo",
        element:
        <>
        <Demo></Demo>
        <Demo2></Demo2>
        </>
      }
    ]
  },
  
]);
const App = () => {
  return (
    <Provider store={store}>
      <div className="">
        <Head></Head>
        <RouterProvider router={appRouter}></RouterProvider>
      </div>
    </Provider>
  );
};

export default App;
