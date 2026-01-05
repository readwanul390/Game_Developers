import React from 'react';
import { createBrowserRouter } from "react-router";
import homePage from "../Pages/homePage.jsx";
import Login from "../Pages/Login.jsx";
import Register from "../Pages/Register.jsx";
import Profile from "../Pages/Profile.jsx";
import GameDetails from "../Pages/GameDetails.jsx";
import PrivateRoute from "../Components/PrivateRoute.jsx"
import ForgotPassword from '../Pages/ForgotPassword.jsx';
import UpdateProfile from '../Pages/UpdateProfile.jsx';
import NotFound from '../Pages/NotFound.jsx';
import Games from '../Components/Games.jsx';
import About from '../Pages/About.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: homePage,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: '/register',
    Component: Register,
  },
  {
    path: '/forgot-password',
    Component: ForgotPassword,
  },
  {
    path: '/about',
    Component:About,
  },
  {
    path: "/games",
    Component: () => (
      <PrivateRoute>
        <Games />
      </PrivateRoute>
    ),
  },
  {
    path: "/profile",
    Component: () => (
      <PrivateRoute>
        <Profile />
      </PrivateRoute>
    ),
  },
  {
    path: "/game/:id",
    Component: ({ params }) => (
      <PrivateRoute>
        <GameDetails />
      </PrivateRoute>
    ),
  },
  {
    path: "/update-profile",
    element: (
      <PrivateRoute>
        <UpdateProfile />
      </PrivateRoute>
    ),
  },
  {
    path: "*", // must be last
    element: <NotFound />,
  },

]);

export default router;