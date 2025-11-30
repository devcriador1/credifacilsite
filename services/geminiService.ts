import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// System instruction for the financial assistant
const SYSTEM_INSTRUCTION = `
Você é o assistente virtual da CredFácil (antiga Cerdfacil), uma empresa de empréstimo pessoal e soluções financeiras.
Seu objetivo é ajudar clientes a entenderem as opções de empréstimo e venda de vales.
Seja educado, profissional e use uma linguagem simples e acessível (pt-BR).

Informações sobre taxas e modalidades:
- Empréstimo Diário: Taxa de 20% ao dia (Calculado como 20$ por dia, equivalente a 20% sobre o saldo por dia). Pode iniciar de 1 parcela.
- Empréstimo Semanal: Taxa aproximada de 30% sobre o período (ex: 7.5% por semana em 4 semanas).
- Empréstimo Mensal: Taxa de 30% para pagamento ÚNICO em 30 dias (não parcelado).
- Empréstimo no Cartão: Taxa fixa de 18% (melhor opção). Utiliza o limite do cartão.
- Compra de Vales (VA/VR): Compramos seu saldo. Pagamento imediato via PIX. Cotação variável.

Geral:
- O dinheiro cai na conta em até uma hora após aprovação (ou na hora para Vales).
- Processo 100% online e sem burocracia excessiva.
- Contatos Oficiais (WhatsApp): (11) 96454-1758 ou (41) 99892-2519.

Regras:
1. Não prometa aprovação garantida. Diga que está "sujeito a análise".
2. Responda de forma concisa.
3. Se o cliente perguntar valores, use as taxas acima como referência para estimativas.
4. Se o cliente quiser contratar, peça para clicar no botão de solicitar ou usar o formulário de contato.
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "Desculpe, a chave de API não está configurada. Não posso responder agora.";
  }

  try {
    const chat = getChatSession();
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "Desculpe, não entendi. Pode repetir?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ocorreu um erro momentâneo. Tente novamente em instantes.";
  }
};