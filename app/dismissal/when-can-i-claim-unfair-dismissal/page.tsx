import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "When can I claim unfair dismissal? — Employment Rights Explained",
  description: "You need 2 years service (6 months from Jan 2027). You have 3 months minus 1 day from dismissal to claim.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/dismissal/when-can-i-claim-unfair-dismissal" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">When can I claim unfair dismissal?</h1>
      <div className="answer-verdict">You can claim unfair dismissal if you've worked there for 2 years (changing to 6 months in January 2027). You have 3 months minus 1 day from dismissal to start the process.</div>
      <div className="answer-body">
        <p>Unfair dismissal claims have strict time limits. You need a minimum service requirement and must act quickly. But remember: if you were dismissed for a protected reason (pregnancy, whistleblowing, discrimination), the service requirement doesn't apply—you can claim immediately.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Service requirement</h2>
      <div className="answer-body">
        <p><strong>Current (until 31 December 2026):</strong> You need 2 years continuous service with your employer.</p>
        <p><strong>From 1 January 2027:</strong> This drops to just 6 months. This is a major change—many more people will be protected.</p>
        <p><strong>Continuous service:</strong> Time off for legitimate reasons (sick leave, holiday, maternity leave, agreed unpaid leave) counts towards the 2 years. It doesn't break continuity.</p>
        <p><strong>Starting date:</strong> Service is counted from your official start date (first day of work), even if you had a probation period.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Time limit to claim</h2>
      <div className="answer-body">
        <p><strong>3 months minus 1 day.</strong> From the date you were dismissed, you have 3 months minus 1 day to contact ACAS and start early conciliation. After that, you cannot make a claim (with very limited exceptions).</p>
        <p>Example: Dismissed on 15 May → deadline is 14 August. Ring ACAS by then or lose the right to claim.</p>
        <p><strong>Acutally dismissed vs notice period:</strong> The clock starts from when you actually stop working, not from when your notice period would have ended (if you were asked to leave immediately).</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Exceptions: No service requirement needed</h2>
      <div className="answer-body">
        <p>If you were dismissed for certain protected reasons, there is NO service requirement. You can claim from day one:</p>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>Pregnancy or maternity</li>
          <li>Whistleblowing</li>
          <li>Trade union activity</li>
          <li>Jury service</li>
          <li>Asserting statutory rights (minimum wage, working time)</li>
          <li>Health and safety concerns</li>
          <li>Discrimination (age, sex, race, disability, etc.)</li>
          <li>Gender reassignment or marriage/civil partnership</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">How to start the clock</h2>
      <div className="answer-body">
        <p>Contact ACAS before the 3-month deadline. Call 0300 123 1100. They will register your claim for early conciliation. The clock stops once ACAS is involved, giving you time to negotiate.</p>
        <p><strong>Once conciliation is underway:</strong> ACAS has one month to try to help you and your employer agree. If successful, great. If not, ACAS issues a certificate after one month (or when both parties agree to stop).</p>
        <p><strong>After conciliation ends:</strong> You have 3 months from the date of the ACAS certificate to submit your ET1 form (tribunal claim) to the Employment Tribunal.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What if you miss the deadline?</h2>
      <div className="answer-body">
        <p>Usually you lose the right to claim. There are very limited exceptions—only if it was not reasonably practicable for you to meet the deadline (e.g. serious illness, emergency abroad). Forgetfulness doesn't count.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
          <li><Link href="/tribunal/employment-tribunal-claim">How do I make a claim at an employment tribunal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
