import Link from "next/link";
import ProjectShowcase from "./Components/ProjectShowcase";
import TitleChanging from "./Components/TitleChanging";
import { FaGithub, FaItchIo, FaYoutube  } from "react-icons/fa6";
import GithubPFP from "./Components/GithubPFP";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="flex min-h-screen w-full">
        

        <div className="w-[55%] min-h-screen flex items-center justify-center bg-orange-50">
          <div className="p-10">
            <ProjectShowcase/>
          </div>
        </div>
          <div className="w-[45%] min-h-screen flex justify-center items-center shadow-xl sticky z-10 clip-path-[polygon(0%_0%,_100%_0%,_90%_25%,_100%_50%,_85%_75%,_100%_100%,_0%_100%)]">
          <div className="p-8 ">
            <h1 className="md:text-8xl text-2xl font-bold mb-4 text-blue-300">MellyDev Studios</h1>
            <TitleChanging/>
                      <div className="w-full flex flex-col items-center justify-center mt-16 gap-6">
            <div className="flex justify-center items-center w-full group">
              <h1 className="text-black text-2xl transition-all duration-300 -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">▶</h1>
            <button className="bg-zinc-50 border-b border-zinc-700 hover:bg-zinc-700 w-[75%] h-12 text-black hover:text-white font-bold py-2 px-4 rounded text-start transition-all duration-200 hover:scale-101 hover:shadow-lg cursor-pointer">
              START
              
            </button></div>
            <div className="flex justify-center items-center w-full group">
              <h1 className="text-black text-2xl transition-all duration-300 -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">▶</h1>
            <button className="bg-zinc-50 border-b border-zinc-700 hover:bg-zinc-700 w-[75%] h-12 text-black hover:text-white font-bold py-2 px-4 rounded text-start transition-all duration-200 hover:scale-101 hover:shadow-lg cursor-pointer">
              PROJECTS
            </button></div>
            <div className="flex justify-center items-center w-full group">
              <h1 className="text-black text-2xl transition-all duration-300 -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">▶</h1>
            <button className="bg-zinc-50 border-b border-zinc-700 hover:bg-zinc-700 w-[75%] h-12 text-black hover:text-white font-bold py-2 px-4 rounded text-start transition-all duration-200 hover:scale-101 hover:shadow-lg cursor-pointer">
              ABOUT ME
            </button></div>
            <div className="flex justify-center items-center w-full group z-50">
              <h1 className="text-black text-2xl transition-all duration-300 -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">▶</h1>
            <button className="bg-zinc-50 border-b border-zinc-700 hover:bg-zinc-700 w-[75%] h-12 text-black hover:text-white font-bold py-2 px-4 rounded text-start transition-all duration-200 hover:scale-101 hover:shadow-lg cursor-pointer">
              ACTIVITY
            </button></div>
            
          <div className="flex w-[25%] h-fit gap-5">
          <Link href={"https://github.com/Melyguy"} target="/" className=" text-3xl text-black hover:text-white group">
            <FaGithub className="group-hover:hidden flex" />
            <GithubPFP></GithubPFP>
          </Link>
                   <Link href={"https://www.youtube.com/@3XMelly"} target="/" className=" text-3xl text-black hover:text-white group">
            <FaYoutube  className="group-hover:hidden flex" />
            <GithubPFP></GithubPFP>
          </Link>
                   <Link href={"https://zkeler.itch.io/"} target="/" className=" text-3xl text-black hover:text-white group">
            <FaItchIo  className="group-hover:hidden flex" />
            <GithubPFP></GithubPFP>
          </Link>
          </div>
          </div>


          </div>
        </div>
      </main>
    </div>
  );
}
