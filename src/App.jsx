
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider
} from "react-router-dom";

import { useState,  } from "react";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import Users from "./pages/Users";
import About from "./pages/About";
import UserDetails from "./pages/UserDetails";
import Contact from "./pages/Contact";
import UserContext from "./context/UserContext";

import "./App.css";

function App() {
  console.log("App rendering");

  const [users, setUsers] = useState([]);
 

  const route = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="user/:id" element={<UserDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    )
  );

  return (
    <UserContext.Provider
      value={{ users, setUsers }}>
      <RouterProvider router={route} />
    </UserContext.Provider>
  );
}

export default App;

 