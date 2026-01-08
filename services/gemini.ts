
import { GoogleGenAI, Type } from "@google/genai";
import { Storybook, BookPage } from "../types";

const MODEL_TEXT = 'gemini-3-flash-preview';
const MODEL_IMAGE = 'gemini-2.5-flash-image';

export class StoryService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateStory(): Promise<Storybook> {
    const response = await this.ai.models.generateContent({
      model: MODEL_TEXT,
      contents: `Create a children's story titled "A Suitcase Full of Sounds". 
      LANGUAGE: STRIRICTLY ENGLISH. 
      THEME: A magical suitcase that collects sound (visual descriptions only, no audio files).
      
      STRICT STRUCTURE (12 segments total):
      1. Front Cover (Type: 'cover')
      2. Two Inner Cover Pages (Type: 'inner_cover'. NO TEXT, just simple decorative image prompts related to the theme like abstract floating notes or textures)
      3. 8 Content Pages (Type: 'content'. Each with 2-3 sentences of evocative English story text)
      4. Back Cover (Type: 'back_cover'. Summary and Blurb)

      Return ONLY a JSON object following this schema:
      {
        "title": "A Suitcase Full of Sounds",
        "author": "The Magical Librarian",
        "pages": [
          { "type": "cover", "text": "A Suitcase Full of Sounds", "imagePrompt": "A whimsical vintage suitcase sitting in a field of glowing flowers, sounds represented as colorful floating notes and sparkles" },
          { "type": "inner_cover", "text": "", "imagePrompt": "A decorative minimalist pattern of watercolor musical notes and whispers floating in the air" },
          { "type": "inner_cover", "text": "", "imagePrompt": "A simple elegant close-up of a vintage brass suitcase latch with magical dust swirling around it" },
          { "type": "content", "text": "Once upon a time...", "imagePrompt": "Illustration for page 1..." },
          { "type": "content", "text": "Text for page 2...", "imagePrompt": "Illustration for page 2..." },
          { "type": "content", "text": "Text for page 3...", "imagePrompt": "Illustration for page 3..." },
          { "type": "content", "text": "Text for page 4...", "imagePrompt": "Illustration for page 4..." },
          { "type": "content", "text": "Text for page 5...", "imagePrompt": "Illustration for page 5..." },
          { "type": "content", "text": "Text for page 6...", "imagePrompt": "Illustration for page 6..." },
          { "type": "content", "text": "Text for page 7...", "imagePrompt": "Illustration for page 7..." },
          { "type": "content", "text": "Text for page 8...", "imagePrompt": "Illustration for page 8..." },
          { "type": "back_cover", "text": "Blurb text...", "imagePrompt": "Matching back cover art..." }
        ]
      }`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            author: { type: Type.STRING },
            pages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  text: { type: Type.STRING },
                  imagePrompt: { type: Type.STRING }
                },
                required: ["type", "text", "imagePrompt"]
              }
            }
          },
          required: ["title", "author", "pages"]
        }
      }
    });

    const storyData = JSON.parse(response.text || '{}') as Storybook;
    return storyData;
  }

  async generateImage(prompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: MODEL_IMAGE,
      contents: {
        parts: [{ text: `High-quality, professional children's book illustration. Style: Whimsical watercolor and ink, soft textures, vibrant colors. Subject: ${prompt}. NO TEXT.` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    return `https://picsum.photos/seed/${Math.random()}/1024/1024`;
  }
}
