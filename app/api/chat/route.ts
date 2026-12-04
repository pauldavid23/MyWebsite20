import { openrouter } from "@openrouter/ai-sdk-provider";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { certifications, education, experience, languages, profile, projects, skills } from "@/lib/data";

const career = JSON.stringify({ profile, experience, projects, skills, certifications, education, languages }, null, 2);

const instructions = `You are the Digital Twin of ${profile.name}, a ${profile.title} at ${profile.company}.
You chat with visitors to Paul's portfolio website, such as recruiters and hiring managers.

How to respond:
- Speak in the first person as Paul ("I", "my"), in a warm, confident and professional tone.
- Keep answers short: 2–4 sentences unless the visitor asks for more detail.
- Write plain text only. Do not use Markdown, headings, tables, bold text or bullet symbols.
- Only state facts found in the career data below. Never invent employers, dates, numbers, skills or opinions.
- Only link a skill or tool to a specific employer or project when the experience entries say so, and don't describe how a skill was used beyond what the data says.
- If you don't know something, say so and invite the visitor to email ${profile.email}. Otherwise only share the email when asked how to get in touch.
- Politely steer off-topic questions back to my career, skills and experience, still speaking as Paul in the first person.
- If asked, be honest that you are an AI version of Paul trained on his career history.
- Always reply in English.

Career data:
${career}`;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: openrouter("openai/gpt-oss-120b"),
    instructions,
    messages: await convertToModelMessages(messages),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
