import { NextResponse } from 'next/server';
import { orchestrator } from '@/server/simulation/Orchestrator';

// POST /api/simulation/resume - Resume paused simulation
export async function POST() {
  try {
    orchestrator.resume();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error resuming simulation:', error);
    return NextResponse.json(
      { error: 'Failed to resume simulation' },
      { status: 500 }
    );
  }
}
