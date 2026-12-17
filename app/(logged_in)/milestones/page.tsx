import { getMilestones } from "./get_milestones"
import { Suspense } from "react";
import Link from "next/link";

const MilestonesContent = async () => {

    const milestones: { name: string; description: string }[] = await getMilestones()

    console.log("Milestones retrieved:", milestones)

    return (
        <div>

            <Link href="/home" className='transition-transform duration-200 ease-in-out bg-[var(--twilight-indigo)] hover:scale-[1.1] w-fit text-[var(--eggshell)] fixed right-2 top-2 hover:cursor-pointer font-bold py-2 px-4 rounded m-2'>Back to Home</Link>

            <div className='grid grid-cols-3 gap-4 m-4 p-4'>
                {milestones.map((milestone, index) => (
                    <div key={index} className="flex flex-col gap-2 w-[30vw] justify-between m-2 p-2 bg-[var(--muted-teal)] rounded-xl">
                        <div className='flex justify-center m-2 p-2 items-center'>
                            <span className='text-3xl font-bold'>{milestone.name}</span>
                        </div>
                        <div className='flex items-center m-2 p-2 justify-center items-center'>
                            <span className='text-xl font-bold'>{milestone.description}</span>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}

const Milestones = async () => {

    return (
        <>
            <h1 className='text-5xl m-4'>
                Milestones
            </h1>
            <Suspense fallback={<div>Loading...</div>}>
                <MilestonesContent />
            </Suspense>
        </>
    )
}


export default Milestones