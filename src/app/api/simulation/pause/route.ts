import { NextResponse } from 'next/server';
import { orchestrator } from '@/server/simulation/Orchestrator';

// POST /api/simulation/pause - Pause simulation
export async function POST() {
  try {
    orchestrator.pause();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error pausing simulation:', error);
    return NextResponse.json(
      { error: 'Failed to pause simulation' },
      { status: 500 }
    );
  }
}
