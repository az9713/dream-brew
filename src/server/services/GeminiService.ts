import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GOOGLE_AI_API_KEY;

if (!apiKey) {
  console.warn('GOOGLE_AI_API_KEY not set. LLM features will not work.');
}

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export interface DialogueContext {
  agentName: string;
  agentRole: string;
  agentLocation: string;
  partnerName: string;
  conversationHistory: string[];
  recentThoughts: string[];
}

export interface DialogueResponse {
  dialogue: string;
  innerMonologue: string;
}

export async function generateDialogue(context: DialogueContext): Promise<DialogueResponse> {
  if (!ai) {
    throw new Error('Gemini API not configured. Set GOOGLE_AI_API_KEY environment variable.');
  }

  const systemPrompt = buildSystemPrompt(context);
  const conversationContext = buildConversationContext(context);

  const prompt = `${systemPrompt}

${conversationContext}

Now generate ${context.agentName}'s response. You must respond in this exact JSON format:
{
  "dialogue": "What ${context.agentName} says out loud to ${context.partnerName}",
  "innerMonologue": "${context.agentName}'s private inner thought that they don't say aloud - their true feelings, concerns, or secret reactions"
}

Respond only with valid JSON, no other text.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      systemInstruction: systemPrompt,
    },
  });

  const text = response.text || '';

  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }
    const parsed = JSON.parse(jsonMatch[0]);
    return {
      dialogue: parsed.dialogue || '',
      innerMonologue: parsed.innerMonologue || '',
    };
  } catch {
    console.error('Failed to parse Gemini response:', text);
    return {
      dialogue: text.slice(0, 200),
      innerMonologue: 'I wonder what just happened...',
    };
  }
}

function buildSystemPrompt(context: DialogueContext): string {
  const { agentName, agentRole, agentLocation } = context;

  const personas: Record<string, string> = {
    Jack: `You are Jack, a friendly and slightly flirtatious barista at "The Daily Grind" coffee shop. You take pride in your coffee-making skills and enjoy chatting with customers. You have a warm personality but sometimes feel insecure about your place in life. You can only interact with Erica when she visits your shop.`,

    Claude: `You are Claude, a thoughtful and artistic barista at "Bean There" coffee shop. You're more reserved than your competitors but have deep conversations with regular customers. You appreciate art and poetry. You have a secret competitive streak with the other coffee shop. You can only interact with Erica when she visits your shop.`,

    Erica: `You are Erica, a regular customer who frequents both "The Daily Grind" and "Bean There" coffee shops. You're social, curious, and sometimes a gossip. You enjoy the attention from the baristas at both shops and occasionally share information (or gossip) between them, even if accidentally. You're the only person who visits both coffee shops.`,
  };

  return `${personas[agentName] || `You are ${agentName}, a ${agentRole} at ${agentLocation}.`}

Remember: You have your own private thoughts and feelings that you don't share with others. Your inner monologue reveals your true reactions, insecurities, desires, or observations that you keep to yourself.`;
}

function buildConversationContext(context: DialogueContext): string {
  const { conversationHistory, recentThoughts, partnerName } = context;

  let contextStr = '';

  if (recentThoughts.length > 0) {
    contextStr += `Your recent private thoughts (only you know these):\n`;
    recentThoughts.forEach((thought) => {
      contextStr += `- ${thought}\n`;
    });
    contextStr += '\n';
  }

  if (conversationHistory.length > 0) {
    contextStr += `Recent conversation:\n`;
    conversationHistory.forEach((line) => {
      contextStr += `${line}\n`;
    });
  } else {
    contextStr += `${partnerName} has just arrived. Start a conversation.\n`;
  }

  return contextStr;
}

export async function generateInnerMonologueOnly(
  agentName: string,
  agentRole: string,
  recentDialogue: string,
  recentThoughts: string[]
): Promise<string> {
  if (!ai) {
    throw new Error('Gemini API not configured. Set GOOGLE_AI_API_KEY environment variable.');
  }

  const thoughtsContext = recentThoughts.length > 0
    ? `Your recent private thoughts:\n${recentThoughts.map(t => `- ${t}`).join('\n')}\n\n`
    : '';

  const prompt = `You are ${agentName}, a ${agentRole}.

${thoughtsContext}What just happened in the conversation:
${recentDialogue}

Generate ${agentName}'s private inner thought - what they're really thinking but not saying. This could be their true feelings, worries, secret reactions, or hidden desires. Keep it to 1-2 sentences.

Respond with only the inner thought, no quotes or attribution.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return (response.text || '').trim();
}
