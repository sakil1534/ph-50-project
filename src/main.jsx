import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Roots from './components/Roots/Roots';
import Home from './components/Sher/Home';
import Login from './components/Sher/Login';
import Register from './components/Sher/Register';

const router = createBrowserRouter([
  {
    path: "/",
Component:Roots,
children:[
{index:true,Component:Home},
{path:'/login',Component:Login},
{path:'/register',Component:Register}


]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router} />,
  </StrictMode>,
)
