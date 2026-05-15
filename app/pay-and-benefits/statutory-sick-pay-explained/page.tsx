import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is statutory sick pay? — Employment Rights Explained",
  description: "Statutory Sick Pay (SSP) is £111.35/week (April 2026). You get it for up to 28 weeks if off sick.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/pay-and-benefits/statutory-sick-pay-explained" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is statutory sick pay?</h1>
      <div className="answer-verdict">Statutory Sick Pay (SSP) is £111.35/week (April 2026). You're entitled if you're off sick for at least 4 days, employed, and earn above the lower earnings limit.</div>
      <div className="answer-body">
        <p>If you're too ill to work, you're entitled to Statutory Sick Pay (SSP). This is a minimum—your contract may offer more. SSP is paid at a fixed rate for up to 28 weeks per absence.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Who gets SSP?</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>You're employed (includes apprentices)</li>
          <li>You earn at least £175/week (the Lower Earnings Limit—April 2026 figure)</li>
          <li>You're off sick for 4 or more consecutive days</li>
          <li>You've provided proper notice/evidence (fit note from GP, company absence procedure)</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">How much is SSP?</h2>
      <div className="answer-body">
        <p><strong>£111.35/week</strong> (April 2026 rate—this changes annually). This is the statutory minimum. Your contract may promise more.</p>
        <p>SSP is paid weekly or as part of your regular pay. It's taxed as normal salary.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">How long can you get SSP?</h2>
      <div className="answer-body">
        <p>Up to 28 weeks per period of incapacity to work. If you're off sick for 3 weeks, then return to work for 1 week, then are sick again, the clock restarts. But 2+ weeks means a new period of incapacity.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What about the first 3 days?</h2>
      <div className="answer-body">
        <p>The first 3 days of sickness are "Waiting Days"—you usually don't get paid SSP for these. Your employer can choose to pay you for waiting days (many do), but they're not required to.</p>
        <p>From the 4th day onwards, you get SSP.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Fit notes</h2>
      <div className="answer-body">
        <p>Your employer can ask for a fit note (previously called a sick note) from your GP if you're off for more than 7 consecutive days. You pay for the fit note, not your employer.</p>
        <p>Your employer cannot ask for a medical report or GP letter to justify SSP claims of 7 days or less.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/pay-and-benefits/ssp-calculation">How is SSP calculated?</Link></li>
          <li><Link href="/pay-and-benefits/statutory-annual-leave">What is statutory annual leave?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
