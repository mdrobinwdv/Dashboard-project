import React, { useState } from 'react'
import {NavLink, Outlet } from 'react-router-dom';
import {FaTachometerAlt,FaUserShield,FaUsers,FaBoxOpen,FaFileInvoice,FaShoppingCart,FaEnvelope,FaBell,FaCog,FaRegFile} from "react-icons/fa";

function Header({dark,setDark}) {
     const [sidebaropen, setSidebaropen] = useState(false);
     const menu = [
          { name: "Dashboard", icon: <FaTachometerAlt/>, path: "/" },
          { name: "Authentication", icon: <FaUserShield />, path: "authen" },
          { name: "Users", icon: <FaUsers />, path: "user" },
          { name: "Products",icon: <FaBoxOpen />, path: "product" },
          { name: "Invoices", icon: <FaFileInvoice />, path: "invoices" },
          { name: "Orders", icon: <FaShoppingCart />, path: "orders" },
          { name: "Messages",icon: <FaEnvelope />, path: "messages" },
          { name: "Notifications", icon: <FaBell />, path: "notifications" },
          { name: "Settings",icon: <FaCog />, path: "settings" },
          { name: "Blank Page",icon: <FaRegFile />, path: "blank" }
     ];
  return (
    <>
      <div className={` w-full h-[100px] z-50 flex justify-center items-center fixed top-0 left-0 right-0 ${dark ? " bg-green-500 text-white" : "bg-gray-300 text-black"}`}>
          <div className=' w-full h-full flex justify-between items-center gap-5 px-5 '>
               <div className='flex justify-between items-center gap-3'>
                    <span className='w-15 h-15 border rounded-full'></span>
                    <p className='text-4xl font-semibold uppercase italic'>hotash</p>
               </div>
               <button className=' text-4xl font-bold ' onClick={()=> setSidebaropen(!sidebaropen)}>{sidebaropen ? "x" : "="}</button>
               <input type="search" placeholder='quick finding' className={`w-150 h-10 px-4 text-2xl  focus:border-white rounded-full ${dark ? "bg-black text-white" : "bg-white text-black"}`} />
          </div>
          <div className=' w-full h-full flex justify-end items-center'>
               <div className=' w-full h-full flex justify-end items-center gap-5 '>
                    <button onClick={()=> setDark(!dark)} className={` w-12 h-12 flex justify-center items-center rounded-full ${dark ? "bg-black text-white border border-white" : "bg-white text-black"} `}>{dark ? "sun" : "moon"}</button>
                    <button className={` w-12 h-12 flex justify-center items-center rounded-full ${dark ? "bg-black text-white border border-white" : "bg-white text-black"} `}>dark</button>
                    <button className={` w-12 h-12 flex justify-center items-center rounded-full ${dark ? "bg-black text-white border border-white" : "bg-white text-black"} `}>dark</button>
                    <button className={` w-12 h-12 flex justify-center items-center rounded-full ${dark ? "bg-black text-white border border-white" : "bg-white text-black"} `}>dark</button>
                    <button className={` w-12 h-12 flex justify-center items-center rounded-full ${dark ? "bg-black text-white border border-white" : "bg-white text-black"} `}>dark</button>
               </div>
               <div className='w-full h-full flex justify-center items-center gap-5'>
                    <p className='w-15 h-15 border flex justify-center items-center border-sky-500 rounded-full'></p>
                    <div className='flex flex-col justify-center items-start gap-2'>
                         <p>MD : Rubel</p>
                         <p>robinkhan1r66@gmail.com</p>
                    </div>
               </div>
          </div>
      </div>
      <div className={` ${dark ? "bg-green-500 text-white" : "bg-gray-300 text-black"} h-[calc(100vh-100px)] flex justify-center items-center fixed top-[100px] left-0 w-64 z-50 transition-all duration-300 px-2 ${sidebaropen ? "translate-x-0 " : "-translate-x-full"} `}>
          <div className=' w-full h-full flex justify-start items-center py-5 '>
               <div className=' w-full h-full flex flex-col justify-start items-center gap-2 text-3xl '>
                    {
                         menu.map((item, index)=> (
                              <NavLink
                              key={index}
                              to={item.path}
                              className={({isActive})=> `w-full h-15 flex justify-start items-center rounded-lg hover:bg-black hover:text-yellow-400 gap-2 px-2 ${isActive ? "bg-black text-yellow-400" : ""} `}
                              >
                                   <span>{item.icon}</span>
                                   {item.name}
                              </NavLink>
                         ))
                    }
               </div>
          </div>
      </div>
      <div className={`mt-[100px] ${sidebaropen ? "ml-64 w-[calc(100vw-64)]" : "ml-0 w-full"} h-[calc(100vh-100px)] transition-all duration-300`}>
          <Outlet/>
      </div>
    </>
  )
}

export default Header;
