import { NextRequest, NextResponse } from 'next/server';
import { mentalMemoryService } from '@/server/services/MentalMemoryService';
import { agents } from '@/server/agents';

// GET /api/agents/[id]/memory - Get agent's mental memory
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!agents[id]) {
      return NextResponse.json(
        { error: 'Agent not found' },
        { status: 404 }
      );
    }

    const thoughts = mentalMemoryService.getThoughtsWithImages(id);
    return NextResponse.json({
      agentId: id,
      agentName: agents[id].name,
      thoughts,
    });
  } catch (error) {
    console.error('Error getting agent memory:', error);
    return NextResponse.json(
      { error: 'Failed to get agent memory' },
      { status: 500 }
    );
  }
}
