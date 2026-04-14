import { createBrowserRouter } from "react-router";
import Home from "../components/Home";
import Dashboard from "../components/Dashboard";
import Authentication from "../components/Authentication";
import Users from "../components/Users";
import Products from "../components/Products";
import Invoices from "../components/Invoices";
import Orders from "../components/Orders";
import Messages from "../components/Messages";
import Notification from "../components/Notification";
import Setting from "../components/Setting";
import Blankpage from "../components/Blankpage";


const router = createBrowserRouter([
     {
          path: "/",
          element: <Home/>,
          children : [
               {
                    path: "/",
                    element: <Dashboard/>,
                    // children : [
                    //      {
                    //           path: "payments",
                    //           element: <div>paymentst</div>
                    //      },
                    //      {
                    //           path: "profile",
                    //           element: <div>profile</div>
                    //      },
                    //      {
                    //           path: "reviews",
                    //           element : <div>reviews</div>
                    //      }
                    // ]
               },
               {
                    path: "authen",
                    element: <Authentication/>
               },
               {
                    path: "user",
                    element : <Users/>
               },
               {
                    path: "product",
                    element: <Products/>
               },
               {
                    path : "invoices",
                    element : <Invoices/>
               },
               {
                    path : "orders",
                    element : <Orders/>
               },
               {
                    path : "messages",
                    element : <Messages/>
               },
               {
                    path : "notifications",
                    element : <Notification/>
               },
               {
                    path : "settings",
                    element : <Setting/>
               },
               {
                    path: "blank",
                    element: <Blankpage/>
               }
          ]
     }
])
export default router;