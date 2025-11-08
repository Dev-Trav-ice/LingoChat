import phoneLogo from "../public/svg2.svg";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-slate-900">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col h-screen items-center justify-center">
          <div>
            <Image src={phoneLogo} width={300} height={300} alt="phone logo" />
          </div>
          <h1 className="text-4xl text-white font-bold mb-6 text-center">
            Welcome to LingoChat.
            <br />{" "}
            <span className="text-2xl">Your AI Language chat Assistant.</span>
          </h1>

          <Link
            href={"/chat"}
            className="bg-transparent border-2 text-white px-4 py-2 rounded-lg border-white font-bold hover:bg-white hover:text-black cursor-pointer transition-all duration-150"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
