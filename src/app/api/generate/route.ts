import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { brandName, productDescription, mainConversionGoal } = await req.json();
    if (!brandName?.trim()) {
      return NextResponse.json({ error: "Brand name is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are a creative copywriter who turns error pages into brand moments. Your 404 pages are witty, helpful, and always drive users toward a next step.`,
        },
        {
          role: "user",
          content: `Create a memorable, on-brand 404 error page:

**Brand Name:** ${brandName}
**Product/Service Description:** ${productDescription || "Not specified"}
**Main Conversion Goal:** ${mainConversionGoal || "Sign up / Get started"}

Provide:

## 🧩 404 Page Copy
- **Headline:** Witty, on-brand headline (not "Page Not Found")
- **Subheadline:** Friendly explanation in brand voice
- **CTA Button:** Primary next-step button
- **Secondary link:** "Go back" or "Browse all [category]" option

## 🎨 Illustration Direction
Describe the visual concept — illustration style, mood, what the image should depict (e.g., "Lost astronaut in space", "Confused dog at a computer").

## 🔍 "You Might Have Been Looking For" Section
3-5 suggested links/pages based on common user journeys for this type of product.

## 🗺️ Navigation Options
3 navigation link suggestions to help users find what they need.

## 💡 Brand Personality Notes
Brief notes on how the 404 page should feel (tone, visual style, animation if any).

Make it witty and memorable — not generic. The best 404 pages make users smile and keep them on the site.`,
        },
      ],
      max_tokens: 1200,
      temperature: 0.8,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed." }, { status: 500 });
  }
}
