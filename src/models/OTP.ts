import mongoose from "mongoose";

const OTPSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        index: true,
    },
    otp: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 600, // Document automatically expires after 10 minutes (600 seconds)
    },
});

const OTP = mongoose.models.OTP || mongoose.model("OTP", OTPSchema);
export default OTP;
