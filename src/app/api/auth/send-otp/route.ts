import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import connectToDatabase from '@/lib/mongodb';
import OTP from '@/models/OTP';
import User from '@/models/User';

export async function POST(request: Request) {
  try {
    const { email, type } = await request.json();

    if (!email) {
      return NextResponse.json({ message: 'Email is required' }, { status: 400 });
    }

    await connectToDatabase();

    // If type is signup, check if user already exists
    if (type === 'signup') {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return NextResponse.json({ message: 'User already exists' }, { status: 400 });
      }
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store in DB with TTL (10 mins)
    await OTP.findOneAndUpdate(
      { email },
      { otp, createdAt: new Date() },
      { upsert: true, new: true }
    );

    // Send via Nodemailer
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"RehabX Support" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: type === 'signup' ? 'Verify your RehabX Account' : 'RehabX Password Reset Request',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1e3a8a;">
          <h2 style="color: #1e3a8a;">RehabX AI Assistant</h2>
          <p>Hello,</p>
          <p>Your One-Time Password (OTP) for ${type === 'signup' ? 'account verification' : 'password reset'} is:</p>
          <div style="background: #f0f7ff; padding: 20px; text-align: center; border-radius: 10px; margin: 20px 0;">
            <h1 style="font-size: 32px; letter-spacing: 5px; margin: 0; color: #2563eb;">${otp}</h1>
          </div>
          <p>This code will expire in 10 minutes.</p>
          <p>If you didn't request this, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <p style="font-size: 12px; color: #6b7280;">RehabX AI • India's First Physiotherapy Advisor</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'OTP sent successfully' });
  } catch (error: any) {
    console.error('OTP Send Error:', error);
    return NextResponse.json({ message: error.message || 'Failed to send OTP' }, { status: 500 });
  }
}
