import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is the 3-month deadline for employment tribunal claims? — Employment Rights Explained",
  description: "You have 3 months minus 1 day from dismissal/discrimination to contact ACAS. After that, you lose the right to claim.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/tribunal/tribunal-3-month-deadline" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is the 3-month deadline for employment tribunal claims?</h1>
      <div className="answer-verdict">You have 3 months minus 1 day from dismissal (or discrimination) to contact ACAS. After that, you lose the right to claim—with very few exceptions.</div>
      <div className="answer-body">
        <p>The 3-month deadline is strict and almost never extended. If you miss it, you cannot make a tribunal claim (with rare exceptions). This is one of the most important dates to remember.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">When does the clock start?</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Unfair dismissal:</strong> From the date you were dismissed (last day of work, not end of notice period)</li>
          <li><strong>Discrimination:</strong> From the date the discrimination happened (or last act of discrimination)</li>
          <li><strong>Ongoing discrimination:</strong> From the last act (so if harassment continues, the clock restarts each time)</li>
          <li><strong>Wages not paid:</strong> From the date the payment was due</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">The exact deadline</h2>
      <div className="answer-body">
        <p>It's 3 months minus 1 day. Example: dismissed on 15 May → deadline is 14 August. No exceptions for weekends or bank holidays—14 August is the deadline whether it's a Saturday or not. You can contact ACAS any time up to and including 14 August. After midnight on 14 August, you've missed it.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What does "contact ACAS" mean?</h2>
      <div className="answer-body">
        <p>Calling ACAS or submitting a form on their website counts. Sending ACAS an email or letter also counts if received before the deadline. But you must contact ACAS—contacting your employer, your union, or a solicitor does NOT stop the clock.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What if you miss it?</h2>
      <div className="answer-body">
        <p>You lose the right to claim. Very rarely, a tribunal will allow a late claim if it was "not reasonably practicable" to meet the deadline—but being busy, forgetting, or relying on someone else to contact ACAS do NOT count as exceptions. Serious illness or emergency abroad might—but you'd need strong evidence.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">After ACAS, you get extra time</h2>
      <div className="answer-body">
        <p>Once you contact ACAS within the 3-month deadline, the clock stops. ACAS then has 1 month (or more if both sides agree) to try conciliation. After ACAS issues a certificate, you have another 3 months to submit your claim (ET1) to the tribunal.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
          <li><Link href="/tribunal/employment-tribunal-claim">How do I make a claim at an employment tribunal?</Link></li>
          <li><Link href="/dismissal/when-can-i-claim-unfair-dismissal">When can I claim unfair dismissal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
