import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How can an employer select me for redundancy? — Employment Rights Explained",
  description: "Plain-English answer to: how can an employer select me for redundancy?",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/redundancy/selection-criteria-redundancy" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">How can an employer select me for redundancy?</h1>
      <div className="answer-verdict">This page is being updated with the latest 2026 employment law information.</div>
      <div className="answer-body">
        <p>Comprehensive answer coming soon. Check back shortly for detailed information about this topic.</p>
      </div>
      <div className="related-questions">
        <h3>Related topics</h3>
        <ul>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
