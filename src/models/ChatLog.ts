import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
    role: { type: String, required: true }, // 'user' or 'assistant'
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

const ChatLogSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true,
    },
    title: {
        type: String,
        default: "New Chat"
    },
    messages: [MessageSchema],
    mode: {
        type: String,
    },
    language: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    }
});

// Export with a new model name to force a fresh schema registration in Mongoose
const ChatLog = mongoose.models.ChatSession || mongoose.model("ChatSession", ChatLogSchema, "chatlogs");

export default ChatLog;
