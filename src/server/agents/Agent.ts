import { generateDialogue, DialogueContext, DialogueResponse } from '../services/GeminiService';
import { generateMentalImage, isImageGenerationEnabled } from '../services/ImagenService';
import { memoryService } from '../services/MemoryService';
import { mentalMemoryService } from '../services/MentalMemoryService';

export interface AgentConfig {
  id: string;
  name: string;
  role: string;
  location: string;
  canTalkTo: string[];
}

export interface TurnResult {
  agentId: string;
  agentName: string;
  dialogue: string;
  innerMonologue: string;
  imageUrl?: string;
}

export class Agent {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly location: string;
  readonly canTalkTo: string[];

  constructor(config: AgentConfig) {
    this.id = config.id;
    this.name = config.name;
    this.role = config.role;
    this.location = config.location;
    this.canTalkTo = config.canTalkTo;
  }

  /**
   * Check if this agent can communicate with another agent
   */
  canCommunicateWith(agentId: string): boolean {
    return this.canTalkTo.includes(agentId);
  }

  /**
   * Generate a response in conversation with another agent
   */
  async generateResponse(
    partnerId: string,
    partnerName: string,
    agentNames: Record<string, string>,
    turnNumber: number,
    generateImage: boolean = false
  ): Promise<TurnResult> {
    if (!this.canCommunicateWith(partnerId)) {
      throw new Error(`${this.name} cannot communicate with ${partnerName}`);
    }

    // Get conversation history
    const conversationHistory = memoryService.getFormattedHistory(
      this.id,
      partnerId,
      agentNames
    );

    // Get recent inner thoughts
    const recentThoughts = mentalMemoryService.getFormattedThoughts(this.id);

    // Build context for LLM
    const context: DialogueContext = {
      agentName: this.name,
      agentRole: this.role,
      agentLocation: this.location,
      partnerName: partnerName,
      conversationHistory,
      recentThoughts,
    };

    // Generate dialogue and inner monologue
    const response: DialogueResponse = await generateDialogue(context);

    // Store conversation
    memoryService.storeConversation(this.id, partnerId, this.id, response.dialogue);

    // Generate mental image if enabled
    let imageUrl: string | undefined;
    if (generateImage && isImageGenerationEnabled()) {
      const imageResult = await generateMentalImage(this.name, response.innerMonologue);
      if (imageResult.success) {
        imageUrl = imageResult.imageUrl;
      }
    }

    // Store inner thought
    mentalMemoryService.storeThought(this.id, response.innerMonologue, turnNumber, imageUrl);

    return {
      agentId: this.id,
      agentName: this.name,
      dialogue: response.dialogue,
      innerMonologue: response.innerMonologue,
      imageUrl,
    };
  }
}
