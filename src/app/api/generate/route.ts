import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://api.deepseek.com/v1",
  });

  const { orgName, volunteerRoles, timeCommitment, skillsRequired, outreachChannels } = await req.json();

  const prompt = `You are a volunteer management and nonprofit engagement expert. Design a comprehensive volunteer recruitment campaign based on the following:

Organization: ${orgName || "N/A"}
Volunteer Roles Needed: ${volunteerRoles || "N/A"}
Time Commitment: ${timeCommitment || "N/A"}
Skills Required: ${skillsRequired || "N/A"}
Outreach Channels: ${outreachChannels || "N/A"}

Create a complete volunteer recruitment campaign including:
1. Campaign Branding & Tagline
2. Target Volunteer Profile(s)
3. Recruitment Message & Value Proposition (why volunteer here)
4. Outreach Strategy by Channel (social media, community partners, events, etc.)
5. Volunteer Application Process
6. Screening & Onboarding Plan
7. Volunteer Role Descriptions (detailed, for each role)
8. Volunteer Benefits & Recognition Program
9. Recruitment Timeline & Milestones
10. Metrics & Success Indicators

Be specific, inspiring, and actionable. Use persuasive nonprofit communications tone.`;

  const completion = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 2000,
    temperature: 0.7,
  });

  return NextResponse.json({ result: completion.choices[0].message.content });
}
