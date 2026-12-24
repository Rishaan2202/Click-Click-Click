import { getInfo } from "../../../actions/get_cookie_info"
import Image from "next/image"
import { Suspense } from 'react'
import { connection } from "next/server";
import Home_Content from "./home_content";
import Link from "next/link";

const HomeContent = async () => {

  await connection();

  const info = await getInfo();

  console.log("PFP:", info.pfp);

  return (
    <>
      <div className="overflow-y-hidden">
          <Link href="/me">
        <div className="overflow-y-hidden flex m-2 z-2">
            <Image src={info.pfp || "https://cdn.hackclub.com/01a17348-fd44-7557-9e09-f3e837b2f0ab/Portrait_Placeholder.png"} alt="Profile Picture" width={50} height={50} className="rounded-xl left-3 top-3" />
            <h1 className="text-3xl z-2 m-2 max-sm:text-xs">{info.name}</h1>
        </div>
          </Link>
        <Home_Content />
      </div>
    </>
  )
}

export default function page() {
  return (
    <div className="animate-slide-up">
      <Suspense fallback={<div className="animate-slide-up flex items-center justify-center h-screen text-6xl overflow-y-hidden">Loading Home...</div>}>
        <HomeContent />
      </Suspense>
    </div>
  )
}