"use server";

import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function analyzePrescriptionImage(base64Image: string) {
  const prompt = `You are a medical assistant. Read this prescription image. 
  Extract the medicines and return ONLY a JSON array of objects with "name" and "dosage" keys.
  Example: [{"name": "Paracetamol", "dosage": "500mg"}]`;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.2-90b-vision-preview", // Groq Vision model
      messages:[
        {
          role: "user",
          content:[
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: base64Image } },
          ],
        },
      ],
      temperature: 0.1,
      response_format: { type: "json_object" },
    });

    const result = response.choices[0]?.message?.content;
    return result ? JSON.parse(result) : null;
  } catch (error) {
    console.error("Groq AI Error:", error);
    throw new Error("Failed to analyze image");
  }
}