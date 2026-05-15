import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is constructive dismissal? — Employment Rights Explained",
  description: "Constructive dismissal is when you're forced to resign because your employer makes work impossible.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/dismissal/constructive-dismissal-explained" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is constructive dismissal?</h1>
      <div className="answer-verdict">Constructive dismissal is when your employer makes your job impossible—you're forced to resign—but it counts as dismissal for legal purposes. You can claim unfair dismissal.</div>
      <div className="answer-body">
        <p>Constructive dismissal is when your employer doesn't fire you—you resign—but they've made your working conditions so bad that you had no real choice. The law treats this as dismissal because your employer forced you out.</p>
        <p>This protects you from employers who use horrible conditions as a way to avoid formal dismissal procedures. If they make work unbearable, you can leave and still claim unfair dismissal.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What makes work so bad it counts as dismissal?</h2>
      <div className="answer-body">
        <p>Your employer must breach the fundamental terms of your contract. This means a serious, deliberate breach that shows they don't intend to be bound by the contract—not just being difficult or unpleasant.</p>
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Refusing to pay you or substantial pay cuts without agreement</li>
          <li>Removing your main duties or demoting you without agreement</li>
          <li>Harassment, bullying, or discriminatory behaviour that your employer won't stop</li>
          <li>Forcing you to work in unsafe conditions after raising concerns</li>
          <li>Fundamentally changing your working hours or location</li>
          <li>Preventing you from doing your job (removing tools, access, or support)</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Important: You must leave reasonably quickly</h2>
      <div className="answer-body">
        <p>You cannot accept the breach, continue working for months, then claim constructive dismissal. You must resign <strong>within a reasonable time</strong> of the breach. Staying on shows you've accepted the new conditions.</p>
        <p>What's "reasonable" depends on circumstances, but generally weeks not months. If you stay on for months, you're accepting the situation and lose your right to claim.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">How to claim constructive dismissal</h2>
      <div className="answer-body">
        <p><strong>Resign in writing.</strong> Make clear you're resigning due to your employer's breach. State what the breach was specifically.</p>
        <p><strong>Contact ACAS.</strong> Within 3 months minus 1 day of your resignation, call ACAS on 0300 123 1100 to start early conciliation.</p>
        <p><strong>Document the breach.</strong> Gather evidence: emails, messages, dates, witnesses, details of how the breach affected you.</p>
        <p><strong>2 years service still applies.</strong> You need 2 years employment (changing to 6 months in January 2027) unless the breach was also discrimination, whistleblowing, or another protected reason (in which case, no service requirement).</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
          <li><Link href="/dismissal/when-can-i-claim-unfair-dismissal">When can I claim unfair dismissal?</Link></li>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
