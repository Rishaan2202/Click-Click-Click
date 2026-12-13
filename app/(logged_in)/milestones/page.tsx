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
            {milestones.map((milestone, index) => (
                <div key={index} className="flex w-[60vw] justify-between m-2 p-2 bg-[var(--muted-teal)] rounded-xl">
                    <div className='flex w-[20vw] justify-between items-center'>
                        <span className='text-xl font-bold'>{milestone.name}</span>
                    </div>
                    <div className='flex w-[20vw] justify-between items-center'>
                        <span className='text-xl font-bold'>{milestone.description}</span>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Milestones
