import { get } from "http"
import { getMilestones } from "./get_milestones"

const Milestones = async () => {

    const milestones: { name: string; description: string }[] = await getMilestones()

    console.log("Milestones retrieved:", milestones)

    return (
        <div>
            <h1 className='text-5xl m-4'>
                Milestones
            </h1>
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

export default Milestones