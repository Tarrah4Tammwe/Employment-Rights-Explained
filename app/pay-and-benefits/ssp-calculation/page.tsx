import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How is statutory sick pay calculated? — Employment Rights Explained",
  description: "SSP is £111.35/week but capped at 90% of your average weekly earnings if you earn less.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/pay-and-benefits/ssp-calculation" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">How is statutory sick pay calculated?</h1>
      <div className="answer-verdict">SSP is £111.35/week (April 2026), or 90% of your average weekly earnings if lower. It's capped at the statutory rate.</div>
      <div className="answer-body">
        <p>Statutory Sick Pay is £111.35/week (April 2026 rate), but there's a calculation that matters for some people. If you normally earn very little, you might get less. If you earn normally, you get the full statutory rate.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">The SSP calculation</h2>
      <div className="answer-body">
        <p>SSP is whichever is <strong>lower</strong>:</p>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>£111.35/week (April 2026 statutory rate), OR</li>
          <li>90% of your average weekly earnings over the previous 8 weeks</li>
        </ul>
        <p>So if you earn £150/week, 90% = £135/week. You'd get £111.35 (the lower amount). If you earn £100/week, 90% = £90/week. You'd get £90 (the lower amount).</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Example</h2>
      <div className="answer-body">
        <p><strong>You earn £400/week. You're off sick for 1 week.</strong></p>
        <p>90% of £400 = £360. But the statutory rate is £111.35. You get £111.35 (lower amount).</p>
        <p><strong>You earn £90/week. You're off sick for 1 week.</strong></p>
        <p>90% of £90 = £81. The statutory rate is £111.35. You get £81 (lower amount).</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Calculating average weekly earnings</h2>
      <div className="answer-body">
        <p>Your average weekly earnings are calculated over the 8 weeks before the sickness started. This includes:</p>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>Your regular salary</li>
          <li>Bonuses, commission, tips that are regular</li>
          <li>Overtime that's contractual</li>
        </ul>
        <p>It doesn't include:</p>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>One-off bonuses</li>
          <li>Discretionary overtime</li>
          <li>Holiday pay (usually)</li>
        </ul>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/pay-and-benefits/statutory-sick-pay-explained">What is statutory sick pay?</Link></li>
          <li><Link href="/pay-and-benefits/statutory-annual-leave">What is statutory annual leave?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
