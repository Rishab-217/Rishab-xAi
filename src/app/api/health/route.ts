import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectToDatabase from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectToDatabase();
    
    const state = mongoose.connection.readyState;
    const states = {
      0: 'Disconnected',
      1: 'Connected',
      2: 'Connecting',
      3: 'Disconnecting',
    };

    return NextResponse.json({
      status: state === 1 ? 'success' : 'error',
      message: state === 1 ? 'Database is connected successfully! ✅' : 'Database is not connected.',
      readyState: states[state as keyof typeof states],
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    return NextResponse.json({
      status: 'error',
      message: 'Failed to connect to database ❌',
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}
