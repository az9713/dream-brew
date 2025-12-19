import { NextRequest, NextResponse } from 'next/server';
import { orchestrator } from '@/server/simulation/Orchestrator';

// GET /api/simulation - Get current simulation status
export async function GET() {
  try {
    const status = orchestrator.getStatus();
    return NextResponse.json(status);
  } catch (error) {
    console.error('Error getting simulation status:', error);
    return NextResponse.json(
      { error: 'Failed to get simulation status' },
      { status: 500 }
    );
  }
}

// POST /api/simulation - Start a new simulation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const maxExchanges = body.maxExchanges ?? 3;
    const imagesEnabled = body.imagesEnabled ?? false;

    const status = orchestrator.start(maxExchanges, imagesEnabled);
    return NextResponse.json(status);
  } catch (error) {
    console.error('Error starting simulation:', error);
    return NextResponse.json(
      { error: 'Failed to start simulation' },
      { status: 500 }
    );
  }
}

// DELETE /api/simulation - Reset simulation
export async function DELETE() {
  try {
    orchestrator.reset();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error resetting simulation:', error);
    return NextResponse.json(
      { error: 'Failed to reset simulation' },
      { status: 500 }
    );
  }
}
