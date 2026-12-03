import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import './App.scss'
import Header from './components/Header'
import ResContainer from './components/ResContainer'
import About from './pages/About'
import Contact from './pages/Contact'
import Error from './pages/Error'
import ResCardMenu from './components/ResCardMenu'
import { lazy, Suspense } from 'react'
import AppProvider from './context/AppContext'
// import Grocery from './features/Grocery'

const Grocery = lazy(() => import('./features/Grocery'));

const AppLayout = () => {
  return (
    <AppProvider>
      <div className="app">
          <Header/>
          <Outlet/>
      </div>
    </AppProvider>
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
        },
        {
          path: "/grocery",
          element: <Suspense fallback={<h1>Loading...</h1>}> 
                        <Grocery/> 
                  </Suspense>
        }
    ],
    errorElement: <Error/>
  },
  
])

function App() {
  return <RouterProvider router={appRouter}/>
}

export default App;
