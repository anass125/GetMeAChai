"use client"
import React, { useState } from 'react'
import { useSession, signOut } from "next-auth/react"
import Link from 'next/link'

const Navbar = () => {
  const { data: session } = useSession()
  const [showdropdown, setshowdropdown] = useState(false)

  return (
    <nav className='bg-gray-900 text-white flex justify-between items-center px-4 h-14 md:h-16'>

      {/* LOGO */}
      <Link href={"/"} className="logo font-bold text-2xl flex items-center justify-center gap-3">
        <img src="/tea1.gif" width={30} alt="" />
        <span className="hidden md:inline">GetMeaChai</span>
      </Link>

      {/* RIGHT SIDE */}
      <div className='relative flex items-center gap-2'>

        {session && <>
          {/* DROPDOWN BUTTON */}
          <button
            onClick={() => setshowdropdown(!showdropdown)}
            onBlur={() => setTimeout(() => setshowdropdown(false), 200)}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-xs md:text-sm px-3 md:px-5 py-2 md:py-2.5 inline-flex items-center justify-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            type="button"
          >
            <span className="hidden md:inline">Welcome {session.user.email}</span>
            <span className="inline md:hidden">Menu</span>
            <svg className="w-4 h-4 ms-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" />
            </svg>
          </button>

          {/* DROPDOWN MENU — right-0 anchors it to the button, works on all screen sizes */}
          <div className={`z-10 ${showdropdown ? "" : "hidden"} absolute right-0 top-12 bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700`}>
            <ul className="p-2 text-sm font-medium text-gray-700 dark:text-gray-200">
              <li>
                <Link href="/dashboard" className="inline-flex items-center w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href={`/${session.user.name}`} className="inline-flex items-center w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded">
                  Your Page
                </Link>
              </li>
              <li>
                <Link href="#" onClick={() => signOut()} className="inline-flex items-center w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded">
                  Sign out
                </Link>
              </li>
            </ul>
          </div>

          {/* LOGOUT BUTTON */}
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-xs md:text-sm px-3 md:px-5 py-2 md:py-2.5"
            onClick={() => signOut()}
          >
            LogOut
          </button>
        </>}

        {!session &&
          <Link href={"/login"}>
            <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-xs md:text-sm px-3 md:px-5 py-2 md:py-2.5">
              Login
            </button>
          </Link>
        }
      </div>
    </nav>
  )
}

export default Navbar