import {
  addConversation,
  getConversationHistory,
  clearConversations,
  Conversation,
} from '../db/database';

const DEFAULT_MEMORY_WINDOW = 10;

export interface FormattedConversation {
  speaker: string;
  dialogue: string;
  timestamp: string;
}

export class MemoryService {
  private memoryWindow: number;

  constructor(memoryWindow: number = DEFAULT_MEMORY_WINDOW) {
    this.memoryWindow = memoryWindow;
  }

  /**
   * Store a new conversation exchange
   */
  storeConversation(
    agent1Id: string,
    agent2Id: string,
    speakerId: string,
    dialogue: string
  ): void {
    addConversation(agent1Id, agent2Id, speakerId, dialogue);
  }

  /**
   * Get recent conversation history between two agents
   * Returns in chronological order (oldest first)
   */
  getHistory(agent1Id: string, agent2Id: string): Conversation[] {
    const history = getConversationHistory(agent1Id, agent2Id, this.memoryWindow);
    return history.reverse(); // Convert from DESC to chronological order
  }

  /**
   * Get conversation history formatted as strings for LLM context
   */
  getFormattedHistory(
    agent1Id: string,
    agent2Id: string,
    agentNames: Record<string, string>
  ): string[] {
    const history = this.getHistory(agent1Id, agent2Id);
    return history.map((conv) => {
      const speakerName = agentNames[conv.speaker_id] || conv.speaker_id;
      return `${speakerName}: ${conv.dialogue}`;
    });
  }

  /**
   * Clear all conversation history
   */
  clearAll(): void {
    clearConversations();
  }

  /**
   * Set memory window size
   */
  setMemoryWindow(size: number): void {
    this.memoryWindow = size;
  }
}

// Singleton instance
export const memoryService = new MemoryService();
