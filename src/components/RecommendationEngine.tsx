import { motion } from 'framer-motion';
import type { Perfume } from '../types/perfume';
import { NoteVisualizer } from './NoteVisualizer';

interface RecommendationEngineProps {
  signatureMatch: Perfume;
  alternatives: Perfume[];
  onRestart: () => void;
}

function PerfumeCard({ perfume, featured = false }: { perfume: Perfume; featured?: boolean }) {
  return (
    <article
      className={`rounded-2xl border ${
        featured ? 'border-luxury-gold bg-luxury-cream/80' : 'border-luxury-charcoal/10 bg-white/80'
      } p-5 shadow-sm`}
    >
      <img src={perfume.image_url} alt={perfume.name} className="h-48 w-full rounded-xl object-cover" />
      <p className="mt-4 text-xs uppercase tracking-[0.2em] text-luxury-gold">{perfume.fragrance_family}</p>
      <h3 className="mt-1 font-display text-2xl text-luxury-charcoal">{perfume.name}</h3>
      <p className="text-sm text-luxury-graphite/80">{perfume.brand}</p>
      {perfume.is_private_blend && (
        <p className="text-xs uppercase tracking-[0.18em] text-luxury-charcoal/70">Private Blend · RENCE BULTS</p>
      )}
      {perfume.inspired_by && <p className="text-xs text-luxury-graphite/70">Inspired by {perfume.inspired_by}</p>}
      {perfume.description && <p className="mt-2 text-sm text-luxury-graphite/85">{perfume.description}</p>}
      <div className="mt-4">
        <NoteVisualizer top={perfume.top_notes} heart={perfume.heart_notes} base={perfume.base_notes} />
      </div>
    </article>
  );
}

export function RecommendationEngine({
  signatureMatch,
  alternatives,
  onRestart,
}: RecommendationEngineProps) {
  return (
    <motion.section
      key="recommendation"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.98 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="rounded-3xl border border-luxury-charcoal/10 bg-white/80 p-8 shadow-luxe backdrop-blur-sm"
    >
      <p className="text-xs uppercase tracking-[0.3em] text-luxury-gold">Your Signature Match</p>
      <div className="mt-5">
        <PerfumeCard perfume={signatureMatch} featured />
      </div>

      <div className="mt-8">
        <h4 className="font-display text-2xl text-luxury-charcoal">Alternative Suggestions ({alternatives.length})</h4>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {alternatives.map((perfume) => (
            <PerfumeCard key={perfume.name} perfume={perfume} />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="mt-8 rounded-xl border border-luxury-charcoal/25 px-5 py-3 text-sm font-medium text-luxury-charcoal transition hover:border-luxury-gold hover:text-luxury-gold"
      >
        Start Over
      </button>
    </motion.section>
  );
}
