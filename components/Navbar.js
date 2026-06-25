"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'

const Navbar = () => {
  const { data: session } = useSession()
  const [dropdown, setdropdown] = useState(false)

  return (
    <nav className='bg-blue-950 flex flex-col md:flex-row justify-between items-center px-4 py-3 md:h-[60px] text-white'>

      {/* Logo */}
      <Link
        className="logo text-lg font-bold flex justify-center items-center"
        href={"/"}
      >
        <img src="/tea.gif" width={45} alt="" />
        <span className='text-xl md:text-base my-2 md:my-0'>
          GetMeaChai!
        </span>
      </Link>

      {/* Right Section */}
      <div className='relative flex flex-col md:flex-row items-center gap-3 w-full md:w-auto'>

        {session && (
          <>
            {/* Welcome Button */}
            <button
              onClick={() => setdropdown(!dropdown)}
              id="dropdownDefaultButton"
              className="inline-flex items-center justify-center text-white px-4 py-2 text-sm max-w-[300px] truncate border rounded-md"
              type="button"
            >
              Welcome{" "}
              {session.user.email.length > 20
                ? session.user.email.slice(0, 20) + "..."
                : session.user.email}

              <svg
                className="w-4 h-4 ms-1.5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m19 9-7 7-7-7"
                />
              </svg>
            </button>

            {/* Dropdown */}
            <div
              id="dropdown"
              className={`z-10 ${
                dropdown ? "" : "hidden"
              } rounded-md bg-gray-900 absolute top-14 left-1/2 md:left-auto md:right-0 -translate-x-1/2 md:translate-x-0 border shadow-lg w-44`}
            >
              <ul
                className="p-2 text-sm font-medium"
                aria-labelledby="dropdownDefaultButton"
              >
                <li>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center w-full p-2 hover:bg-gray-700 rounded"
                  >
                    Dashboard
                  </Link>
                </li>

                <li>
                  <Link
                    href={`/${session.user.name}`}
                    className="inline-flex items-center w-full p-2 hover:bg-gray-700 rounded"
                  >
                    Your Page
                  </Link>
                </li>

                <li>
                  <button
                    onClick={() => signOut()}
                    className="inline-flex items-center w-full p-2 hover:bg-gray-700 rounded"
                  >
                    Sign out
                  </button>
                </li>
              </ul>
            </div>
          </>
        )}

        {/* Logout Button */}
        {session && (
          <button
            className='py-2 px-4 w-full md:w-auto rounded-md inline-flex items-center justify-center overflow-hidden text-sm font-medium bg-gradient-to-br from-purple-600 to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 m-2'
            onClick={() => signOut()}
          >
            Logout
          </button>
        )}

        {/* Login Button */}
        {!session && (
          <Link href={"/login"} className='w-full md:w-auto'>
            <button className='py-2 px-4 w-full md:w-auto rounded-md inline-flex items-center justify-center overflow-hidden text-sm font-medium bg-gradient-to-br from-purple-600 to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300'>
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar