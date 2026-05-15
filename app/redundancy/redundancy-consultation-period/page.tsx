import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is a redundancy consultation period? — Employment Rights Explained",
  description: "Your employer must consult with you about redundancy before deciding. Consultation must be meaningful, not just a formality.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/redundancy/redundancy-consultation-period" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is a redundancy consultation period?</h1>
      <div className="answer-verdict">Consultation is when your employer discusses redundancy with you before deciding. It must be genuine and give you a chance to raise concerns or propose alternatives.</div>
      <div className="answer-body">
        <p>Before making you redundant, your employer must consult with you. This means actually discussing the redundancy, not just telling you it's happening. Consultation must be genuine—you have the right to raise concerns, ask questions, and even propose alternatives to redundancy.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What makes consultation fair?</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Timing:</strong> Consultation must happen before the redundancy decision, not after</li>
          <li><strong>Information:</strong> Your employer should explain why redundancy is necessary, not just assume it</li>
          <li><strong>Genuine discussion:</strong> You should be given chance to raise questions and concerns</li>
          <li><strong>Alternatives:</strong> Your employer should consider redeployment or other options to avoid redundancy</li>
          <li><strong>Fair selection:</strong> If multiple people could be made redundant, selection criteria should be fair and objective</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What happens if consultation is unfair?</h2>
      <div className="answer-body">
        <p>If your employer skips consultation or makes it a sham (consulting for show, then deciding in advance), the redundancy is unfair dismissal. You can claim unfair dismissal compensation beyond statutory redundancy pay.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Multi-employer redundancies</h2>
      <div className="answer-body">
        <p>If 20+ employees are made redundant, your employer must consult with union representatives or elected employee representatives. They can't just consult individuals—it must be collective.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/redundancy/what-is-redundancy">What is redundancy?</Link></li>
          <li><Link href="/redundancy/selection-criteria-redundancy">How is fair selection for redundancy done?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
