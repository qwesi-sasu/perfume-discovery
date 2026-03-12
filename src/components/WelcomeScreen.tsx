import { motion } from 'framer-motion';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <motion.section
      key="welcome"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="rounded-3xl border border-luxury-charcoal/10 bg-white/75 p-8 shadow-luxe backdrop-blur-sm"
    >
      <p className="font-display text-sm uppercase tracking-[0.32em] text-luxury-charcoal/75">RENCE BULTS</p>
      <p className="font-display text-xs uppercase tracking-[0.32em] text-luxury-gold">Scent Discovery Kiosk</p>
      <h1 className="mt-3 font-display text-4xl text-luxury-charcoal md:text-5xl">Find your Signature Scent</h1>
      <p className="mt-4 max-w-2xl text-base text-luxury-graphite/80 md:text-lg">
        A multi-question discovery reads your vibe and personality, then reveals personalized fragrance
        recommendations designed to feel uniquely yours.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="mt-8 rounded-2xl bg-luxury-charcoal px-8 py-4 text-lg font-medium text-luxury-cream transition hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-luxury-gold"
      >
        Start Discovery
      </button>
    </motion.section>
  );
}
