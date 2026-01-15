
import { GoogleGenAI, Type } from "@google/genai";
import { ReportResult } from "../types";

export const fetchSkiReport = async (userAddress: string, userCoords?: { lat: number, lng: number }): Promise<ReportResult> => {
  // Create a new GoogleGenAI instance right before the call as recommended
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Find the latest snow reports, adult lift ticket prices (single day window price or online range), 
    and current traffic conditions from "${userAddress}" to the following ski resorts near Denver:
    1. Echo Mountain
    2. Loveland Ski Area
    3. Arapahoe Basin
    4. Keystone Resort
    5. Winter Park Resort
    6. Eldora Mountain Resort
    
    For each resort, provide:
    - Base snow depth (inches)
    - 24-hour new snow (inches)
    - Estimated travel time and distance from the user address
    - Current adult daily lift ticket price
    - Traffic summary for the route (e.g., "Clear", "Heavy delays on I-70 West", "Snow packed roads")
    
    Return ONLY a clean JSON object (no markdown formatting) with the following structure:
    {
      "summary": "overall summary",
      "mountains": [
        {
          "id": "resort-id",
          "name": "resort name",
          "distance": "distance",
          "travelTime": "travel time",
          "ticketPrice": "price",
          "trafficStatus": "status",
          "description": "brief desc",
          "websiteUrl": "url",
          "snowReport": {
            "baseDepth": "depth",
            "newSnow24h": "new snow",
            "status": "Open/Closed",
            "lastUpdated": "time"
          }
        }
      ]
    }
  `;

  try {
    // Note: Maps grounding is only supported in Gemini 2.5 series models.
    // We MUST NOT use responseMimeType or responseSchema when using the googleMaps tool.
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }, { googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: userCoords ? {
              latitude: userCoords.lat,
              longitude: userCoords.lng
            } : undefined
          }
        },
      },
    });

    const responseText = response.text || "{}";
    // Extract JSON from potentially markdown-wrapped response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0] : responseText;
    const data = JSON.parse(jsonStr);
    
    const sources: any[] = [];
    
    // Extract grounding sources if available
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks) {
      groundingChunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({ title: chunk.web.title, uri: chunk.web.uri });
        } else if (chunk.maps) {
          sources.push({ title: chunk.maps.title, uri: chunk.maps.uri });
        }
      });
    }

    return {
      summary: data.summary || "No summary available.",
      mountains: data.mountains || [],
      sources: sources
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};
