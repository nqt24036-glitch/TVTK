
import { GoogleGenAI } from "@google/genai";

export async function generateBackstory(characterName: string): Promise<string> {
    if (!process.env.API_KEY) {
        console.error("API_KEY is not set.");
        return "API key not configured. Please check your environment variables.";
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Tạo một cốt truyện nền ngắn gọn, hùng tráng (khoảng 3-4 câu) cho một nhân vật tu tiên tên là "${characterName}" trong một thế giới tiên hiệp kỳ ảo. Hãy tập trung vào nguồn gốc, định mệnh, hoặc một sự kiện đặc biệt đã đưa họ vào con đường tu luyện.`,
        });
        
        return response.text;

    } catch (error) {
        console.error("Error generating backstory with Gemini:", error);
        return "Không thể tạo cốt truyện vào lúc này. Vui lòng thử lại sau.";
    }
}
