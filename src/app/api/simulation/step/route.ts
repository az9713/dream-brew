import { NextResponse } from 'next/server';
import { orchestrator } from '@/server/simulation/Orchestrator';

// POST /api/simulation/step - Execute one turn
export async function POST() {
  try {
    const result = await orchestrator.step();

    if (!result) {
      const status = orchestrator.getStatus();
      return NextResponse.json({
        complete: true,
        status,
      });
    }

    return NextResponse.json({
      complete: false,
      exchange: result,
    });
  } catch (error) {
    console.error('Error executing simulation step:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to execute step' },
      { status: 500 }
    );
  }
}
