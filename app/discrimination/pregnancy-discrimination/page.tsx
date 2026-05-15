import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Am I protected if I'm pregnant? — Employment Rights Explained",
  description: "Plain-English answer to: am i protected if i'm pregnant?",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/discrimination/pregnancy-discrimination" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Am I protected if I'm pregnant?", acceptedAnswer: { "@type": "Answer", text: "Yes. You have strong legal protection if you're pregnant or have recently given birth. Discrimination because of pregnancy is automatically unfair—no qualifying period applies." } }, { "@type": "Question", name: "What rights do I have while pregnant?", acceptedAnswer: { "@type": "Answer", text: "You can take paid time off for ante-natal appointments. You're entitled to statutory maternity leave (39 weeks paid). You cannot be dismissed for being pregnant. Your employer must not treat you worse." } }] }) }} />
      <h1 className="text-4xl font-bold text-blue-900 mb-6">Am I protected if I'm pregnant?</h1>
      <div className="answer-verdict">Yes. Pregnancy and maternity discrimination is illegal and automatic unfair dismissal. You're protected from day one, regardless of how long you've worked there.</div>
      <div className="answer-body">
        <p>You have special legal protection if you're pregnant or have recently given birth. Under the Equality Act 2010, discrimination because of pregnancy is <strong>automatically unfair</strong>—meaning you don't need a qualifying period (like the 2 years normally required for unfair dismissal). You can claim at tribunal immediately.</p>
        <p>This protection covers the entire period of your pregnancy, maternity leave, and return to work.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Your statutory rights while pregnant</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Paid time off:</strong> You can take paid time off to attend ante-natal appointments (scans, check-ups). Your employer can ask for proof.</li>
          <li><strong>Maternity leave:</strong> You're entitled to up to 52 weeks: 39 weeks paid (Statutory Maternity Pay) at 90% of average weekly earnings for the first 6 weeks, then £184.03/week (April 2026 rate) for the next 33 weeks. The remaining 13 weeks are unpaid but you keep your job.</li>
          <li><strong>Cannot be dismissed:</strong> You cannot be dismissed because you're pregnant, have recently given birth, or are on maternity leave.</li>
          <li><strong>Same treatment:</strong> Your employer cannot treat you worse than before you were pregnant (lower pay, excluded from opportunities, moved to different work without consent).</li>
          <li><strong>Return to work:</strong> You have the right to return to the same job or similar on the same terms.</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Common pregnancy discrimination</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Dismissal "for any reason" or during pregnancy/maternity leave</li>
          <li>Not being promoted or given opportunities because you're pregnant</li>
          <li>Being demoted or moved to less-favourable work</li>
          <li>Harassment or unwanted comments about your pregnancy</li>
          <li>Being forced onto different terms (pay, hours, duties)</li>
          <li>Not being allowed flexible working or adjustments after returning</li>
          <li>Being excluded from social events or workplace information while on leave</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What to do if you've been pregnancy discriminated against</h2>
      <div className="answer-body">
        <p><strong>Tell your employer.</strong> Report it to your manager or HR in writing. Explain what happened and why you believe it's pregnancy-related. Keep a copy.</p>
        <p><strong>Document everything.</strong> Write down dates, what was said, who was present, and how it affected you.</p>
        <p><strong>Contact ACAS.</strong> Call 0300 123 1100 for free, confidential advice. They can start early conciliation with your employer.</p>
        <p><strong>Time limit.</strong> You have 3 months minus 1 day from the discrimination to start ACAS conciliation, but claims based on pregnancy/maternity have no upper age limit once conciliation starts.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/discrimination/discrimination-at-work">What is discrimination at work?</Link></li>
          <li><Link href="/dismissal/automatically-unfair-dismissal">What is automatically unfair dismissal?</Link></li>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
