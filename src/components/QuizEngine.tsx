import { motion } from 'framer-motion';
import type { QuizQuestion } from '../types/perfume';

interface QuizEngineProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  onSelect: (optionIndex: number) => void;
  canGoBack: boolean;
  onBack: () => void;
}

export function QuizEngine({
  question,
  questionIndex,
  totalQuestions,
  onSelect,
  canGoBack,
  onBack,
}: QuizEngineProps) {
  return (
    <motion.section
      key={question.id}
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.985 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className="rounded-3xl border border-luxury-charcoal/10 bg-white/75 p-8 shadow-luxe backdrop-blur-sm"
    >
      <p className="text-sm uppercase tracking-[0.24em] text-luxury-gold">
        Question {questionIndex + 1} of {totalQuestions}
      </p>
      <h2 className="mt-3 font-display text-3xl text-luxury-charcoal md:text-4xl">{question.prompt}</h2>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {question.options.map((option, index) => (
          <button
            key={option.label}
            type="button"
            onClick={() => onSelect(index)}
            className="w-full rounded-2xl border border-luxury-charcoal/15 bg-luxury-cream/65 p-6 text-left text-lg text-luxury-charcoal transition hover:border-luxury-gold hover:bg-luxury-pearl/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-luxury-gold"
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="mt-8 flex justify-start">
        <button
          type="button"
          onClick={onBack}
          disabled={!canGoBack}
          className="rounded-xl border border-luxury-charcoal/25 px-5 py-3 text-sm font-medium text-luxury-charcoal transition hover:border-luxury-gold hover:text-luxury-gold disabled:cursor-not-allowed disabled:opacity-40"
        >
          Back
        </button>
      </div>
    </motion.section>
  );
}
