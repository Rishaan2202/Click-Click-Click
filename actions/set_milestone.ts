'use server'

import { getDatabase } from "@/lib/mongodb";
import { getUserInfo } from "./get_user_info";

export const setMilestone = async (milestoneName: string, description: string) => {
    
    const db = await getDatabase();

    const user = await getUserInfo();

    if (!user) {
        throw new Error("User not found");
    }

    await db.collection('user_data').updateOne(
        { "user_info.identity.id": user.user_info.identity.id },
        { $addToSet: { "data.milestones": { name: milestoneName, description: description } } }
    );

}