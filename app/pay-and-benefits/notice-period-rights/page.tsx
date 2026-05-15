import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What notice period am I entitled to? — Employment Rights Explained",
  description: "You're entitled to statutory notice: 1 week after 1 month, 2 weeks after 2 years. Your contract may say more.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/pay-and-benefits/notice-period-rights" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What notice period am I entitled to?</h1>
      <div className="answer-verdict">You're entitled to minimum statutory notice: 1 week after 1 month, 2 weeks after 2 years. Your contract can offer more.</div>
      <div className="answer-body">
        <p>By law, your employer must give you notice before dismissing you (except in cases of gross misconduct). The minimum notice depends on how long you've worked there. Your contract may promise more.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Statutory notice rights</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>First month:</strong> No statutory notice requirement. Your employer can dismiss with no notice (though they should follow a fair process).</li>
          <li><strong>After 1 month:</strong> Your employer must give you at least 1 week notice</li>
          <li><strong>After 2 years:</strong> Your employer must give you at least 2 weeks notice</li>
          <li><strong>After 5 years or longer:</strong> The statutory notice remains 2 weeks—it doesn't increase further</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Your obligation to give notice</h2>
      <div className="answer-body">
        <p>You must also give notice when you resign. The amount depends on your contract. If your contract doesn't specify, you're only required to give "reasonable" notice (usually 1 week). But check your contract—many require 2-4 weeks.</p>
        <p>If you walk out without notice, your employer might claim you breached your contract and withhold final pay. Give proper notice if possible.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Garden leave</h2>
      <div className="answer-body">
        <p>Your employer can place you on "garden leave" during your notice period—you get paid but don't come to work. This prevents you from working for a rival. Some contracts allow this; some don't. Check yours.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Payment in lieu of notice (PILON)</h2>
      <div className="answer-body">
        <p>Your employer can pay you off instead of having you work your notice. If your contract allows it, they can give you a lump sum for the remaining notice period and you leave immediately. This is at your employer's choice, not yours—unless your contract guarantees it.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/pay-and-benefits/payment-in-lieu-of-notice">What is payment in lieu of notice?</Link></li>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
