import type { QuizQuestion } from '../types/perfume';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'season',
    prompt: 'Favorite season?',
    options: [
      { label: 'Spring', moodDescriptors: ['romantic', 'soft', 'uplifting'], weights: { Floral: 3, Fresh: 1 } },
      { label: 'Summer', moodDescriptors: ['bright', 'airy', 'energetic'], weights: { Fresh: 3, Floral: 1 } },
      { label: 'Autumn', moodDescriptors: ['grounded', 'cozy', 'introspective'], weights: { Woody: 3, Amber: 1 } },
      { label: 'Winter', moodDescriptors: ['warm', 'bold', 'sensual'], weights: { Amber: 3, Woody: 1 } },
    ],
  },
  {
    id: 'time',
    prompt: 'Are you more of a morning or night person?',
    options: [
      { label: 'Morning', moodDescriptors: ['clean', 'crisp', 'focused'], weights: { Fresh: 3, Floral: 1 } },
      { label: 'Night', moodDescriptors: ['mysterious', 'intense', 'magnetic'], weights: { Amber: 3, Woody: 1 } },
    ],
  },
  {
    id: 'setting',
    prompt: 'Preferred setting?',
    options: [
      { label: 'Library', moodDescriptors: ['quiet', 'refined', 'intellectual'], weights: { Woody: 3, Amber: 1 } },
      { label: 'Garden', moodDescriptors: ['delicate', 'blooming', 'gentle'], weights: { Floral: 3, Fresh: 1 } },
      { label: 'Beach', moodDescriptors: ['free', 'light', 'breezy'], weights: { Fresh: 3, Floral: 1 } },
      { label: 'Spice Market', moodDescriptors: ['rich', 'opulent', 'adventurous'], weights: { Amber: 3, Woody: 1 } },
    ],
  },
  {
    id: 'energy',
    prompt: 'Your ideal energy for the day?',
    options: [
      { label: 'Calm & Elegant', moodDescriptors: ['balanced', 'graceful', 'composed'], weights: { Floral: 2, Woody: 1 } },
      { label: 'Bold & Powerful', moodDescriptors: ['confident', 'commanding', 'dramatic'], weights: { Amber: 2, Woody: 1 } },
      { label: 'Grounded & Thoughtful', moodDescriptors: ['steady', 'warm', 'deep'], weights: { Woody: 2, Amber: 1 } },
      { label: 'Light & Playful', moodDescriptors: ['vibrant', 'sparkling', 'fresh'], weights: { Fresh: 2, Floral: 1 } },
    ],
  },
  {
    id: 'texture',
    prompt: 'Pick a texture that feels like you:',
    options: [
      { label: 'Silk', moodDescriptors: ['smooth', 'feminine', 'soft'], weights: { Floral: 2, Amber: 1 } },
      { label: 'Linen', moodDescriptors: ['clean', 'minimal', 'cool'], weights: { Fresh: 2, Woody: 1 } },
      { label: 'Leather', moodDescriptors: ['structured', 'bold', 'dark'], weights: { Woody: 2, Amber: 1 } },
      { label: 'Velvet', moodDescriptors: ['luxurious', 'intense', 'warm'], weights: { Amber: 2, Floral: 1 } },
    ],
  },
  {
    id: 'occasion',
    prompt: 'Which occasion are you shopping for most?',
    options: [
      { label: 'Daily Signature', moodDescriptors: ['versatile', 'balanced', 'wearable'], weights: { Fresh: 2, Woody: 1 } },
      { label: 'Date Night', moodDescriptors: ['alluring', 'seductive', 'intimate'], weights: { Amber: 3, Floral: 1 } },
      { label: 'Office Chic', moodDescriptors: ['polished', 'professional', 'clean'], weights: { Woody: 2, Fresh: 1 } },
      { label: 'Special Events', moodDescriptors: ['statement', 'elevated', 'dramatic'], weights: { Amber: 2, Floral: 1 } },
    ],
  },
  {
    id: 'sillage',
    prompt: 'Preferred scent projection?',
    options: [
      { label: 'Skin Scent', moodDescriptors: ['subtle', 'close', 'minimal'], weights: { Fresh: 2, Woody: 1 } },
      { label: 'Moderate Aura', moodDescriptors: ['noticeable', 'balanced', 'refined'], weights: { Floral: 2, Woody: 1 } },
      { label: 'Room-Filling', moodDescriptors: ['powerful', 'bold', 'long-lasting'], weights: { Amber: 3, Woody: 1 } },
    ],
  },
  {
    id: 'sweetness',
    prompt: 'How sweet should your fragrance be?',
    options: [
      { label: 'Barely Sweet', moodDescriptors: ['dry', 'clean', 'crisp'], weights: { Fresh: 2, Woody: 1 } },
      { label: 'Softly Sweet', moodDescriptors: ['creamy', 'comforting', 'smooth'], weights: { Floral: 2, Amber: 1 } },
      { label: 'Rich Gourmand', moodDescriptors: ['dessert-like', 'warm', 'indulgent'], weights: { Amber: 3, Floral: 1 } },
    ],
  },
  {
    id: 'climate',
    prompt: 'Your typical climate?',
    options: [
      { label: 'Hot & Humid', moodDescriptors: ['refreshing', 'lightweight', 'airy'], weights: { Fresh: 3, Floral: 1 } },
      { label: 'Mild Temperate', moodDescriptors: ['adaptable', 'balanced', 'smooth'], weights: { Floral: 2, Woody: 1 } },
      { label: 'Cold & Dry', moodDescriptors: ['cozy', 'dense', 'warm'], weights: { Amber: 3, Woody: 1 } },
    ],
  },
  {
    id: 'note-direction',
    prompt: 'Which note direction draws you most?',
    options: [
      { label: 'Rose / White Florals', moodDescriptors: ['petal', 'powdery', 'romantic'], weights: { Floral: 3, Fresh: 1 } },
      { label: 'Citrus / Green', moodDescriptors: ['zesty', 'green', 'sparkling'], weights: { Fresh: 3, Floral: 1 } },
      { label: 'Woods / Incense', moodDescriptors: ['smoky', 'woody', 'meditative'], weights: { Woody: 3, Amber: 1 } },
      { label: 'Vanilla / Spices', moodDescriptors: ['spicy', 'ambery', 'sweet'], weights: { Amber: 3, Floral: 1 } },
    ],
  },
  {
    id: 'social-style',
    prompt: 'Your social style is closest to:',
    options: [
      { label: 'Warm Host', moodDescriptors: ['welcoming', 'kind', 'comforting'], weights: { Floral: 2, Amber: 1 } },
      { label: 'Quiet Observer', moodDescriptors: ['calm', 'reserved', 'thoughtful'], weights: { Woody: 2, Fresh: 1 } },
      { label: 'Magnetic Presence', moodDescriptors: ['charismatic', 'bold', 'confident'], weights: { Amber: 3, Woody: 1 } },
      { label: 'Playful Connector', moodDescriptors: ['joyful', 'lighthearted', 'sparkling'], weights: { Fresh: 2, Floral: 1 } },
    ],
  },
  {
    id: 'decision-style',
    prompt: 'How do you usually make decisions?',
    options: [
      { label: 'Intuitive & Emotional', moodDescriptors: ['intuitive', 'romantic', 'expressive'], weights: { Floral: 2, Amber: 1 } },
      { label: 'Analytical & Rational', moodDescriptors: ['analytical', 'structured', 'precise'], weights: { Woody: 3, Fresh: 1 } },
      { label: 'Fast & Decisive', moodDescriptors: ['decisive', 'assertive', 'driven'], weights: { Amber: 2, Woody: 1 } },
      { label: 'Flexible & Curious', moodDescriptors: ['curious', 'adaptive', 'open-minded'], weights: { Fresh: 2, Floral: 1 } },
    ],
  },
  {
    id: 'personal-aura',
    prompt: 'Pick the aura that feels most like your personality:',
    options: [
      { label: 'Elegant & Soft', moodDescriptors: ['elegant', 'gentle', 'polished'], weights: { Floral: 3, Fresh: 1 } },
      { label: 'Grounded & Calm', moodDescriptors: ['stable', 'grounded', 'reassuring'], weights: { Woody: 3, Amber: 1 } },
      { label: 'Daring & Sensual', moodDescriptors: ['daring', 'sensual', 'mysterious'], weights: { Amber: 3, Woody: 1 } },
      { label: 'Bright & Optimistic', moodDescriptors: ['optimistic', 'radiant', 'energetic'], weights: { Fresh: 3, Floral: 1 } },
    ],
  },
  {
    id: 'legacy',
    prompt: 'What do people remember most about you?',
    options: [
      { label: 'Grace & Kindness', moodDescriptors: ['graceful', 'empathetic', 'refined'], weights: { Floral: 2, Fresh: 1 } },
      { label: 'Depth & Wisdom', moodDescriptors: ['deep', 'wise', 'introspective'], weights: { Woody: 3, Amber: 1 } },
      { label: 'Confidence & Power', moodDescriptors: ['powerful', 'ambitious', 'fearless'], weights: { Amber: 3, Woody: 1 } },
      { label: 'Fresh Energy', moodDescriptors: ['vibrant', 'youthful', 'energetic'], weights: { Fresh: 3, Floral: 1 } },
    ],
  },
];
