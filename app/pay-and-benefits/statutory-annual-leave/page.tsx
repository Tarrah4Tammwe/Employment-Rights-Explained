import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is statutory annual leave? — Employment Rights Explained",
  description: "You're entitled to 5.6 weeks holiday per year (20 days for 5-day week), paid at your normal rate.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/pay-and-benefits/statutory-annual-leave" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is statutory annual leave?</h1>
      <div className="answer-verdict">You're entitled to at least 5.6 weeks paid holiday per year (20 days for a 5-day week). Bank holidays may or may not count towards this depending on your contract.</div>
      <div className="answer-body">
        <p>Every employee is entitled to paid time off. The statutory minimum is 5.6 weeks per year. Your contract can offer more. You're paid your normal rate for holiday.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">How much leave do you get?</h2>
      <div className="answer-body">
        <p><strong>5.6 weeks per year minimum.</strong> This is roughly 20 days for a standard 5-day week.</p>
        <p>The calculation: your weekly hours × 5.6 = annual leave entitlement. For a 40-hour week, that's 224 hours/year (or 28 days).</p>
        <p>If you work part-time (20 hours/week), your leave is 112 hours/year (also pro-rata).</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Bank holidays</h2>
      <div className="answer-body">
        <p>This depends on your contract. Some contracts include bank holidays in the 5.6 weeks (so 20 days takes up statutory leave). Others are separate. Check your contract.</p>
        <p>If you work weekends or shifts and don't get standard bank holidays off, your leave entitlement isn't reduced—you still get 5.6 weeks.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">When can you take leave?</h2>
      <div className="answer-body">
        <p>Your employer decides when you take leave (subject to reasonable notice). You can request times, but your employer can refuse if business needs require it. You cannot carry over unused leave unless your contract allows it (and even then, at least 2 weeks must be used each year).</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Payment for unused leave</h2>
      <div className="answer-body">
        <p>If you leave your job, your employer must pay you for accrued but unused holiday. This is a legal entitlement—your employer cannot withhold it.</p>
        <p>If you've had 15 days off from a 20-day entitlement and leave, you should be paid for the remaining 5 days.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Calculating holiday pay</h2>
      <div className="answer-body">
        <p>You're paid at your normal rate. For salaried employees, this is simple—your salary divided by the number of working days, × number of holiday days. For hourly workers, it's hourly rate × hours.</p>
        <p>Bonuses and commissions: These don't automatically become part of holiday pay unless your contract says they do. Check your contract.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/pay-and-benefits/statutory-sick-pay-explained">What is statutory sick pay?</Link></li>
          <li><Link href="/pay-and-benefits/notice-period-rights">What notice period am I entitled to?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
