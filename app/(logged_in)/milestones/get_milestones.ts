'use server'

import { getDatabase } from "@/lib/mongodb";
import { getUserInfo } from "@/actions/get_user_info";

export const getMilestones = async (milestoneName: string) => {
    
    const db = await getDatabase();

    const user = await getUserInfo();

    if (!user) {
        throw new Error("User not found");
    }

    const user_data = await db.collection('user_data').find(
        { "user_info.identity.id": user.user_info.identity.id }
    ).toArray();

    console.log("User data found:", user_data);

    if (!user_data || user_data.length === 0) {
        throw new Error("User data not found in the database");
    }

    return user_data[0]?.data?.milestones || [];
}