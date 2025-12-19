import { NextRequest, NextResponse } from 'next/server';
import { orchestrator } from '@/server/simulation/Orchestrator';

// GET /api/settings - Get current settings
export async function GET() {
  try {
    const status = orchestrator.getStatus();
    return NextResponse.json({
      imagesEnabled: status.state.images_enabled,
      maxExchanges: status.state.max_exchanges,
    });
  } catch (error) {
    console.error('Error getting settings:', error);
    return NextResponse.json(
      { error: 'Failed to get settings' },
      { status: 500 }
    );
  }
}

// PUT /api/settings - Update settings
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    orchestrator.updateSettings({
      imagesEnabled: body.imagesEnabled,
      maxExchanges: body.maxExchanges,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating settings:', error);
    return NextResponse.json(
      { error: 'Failed to update settings' },
      { status: 500 }
    );
  }
}
