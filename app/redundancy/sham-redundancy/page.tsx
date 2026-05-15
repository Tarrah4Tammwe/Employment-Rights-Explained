import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is sham redundancy? — Employment Rights Explained",
  description: "Sham redundancy is when your employer calls it redundancy but actually dismisses you for misconduct, poor performance, or another reason.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/redundancy/sham-redundancy" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is sham redundancy?</h1>
      <div className="answer-verdict">Sham redundancy is when your employer falsely claims redundancy to dismiss you for a real reason like misconduct or poor performance. It's unfair dismissal and you can claim full compensation.</div>
      <div className="answer-body">
        <p>Sham redundancy is when your employer uses "redundancy" as a cover-up. They don't actually need to remove the job—they want you gone for another reason (you're slow, you complained, your manager dislikes you) so they call it redundancy. It's dishonest and it's unlawful.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Signs of sham redundancy</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Your job role is advertised again weeks after "redundancy"</li>
          <li>The role is restructured but essentially the same work</li>
          <li>Your employer has never mentioned the job being at risk before suddenly declaring redundancy</li>
          <li>Other employees doing similar work are kept on</li>
          <li>The timing follows a complaint or request (maternity leave, flexible working, raising a concern)</li>
          <li>Your employer offers you a new job on worse terms, then calls it redundancy when you refuse</li>
          <li>No genuine consultation happens—it's just announced</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">How to prove it's sham</h2>
      <div className="answer-body">
        <p>You'd need evidence showing the real reason: emails showing your employer blaming your performance, witness statements, proof the job was advertised again, comparators doing the same job. Document everything.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What happens if proven sham?</h2>
      <div className="answer-body">
        <p>It's unfair dismissal, not genuine redundancy. You can claim unfair dismissal compensation, which is often higher than redundancy pay. You may also claim discrimination if the real reason is a protected characteristic (age, pregnancy, disability, etc.).</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/redundancy/what-is-redundancy">What is redundancy?</Link></li>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
