import OpenAI from 'openai';

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

// Initialize OpenAI client
// Note: dangerouslyAllowBrowser: true is required for client-side usage,
// but in a production app, this should be backend-proxied to protect the key.
const openai = new OpenAI({
    apiKey: API_KEY,
    dangerouslyAllowBrowser: true
});

export const optimizeListing = async (data) => {
    if (!API_KEY) {
        throw new Error("Missing OpenAI API Key. Please set VITE_OPENAI_API_KEY in .env file.");
    }

    const { description, bedrooms, bathrooms, sqft, location, price } = data;

    let prompt = `Rewrite the following property description to be compelling, consistent, emotional, and SEO-optimized for a real estate listing.\n\n`;

    if (location) prompt += `Location: ${location}\n`;
    if (bedrooms) prompt += `Bedrooms: ${bedrooms}\n`;
    if (bathrooms) prompt += `Bathrooms: ${bathrooms}\n`;
    if (sqft) prompt += `Square Footage: ${sqft}\n`;
    if (price) prompt += `Price: ${price}\n`;

    prompt += `\nOriginal Description:\n"${description}"\n\n`;

    prompt += `Instructions:
1. Start with an emotional hook about the lifestyle.
2. Use sensory language (what buyers see, feel, experience).
3. Highlight unique features naturally.
4. Include SEO keywords for the location (if provided).
5. Create urgency.
6. End with a call-to-action.
7. Keep it between 150-250 words.
8. Format as a clean paragraph or two. Do not use markdown bolding too aggressively.`;

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o", // or gpt-3.5-turbo if 4o is not available/too expensive, but 4o is best for creative writing
            messages: [
                {
                    role: "system",
                    content: "You are an expert Real Estate Copywriter known for converting leads with emotional, high-impact property descriptions."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 500,
        });

        return response.choices[0].message.content;
    } catch (error) {
        console.error("Error optimizing listing:", error);
        throw error;
    }
};
