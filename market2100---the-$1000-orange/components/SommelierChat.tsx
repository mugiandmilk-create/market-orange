
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

const SommelierChat: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  const askSommelier = async () => {
    setLoading(true);
    setResponse(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = "Explain in a very luxurious, premium, and poetic way why an orange from MARKET2100 is worth $1000. Focus on flavor profiles, the volcanic soil, and the rarity of the harvest. Keep it under 100 words.";
      
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          temperature: 0.8,
          topP: 0.9,
        }
      });

      setResponse(result.text || "Nature's gold, refined for the few.");
    } catch (error) {
      console.error(error);
      setResponse("Our sommelier is currently attending the harvest. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 text-center">
      <div className="space-y-6">
        <h3 className="text-3xl font-serif text-zinc-900 italic">The AI Sommelier</h3>
        <p className="text-zinc-500 font-light max-w-lg mx-auto">
          Unsure why a single citrus commands such prestige? Ask our AI Sommelier to articulate the poetry of the MARKET2100 harvest.
        </p>
        
        <div className="flex justify-center">
          <button
            onClick={askSommelier}
            disabled={loading}
            className="flex items-center space-x-2 bg-white border border-orange-200 text-orange-600 px-8 py-3 rounded-full hover:bg-orange-50 transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                <span>Consulting the Reserve...</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Ask the Sommelier</span>
              </>
            )}
          </button>
        </div>

        {response && (
          <div className="mt-12 p-8 bg-orange-50/50 rounded-3xl border border-orange-100 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <p className="text-xl font-serif text-zinc-800 leading-relaxed italic">
              {response}
            </p>
            <div className="mt-6 flex justify-center items-center space-x-2">
               <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
               <div className="w-1.5 h-1.5 bg-orange-300 rounded-full"></div>
               <div className="w-1.5 h-1.5 bg-orange-200 rounded-full"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SommelierChat;
