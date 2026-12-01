import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import './App.scss'
import Header from './components/Header'
import ResContainer from './components/ResContainer'
import About from './pages/About'
import Contact from './pages/Contact'
import Error from './pages/Error'
import ResCardMenu from './components/ResCardMenu'

const AppLayout = () => {
  return (
    <div className="app">
        <Header/>
        <Outlet/>
    </div>
  )
}

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout/>,
    children: [
        {
          path: "/",
          element: <ResContainer/>
        },
        {
          path: "/about",
          element: <About/>
        },
        {
          path: "/contact",
          element: <Contact/>
        },
        {
          path: "/restaurantMenu/:resId",
          element: <ResCardMenu/>
        }
    ],
    errorElement: <Error/>
  },
  
])

function App() {
  return <RouterProvider router={appRouter}/>
}

export default App;
