import {
  addInnerThought,
  getRecentThoughts,
  clearInnerThoughts,
  InnerThought,
} from '../db/database';

const DEFAULT_THOUGHT_WINDOW = 5;

export interface ThoughtEntry {
  thought: string;
  imageUrl: string | null;
  turnNumber: number;
  timestamp: string;
}

export class MentalMemoryService {
  private thoughtWindow: number;

  constructor(thoughtWindow: number = DEFAULT_THOUGHT_WINDOW) {
    this.thoughtWindow = thoughtWindow;
  }

  /**
   * Store a new inner thought for an agent
   */
  storeThought(
    agentId: string,
    thought: string,
    turnNumber: number,
    imageUrl?: string
  ): void {
    addInnerThought(agentId, thought, turnNumber, imageUrl);
  }

  /**
   * Get recent thoughts for an agent
   * Returns in chronological order (oldest first)
   */
  getRecentThoughts(agentId: string): InnerThought[] {
    const thoughts = getRecentThoughts(agentId, this.thoughtWindow);
    return thoughts.reverse(); // Convert from DESC to chronological order
  }

  /**
   * Get thoughts formatted as strings for LLM context
   */
  getFormattedThoughts(agentId: string): string[] {
    const thoughts = this.getRecentThoughts(agentId);
    return thoughts.map((t) => t.thought);
  }

  /**
   * Get thoughts with their associated images (if any)
   */
  getThoughtsWithImages(agentId: string): ThoughtEntry[] {
    const thoughts = this.getRecentThoughts(agentId);
    return thoughts.map((t) => ({
      thought: t.thought,
      imageUrl: t.image_url,
      turnNumber: t.turn_number,
      timestamp: t.timestamp,
    }));
  }

  /**
   * Clear all inner thoughts
   */
  clearAll(): void {
    clearInnerThoughts();
  }

  /**
   * Set thought window size
   */
  setThoughtWindow(size: number): void {
    this.thoughtWindow = size;
  }
}

// Singleton instance
export const mentalMemoryService = new MentalMemoryService();
