import { useState } from "react";
import changePfp from "@/actions/change_pfp";
import Link from "next/link";

const InputImage = () => {

  const [realFile, setRealFile] = useState<File | null>(null);

  return (
    <>
      <Link className="absolute bg-[var(--burnt-peach)] right-0 top-0 w-fit m-4 p-2 rounded-xl" href="/home">Back to Home</Link>
      <div className='flex items-center justify-center'>
        <input className='text-center file:mx-auto w-[10vw] h-[10vh] border border-gray-800 text-xs rounded-md mt-2 border-dashed' type="file" accept="image/*" onChange={(e) => {

          const file = e.target.files![0];
          setRealFile(file);

        }} />
        <button className='text-2xl hover:cursor-pointer bg-[var(--burnt-peach)] w-[10vw] h-[10vh] rounded-md m-2 hover:scale-[1.1] transition-transform duration-300 ease-in-out' onClick={() => {
          
          if (!realFile) {
            throw new Error("No file selected.");
          }

          changePfp(realFile).then((result) => {
            if (result.success) {
              console.log("Profile picture updated successfully.");
              window.location.reload();
            } else {
              console.error(result.message);
            }
          });

        }}>
          Update
        </button>
      </div>
    </>
  )
}

export default InputImage
