import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import Layout from "./components/Layout";
import About from "./components/About";
import Us from "./components/Us";
import PageNotFound from "./pages/PageNotFound";
import SingleProductDetails from "./pages/SingleProductDetails";


export default function App() {

    const routers = createBrowserRouter([
        {path:'' , element:<Layout></Layout>, children:[
            {index:true, element:<Home></Home>},
            {path:'/home', element:<Home></Home>},
            {path:'/about', element:<About></About>},
            {path:'/us', element:<Us></Us>},
            {path:'/SingleProductDetails/:id', element:<SingleProductDetails></SingleProductDetails>},
            {path:'*', element:<PageNotFound></PageNotFound>}
        ]}

    ])
  return (
    <div>
        <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
