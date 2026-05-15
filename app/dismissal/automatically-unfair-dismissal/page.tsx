import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is automatically unfair dismissal? — Employment Rights Explained",
  description: "Plain-English answer to: what is automatically unfair dismissal?",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/dismissal/automatically-unfair-dismissal" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "What is automatically unfair dismissal?", acceptedAnswer: { "@type": "Answer", text: "Automatically unfair dismissal is when your employer fires you for a protected reason—like pregnancy, whistleblowing, or asserting your rights. No qualifying period applies. You can claim immediately." } }, { "@type": "Question", name: "Do I need 2 years service to claim automatically unfair dismissal?", acceptedAnswer: { "@type": "Answer", text: "No. With automatically unfair dismissal, there is no minimum service requirement. You can claim on day one if you're dismissed for a protected reason." } }] }) }} />
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is automatically unfair dismissal?</h1>
      <div className="answer-verdict">Automatically unfair dismissal means your employer fired you for a protected reason. There's no qualifying period—you can claim immediately regardless of how long you've worked there.</div>
      <div className="answer-body">
        <p>Some reasons for dismissal are so serious that they're automatically unfair, even if you've only worked there a few weeks. If your employer fires you for a protected reason, you can claim unfair dismissal at tribunal without needing the usual 2-year service requirement (which changes to 6 months in January 2027 anyway).</p>
        <p>This protection is very strong because it covers fundamental rights and protections that should never be a reason for firing someone.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Reasons that are automatically unfair</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Pregnancy or maternity:</strong> Being dismissed because you're pregnant or on maternity leave</li>
          <li><strong>Parental leave:</strong> Maternity, paternity, adoption, or parental leave</li>
          <li><strong>Whistleblowing:</strong> Reporting wrongdoing, illegal conduct, or health and safety breaches</li>
          <li><strong>Protected disclosures:</strong> Reporting breaches of law in good faith</li>
          <li><strong>Asserting statutory rights:</strong> Asking for minimum wage, working time rights (breaks, holidays), or written terms</li>
          <li><strong>Trade union activity:</strong> Joining a union or taking part in union activities</li>
          <li><strong>Jury service:</strong> Taking time off for jury service</li>
          <li><strong>Exercising legal rights:</strong> Using rights under employment law (requesting flexible working, taking time off for dependants)</li>
          <li><strong>Discrimination:</strong> Being dismissed for age, disability, sex, race, religion, sexual orientation, pregnancy, or gender reassignment</li>
          <li><strong>Health and safety:</strong> Raising health and safety concerns or refusing to work in unsafe conditions</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Why these are protected</h2>
      <div className="answer-body">
        <p>These reasons are automatically unfair because they protect fundamental rights and public interests. If your employer could sack you for being pregnant, reporting a crime, or asking for your legal rights, employment law would be meaningless.</p>
        <p>The law recognises that employees shouldn't have to choose between their fundamental rights and keeping their job.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">How automatically unfair dismissal works</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>No service requirement:</strong> You can claim on day one if you're dismissed for a protected reason</li>
          <li><strong>No "fair process" exception:</strong> It doesn't matter if your employer followed a fair procedure—the reason itself is unfair</li>
          <li><strong>Compensation:</strong> You can claim unfair dismissal compensation, and amounts are usually higher for automatically unfair dismissals</li>
          <li><strong>Quick action required:</strong> You still need to contact ACAS within 3 months minus 1 day of dismissal</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What to do if you've been automatically unfairly dismissed</h2>
      <div className="answer-body">
        <p><strong>Act immediately.</strong> Contact ACAS on 0300 123 1100 within 3 months minus 1 day of your dismissal.</p>
        <p><strong>Document everything.</strong> Keep copies of your dismissal letter, any communications, and evidence of the protected reason.</p>
        <p><strong>Explain the protected reason.</strong> When you contact ACAS, clearly state why you believe your dismissal was automatically unfair (e.g. "I was dismissed while on maternity leave").</p>
        <p><strong>ACAS will help.</strong> They'll attempt conciliation with your employer. Many cases settle at this stage.</p>
        <p><strong>No time limit after conciliation.</strong> Once ACAS conciliation is underway, there's no upper time limit for automatically unfair dismissal claims (unlike other unfair dismissal claims).</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
          <li><Link href="/dismissal/when-can-i-claim-unfair-dismissal">When can I claim unfair dismissal?</Link></li>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
