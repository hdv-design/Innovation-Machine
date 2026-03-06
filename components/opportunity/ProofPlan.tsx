interface ProofPlanProps {
  proofPlan: string
}

export function ProofPlan({ proofPlan }: ProofPlanProps) {
  return (
    <section>
      <h2 className="text-2xl font-serif text-text-primary mb-2">Proof Plan</h2>
      <p className="text-sm text-text-secondary mb-4">
        How to validate this opportunity before committing to a build.
      </p>
      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5">
        <p className="text-base text-emerald-900 leading-relaxed">{proofPlan}</p>
      </div>
    </section>
  )
}
