import Home from "./Components/Home"
import About from "./Components/About"
import Projects from "./Components/Projects"

import Navbar from "./Components/Navbar"
import Header from "./Components/Header"
import {createBrowserRouter,RouterProvider} from "react-router"

const router=createBrowserRouter(
  [{path:"/",
    element:
    <div>
      <Navbar/>
      <Home/></div>  },
    {path:"/About",
    element:<div>
      <Navbar/>
      <About/></div> 
  },
    {path:"/projects",
    element:<div>
      <Navbar/>
      <Projects/></div>,
      
    
  },
]
)
function App() {
  return (
    <div style={{  backgroundImage: 'url(house1.jpg)',  // Correct way to specify the image URL
    backgroundColor: 'rgba(0, 0, 0, 0.9)' }} className="bg-cover bg-center h-screen w-full overflow-auto">
   <RouterProvider router={router}/>
    </div>
  )
}

export default App