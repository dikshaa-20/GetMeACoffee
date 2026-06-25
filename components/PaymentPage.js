"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import { initiate } from '@/actions/useractions'
import { fetchuser ,fetchpayments} from '@/actions/useractions'
import { useSearchParams } from 'next/navigation'
import { SearchParamsContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime'
import { useSession } from 'next-auth/react'
import { ToastContainer,toast, Bounce  } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useRouter } from 'next/navigation'
import { notFound } from 'next/navigation'
const PaymentPage = ({ username }) => {
  // const {data:session}=useSession()
  const [paymentform, setpaymentform] = useState({})
const [currentuser, setcurrentuser] = useState({})
const [payments, setpayments] = useState([])
const searchParams= useSearchParams()
const router=useRouter()
useEffect(() => {
  
getData()
  
}, [])

useEffect(() => {
  if(searchParams.get("paymentdone")=="true" ){
     toast('Thanks for your donation', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
            });
  }
  router.push(`/${username}`)
}, [])


  const handlechange = (e) => {
    setpaymentform({ ...paymentform, [e.target.name]: e.target.value })
  }
const getData = async () => {
  let u = await fetchuser(username)
  setcurrentuser(u)

  let dbpayments = await fetchpayments(username)
  setpayments(dbpayments)
}

  const pay = async (amount) => {
    let a = await initiate(amount*100, username, paymentform)
    let orderId = a.id

    var options = {
      "key": currentuser.razorpayid,
      "amount": amount,
      "currency": "INR",
      "name": "Get Me A Chai",
      "description": "Test Transaction",
      "image": "https://example.com/your_logo",
      "order_id": orderId,
      "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
      "prefill": {
        "name": "Gaurav Kumar",
        "email": "gaurav.kumar@example.com",
        "contact": "+919876543210"
      },
      "notes": {
        "address": "Razorpay Corporate Office"
      },
      "theme": {
        "color": "#3399cc"
      }
    }

    var rzp1 = new window.Razorpay(options)
    rzp1.open()
  }




  return (
    <>
      <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light" />
            {/* Same as */}
            <ToastContainer />
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />

      <div className="cover w-full relative">
        <img
          className='object-cover w-full h-[300px]'
          src={currentuser?.coverpic || ""}
          alt=""
        />

        <div className='absolute overflow-hidden size-24 md:size-32 bottom-[-38px] border-2 rounded-full border-white left-1/2 -translate-x-1/2'>
          <img
            className='object-cover size-32 rounded-full'
            width={85}
            height={85}
           src={currentuser?.profilepic || ""}
            alt=""
          />
        </div>
      </div>

      <div className="info flex gap-2 justify-center my-[50px] items-center flex-col">
        <div className='font-bold text-lg'>
          @{username}
        </div>

        <div className='text-slate-400'>
          Let's help {username} to get a chai!
        </div>

        <div className='text-slate-400'>
        {payments.length} Payments . ₹{payments.reduce((a,b)=>a+b.amount,0)} raised
        </div>

       <div className="payment mt-11 flex flex-col lg:flex-row gap-3 w-[95%] md:w-[90%] lg:w-[80%]">
         <div className="supporters w-full lg:w-1/2 bg-slate-900 rounded-lg text-white p-6 md:p-10">
            <h2 className='text-xl text-center my-5 font-bold'>
             Top 10 Supporters
            </h2>

            <ul className='mx-1'>
              {payments.length==0 && <li>No Payments Yet</li>}
          {payments.map((p, i) => {
  return (
    <li key={i} className='my-4 text-xs md:text-sm flex gap-2 items-center break-words'>
      <img width={33} src="avatar.gif" alt="user avatar" />
      <span>
        {p.name} donated <span className='font-bold'>₹{(p.amount)}</span> with a message "{p.message}"
      </span>
    </li>
  )
})}
              
            </ul>
          </div>

          <div className="make-payments w-full lg:w-1/2 bg-slate-900 p-6 md:p-10 rounded-lg text-white">
            <h2 className='text-xl font-bold my-5'>
              Make A Payment
            </h2>

            <div className="flex flex-col gap-2">
              <div>
                <input
                  onChange={handlechange}
                  value={paymentform.name || ""}
                  type="text"
                  name="name"
                  placeholder='Enter Name'
                  className='w-full p-3 rounded-lg bg-slate-800'
                />
              </div>

              <input
                onChange={handlechange}
                value={paymentform.message || ""}
                type="text"
                name="message"
                placeholder='Enter Message'
                className='w-full p-3 rounded-lg bg-slate-800'
              />

              <input
                onChange={handlechange}
                value={paymentform.amount || ""}
                type="text"
                className='w-full p-3 rounded-lg bg-slate-800'
                name="amount"
                placeholder='Enter Amount'
              />

              <div className='flex justify-center items-center'>
                <button
                  type="button"
                  onClick={() => pay(paymentform.amount)}
                  className="text-white w-40 disabled:bg-slate-600 disabled:from-purple-100 rounded-lg bg-gradient-to-br from-purple-800 to-blue-800 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
                  disabled={
  !paymentform.name ||
  paymentform.name.length === 0 ||
  !paymentform.message ||
  paymentform.message.length ===0
  ||
    !paymentform.amount ||
    Number(paymentform.amount) <= 0
}
                >
                  Proceed Payment
                </button>
              </div>
            </div>

            <div className='flex flex-col md:flex-row gap-2 mt-5'>
              <button
                className='text-white w-full md:w-40 disabled:bg-slate-600 disabled:from-purple-100 rounded-lg bg-gradient-to-br from-purple-800 to-blue-800 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5'
                            disabled={
  !paymentform.name ||
  paymentform.name.length === 0 ||
  !paymentform.message ||
  paymentform.message.length ===0
}
                onClick={() => pay(10)}
              >
                Pay ₹10
              </button>

              <button
                className='text-white w-full md:w-40 disabled:bg-slate-600 disabled:from-purple-100 rounded-lg bg-gradient-to-br from-purple-800 to-blue-800 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5'
                            disabled={
  !paymentform.name ||
  paymentform.name.length === 0 ||
  !paymentform.message ||
  paymentform.message.length ===0
}
                onClick={() => pay(20)}
              >
                Pay ₹20
              </button>

              <button
                className='text-white w-full md:w-40 disabled:bg-slate-600 disabled:from-purple-100 rounded-lg bg-gradient-to-br from-purple-800 to-blue-800 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5'
                            disabled={
  !paymentform.name ||
  paymentform.name.length === 0 ||
  !paymentform.message ||
  paymentform.message.length ===0
}
                onClick={() => pay(30)}
              >
                Pay ₹30
              </button>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default PaymentPage