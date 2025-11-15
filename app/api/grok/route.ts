import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const prompt = `
Generate one sentence conveying the same meaning in the following languages:

English
Hindi
Hinglish (Hindi written in English script, casual tone)
Urdu
Punjabi
Bengali
Tamil
Telugu
Gujarati
Marathi
Bhojpuri
Kashmiri

Return the result as a single JSON object with each language as a key and the translated sentence as the value. Example format:

{
  "English": "I am Abu Khan.",
  "Hindi": "मैं अबू खान हूँ।",
  "Hinglish": "Main Abu Khan hoon.",
  "Urdu": "میں ابو خان ہوں۔",
  "Punjabi": "ਮੈਂ ਅਬੂ ਖਾਨ ਹਾਂ।",
  "Bengali": "আমি আবু খান।",
  "Tamil": "நான் அபு கான்.",
  "Telugu": "నేను అబూ ఖాన్‌ని.",
  "Gujarati": "હું અબુ ખાન છું.",
  "Marathi": "मी अबू खान आहे.",
  "Bhojpuri": "हम अबू खान बानी.",
  "Kashmiri": "بے ابو خان چھس۔"
}

All translations must:
- Convey the same meaning
- Be grammatically correct
- Sound natural and conversational in each language
- DOnt write anything outside the Object
`;

export async function POST(req: NextRequest) {
  revalidatePath("/");
  try {
    const { sentence } = await req.json();
    console.log(sentence);

    const messages: any[] = [
      {
        role: "system",
        content: prompt,
      },
    ];

    const userSentence = {
      role: "user",
      content: sentence,
    };

    messages.push(userSentence);

    const response = await groq.chat.completions.create({
      messages,
      model: "openai/gpt-oss-20b",
    });

    const result = response.choices[0]?.message?.content;
    // console.log(result);

    return NextResponse.json(
      {
        message: "Successfully generated the sentence",
        data: result,
        status: true,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Internal Server error", status: false },
      { status: 500 }
    );
  }
}
