import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    contact: {
        type: String,
        required: true,
    },
    reason: {
        type: String,
        required: true,
    },
    knowsPhysioAI: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.Lead || mongoose.model("Lead", LeadSchema);
