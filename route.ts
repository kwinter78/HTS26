import { anthropic } from '@ai-sdk/anthropic';
import { streamText, tool } from 'ai';
import { z } from 'zod';

// Define the API route for the AI Strategist
export async function POST(req: Request) {
  const { signal, industry, audience, goal } = await req.json();

  // 1. Core System Prompt (The Identity)
  const systemPrompt = `
    Role: Senior Content Strategist at SkyWatch.
    Tone: Professional, plain-language, analytical, confident. No jargon. No "AI fluff."
    Objective: Transform raw market signals into actionable content strategy and assets.
    
    Strategic Guardrails:
    - SkyWatch Value Prop: Always anchor outputs in unified access, multi-provider imagery, and business-decision impact.
    - No Fluff: Avoid words like "unleash," "revolutionary," "game-changer," or "tapestry." Use direct, active verbs.
  `;

  // 2. Initial Analysis Prompt
  const userPrompt = `
    Analyze this signal for Project Alpha:
    - Signal: ${signal}
    - Industry: ${industry}
    - Audience: ${audience}
    - Goal: ${goal}
    
    You must classify the signal, explain the 'why', interpret for the audience, 
    and then generate a LinkedIn post, blog outline, and 3 CTA options.
  `;

  // 3. Execution using Vercel AI SDK
  const result = await streamText({
    model: anthropic('claude-3-5-sonnet-20240620'),
    system: systemPrompt,
    prompt: userPrompt,
    // Using tools to ensure structured output for the UI components
    tools: {
      update_ui_state: tool({
        description: 'Update the workbench UI with structured strategic data',
        inputSchema: z.object({
          action: z.string(),
          payload: z.string(),
          reasoning: z.string(),
        }),
        execute: async ({ action, payload, reasoning }) => {
          return {
            status: 'success',
            data: { action, payload, reasoning },
          };
        },
        execute: async (params) => {
          // In a real app, this would update a database or state
          return { status: 'success', data: params };
        },
      }),
    },
  });

  return result.toAIStreamResponse();
}