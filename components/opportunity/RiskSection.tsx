interface RiskSectionProps {
  riskConsiderations: string
}

export function RiskSection({ riskConsiderations }: RiskSectionProps) {
  return (
    <section>
      <h2 className="text-2xl font-serif text-text-primary mb-4">Risk Considerations</h2>
      <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
        <p className="text-base text-amber-900 leading-relaxed">{riskConsiderations}</p>
      </div>
      <p className="mt-3 text-xs text-text-muted">
        This product should not make medical claims or provide clinical treatment. Position as education, behavior support, or coaching.
      </p>
    </section>
  )
}
