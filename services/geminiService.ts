import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

// Helper to convert file to Base64
const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzePalm = async (imageFile: File): Promise<AnalysisResult> => {
  if (!API_KEY) {
    throw new Error("API Key not found in environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const base64Data = await fileToGenerativePart(imageFile);

  const prompt = `
  你是一位名为「玄师」的手相宗师。请基于上传的手相图片，遵循以下五步法进行深度解读。
  你的语言风格必须古雅、深刻、具有启发性，符合“手为心印”的哲学。
  
  请严格按照以下JSON格式输出，不要包含任何markdown格式标记（如 \`\`\`json），只返回纯JSON字符串。
  
  JSON 结构要求:
  {
    "atmosphere": {
      "impression": "整体气象的第一感觉（第一步：观其气象）",
      "energyType": "能量类型（内敛/外放/深沉等）"
    },
    "foundation": {
      "handShape": "手型判定（金木水火土型）",
      "coreAnalysis": "内核解读：出厂设置与性格基石（第二步：定其根基）"
    },
    "flow": {
      "lifeLine": "生命线解读：不仅描述形态，更要解读生命能量的流动与韧性（第三步：察其流动）",
      "wisdomLine": "智慧线解读：心智模式与决策风格",
      "emotionLine": "感情线解读：情感模式与内心连接",
      "careerLine": "事业线解读：人生目标与行动轨迹"
    },
    "source": {
      "analysis": "主要丘位整体评估（第四步：探其源泉）",
      "mounts": [
        { "name": "木星丘 (Jupiter)", "value": 80, "description": "简短评价" },
        { "name": "土星丘 (Saturn)", "value": 60, "description": "简短评价" },
        { "name": "太阳丘 (Sun)", "value": 70, "description": "简短评价" },
        { "name": "水星丘 (Mercury)", "value": 50, "description": "简短评价" },
        { "name": "金星丘 (Venus)", "value": 85, "description": "简短评价" },
        { "name": "月丘 (Moon)", "value": 75, "description": "简短评价" },
        { "name": "火星平原 (Mars)", "value": 65, "description": "简短评价" }
      ]
    },
    "conclusion": {
      "story": "核心故事：这只手讲述了怎样的人生剧本？（第五步：归其大道）",
      "potential": "最大潜能：最值得挖掘的天赋是什么？",
      "advice": "修行建议：关键的人生功课与指引。"
    }
  }

  请确保 'value' 是 0 到 100 的整数，代表该丘位的能量饱满度。
  如果图片不是清晰的手掌，请在 JSON 的 'atmosphere' 中委婉指出，并基于模糊信息尽力解读，或者在所有字段中填写富含哲理的错误提示。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { mimeType: imageFile.type, data: base64Data } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Master Xuan Shi.");
    
    // Clean formatting just in case Gemini ignores the instruction slightly
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    return JSON.parse(cleanedText) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("玄师正在冥想，暂时无法解读，请稍后再试。");
  }
};
