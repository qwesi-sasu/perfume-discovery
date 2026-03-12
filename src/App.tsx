import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import perfumesData from './data/perfumes.json';
import { quizQuestions } from './data/quizQuestions';
import { QuizEngine } from './components/QuizEngine';
import { RecommendationEngine } from './components/RecommendationEngine';
import { WelcomeScreen } from './components/WelcomeScreen';
import { analyzeMoodDescriptors } from './services/aiService';
import type { FamilyWeight, Perfume } from './types/perfume';

type View = 'welcome' | 'quiz' | 'loading' | 'result';
const IDLE_TIMEOUT_MS = 120000;
const RECOMMENDATION_COUNT = 6;

const baseWeights = (): FamilyWeight => ({
  Floral: 0,
  Woody: 0,
  Amber: 0,
  Fresh: 0,
});

const familyOrder = ['Floral', 'Woody', 'Amber', 'Fresh'] as const;

const personalityKeywordMap: Record<keyof FamilyWeight, string[]> = {
  Floral: [
    'romantic',
    'gentle',
    'graceful',
    'empathetic',
    'elegant',
    'expressive',
    'welcoming',
  ],
  Woody: [
    'analytical',
    'grounded',
    'structured',
    'wise',
    'stable',
    'thoughtful',
    'reserved',
  ],
  Amber: [
    'confident',
    'bold',
    'sensual',
    'charismatic',
    'assertive',
    'fearless',
    'powerful',
  ],
  Fresh: [
    'optimistic',
    'curious',
    'radiant',
    'vibrant',
    'playful',
    'lighthearted',
    'energetic',
  ],
};

function mergeWeights(current: FamilyWeight, addition: Partial<FamilyWeight>): FamilyWeight {
  return {
    Floral: current.Floral + (addition.Floral ?? 0),
    Woody: current.Woody + (addition.Woody ?? 0),
    Amber: current.Amber + (addition.Amber ?? 0),
    Fresh: current.Fresh + (addition.Fresh ?? 0),
  };
}

function topFamily(weights: FamilyWeight) {
  return familyOrder.reduce((best, next) => (weights[next] > weights[best] ? next : best), 'Floral');
}

function personalityAlignmentScore(
  perfume: Perfume,
  weights: FamilyWeight,
  descriptors: string[],
): number {
  const descriptorText = descriptors.join(' ').toLowerCase();
  const keywords = personalityKeywordMap[perfume.fragrance_family];
  const traitHits = keywords.reduce(
    (total, keyword) => (descriptorText.includes(keyword) ? total + 1 : total),
    0,
  );

  return traitHits * 0.85 + weights[perfume.fragrance_family] * 0.35;
}

function scorePerfume(perfume: Perfume, weights: FamilyWeight, descriptors: string[]) {
  const familyScore = weights[perfume.fragrance_family] * 4;
  const notesCount = perfume.top_notes.length + perfume.heart_notes.length + perfume.base_notes.length;
  const noteText = [...perfume.top_notes, ...perfume.heart_notes, ...perfume.base_notes].join(' ').toLowerCase();

  const descriptorSynonyms = descriptors
    .join(' ')
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean);

  const keywordHits = descriptorSynonyms.reduce((total, descriptor) => {
    if (descriptor.length < 4) {
      return total;
    }
    return noteText.includes(descriptor) ? total + 1 : total;
  }, 0);

  const inspirationBonus = perfume.inspired_by ? 0.35 : 0;
  const privateBlendBonus = perfume.is_private_blend ? 0.5 : 0;
  const personalityScore = personalityAlignmentScore(perfume, weights, descriptors);

  return (
    familyScore + notesCount * 0.1 + keywordHits * 0.45 + inspirationBonus + privateBlendBonus + personalityScore
  );
}

export default function App() {
  const perfumeLibrary = perfumesData as Perfume[];
  const [view, setView] = useState<View>('welcome');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Array<number | null>>(
    () => quizQuestions.map(() => null),
  );
  const [weights, setWeights] = useState<FamilyWeight>(baseWeights);
  const [recommendations, setRecommendations] = useState<Perfume[]>([]);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const progress = view === 'quiz' ? (questionIndex / quizQuestions.length) * 100 : view === 'result' ? 100 : 0;
  const currentQuestion = quizQuestions[questionIndex];

  const signatureFamily = useMemo(() => topFamily(weights), [weights]);

  const buildProfileFromAnswers = (answers: Array<number | null>) => {
    return answers.reduce(
      (profile, answer, index) => {
        if (answer === null) {
          return profile;
        }

        const option = quizQuestions[index].options[answer];
        return {
          weights: mergeWeights(profile.weights, option.weights),
          descriptors: [...profile.descriptors, ...option.moodDescriptors],
        };
      },
      {
        weights: baseWeights(),
        descriptors: [] as string[],
      },
    );
  };

  const handleResetToWelcome = () => {
    setView('welcome');
    setQuestionIndex(0);
    setSelectedAnswers(quizQuestions.map(() => null));
    setWeights(baseWeights());
    setRecommendations([]);
  };

  const handleStart = () => {
    setView('quiz');
    setQuestionIndex(0);
    setSelectedAnswers(quizQuestions.map(() => null));
    setWeights(baseWeights());
    setRecommendations([]);
  };

  useEffect(() => {
    if (view === 'welcome') {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
      return;
    }

    const resetIdleTimer = () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
      idleTimerRef.current = setTimeout(() => {
        handleResetToWelcome();
      }, IDLE_TIMEOUT_MS);
    };

    const interactionEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'keydown',
      'mousemove',
    ];

    interactionEvents.forEach((eventName) => {
      window.addEventListener(eventName, resetIdleTimer);
    });

    resetIdleTimer();

    return () => {
      interactionEvents.forEach((eventName) => {
        window.removeEventListener(eventName, resetIdleTimer);
      });
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
    };
  }, [view]);

  const buildRecommendations = async (
    nextWeights: FamilyWeight,
    nextDescriptors: string[],
    provider: 'openai' | 'gemini' = 'openai',
  ) => {
    setView('loading');

    const aiWeights = await analyzeMoodDescriptors(nextDescriptors, provider);
    const combinedWeights = mergeWeights(nextWeights, aiWeights);

    const ranked = [...perfumeLibrary]
      .sort(
        (a, b) =>
          scorePerfume(b, combinedWeights, nextDescriptors) -
          scorePerfume(a, combinedWeights, nextDescriptors),
      )
      .slice(0, RECOMMENDATION_COUNT);

    setRecommendations(ranked);
    setWeights(combinedWeights);
    setView('result');
  };

  const handleOptionSelect = async (optionIndex: number) => {
    const updatedAnswers = [...selectedAnswers];
    updatedAnswers[questionIndex] = optionIndex;
    setSelectedAnswers(updatedAnswers);

    const profile = buildProfileFromAnswers(updatedAnswers);
    setWeights(profile.weights);

    const isLastQuestion = questionIndex === quizQuestions.length - 1;
    if (isLastQuestion) {
      await buildRecommendations(profile.weights, profile.descriptors);
      return;
    }

    setQuestionIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    setQuestionIndex((prev) => Math.max(0, prev - 1));
  };

  const signatureMatch = recommendations[0];
  const alternatives = recommendations.slice(1);

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-8 text-luxury-charcoal md:px-8">
      <div className="pointer-events-none absolute inset-0 bg-grain [background-size:12px_12px] opacity-30" />

      <div className="relative mx-auto w-full max-w-5xl">
        <header className="mb-6">
          <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-luxury-charcoal/10">
            <motion.div
              className="h-full rounded-full bg-luxury-gold"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
            />
          </div>
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-luxury-charcoal/65">
            <span>Scent Discovery</span>
            <span>{view === 'result' ? `Family: ${signatureFamily}` : 'Kiosk Mode'}</span>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {view === 'welcome' && <WelcomeScreen onStart={handleStart} />}

          {view === 'quiz' && (
            <QuizEngine
              question={currentQuestion}
              questionIndex={questionIndex}
              totalQuestions={quizQuestions.length}
              onSelect={handleOptionSelect}
              canGoBack={questionIndex > 0}
              onBack={handleBack}
            />
          )}

          {view === 'loading' && (
            <motion.section
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-luxury-charcoal/10 bg-white/75 p-10 text-center shadow-luxe"
            >
              <p className="font-display text-3xl text-luxury-charcoal">Composing Your Fragrance Profile...</p>
              <p className="mt-3 text-luxury-graphite/80">Analyzing mood descriptors and scent affinities.</p>
            </motion.section>
          )}

          {view === 'result' && signatureMatch && (
            <RecommendationEngine
              signatureMatch={signatureMatch}
              alternatives={alternatives}
              onRestart={handleStart}
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
