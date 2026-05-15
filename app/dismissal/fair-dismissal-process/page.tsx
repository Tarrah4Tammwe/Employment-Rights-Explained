import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is a fair dismissal process? — Employment Rights Explained",
  description: "A fair dismissal requires a valid reason and a fair process. Your employer must investigate, notify you, give you a hearing, and allow appeal.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/dismissal/fair-dismissal-process" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is a fair dismissal process?</h1>
      <div className="answer-verdict">A fair dismissal requires both a valid reason AND a fair process. Even with a fair reason, dismissal is unfair if your employer skips key steps like investigation, notification, hearing, and appeal.</div>
      <div className="answer-body">
        <p>Having a fair reason (conduct, capability, redundancy) is only half the story. Your employer must also follow a fair process. If they skip steps, the dismissal is unfair—even if the reason was solid.</p>
        <p>The main steps are: investigate, notify, hold a disciplinary hearing where you can be heard, and allow appeal. Your employer doesn't need a lawyer, but you can bring a colleague or union rep.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">The fair process: main steps</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Investigation:</strong> For misconduct, your employer must investigate first. Gather facts, evidence, and statements. They can't just assume you're guilty.</li>
          <li><strong>Notification:</strong> Tell you in writing what you're accused of, what the evidence is, and when the hearing will be. Give you enough time to prepare (at least 5 days).</li>
          <li><strong>Disciplinary hearing:</strong> You have the right to attend, hear the allegations, see the evidence, and explain yourself. You can bring a colleague or union rep to support you.</li>
          <li><strong>Decision:</strong> Your employer considers your response, decides if dismissal is justified, and tells you the outcome in writing with reasons.</li>
          <li><strong>Appeal:</strong> You have the right to appeal to someone not involved in the original decision. The appeal is a genuine review, not just a formality.</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What happens if steps are skipped?</h2>
      <div className="answer-body">
        <p>If your employer dismisses you without following these steps, the dismissal is unfair—even if they had a fair reason. For example:</p>
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>No investigation before dismissal for alleged misconduct = unfair</li>
          <li>No hearing where you can explain yourself = unfair</li>
          <li>No appeal right or sham appeal = unfair</li>
          <li>Dismissal announced before the hearing = unfair</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Who can represent you?</h2>
      <div className="answer-body">
        <p>You have the statutory right to be accompanied at a disciplinary hearing by a colleague or union rep. They can listen, advise, and help you speak, but they usually cannot do all the talking for you. Your employer cannot deny you this right.</p>
        <p>You can also bring a solicitor or barrister, but your employer doesn't have to agree to this—they only need to allow a colleague or union rep.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What to do if you've been dismissed without fair process</h2>
      <div className="answer-body">
        <p><strong>Document everything.</strong> Write down what happened, what steps were skipped, and when.</p>
        <p><strong>Contact ACAS quickly.</strong> You have 3 months minus 1 day from dismissal to start ACAS conciliation. Call 0300 123 1100.</p>
        <p><strong>Gather evidence.</strong> Emails, meeting notes, your contract, anything showing what process was (or wasn't) followed.</p>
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
