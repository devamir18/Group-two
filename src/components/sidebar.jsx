import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';


export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
        {/* Topbar for mobile (hamburger button) */}
        <div className="md:hidden flex items-center justify-between px-6 py-4 shadow bg-blue-600 text-white">
            <h1 className="text-xl font-semibold font-serif text-gray-900"> Core-library</h1>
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
            className={`fixed top-0 left-0 h-full w-70 bg-gray-100 border-r border-gray-300 shadow-lg transform 
            ${isOpen ? "translate-x-0" : "-translate-x-full "} 
            md:translate-x-0 transition-transform duration-300 ease-in-out z-50`}
        >
            {/* Logo / Title */}
            <div className="flex flex-cols">
            <h1 className="text-2xl px-6 md:text-3xl font-semibold font-serif py-6 text-gray-900">
                {}
            </h1>
            </div>

            {/* Navigation */}
            <div className="flex flex-cols px-6 py-3 ">
                <div className='w-auto m-2 mt-12 h-auto flex-cols space-y-6 absolute'>

                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className='size-10 text-blue-400'><path fill="currentColor" d="M13 9V3h8v6zM3 13V3h8v10zm10 8V11h8v10zM3 21v-6h8v6z"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className='size-10 text-blue-400'><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><rect width="3.998" height="15" x="2.75" y="4.504" rx="1.5"/><rect width="3.998" height="15" x="9.201" y="4.504" rx="1.5"/><path d="M15.267 8.378c-.165-.615.2-1.247.814-1.411l1.038-.278c.614-.165 1.245.2 1.41.814l2.681 10.014a1.15 1.15 0 0 1-.814 1.41l-1.038.279a1.15 1.15 0 0 1-1.41-.815z"/></g></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" className='size-10 text-blue-400'><path fill="currentColor" d="m6.76 6l.45.89L7.76 8H12v5H4V6zm.62-2H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H9l-.72-1.45a1 1 0 0 0-.9-.55m15.38 2l.45.89l.55 1.11H28v5h-8V6zm.62-2H19a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-4l-.72-1.45a1 1 0 0 0-.9-.55M6.76 19l.45.89l.55 1.11H12v5H4v-7zm.62-2H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1H9l-.72-1.45a1 1 0 0 0-.9-.55m15.38 2l.45.89l.55 1.11H28v5h-8v-7zm.62-2H19a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-4l-.72-1.45a1 1 0 0 0-.9-.55"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className='size-10 text-blue-400'><path fill="currentColor" d="M5 21V5q0-.825.588-1.412T7 3h10q.825 0 1.413.588T19 5v16l-7-3z"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56" className='size-10 text-blue-400'><path fill="currentColor" d="M42.238 6.426c4.8 0 7.238 2.34 7.333 6.979l.003.286V42.31c0 4.731-2.34 7.167-7.045 7.262l-.29.003H13.784c-4.777 0-7.259-2.318-7.356-6.977l-.003-.288V13.69c0-4.754 2.386-7.168 7.07-7.262l.29-.003zm-.07 3.773H13.855c-2.268 0-3.57 1.164-3.652 3.448l-.004.232V42.12c0 2.359 1.23 3.598 3.433 3.676l.223.004h28.313c2.245 0 3.547-1.164 3.629-3.448l.004-.232V13.88c0-2.359-1.23-3.598-3.412-3.676zM16.233 34.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.452l-2.002 1.477a.25.25 0 0 0-.09.279l.77 2.367a.25.25 0 0 1-.385.278l-2.012-1.46a.25.25 0 0 0-.294 0l-2.012 1.46a.25.25 0 0 1-.385-.279l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.477a.25.25 0 0 1 .148-.452l2.5.014a.25.25 0 0 0 .24-.174l.766-2.362a.25.25 0 0 1 .476 0M41.182 36c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 40 23 39.105 23 38s.814-2 1.818-2zM16.233 24.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.451l-2.002 1.479a.25.25 0 0 0-.09.277l.77 2.367a.25.25 0 0 1-.385.28l-2.012-1.462a.25.25 0 0 0-.294 0l-2.012 1.462a.25.25 0 0 1-.385-.28l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.476a.25.25 0 0 1 .148-.453l2.5.014a.25.25 0 0 0 .24-.174l.766-2.363a.25.25 0 0 1 .476 0M41.182 26c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 30 23 29.105 23 28s.814-2 1.818-2zM16.233 14.173l.768 2.364a.25.25 0 0 0 .24.172l2.47-.014a.25.25 0 0 1 .15.451l-2.002 1.478a.25.25 0 0 0-.09.279l.77 2.367a.25.25 0 0 1-.385.279l-2.012-1.462a.25.25 0 0 0-.294 0l-2.012 1.462a.25.25 0 0 1-.385-.28l.768-2.365a.25.25 0 0 0-.09-.28l-2.026-1.476a.25.25 0 0 1 .148-.453l2.5.014a.25.25 0 0 0 .24-.174l.766-2.363a.25.25 0 0 1 .476 0M41.182 16c1.004 0 1.818.895 1.818 2s-.814 2-1.818 2H24.818C23.814 20 23 19.105 23 18s.814-2 1.818-2z"/></svg>
                </div>
            <ul className="space-y-9 font-semibold mt-13 text-lg font-serif text-gray-900 px-16 ">
                <Link  to="/dashbord">Dashboard</Link>
                <li className='mt-10'>Downloads</li>
                <li >Categories</li>
                <li>Bookmark</li>
                <li>Favourite</li>
            </ul>
            
            </div>

           
            <div className="flex flex-col mt-25 px-12 space-y-2">
            <h2 className="text-xl">Settings</h2>
            <h2>Log Out</h2>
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


