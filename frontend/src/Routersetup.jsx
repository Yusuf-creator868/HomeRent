import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./MainLayout";
import { Profile } from "./Renter/Profile";
import Posts from "./Renter/Posts";
import Login from "./Components/LoginPage";
import Register from "./Components/Register";
import Home from "./Components/HomePage";
import FavCartPage from "./FavCart/FavCartPage";
import { Authenticate } from "./Contexts/useAuth";
import CardDetailPage from "./Card/CardDetailPage";
import GreetingPage from "./Components/GreetingPage";
import { Menu } from "./Components/Menu";
import Payments from "./Renter/payments";
import Chats from "./Renter/Chats";
import Settings from "./Renter/Settings";
import AddPost from "./Renter/AddPost";
import Privetrouter from "./privet_roter";



const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Authenticate>
            <MainLayout />
      </Authenticate>
    ),

    children: [
      { index: true, element: <Home /> },
      { path: "homedetail/:id", element: <CardDetailPage /> },
      { path: "welcome", element: <GreetingPage /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "menu", element: <Menu /> },
      { path: "favorites", element: <FavCartPage /> },

      {
        path: "profile",
        element:<Privetrouter><Profile /></Privetrouter> ,
        children: [
          { path: "posts", element: <Posts /> },
          { path: "payments", element: <Payments /> },
          { path: "chats", element: <Chats /> },
          { path: "settings", element: <Settings /> },
          { path: "addpost", element: <AddPost /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />
}

