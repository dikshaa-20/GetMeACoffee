"use client"
import React from 'react'
import Link from 'next/link'
import { useState } from 'react'
import { signIn, signOut, useSession } from 'next-auth/react'
const Navbar = () => {
  const { data: session } = useSession()
 const [dropdown, setdropdown] = useState(false)
 console.log(session)
  return (
    <nav className='bg-blue-950 flex justify-between px-4 h-[60px] items-center text-white'>
     
        <Link className="logo text-lg font-bold flex justify-center items-center" href={"/"}>
        <img src="tea.gif" width={45} alt="" />
        <span>GetMeaChai!</span></Link>
      {/* <ul className='flex gap-4'>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>SignUp</li>
        <li>LogIn</li>
    </ul> */}

      <div className='relative'>
        {session && <>
<button onClick={()=>{setdropdown(!dropdown)}}  id="dropdownDefaultButton" data-dropdown-toggle="dropdown" className="inline-flex mx-2 items-center justify-center text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" type="button">
Welcome {session.user.email}
  <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7"/></svg>
</button>


<div id="dropdown" className={`z-10 ${dropdown?"":"hidden"} rounded-md bg-gray-900 absolute left-[120px] bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44`}>
    <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownDefaultButton">
      <li>
       <Link href="/dashboard" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Dashboard</Link>
      </li>
      <li>
        <Link href={`/${session.user.name}`} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Your Page</Link>
      </li>
      
      <li>
        <Link onClick={()=>{signOut()}} href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Sign out</Link>
      </li>
    </ul>
</div>
 </>
 }

         {session && <button className='py-2 px-4 relative rounded-md inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 m-2'onClick={()=>{signOut()}}>Logout</button>}
        {!session && <Link href={"/login"}>
          <button className='py-2 px-4 relative rounded-md inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800'>
            Login
          </button>
        </Link>}
      </div>
     


    </nav>
  )
}

export default Navbar
