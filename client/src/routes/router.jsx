import { createBrowserRouter } from "react-router";
import Userlayout from "../layout/Userlayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Userlayout></Userlayout>,
    errorElement: <p>Error Page</p>,
    children: [
      {
        path: "about",
        element: <h1> This is aboot page</h1>,
      },
      {
        path: "profile",
        element: <h1> This is profile page</h1>,
      },
    ],
  },
]);
