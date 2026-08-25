"use server"

import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({
        apiKey : process.env.GEMINI_API_KEY
    });

export const AIResponseAction = async (prompt:string)=>{
    

const interaction = await ai.interactions.create({
  model: "gemini-3.7-flash",
  input: prompt,
});
return interaction.output_text || "No response";
}



