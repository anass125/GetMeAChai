import AllUsers from "@/components/AllUsers";
import Link from "next/link";

export default function Home() {
  return (<>
    <div className="flex justify-center items-center flex-col gap-4 text-white min-h-[44vh] px-4">
      <div className="font-bold text-2xl md:text-4xl lg:text-5xl flex gap-4 justify-center items-center text-center">
        Bye me a Chai <span><img src="/tea1.gif" width={80} alt="" /></span>
      </div>

      <p className="text-sm md:text-base text-center max-w-xl">
        A crowd funding platform for creators. Get funded by your fans and followers. Start Now
      </p>

      <div className="flex flex-wrap gap-2 justify-center">
        <Link href="/users">
          <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center">
            Search Users
          </button>
        </Link>

        <Link href="/about">
          <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center">
            Read More
          </button>
        </Link>
      </div>
    </div>

    <div className="bg-white h-1 opacity-10"></div>

    <div className="text-white container mx-auto py-32 pt-14 px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 md:mb-14">
        Your Fans can Buy you a Chai
      </h2>

      <div className="flex flex-col md:flex-row gap-8 md:gap-5 justify-around items-center">
        <div className="item space-y-3 flex flex-col items-center justify-center">
          <img className="bg-slate-400 rounded-full p-2 text-black size-24" src="/man.gif" alt="" height={96} width={96} />
          <p className="font-bold">Fans want to Contribute</p>
          <p className="text-center text-sm md:text-base">Your Fans are available for your Contibution</p>
        </div>

        <div className="item space-y-3 flex flex-col items-center justify-center">
          <img className="bg-slate-400 rounded-full p-2 text-black size-24" src="/coin.gif" alt="" height={96} width={96} />
          <p className="font-bold">Fans want to give a Chai</p>
          <p className="text-center text-sm md:text-base">Your Fans are available to give you a Chai</p>
        </div>

        <div className="item space-y-3 flex flex-col items-center justify-center">
          <img className="bg-slate-400 rounded-full p-2 text-black size-24" src="/group.gif" alt="" height={96} width={96} />
          <p className="font-bold">Fans want to Help</p>
          <p className="text-center text-sm md:text-base">Your Fans are available for you to help you</p>
        </div>
      </div>
    </div>

    <div className="bg-white h-1 opacity-10"></div>

    {/* <div className="text-white container mx-auto py-2 pt-2 px-4 flex flex-col items-center gap-10">
    </div> */}
    <AllUsers />
  </>);
}