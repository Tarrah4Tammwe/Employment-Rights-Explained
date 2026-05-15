import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is ACAS early conciliation? — Employment Rights Explained",
  description: "ACAS early conciliation is a free, mandatory process before claiming at employment tribunal. Both sides try to agree.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/tribunal/acas-early-conciliation" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is ACAS early conciliation?</h1>
      <div className="answer-verdict">ACAS early conciliation is a free, mandatory process before making a tribunal claim. A neutral ACAS adviser helps you and your employer try to reach agreement.</div>
      <div className="answer-body">
        <p>Before you can make a claim at employment tribunal, you must go through ACAS early conciliation. This is a free service where an independent ACAS adviser tries to help you and your employer reach agreement without going to tribunal. It's mandatory—you cannot skip it, but it often settles disputes quickly.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">How to start ACAS early conciliation</h2>
      <div className="answer-body">
        <p><strong>Call ACAS: 0300 123 1100</strong> (free call, available Mon-Fri 8am-6pm)</p>
        <p>Or visit: www.acas.org.uk/conciliation</p>
        <p>Tell ACAS the basics: your name, your employer, what the dispute is about. They'll register you for early conciliation.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What happens next?</h2>
      <div className="answer-body">
        <ol className="list-decimal list-inside space-y-3 ml-2">
          <li><strong>ACAS contacts both sides.</strong> They reach out to you and your employer to explain the process.</li>
          <li><strong>Conciliation calls.</strong> An ACAS adviser calls you separately (confidential), then calls your employer separately. They listen to both sides.</li>
          <li><strong>Settlement discussions.</strong> ACAS helps identify common ground and tries to work towards agreement. This takes 1-4 weeks.</li>
          <li><strong>Outcome:</strong> Either you agree (settlement), or you don't, and ACAS issues a "certificate" to say conciliation is done.</li>
        </ol>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Why ACAS?</h2>
      <div className="answer-body">
        <p><strong>It's free.</strong> No cost to you or your employer.</p>
        <p><strong>It's confidential.</strong> What you tell ACAS cannot be used against you in tribunal later.</p>
        <p><strong>It settles most cases.</strong> Around 25-30% of cases settle through ACAS.</p>
        <p><strong>It's quick.</strong> 1-4 weeks instead of tribunal (which takes 6-12 months).</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">If conciliation fails</h2>
      <div className="answer-body">
        <p>ACAS issues a "certificate" saying they've tried and failed. You then have 3 months to submit your claim (ET1 form) to the Employment Tribunal. But you cannot submit to tribunal without first going through ACAS—except in rare cases.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Time limits</h2>
      <div className="answer-body">
        <p>You must contact ACAS within 3 months minus 1 day of when you were dismissed (or discriminated against, etc.). If you contact ACAS in time, the clock stops—you have an extra 3 months after ACAS finishes to submit to tribunal.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/tribunal/employment-tribunal-claim">How do I make a claim at an employment tribunal?</Link></li>
          <li><Link href="/tribunal/tribunal-3-month-deadline">What is the 3-month deadline?</Link></li>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
