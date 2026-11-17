import { createBrowserRouter } from "react-router"
import { App } from "../App";
import { Login } from "../pages/Login";
import { CreatePost } from "../pages/CreatePost";
import { EditorTest } from "../components/EditorTest";



const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/editor-test",
    element: <EditorTest />,
  },
  {
    path: "/:location",
    element: <App />,
  },
  {
    path: "/posts/create",
    element: <CreatePost />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);


export default router;