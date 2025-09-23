import React from 'react'
import { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function Sidebar({ selectedCategory, setSelectedCategory, username }) {
  const [isOpen, setIsOpen] = useState(false);
   const [user, setUser] = useState(null);
    

  
    useEffect(() => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser) {
        setUser(storedUser);
      }
    }, []);


          const navigate = useNavigate();
         
           // Logout function
           const handleLogout = () => {
             localStorage.removeItem("user");           // Clear user info
             localStorage.removeItem("recentlyViewed"); // Clear recently viewed books
             navigate("/auth");                         // Redirect to login page
           };
      
        const [dropdown, setDropdown] = useState(false);

        // At the top of your Sidebar component
const categories = [
  "Science",
  "Technology",
  "Business",
  "Fiction",
  "History",
  "Self-Help",
  "Art",
];

              
  return (
    <>
        {/* Topbar for mobile (hamburger button) */}
        <div className="md:hidden  px-4 py-4 shadow bg-blue-600 text-white">
            {/* <h1 className="text font-semibold font-serif text-gray-900"> Core-library</h1> */}
            <button onClick={() => setIsOpen(!isOpen)}>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2} 
                d="M4 6h16M4 12h16M4 18h16"
                />
            </svg>
            </button>
        </div>

        {/* Sidebar */}
        <div
            className={`fixed top-0 left-0 h-full w-70 bg-gray-50 border-r border-slate-100 transform 
            ${isOpen ? "translate-x-0" : "-translate-x-full "} 
            md:translate-x-0 transition-transform duration-300 ease-in-out z-50`}
        >
            {/* Logo / Title */}
              {user ? (
        <p className="mt-2 text-slate-900  px-6 text-xl ">
          Welcome back, <span className="font-semibold font-serif">{username || "Ali  "}</span> 🎉
        </p>
      ) : 
        <p className="mt-2 text-gray-900">Please log in to see your dashboard.</p>
      }

            {/* Navigation */}
            <div className="flex flex-cols px-6 py-3 ">
                <div className='w-auto m-2 mt-22 h-auto flex-cols space-y-6 absolute'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className='size-6  text-slate-800'><path fill="currentColor" d="M13 9V3h8v6zM3 13V3h8v10zm10 8V11h8v10zM3 21v-6h8v6z"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" className='size-6  text-slate-800'><path fill="currentColor" d="m6.76 6l.45.89L7.76 8H12v5H4V6zm.62-2H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H9l-.72-1.45a1 1 0 0 0-.9-.55m15.38 2l.45.89l.55 1.11H28v5h-8V6zm.62-2H19a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-4l-.72-1.45a1 1 0 0 0-.9-.55M6.76 19l.45.89l.55 1.11H12v5H4v-7zm.62-2H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1H9l-.72-1.45a1 1 0 0 0-.9-.55m15.38 2l.45.89l.55 1.11H28v5h-8v-7zm.62-2H19a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-4l-.72-1.45a1 1 0 0 0-.9-.55"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56" className='size-6  text-slate-800'><path fill="currentColor" d="M42.238 6.426c4.8 0 7.238 2.34 7.333 6.979l.003.286V42.31c0 4.731-2.34 7.167-7.045 7.262l-.29.003H13.784c-4.777 0-7.259-2.318-7.356-6.977l-.003-.288V13.69c0-4.754 2.386-7.168 7.07-7.262l.29-.003zm-.07 3.773H13.855c-2.268 0-3.57 1.164-3.652 3.448l-.004.232V42.12c0 2.359 1.23 3.598 3.433 3.676l.223.004h28.313c2.245 0 3.547-1.164 3.629-3.448l.004-.232V13.88c0-2.359-1.23-3.598-3.412-3.676zM16.233 34.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.452l-2.002 1.477a.25.25 0 0 0-.09.279l.77 2.367a.25.25 0 0 1-.385.278l-2.012-1.46a.25.25 0 0 0-.294 0l-2.012 1.46a.25.25 0 0 1-.385-.279l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.477a.25.25 0 0 1 .148-.452l2.5.014a.25.25 0 0 0 .24-.174l.766-2.362a.25.25 0 0 1 .476 0M41.182 36c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 40 23 39.105 23 38s.814-2 1.818-2zM16.233 24.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.451l-2.002 1.479a.25.25 0 0 0-.09.277l.77 2.367a.25.25 0 0 1-.385.28l-2.012-1.462a.25.25 0 0 0-.294 0l-2.012 1.462a.25.25 0 0 1-.385-.28l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.476a.25.25 0 0 1 .148-.453l2.5.014a.25.25 0 0 0 .24-.174l.766-2.363a.25.25 0 0 1 .476 0M41.182 26c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 30 23 29.105 23 28s.814-2 1.818-2zM16.233 14.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.451l-2.002 1.478a.25.25 0 0 0-.09.279l.77 2.367a.25.25 0 0 1-.385.279l-2.012-1.462a.25.25 0 0 0-.294 0l-2.012 1.462a.25.25 0 0 1-.385-.28l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.476a.25.25 0 0 1 .148-.453l2.5.014a.25.25 0 0 0 .24-.174l.766-2.363a.25.25 0 0 1 .476 0M41.182 16c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 20 23 19.105 23 18s.814-2 1.818-2z"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className=' text-slate-800'><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 6s1.5-2 5-2s5 2 5 2v14s-1.5-1-5-1s-5 1-5 1zm10 0s1.5-2 5-2s5 2 5 2v14s-1.5-1-5-1s-5 1-5 1z"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" className='size-6  text-slate-800'><path fill="none" stroke="currentColor" stroke-linecap="square" stroke-miterlimit="10" stroke-width="40" d="M160 164c0-10 1.44-33 33.54-59.46C212.6 88.83 235.49 84.28 256 84c18.73-.23 35.47 2.94 45.48 7.82C318.59 100.2 352 120.6 352 164c0 45.67-29.18 66.37-62.35 89.18S248 290.36 248 316"/><rect width="56" height="56" x="220" y="368" fill="currentColor" rx="3.5" ry="3.5"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className=' text-slate-800'><path fill="currentColor" d="m9.25 22l-.4-3.2q-.325-.125-.612-.3t-.563-.375L4.7 19.375l-2.75-4.75l2.575-1.95Q4.5 12.5 4.5 12.338v-.675q0-.163.025-.338L1.95 9.375l2.75-4.75l2.975 1.25q.275-.2.575-.375t.6-.3l.4-3.2h5.5l.4 3.2q.325.125.613.3t.562.375l2.975-1.25l2.75 4.75l-2.575 1.95q.025.175.025.338v.674q0 .163-.05.338l2.575 1.95l-2.75 4.75l-2.95-1.25q-.275.2-.575.375t-.6.3l-.4 3.2zm2.8-6.5q1.45 0 2.475-1.025T15.55 12t-1.025-2.475T12.05 8.5q-1.475 0-2.488 1.025T8.55 12t1.013 2.475T12.05 15.5"/></svg>
                </div>
            <ul className="space-y-6 font-semibold mt-22 text-gray-900 px-10 hover:text-slate-950">
                <Link  to="/dashboard" className=''>Dashboard</Link>
                
              <li onClick={() => setDropdown(!dropdown)} className='mt-5'>Categories
                {dropdown &&(
                <ul className="flex flex-col gap-2 p-4">
               {categories.map((cat) => (
              <li
               key={cat}
              onClick={() => setSelectedCategory(cat)}
           className={`cursor-pointer px-4 py-2 rounded-lg transition flex items-center gap-2 ${
           selectedCategory === cat
          ? "bg-blue-600 text-white font-bold"
          : "hover:bg-blue-200 text-gray-800"
      }`}
    >
      {/* Optional icon */}
      <span className="text-xl">
        {cat === "Science" && "🔬"}
        {cat === "Technology" && "💻"}
        {cat === "Business" && "💼"}
        {cat === "Fiction" && "📖"}
        {cat === "History" && "🏛️"}
        {cat === "Self-Help" && "💡"}
        {cat === "Art" && "🎨"}
      </span>

      <span>{cat}</span>
            </li>
               ))}
               </ul>
         )}
               </li>
              

                <Link to="/favourite" className='block'>Favourite</Link>
                <Link to="/recentlyviewed" className='block mt-7'>Recently viewed</Link>
                <Link to="/details" className='block'>Book details</Link>
                <li>Settings</li>
            </ul>
            
            </div>

           
            <div className=" mt-25 m-10 space-y-2">
            <button className='text-md font-semibold text-slate-800 hover:scale-95'onClick={handleLogout}>Log Out</button>
            </div>
        </div>

       
        {isOpen && (
            <div
            className="fixed inset-0 bg-black opacity-40 md:hidden"
            onClick={() => setIsOpen(false)}
            ></div>
        )}
    </>
  );
}


