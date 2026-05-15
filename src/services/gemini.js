import { GoogleGenerativeAI } from "@google/generative-ai";

// Secure way to handle API key in Vite
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY; 

if (!API_KEY) {
  console.error("VITE_GEMINI_API_KEY is missing! Make sure to add it to your .env file.");
}

const genAI = new GoogleGenerativeAI(API_KEY || "");

export const generateCoverLetter = async (data) => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please check your .env file.");
  }

  // List of models to try in order of preference
  const modelsToTry = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-1.5-flash-8b"];
  let lastError = null;

  for (const modelName of modelsToTry) {
    try {
      console.log(`Attempting generation with ${modelName}...`);
      const model = genAI.getGenerativeModel({ model: modelName });
      
      const prompt = `
        Write a professional, compelling cover letter based on the following details:
        
        - Candidate Name: ${data.name}
        - Target Role: ${data.role}
        - Target Company: ${data.company}
        - Key Skills: ${data.skills}
        - Experience Details/Job Description: ${data.details || 'N/A'}
        
        Guidelines:
        1. Use a professional and enthusiastic tone.
        2. Highlight how the skills match the role.
        3. Keep it concise (around 250-350 words).
        4. Format it clearly with placeholders for date and contact info if not provided.
        5. Do not include any meta-commentary, just the letter.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      lastError = error;
      console.warn(`${modelName} failed:`, error.message);
      
      // If it's not a quota error, don't bother trying other models (likely a key or prompt issue)
      if (!error.message?.includes("quota") && !error.message?.includes("429")) {
        break;
      }
      // If it is a quota error, the loop will continue to the next model
    }
  }

  // If we reach here, all attempts failed
  console.error("All Gemini models failed:", lastError);
  
  if (lastError.message?.includes("API key not valid") || lastError.message?.includes("API_KEY_INVALID")) {
    throw new Error("Invalid API Key. Please check your .env file and ensure VITE_GEMINI_API_KEY is correct.");
  }
  
  if (lastError.message?.includes("quota") || lastError.message?.includes("429")) {
    throw new Error("API quota exceeded on all available models. Please wait a minute and try again.");
  }

  throw new Error(lastError.message || "Failed to generate cover letter. Please try again.");
};
