import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How is fair selection for redundancy done? — Employment Rights Explained",
  description: "Fair redundancy selection uses objective criteria like skills, performance, or LIFO (last in, first out).",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/redundancy/selection-criteria-redundancy" },
};

export const metadata: Metadata = {
  title: "How is fair selection for redundancy done? — Employment Rights Explained",
  description: "Fair redundancy selection uses objective criteria. LIFO, performance, and skills are common—but must be applied fairly.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/redundancy/selection-criteria-redundancy" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">How is fair selection for redundancy done?</h1>
      <div className="answer-verdict">Fair selection uses objective criteria like length of service (LIFO), skills, performance, or attendance. The criteria must be applied consistently and fairly to all staff.</div>
      <div className="answer-body">
        <p>When multiple people could be made redundant, your employer must select fairly. They can't just pick you because they don't like you or want to cut costs on higher-paid staff. Selection must be based on objective criteria applied consistently.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Common fair selection criteria</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>LIFO (Last In First Out):</strong> Those with shortest service go first. Simple and objective.</li>
          <li><strong>Performance:</strong> Those with lowest performance ratings. But must be fair and not discriminatory.</li>
          <li><strong>Skills and qualifications:</strong> Those with skills less needed in the new structure.</li>
          <li><strong>Attendance:</strong> Those with worst attendance records. But medical absences must be treated carefully.</li>
          <li><strong>Flexibility:</strong> Those unwilling to retrain or move to other roles.</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What makes selection unfair?</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Applying criteria inconsistently (some people with poor performance kept, others with better performance selected)</li>
          <li>Criteria that indirectly discriminate (e.g. always selecting part-time workers, which disproportionately affects women)</li>
          <li>No criteria at all—just picking people your employer doesn't like</li>
          <li>Selecting people who were planning to take maternity leave, parental leave, or disability leave</li>
          <li>Selecting based on age, even indirectly</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Right to appeal</h2>
      <div className="answer-body">
        <p>You have the right to appeal the selection decision. Your employer must listen to your case and genuinely reconsider. If they made an error in applying criteria, you might be taken off the redundancy list.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/redundancy/what-is-redundancy">What is redundancy?</Link></li>
          <li><Link href="/redundancy/redundancy-consultation-period">What is a redundancy consultation period?</Link></li>
          <li><Link href="/discrimination/discrimination-at-work">What is discrimination at work?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
