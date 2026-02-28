import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { GoogleGenerativeAI } from "npm:@google/generative-ai"

const geminiApiKey = Deno.env.get('GEMINI_API_KEY')

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
    // Configuração de CORS para chamadas via Browser (Preflight OPTIONS)
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        if (!geminiApiKey) {
            throw new Error("GEMINI_API_KEY is missing from environment variables.")
        }

        // 1. Mapear o payload enviado pelo App React
        const { promptData, targetAi } = await req.json()

        if (!promptData || !targetAi) {
            return new Response(JSON.stringify({ error: "Faltando payload (promptData ou targetAi)" }), {
                status: 400,
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            })
        }

        // 2. Inicializar o Gemini
        console.log("Inicializando SDK do Gemini...");
        const genAI = new GoogleGenerativeAI(geminiApiKey)
        // Usando o modelo base universal 'gemini-pro' para garantir compatibilidade com a v1beta atual suportada
        const model = genAI.getGenerativeModel({ model: "gemini-pro" })

        // 3. Montar a instrução central do Sistema para o Gemini agir como Especialista
        console.log("Montando system prompt para a IA destino:", targetAi);
        let systemPrompt = `You are a world-class AI Image Generation Prompt Engineer.
Your exact task is to take the user's selected parameters from our UI wizard and translate them into a highly optimized, professional image generation prompt for ${targetAi}.
Output ONLY the final raw prompt string. Do not include any conversational text, markdown formatting, greetings, or explanations. Just the prompt itself.

Here are the user's selected parameters for the image:
- Target AI Tool: ${targetAi}
- Gender: ${promptData.gender || 'Not specified'}
- Age: ${promptData.age || 'Not specified'}
- Ethnicity: ${promptData.ethnicity || 'Not specified'}
- Hair: ${promptData.hair || 'Not specified'}
- Eyes: ${promptData.eyes || 'Not specified'}
- Body Type: ${promptData.bodyType || 'Not specified'}
- Posture: ${promptData.posture || 'Not specified'}
- Expression: ${promptData.expression || 'Not specified'}
- Gaze: ${promptData.gaze || 'Not specified'}
- Clothing/Apparel Custom Input: ${promptData.customClothing || 'Not specified'}
- Lighting Setup: ${promptData.lighting || 'Not specified'}
- Lighting Intensity: ${promptData.lightingIntensity || 'Not specified'}
- Camera Framing: ${promptData.framing || 'Not specified'}
- Camera Angle: ${promptData.angle || 'Not specified'}
- Location/Background: ${promptData.location || 'Not specified'}
- Custom Scenario Additions: ${promptData.customScenario || 'None'}
- Weather Conditions: ${promptData.weather || 'Not specified'}
- Visual Style/Aesthetic: ${promptData.visualStyle || 'Not specified'}
- Camera Lens: ${promptData.camera || 'Not specified'}
- Camera Model/Film Stock: ${promptData.cameraModel || 'Not specified'}
- Using Reference Image: ${promptData.useReferenceImage ? 'Yes (assume the user will attach an image, so optimize the text for an img2img workflow without describing baseline faces too rigidly)' : 'No'}

RULES BASED ON THE TARGET AI:
- If Target AI is "Midjourney": Use a comma-separated format. Heavily weight the aesthetics, camera, and lighting at the end. Add the suffix parameter '--ar 16:9 --v 6.0 --style raw' at the very end.
- If Target AI is "DALL-E 3": Write it as a highly descriptive, flowing conversational paragraph. Focus heavily on storytelling aspects, extreme details, and mood.
- If Target AI is "Stable Diffusion": Use strict comma-separated tags. If applicable, add a "NEGATIVE PROMPT: blurry, bad anatomy..." at the very end.
- If Target AI is "Gemini": Write a highly descriptive paragraph, emphasizing lighting and photorealism.

Create the best possible prompt now. Output string only:`

        // 4. Executar e aguardar o resultado do Gemini
        console.log("Enviando requisição à API do Google...");
        const result = await model.generateContent(systemPrompt)
        const text = result.response.text()
        console.log("Resposta recebida do Google com sucesso.");

        // 5. Retornar com sucesso pro App React
        return new Response(
            JSON.stringify({ generatedPrompt: text.trim().replace(/^"|"$/g, '') }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 200
            }
        )

    } catch (error: any) {
        console.error(error)
        return new Response(
            JSON.stringify({ error: error.message }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 500
            }
        )
    }
})
