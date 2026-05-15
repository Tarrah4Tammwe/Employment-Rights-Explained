import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How much redundancy/settlement is tax-free? — Employment Rights Explained",
  description: "The first £30,000 of termination payments is tax-free. Anything above that is taxed.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/settlement/tax-free-redundancy-payoff" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">How much redundancy/settlement is tax-free?</h1>
      <div className="answer-verdict">The first £30,000 of redundancy or settlement payments is tax-free. Anything above £30,000 is taxed as normal income.</div>
      <div className="answer-body">
        <p>When you receive redundancy pay or a settlement payment, the tax treatment depends on the amount. The first £30,000 is usually tax-free, but amounts above that are taxed.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What's included in the £30,000?</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Statutory redundancy pay</li>
          <li>Enhanced/ex gratia redundancy pay (your employer's choice to pay more)</li>
          <li>Compensation for unfair dismissal</li>
          <li>Settlement agreement lump sums</li>
          <li>Payment in lieu of notice (PILON)</li>
          <li>Accrued but unpaid holiday</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Example</h2>
      <div className="answer-body">
        <p><strong>You're made redundant:</strong></p>
        <p>Statutory redundancy: £8,000</p>
        <p>Enhanced redundancy: £15,000</p>
        <p>PILON (2 weeks): £2,000</p>
        <p>Total: £25,000</p>
        <p><strong>Tax: £0 (under £30,000, so all tax-free)</strong></p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">When you exceed £30,000</h2>
      <div className="answer-body">
        <p><strong>You're awarded unfair dismissal compensation: £45,000</strong></p>
        <p>First £30,000: tax-free</p>
        <p>Remaining £15,000: taxed as income</p>
        <p>At 20% basic rate, you'd pay £3,000 tax on the £15,000 overage.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What's NOT included in the £30,000</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Arrears of pay or bonus for work done</li>
          <li>Statutory sick pay</li>
          <li>Damages for breach of contract (usually taxable)</li>
          <li>Interest on late payments</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Getting tax advice</h2>
      <div className="answer-body">
        <p>If you're receiving a large settlement or redundancy, ask your accountant or tax adviser to calculate the exact tax. The £30,000 exemption has rules about what counts and whether anything above it is taxable.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/settlement/settlement-agreement-explained">What is a settlement agreement?</Link></li>
          <li><Link href="/dismissal/how-much-unfair-dismissal-compensation">How much compensation can I get for unfair dismissal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
