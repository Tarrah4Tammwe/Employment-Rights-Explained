import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How much redundancy pay am I entitled to? — Employment Rights Explained",
  description: "Redundancy pay is based on age, length of service, and weekly pay capped at £645 (April 2026).",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/redundancy/redundancy-pay-calculator" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">How much redundancy pay am I entitled to?</h1>
      <div className="answer-verdict">Redundancy pay is calculated using your age, years of service, and weekly earnings (capped at £645 as of April 2026).</div>
      <div className="answer-body">
        <p>Statutory redundancy pay formula: weeks' pay × number of years service. The number of weeks' pay depends on your age.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">The calculation</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li><strong>Under 22:</strong> 0.5 week's pay per year of service (max 2 weeks total)</li>
          <li><strong>Age 22–40:</strong> 1 week's pay per year of service</li>
          <li><strong>Age 41+:</strong> 1.5 weeks' pay per year of service (max 20 weeks total)</li>
        </ul>
        <p>Weekly pay capped at £645 (April 2026).</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Examples</h2>
      <div className="answer-body">
        <p><strong>Age 25, 6 years service, earns £500/week:</strong></p>
        <p>1 week × 6 years = 6 weeks' pay. 6 × £500 = <strong>£3,000</strong></p>
        <p><strong>Age 45, 10 years service, earns £700/week (capped at £645):</strong></p>
        <p>1.5 weeks × 10 years = 15 weeks' pay. 15 × £645 = <strong>£9,675</strong></p>
        <p><strong>Age 19, 1 year service, earns £300/week:</strong></p>
        <p>0.5 weeks × 1 year = 0.5 weeks' pay. 0.5 × £300 = <strong>£150</strong></p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Important: Service requirement</h2>
      <div className="answer-body">
        <p>You only get redundancy pay if you've worked there for at least <strong>2 years</strong> (changing to 6 months in January 2027). If you haven't reached 2 years, you don't get statutory redundancy pay.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Weekly pay calculation</h2>
      <div className="answer-body">
        <p>For salaried employees, weekly pay = annual salary ÷ 52. For hourly workers, it's your hourly rate × hours per week. For those with variable hours, it's calculated differently—your employer should work it out.</p>
        <p>The cap (£645 in April 2026) applies regardless of what you actually earn. If you earn £1,000/week, you're still capped at £645 for redundancy purposes.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/redundancy/what-is-redundancy">What is redundancy?</Link></li>
          <li><Link href="/redundancy/redundancy-consultation-period">What is a redundancy consultation period?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
