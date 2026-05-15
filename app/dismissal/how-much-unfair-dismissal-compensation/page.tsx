import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How much compensation can I get for unfair dismissal? — Employment Rights Explained",
  description: "Unfair dismissal compensation includes basic award and compensatory award. Maximum is now £123,543 (April 2026).",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/dismissal/how-much-unfair-dismissal-compensation" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">How much compensation can I get for unfair dismissal?</h1>
      <div className="answer-verdict">Unfair dismissal compensation has two parts: basic award (linked to age and service) and compensatory award (lost earnings and loss). Maximum is £123,543 as of April 2026.</div>
      <div className="answer-body">
        <p>Compensation for unfair dismissal is not unlimited. There are two separate awards: a basic award (based on your age, length of service, and weekly pay) and a compensatory award (based on what you've lost and your prospects).</p>
        <p>The combined maximum is currently £123,543 as of April 2026, though this figure changes annually.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Basic award</h2>
      <div className="answer-body">
        <p>The basic award is calculated like redundancy pay. It depends on your age, length of service, and weekly pay (capped at £645 per week as of April 2026).</p>
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Under 22: 0.5 week's pay per year of service (maximum 2 weeks)</li>
          <li>Age 22–40: 1 week's pay per year of service</li>
          <li>Age 41+: 1.5 weeks' pay per year of service (maximum 20 weeks)</li>
        </ul>
        <p>Example: You're 35, worked there 8 years, and earn £400/week. Basic award = £400 × 8 = £3,200.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Compensatory award</h2>
      <div className="answer-body">
        <p>This covers what you've actually lost: lost wages from dismissal to now, loss of future earnings (if you haven't found new work), loss of benefits, pension rights, and any other financial damage.</p>
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Lost wages:</strong> From dismissal date until now or until you found new work</li>
          <li><strong>Future loss:</strong> If dismissed earning £30,000/year but now earning £22,000, the difference is claimed (limited to a reasonable future period, usually 2-3 years)</li>
          <li><strong>Benefits:</strong> Loss of pension contributions, health insurance, bonus</li>
          <li><strong>Other losses:</strong> Court/tribunal costs, professional fees</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Mitigation duty</h2>
      <div className="answer-body">
        <p>You have a duty to mitigate—meaning you must take reasonable steps to find new work. If you sit idle and claim lost wages for 2 years, a tribunal will reduce your award because you could have found work sooner.</p>
        <p>Job searching, taking lower-paid work, retraining—these show you're mitigating. The more effort you show, the higher your award will be.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Reductions to compensation</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Contributory fault:</strong> If you contributed to your dismissal (misconduct, poor performance), compensation can be reduced up to 100%</li>
          <li><strong>Failure to mitigate:</strong> If you haven't tried to find work, compensation is reduced</li>
          <li><strong>No reasonable chance of reinstatement:</strong> If you couldn't realistically be reinstated anyway, compensation is reduced</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Automatically unfair dismissal</h2>
      <div className="answer-body">
        <p>Compensation for automatically unfair dismissal (pregnancy, whistleblowing, etc.) is often higher because the basic award cannot be reduced for contributory fault, and tribunals typically award more for compensatory loss.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
          <li><Link href="/dismissal/when-can-i-claim-unfair-dismissal">When can I claim unfair dismissal?</Link></li>
          <li><Link href="/tribunal/employment-tribunal-claim">How do I make a claim at an employment tribunal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
