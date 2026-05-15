import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is redundancy? — Employment Rights Explained",
  description: "Redundancy is when your job role genuinely no longer exists. Your employer must follow fair process and pay redundancy pay.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/redundancy/what-is-redundancy" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is redundancy?</h1>
      <div className="answer-verdict">Redundancy is when your job role genuinely no longer exists due to business closure, reorganisation, or reduced need for employees. It's a fair reason for dismissal if handled properly.</div>
      <div className="answer-body">
        <p>Redundancy happens when your employer has a genuine business need to remove a job role—not because of your performance, but because the work itself is no longer needed. Your employer doesn't need your job to go away entirely; they can make you redundant from a role even if they hire someone to do the work differently.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Real redundancy vs sham redundancy</h2>
      <div className="answer-body">
        <p><strong>Real redundancy:</strong> The business closing, the office relocating (and you can't/won't go), the need for fewer staff, or automation replacing the role.</p>
        <p><strong>Sham redundancy:</strong> Your employer calls it redundancy but actually dismisses you for misconduct, poor performance, or because they don't like you. If it's sham, it's unfair dismissal.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Redundancy rights</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Consultation:</strong> Your employer should consult with you and other potentially affected employees</li>
          <li><strong>Fair selection:</strong> If multiple people could be made redundant, selection must be fair and objective</li>
          <li><strong>Redundancy pay:</strong> You're entitled to statutory redundancy pay based on age, length of service, and weekly pay</li>
          <li><strong>Notice:</strong> Your employer must give you notice (at least 2 weeks if you've worked 2 years)</li>
          <li><strong>Right to appeal:</strong> You should be able to appeal the redundancy decision</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Redundancy pay calculation</h2>
      <div className="answer-body">
        <p>Like the basic unfair dismissal award, redundancy pay is:</p>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>Under 22: 0.5 week's pay per year of service (max 2 weeks)</li>
          <li>Age 22–40: 1 week's pay per year of service</li>
          <li>Age 41+: 1.5 weeks' pay per year of service (max 20 weeks)</li>
        </ul>
        <p>Weekly pay is capped at £645 (April 2026 rate). Example: Age 35, 8 years service, earning £500/week = £4,000 redundancy pay.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What happens if redundancy is unfair?</h2>
      <div className="answer-body">
        <p>If your employer dismisses you as "redundant" but it's actually because of misconduct, poor performance, or discrimination, that's unfair dismissal—and you can claim compensation beyond the statutory redundancy pay.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/redundancy/redundancy-pay-calculator">How much redundancy pay am I entitled to?</Link></li>
          <li><Link href="/redundancy/redundancy-consultation-period">What is a redundancy consultation period?</Link></li>
          <li><Link href="/redundancy/sham-redundancy">What is sham redundancy?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
