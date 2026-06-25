import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (

    <>
      <div className="flex gap-4  flex-col justify-center items-center text-white h-[44vh]">
        <div className="font-bold flex gap-2  text-4xl justify-center items-center">Buy Me A Chai <span><img src="/tea.gif" className="invertimg" width={60} alt="" /></span></div>
        <p className="text-center">
          A crowdfunding platform for creators. Get funded by your fans and followers. Start Now!
        </p>
        <div className="flex gap-5 ">
          <Link href={"/login"}>
 <button class="relative rounded-md inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
            <span class=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
              Start From Here
            </span>
          </button>
          </Link>
         

         <Link href={"/about"}>
          <button class="relative rounded-md inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
            <span class=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
              Read More
            </span>
          </button>
         </Link>
         
        </div>
      </div>
      <div className="bg-white h-0.5 opacity-10">
      </div>
      <div className="text-white container mx-auto py-14 ">
        <h2 className="text-2xl font-bold text-center my-14">
          Your Fans Can Buy You A Chai
        </h2>
        <div className="flex gap-5 justify-around" >
          <div className="item flex flex-col items-center justify-center space-y-3">
            <img className=" bg-slate-400 p-3 rounded-full text-black" src="/man.gif" width={88} alt="" />
            <p className="font-bold ">Fans Want To Help</p>
            <p className=" text-center">Your fans are available for you to help</p>
          </div>
          <div className="item flex flex-col items-center justify-center space-y-3">
            <img className=" bg-slate-400 p-3 rounded-full text-black" src="/coin.gif" width={88} alt="" />
            <p className="font-bold ">Fans Want To Help</p>
            <p className=" text-center">Your fans are available for you to help</p>
          </div>
          <div className="item flex flex-col items-center justify-center space-y-3">
            <img className=" bg-slate-400 p-3 rounded-full text-black" src="/group.gif" width={88} alt="" />
            <p className="font-bold ">Fans Want To Help</p>
            <p className=" text-center">Your fans are available for you to help</p>
          </div>
        </div>
      </div>
      <div className="bg-white  h-0.5 opacity-10 ">
      </div>
      <div className="text-white container mx-auto py-14  ">
        <h2 className="text-2xl font-bold text-center my-14">
          Learn more about us
        </h2>
        <div className="flex gap-5 justify-around" >
          <div className="item flex flex-col items-center justify-center space-y-3">
            <img className=" bg-slate-400 p-3 rounded-full text-black" src="/man.gif" width={88} alt="" />
            <p className="font-bold ">Fans Want To Help</p>
            <p className=" text-center">Your fans are available for you to help</p>
          </div>
          <div className="item flex flex-col items-center justify-center space-y-3">
            <img className=" bg-slate-400 p-3 rounded-full text-black" src="/coin.gif" width={88} alt="" />
            <p className="font-bold ">Fans Want To Help</p>
            <p className=" text-center">Your fans are available for you to help</p>
          </div>
          <div className="item flex flex-col items-center justify-center space-y-3">
            <img className=" bg-slate-400 p-3 rounded-full text-black" src="/group.gif" width={88} alt="" />
            <p className="font-bold ">Fans Want To Help</p>
            <p className=" text-center">Your fans are available for you to help</p>
          </div>
        </div>
      </div>
    </>
  );
}
