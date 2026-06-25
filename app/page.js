import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="flex flex-col justify-center items-center text-white min-h-[50vh] px-5 text-center">
        <div className="font-bold flex items-center gap-3 text-3xl md:text-5xl">
          Buy Me A Chai
          <img
            src="/tea.gif"
            className="invertimg w-12 md:w-16"
            alt=""
          />
        </div>

        <p className="mt-5 text-sm md:text-lg max-w-2xl">
          A crowdfunding platform for creators. Get funded by your fans and
          followers. Start Now!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link href={"/login"}>
            <button className="relative rounded-md inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium group bg-gradient-to-br from-purple-600 to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300">
              <span className="px-4 py-2.5 bg-neutral-primary-soft rounded-base group-hover:bg-transparent leading-5">
                Start From Here
              </span>
            </button>
          </Link>

          <Link href={"/about"}>
            <button className="relative rounded-md inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium group bg-gradient-to-br from-purple-600 to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300">
              <span className="px-4 py-2.5 bg-neutral-primary-soft rounded-base group-hover:bg-transparent leading-5">
                Read More
              </span>
            </button>
          </Link>
        </div>
      </div>

      <div className="bg-white h-[1px] opacity-10"></div>

      {/* Features Section */}
      <div className="text-white container mx-auto py-14 px-5">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-14">
          Your Fans Can Buy You A Chai
        </h2>

        <div className="flex flex-col md:flex-row gap-10 justify-around">
          <div className="flex flex-col items-center text-center space-y-3">
            <img
              className="bg-slate-400 p-3 rounded-full"
              src="/man.gif"
              width={88}
              alt=""
            />
            <p className="font-bold">Fans Want To Help</p>
            <p>Your fans are available for you to help.</p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3">
            <img
              className="bg-slate-400 p-3 rounded-full"
              src="/coin.gif"
              width={88}
              alt=""
            />
            <p className="font-bold">Earn Support</p>
            <p>Receive donations directly from your supporters.</p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3">
            <img
              className="bg-slate-400 p-3 rounded-full"
              src="/group.gif"
              width={88}
              alt=""
            />
            <p className="font-bold">Build Community</p>
            <p>Connect with your followers and grow together.</p>
          </div>
        </div>
      </div>

      <div className="bg-white h-[1px] opacity-10"></div>

      {/* About Section */}
      <div className="text-white container mx-auto py-14 px-5">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-14">
          Learn More About Us
        </h2>

        <div className="flex flex-col md:flex-row gap-10 justify-around">
          <div className="flex flex-col items-center text-center space-y-3">
            <img
              className="bg-slate-400 p-3 rounded-full"
              src="/man.gif"
              width={88}
              alt=""
            />
            <p className="font-bold">Creators First</p>
            <p>Helping creators receive support from their audience.</p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3">
            <img
              className="bg-slate-400 p-3 rounded-full"
              src="/coin.gif"
              width={88}
              alt=""
            />
            <p className="font-bold">Easy Payments</p>
            <p>Quick and secure donations through Razorpay.</p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3">
            <img
              className="bg-slate-400 p-3 rounded-full"
              src="/group.gif"
              width={88}
              alt=""
            />
            <p className="font-bold">Support Community</p>
            <p>Create meaningful connections with your supporters.</p>
          </div>
        </div>
      </div>
    </>
  );
}