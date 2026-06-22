import React from 'react'

const Username = ({ params }) => {
  return (
    <>

      <div className="cover w-full relative">
        <img className='object-cover w-full h-[300px]  ' src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4270549/ea07f3c601f14eef8fc4348a46862b66/eyJ3IjoxOTIwLCJ3ZSI6MX0%3D/4.png?token-hash=Wk1BbFh3BkH7i6HWNNhW9FBbqW5WNFUcsqb4lFvcoHU%3D&token-time=1783123200" alt="" />
        <div className='absolute bottom-[-38px] border-2 rounded-full  border-white right-[46%]'>
          <img className='rounded-full' width={85} height={85} src="https://marketplace.canva.com/xHPJk/MAHA8XxHPJk/1/tl/canva-MAHA8XxHPJk.jpg" alt="" />
        </div>
      </div>
      <div className="info flex gap-2 justify-center my-[50px] items-center flex-col">
        <div className='font-bold text-lg'>
          @{params.username}
        </div>
        <div className='text-slate-400'>
          Creating Animated Art For VTT's
        </div>
        <div className='text-slate-400'>
          9,719 members . 82 posts . $15,450/release
        </div>

        <div className="payment mt-11 flex gap-3 w-[80%]">
          <div className="supporters w-1/2 bg-slate-900 rounded-lg text-white p-10">
            {/* Show list of all the supporters as a leaderboard */}
            <h2 className='text-xl text-center my-5 font-bold'>
              Supporters
            </h2>
            <ul className='mx-1'>

              <li className='my-4 text-[12px] flex gap-2 items-center'><img width={33} src="avatar.gif" alt="user avatar" /><span>Shubham donated <span className='font-bold'> $30 </span>with a message "I support you bro ,Lots of ❤️"</span> </li>
<li className='my-4 text-[12px] flex gap-2 items-center'><img width={33} src="avatar.gif" alt="user avatar" /><span>Shubham donated <span className='font-bold'> $30 </span>with a message "I support you bro ,Lots of ❤️"</span> </li>
<li className='my-4 text-[12px] flex gap-2 items-center'><img width={33} src="avatar.gif" alt="user avatar" /><span>Shubham donated <span className='font-bold'> $30 </span>with a message "I support you bro ,Lots of ❤️"</span> </li>
<li className='my-4 text-[12px] flex gap-2 items-center'><img width={33} src="avatar.gif" alt="user avatar" /><span>Shubham donated <span className='font-bold'> $30 </span>with a message "I support you bro ,Lots of ❤️"</span> </li>
<li className='my-4 text-[12px] flex gap-2 items-center'><img width={33} src="avatar.gif" alt="user avatar" /><span>Shubham donated <span className='font-bold'> $30 </span>with a message "I support you bro ,Lots of ❤️"</span> </li>

              
            </ul>
          </div>
          <div className="make-payments w-1/2 bg-slate-900 p-10 rounded-lg text-white">
            <h2 className='text-xl font-bold my-5'>
              Make A Payment
            </h2>
            <div className="flex flex-col gap-2">
              {/* input for name and message */}
              <div>
                <input type="text" placeholder='Enter Name' className='w-full p-3 rounded-lg bg-slate-800' />
              </div>
              <input type="text" placeholder='Enter Message' className='w-full p-3 rounded-lg bg-slate-800' />
              <input type="text" className='w-full p-3 rounded-lg bg-slate-800' placeholder='Enter Amount' />
              <div className='flex justify-center items-center'>
                <button type="button" class="text-white w-40 rounded-lg bg-gradient-to-br from-purple-800 to-blue-800 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Proceed Payment</button>
              </div>
            </div>
            {/* Or choose from these amount */}
            <div className='flex gap-2 mt-5'>
              <button className='bg-slate-800 p-3 rounded-lg'>Pay $10</button>
              <button className='bg-slate-800 p-3 rounded-lg'>Pay $20</button>
              <button className='bg-slate-800 p-3 rounded-lg'>Pay $30</button>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Username
