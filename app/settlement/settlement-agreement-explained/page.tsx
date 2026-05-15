import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is a settlement agreement? — Employment Rights Explained",
  description: "A settlement agreement is a contract where you agree not to pursue legal claims in exchange for money.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/settlement/settlement-agreement-explained" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is a settlement agreement?</h1>
      <div className="answer-verdict">A settlement agreement is when you and your employer agree on a payment and you give up the right to make legal claims. Read carefully and get legal advice before signing.</div>
      <div className="answer-body">
        <p>A settlement agreement is a contract where your employer offers you a sum of money and in return, you agree not to pursue legal claims against them (unfair dismissal, discrimination, etc.). It's a way to end disputes without tribunal.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">When might you get offered one?</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>After ACAS early conciliation (common settlement method)</li>
          <li>During redundancy process</li>
          <li>When a dispute arises and your employer wants to settle before tribunal</li>
          <li>As a severance package when leaving</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Important terms to watch</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Payment amount:</strong> What you're getting (redundancy pay, compensation, settlement).</li>
          <li><strong>Tax treatment:</strong> Whether it's tax-free or taxable. The first £30,000 of termination payments is usually tax-free.</li>
          <li><strong>What you're giving up:</strong> Which claims you cannot pursue (e.g., "all employment claims up to [date]").</li>
          <li><strong>Confidentiality clause:</strong> Whether you can tell others about the settlement or the reason you left.</li>
          <li><strong>Reference:</strong> What reference your employer will give future employers.</li>
          <li><strong>Waiver of claims:</strong> This is crucial—it says you give up the right to claim. Be clear what you're waiving.</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Before you sign</h2>
      <div className="answer-body">
        <p><strong>Get legal advice.</strong> Settlement agreements remove your right to claim. A solicitor can advise if the payment is fair and what you're giving up.</p>
        <p><strong>Don't rush.</strong> You don't have to sign immediately. Take time to review it.</p>
        <p><strong>Negotiate.</strong> If the payment seems low, you can counter-offer before signing.</p>
        <p><strong>Check tax implications.</strong> Ask your accountant or solicitor about tax (especially if over £30,000).</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What you can't waive</h2>
      <div className="answer-body">
        <p>Even in a settlement agreement, some rights cannot be waived: whistleblowing rights, the right to report to regulators, personal injury claims, pension rights (usually). These are not affected by settlement.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
