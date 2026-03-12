import axios from 'axios';
import type { FamilyWeight, FragranceFamily } from '../types/perfume';

const openAiUrl = 'https://api.openai.com/v1/chat/completions';
const geminiUrl =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

type AiProvider = 'openai' | 'gemini';

const emptyWeights = (): FamilyWeight => ({
  Floral: 0,
  Woody: 0,
  Amber: 0,
  Fresh: 0,
});

const normalizeFamily = (value: string): FragranceFamily | null => {
  const normalized = value.trim().toLowerCase();
  if (normalized === 'floral') return 'Floral';
  if (normalized === 'woody') return 'Woody';
  if (normalized === 'amber') return 'Amber';
  if (normalized === 'fresh') return 'Fresh';
  return null;
};

const fallbackHeuristic = (descriptors: string[]): FamilyWeight => {
  const weights = emptyWeights();
  const joined = descriptors.join(' ').toLowerCase();

  const map: Record<FragranceFamily, string[]> = {
    Floral: [
      'romantic',
      'soft',
      'bloom',
      'delicate',
      'elegant',
      'petal',
      'powdery',
      'graceful',
      'empathetic',
      'gentle',
    ],
    Woody: [
      'grounded',
      'library',
      'cedar',
      'earthy',
      'structured',
      'smoky',
      'meditative',
      'analytical',
      'wise',
      'reserved',
    ],
    Amber: [
      'bold',
      'warm',
      'rich',
      'mysterious',
      'sensual',
      'spicy',
      'gourmand',
      'indulgent',
      'confident',
      'charismatic',
      'fearless',
    ],
    Fresh: [
      'clean',
      'airy',
      'breezy',
      'bright',
      'crisp',
      'zesty',
      'sparkling',
      'refreshing',
      'optimistic',
      'playful',
      'vibrant',
    ],
  };

  (Object.keys(map) as FragranceFamily[]).forEach((family) => {
    map[family].forEach((keyword) => {
      if (joined.includes(keyword)) {
        weights[family] += 1;
      }
    });
  });

  if (Object.values(weights).every((value) => value === 0)) {
    weights.Fresh = 1;
  }

  return weights;
};

const parseResponse = (text: string): FamilyWeight => {
  const parsed = emptyWeights();
  const tokens = text.split(/[\n,]/).map((token) => token.trim());

  tokens.forEach((token) => {
    const [familyRaw, scoreRaw] = token.split(':').map((part) => part?.trim() ?? '');
    const family = normalizeFamily(familyRaw);
    const score = Number(scoreRaw);

    if (family && Number.isFinite(score)) {
      parsed[family] += score;
    }
  });

  if (Object.values(parsed).every((value) => value === 0)) {
    return fallbackHeuristic(tokens);
  }

  return parsed;
};

export async function analyzeMoodDescriptors(
  descriptors: string[],
  provider: AiProvider = 'openai',
): Promise<FamilyWeight> {
  const prompt = `You are a fragrance assistant. Given mood and personality descriptors, return weighted scores from 0-5 for each fragrance family in strict CSV-like lines:\nFloral:score\nWoody:score\nAmber:score\nFresh:score\nDescriptors: ${descriptors.join(', ')}`;

  try {
    if (provider === 'openai' && import.meta.env.VITE_OPENAI_API_KEY) {
      const response = await axios.post(
        openAiUrl,
        {
          model: import.meta.env.VITE_OPENAI_MODEL ?? 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.2,
        },
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        },
      );

      const content = response.data?.choices?.[0]?.message?.content ?? '';
      return parseResponse(content);
    }

    if (provider === 'gemini' && import.meta.env.VITE_GEMINI_API_KEY) {
      const response = await axios.post(
        `${geminiUrl}?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
        {
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.2 },
        },
        { headers: { 'Content-Type': 'application/json' } },
      );

      const content = response.data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
      return parseResponse(content);
    }
  } catch (error) {
    console.warn('AI provider unavailable, using heuristic fallback.', error);
  }

  return fallbackHeuristic(descriptors);
}
