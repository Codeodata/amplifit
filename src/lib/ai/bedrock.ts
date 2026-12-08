import {
  BedrockRuntimeClient,
  ConverseCommand,
  type Message,
  type Tool,
  type ToolInputSchema,
} from "@aws-sdk/client-bedrock-runtime";

// Cliente Bedrock (credenciales del entorno: en Amplify, el rol del deployment;
// en local, el perfil AWS). Región por AWS_REGION, default us-east-1.
const region = process.env.AWS_REGION || "us-east-1";
// IDs de Bedrock llevan prefijo "anthropic." Haiku 4.5 = barato/rápido para demo.
const MODEL_ID =
  process.env.BEDROCK_MODEL_ID || "anthropic.claude-haiku-4-5-20251001-v1:0";

let _client: BedrockRuntimeClient | null = null;
function client(): BedrockRuntimeClient {
  if (!_client) _client = new BedrockRuntimeClient({ region });
  return _client;
}

export type ConverseOptions = {
  system?: string;
  messages: Message[];
  maxTokens?: number;
  temperature?: number;
  modelId?: string;
};

/** Texto libre (chat del coach). Devuelve el texto concatenado de la respuesta. */
export async function converseText(opts: ConverseOptions): Promise<string> {
  const res = await client().send(
    new ConverseCommand({
      modelId: opts.modelId || MODEL_ID,
      system: opts.system ? [{ text: opts.system }] : undefined,
      messages: opts.messages,
      inferenceConfig: {
        maxTokens: opts.maxTokens ?? 1024,
        temperature: opts.temperature ?? 0.5,
      },
    }),
  );
  const blocks = res.output?.message?.content ?? [];
  return blocks
    .map((b) => b.text ?? "")
    .join("")
    .trim();
}

/**
 * Salida JSON estructurada vía tool use: definimos una tool con el JSON Schema
 * y forzamos su uso con toolChoice. Devolvemos el `input` (objeto) de la tool.
 * El caller valida con zod.
 */
export async function converseStructured(args: {
  system?: string;
  prompt: string;
  toolName: string;
  toolDescription: string;
  jsonSchema: Record<string, unknown>;
  maxTokens?: number;
  modelId?: string;
}): Promise<unknown> {
  const tool: Tool = {
    toolSpec: {
      name: args.toolName,
      description: args.toolDescription,
      // El JSON Schema es un documento plano; el DocumentType recursivo del SDK
      // no acepta Record<string, unknown> directamente.
      inputSchema: { json: args.jsonSchema } as unknown as ToolInputSchema,
    },
  };
  const res = await client().send(
    new ConverseCommand({
      modelId: args.modelId || MODEL_ID,
      system: args.system ? [{ text: args.system }] : undefined,
      messages: [{ role: "user", content: [{ text: args.prompt }] }],
      inferenceConfig: { maxTokens: args.maxTokens ?? 4096, temperature: 0.4 },
      toolConfig: {
        tools: [tool],
        toolChoice: { tool: { name: args.toolName } },
      },
    }),
  );
  const content = res.output?.message?.content ?? [];
  const toolUse = content.find((b) => b.toolUse)?.toolUse;
  if (!toolUse?.input) {
    throw new Error("Bedrock no devolvió tool use estructurado");
  }
  return toolUse.input;
}

export { MODEL_ID };
