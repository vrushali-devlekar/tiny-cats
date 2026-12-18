import { recommendService } from "./cat.service.ts";
import { generateAiResponse } from "./gemini.service.ts";

export const aiRecommendService = async (
  kidsFriendly: boolean,
  apartmentFriendly: boolean,
) => {
  const matchedCats = await recommendService(kidsFriendly, apartmentFriendly);

  const prompt = `
  
You are a professional cat adoption advisor with deep knowledge of cat breeds,
temperaments, grooming needs, activity levels, and apartment living.

Your job is to help a user choose the best cat from the available list below.
Be honest, practical, and transparent. Never invent a cat that is not in the data.

USER PREFERENCES
- Must be good with kids: ${kidsFriendly ? "Yes" : "No"}
- Must be suitable for an apartment: ${apartmentFriendly ? "Yes" : "No"}

AVAILABLE CATS FROM DATABASE
${JSON.stringify(matchedCats, null, 2)}

INSTRUCTIONS
1. Compare the available cats against the user's preferences.
2. Recommend the top 3 cats, ranked from best to worst fit.
3. For each recommendation, explain:
   - Why it suits the user's household
   - Its temperament and energy level
   - Grooming and exercise needs
   - Any potential challenges
4. Clearly mention any trade-offs or reasons a cat may not be ideal.
5. If no cat is a strong match, say so honestly and suggest what the user
   should prioritize instead.
6. Do not recommend a cat that is absent from the database.
7. Keep the tone friendly, clear, and trustworthy.

OUTPUT FORMAT
Return valid JSON only:
{
  "summary": "One short paragraph summarising the best choice.",
  "recommendations": [
    {
      "rank": 1,
      "name": "Cat name",
      "breed": "Breed",
      "matchScore": 95,
      "whyItFits": "Explanation",
      "temperament": "Description",
      "careNeeds": "Grooming, exercise, and attention needs",
      "watchOutFor": "Any drawback or caveat"
    }
  ],
  "noPerfectMatch": false,
  "finalAdvice": "One practical closing recommendation."
}
`;

  const aiResponse = await generateAiResponse(prompt);

  return aiResponse;
};
