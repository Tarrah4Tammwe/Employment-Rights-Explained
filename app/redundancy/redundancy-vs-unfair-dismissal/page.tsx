import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What's the difference between redundancy and unfair dismissal? — Employment Rights Explained",
  description: "Redundancy is when the job role disappears. Unfair dismissal is when dismissal is wrong for any reason (conduct, capability, etc.).",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/redundancy/redundancy-vs-unfair-dismissal" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What's the difference between redundancy and unfair dismissal?</h1>
      <div className="answer-verdict">Redundancy is when the job role ends. Unfair dismissal is when dismissal breaks legal rules (fair reason, fair process, protected reasons, etc.).</div>
      <div className="answer-body">
        <p>These are related but different concepts. Redundancy is a specific type of dismissal that can be fair. Unfair dismissal is a legal claim about how dismissal was handled—which can apply to redundancy if it's done badly.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Redundancy</h2>
      <div className="answer-body">
        <p><strong>What it is:</strong> Your job role genuinely no longer exists (business closure, reorganisation, automation, reduced workload).</p>
        <p><strong>Fair process:</strong> Consultation, fair selection, redundancy pay based on age/service/pay.</p>
        <p><strong>Pay:</strong> Statutory redundancy + notice pay.</p>
        <p><strong>Service needed:</strong> 2 years (6 months from January 2027).</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Unfair dismissal</h2>
      <div className="answer-body">
        <p><strong>What it is:</strong> Dismissal that breaks the law. Could be for many reasons: no fair reason, no fair process, discrimination, protected reasons (whistleblowing, pregnancy), etc.</p>
        <p><strong>Fair process:</strong> Valid reason, fair investigation/hearing/appeal process.</p>
        <p><strong>Pay:</strong> Basic award + compensatory award (often higher than redundancy pay).</p>
        <p><strong>Service needed:</strong> 2 years (6 months from January 2027), except for protected reasons (no requirement).</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Example: when redundancy is unfair</h2>
      <div className="answer-body">
        <p><strong>Scenario:</strong> Your employer says you're made redundant, but: (a) no consultation happens, (b) your job role is advertised again 2 weeks later, (c) you were about to take maternity leave.</p>
        <p><strong>Result:</strong> This is unfair dismissal (and possibly pregnancy discrimination). You can claim unfair dismissal compensation—potentially more than redundancy pay.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Can you claim both?</h2>
      <div className="answer-body">
        <p>You claim unfair dismissal, not redundancy. But if genuine redundancy is unfairly handled, you get unfair dismissal compensation (which includes a "basic award" like redundancy pay, plus "compensatory award" for losses). Overall, compensation is usually higher than for fair redundancy.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/redundancy/what-is-redundancy">What is redundancy?</Link></li>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
