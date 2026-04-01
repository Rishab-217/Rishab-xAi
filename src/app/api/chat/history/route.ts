import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import ChatLog from "@/models/ChatLog";

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
    try {
        await connectToDatabase();
        
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get('userId');
        
        console.log("Fetching history for userId:", userId);

        if (!userId) {
            return NextResponse.json({ history: [] });
        }

        // Fetch last 20 chat sessions for this user, sorted by mostly recently updated first
        const history = await ChatLog.find({ userId })
            .sort({ updatedAt: -1, createdAt: -1 })
            .limit(20)
            .lean();

        return NextResponse.json({ history });
    } catch (error: any) {
        console.error("History Fetch Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch history" },
            { status: 500 }
        );
    }
}
