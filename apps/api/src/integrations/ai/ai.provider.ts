import { SearchRequestInput } from "../../common/types.js";
import { env } from "../../config/env.js";

type ProviderName = "qwen" | "kimi";

function fallbackHint(input: SearchRequestInput): string {
  if (input.imageUrl) {
    return `hint-from-url:${input.imageUrl.slice(0, 30)}`;
  }

  if (input.imageBase64) {
    return `hint-from-base64:${input.imageBase64.slice(0, 24)}`;
  }

  return "generic-product";
}

function resolveProvider(name: ProviderName) {
  if (name === "qwen") {
    return {
      endpoint: env.QWEN_VISION_ENDPOINT,
      apiKey: env.QWEN_API_KEY,
      model: "qwen-vl-plus"
    };
  }

  return {
    endpoint: env.KIMI_VISION_ENDPOINT,
    apiKey: env.KIMI_API_KEY,
    model: "moonshot-v1-8k-vision-preview"
  };
}

async function callVisionProvider(
  provider: ProviderName,
  input: SearchRequestInput
): Promise<string | null> {
  const config = resolveProvider(provider);
  if (!config.endpoint || !config.apiKey) {
    return null;
  }

  const imagePart = input.imageUrl
    ? { type: "image_url", image_url: { url: input.imageUrl } }
    : { type: "text", text: "No image URL provided. Infer likely product category." };

  const response = await fetch(config.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        {
          role: "system",
          content:
            "You are a product vision parser. Return a very short product hint (3-8 words) only."
        },
        {
          role: "user",
          content: [
            imagePart,
            {
              type: "text",
              text: "Identify the product and return a short searchable hint."
            }
          ]
        }
      ],
      temperature: 0.1,
      max_tokens: 40
    })
  });

  if (!response.ok) {
    return null;
  }

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return payload.choices?.[0]?.message?.content?.trim() ?? null;
}

export async function getVisualHint(input: SearchRequestInput): Promise<string> {
  const primary = (env.AI_PROVIDER_PRIMARY.toLowerCase() as ProviderName) ?? "qwen";
  const fallback = (env.AI_PROVIDER_FALLBACK.toLowerCase() as ProviderName) ?? "kimi";

  const primaryHint = await callVisionProvider(primary, input);
  if (primaryHint) {
    return primaryHint;
  }

  const fallbackHintResult = await callVisionProvider(fallback, input);
  if (fallbackHintResult) {
    return fallbackHintResult;
  }

  return fallbackHint(input);
}
