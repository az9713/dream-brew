import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GOOGLE_AI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export interface ImageGenerationResult {
  success: boolean;
  imageUrl?: string;
  error?: string;
}

export async function generateMentalImage(
  agentName: string,
  innerThought: string
): Promise<ImageGenerationResult> {
  if (!ai) {
    return {
      success: false,
      error: 'Image generation not configured. Set GOOGLE_AI_API_KEY environment variable.',
    };
  }

  try {
    const imagePrompt = buildImagePrompt(agentName, innerThought);

    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: imagePrompt,
      config: {
        numberOfImages: 1,
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const generatedImage = response.generatedImages[0];
      if (generatedImage.image?.imageBytes) {
        const base64 = generatedImage.image.imageBytes;
        return {
          success: true,
          imageUrl: `data:image/png;base64,${base64}`,
        };
      }
    }

    return {
      success: false,
      error: 'No image generated in response',
    };
  } catch (error) {
    console.error('Image generation error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

function buildImagePrompt(agentName: string, innerThought: string): string {
  return `Create a dreamlike, atmospheric illustration representing this inner thought: "${innerThought}"

Style: Soft, ethereal, slightly surreal digital art. Moody lighting with warm or cool tones depending on the emotion. First-person perspective or symbolic representation.

The image should capture the emotional essence of what ${agentName} is feeling, like visualizing a daydream or fleeting thought.`;
}

export function isImageGenerationEnabled(): boolean {
  // Only check if API key exists - the UI checkbox controls whether to generate images
  return Boolean(apiKey);
}
