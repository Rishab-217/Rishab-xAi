import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Lead from "@/models/Lead";

export async function POST(req: NextRequest) {
    try {
        await connectToDatabase();

        const data = await req.json();

        const { firstName, lastName, contact, reason, knowsPhysioAI } = data;

        if (!firstName || !lastName || !contact || !reason || !knowsPhysioAI) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const newLead = await Lead.create({
            firstName,
            lastName,
            contact,
            reason,
            knowsPhysioAI,
        });

        return NextResponse.json({ success: true, lead: newLead }, { status: 201 });
    } catch (error: unknown) {
        const errMsg = error instanceof Error ? error.message : String(error);
        console.error("Failed to save lead:", errMsg, error);
        return NextResponse.json(
            { error: `Failed to save lead: ${errMsg}` },
            { status: 500 }
        );
    }
}
