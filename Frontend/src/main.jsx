import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import Layout from'./Layout.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/Contact.jsx'
import User from './components/User/User.jsx'
import Github,{GithubInfoLoader} from './components/Github/Github.jsx'
import LinkedIn from './components/Linkedin/Linkedin.jsx'; 

const router=createBrowserRouter([
  {
    path: '/',  
    element:<Layout/>,
    children:[
      {
        path:"",
        element:<Home/>
      },
      {
        path:"/about",
        element:<About/>
      },{
        path:"/contact",
        element:<Contact/> 
           },
           {
            path:"user/:userid",
            element:<User/>
           },
           {
            loader:GithubInfoLoader,
            path:"github",
            element:<Github/>
           },
           {
            path: 'linkedin',         
            element: <LinkedIn />
           }

    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
