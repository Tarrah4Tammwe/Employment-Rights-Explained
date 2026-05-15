import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is payment in lieu of notice (PILON)? — Employment Rights Explained",
  description: "Payment in lieu of notice is when your employer pays you instead of having you work your notice period.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/pay-and-benefits/payment-in-lieu-of-notice" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is payment in lieu of notice?</h1>
      <div className="answer-verdict">Payment in lieu of notice (PILON) is when your employer pays you a lump sum for your remaining notice period instead of having you work it.</div>
      <div className="answer-body">
        <p>Instead of working your 2 weeks (or longer) notice, your employer can pay you off and ask you to leave immediately. This is called PILON—Payment In Lieu Of Notice.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">How PILON works</h2>
      <div className="answer-body">
        <p>Your employer has 2 weeks notice period to give you. Instead of you working those 2 weeks, they can offer you a lump sum and say "you can go today". The payment covers the wages you would have earned during those 2 weeks.</p>
        <p>PILON is entirely your employer's choice (unless your contract guarantees it). They cannot force you to accept it—you can insist on working your notice and getting paid. But in practice, most employers prefer it.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What PILON should include</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Your basic salary for the notice period (2 weeks × your weekly pay)</li>
          <li>Any bonuses or commissions due for that period (if contractually entitled)</li>
          <li>Pension contributions for the notice period</li>
          <li>Benefits (health insurance, company car) for the notice period</li>
        </ul>
        <p>It should NOT include pay for accrued but unused holiday—that's a separate entitlement.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Tax treatment of PILON</h2>
      <div className="answer-body">
        <p>PILON is normally subject to income tax as if you were receiving your salary. This isn't a tax-free payment—it's replacement pay. So if you'd earn £1,000/week and get 2 weeks PILON, that £2,000 is taxed as normal salary.</p>
        <p>This matters because PILON might push you into a higher tax band (e.g. into 40% tax) even though it's just replacement pay.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Can I refuse PILON?</h2>
      <div className="answer-body">
        <p>Technically yes. If your contract doesn't allow PILON, you can insist on working your notice. But in practice, if your employer wants you gone, they'll offer PILON and expect you to accept.</p>
        <p>If you're facing redundancy or dismissal and want a quick exit, PILON is often better—you get paid and can move on immediately. But check the amount is correct (full notice period pay, no deductions).</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/pay-and-benefits/notice-period-rights">What notice period am I entitled to?</Link></li>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
