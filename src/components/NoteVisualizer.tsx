interface NoteVisualizerProps {
  top: string[];
  heart: string[];
  base: string[];
}

export function NoteVisualizer({ top, heart, base }: NoteVisualizerProps) {
  return (
    <div className="rounded-2xl border border-luxury-charcoal/10 bg-luxury-cream/60 p-4">
      <h4 className="text-sm uppercase tracking-[0.2em] text-luxury-gold">Scent Pyramid</h4>
      <div className="mt-3 space-y-3 text-sm text-luxury-graphite">
        <div>
          <p className="font-semibold text-luxury-charcoal">Top</p>
          <p>{top.join(' • ')}</p>
        </div>
        <div>
          <p className="font-semibold text-luxury-charcoal">Heart</p>
          <p>{heart.join(' • ')}</p>
        </div>
        <div>
          <p className="font-semibold text-luxury-charcoal">Base</p>
          <p>{base.join(' • ')}</p>
        </div>
      </div>
    </div>
  );
}
