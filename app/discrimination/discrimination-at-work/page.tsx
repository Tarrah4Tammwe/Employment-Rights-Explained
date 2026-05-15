import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is discrimination at work? — Employment Rights Explained",
  description: "Plain-English answer to: what is discrimination at work?",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/discrimination/discrimination-at-work" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "What is discrimination at work?", acceptedAnswer: { "@type": "Answer", text: "Discrimination at work means treating someone unfairly because of a protected characteristic like age, disability, sex, race, religion, sexual orientation, pregnancy, gender reassignment, or marriage status." } }, { "@type": "Question", name: "What are the nine protected characteristics?", acceptedAnswer: { "@type": "Answer", text: "Age, disability, gender reassignment, marriage or civil partnership, pregnancy and maternity, race, religion or belief, sex, and sexual orientation. Discrimination based on any of these is illegal." } }] }) }} />
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is discrimination at work?</h1>
      <div className="answer-verdict">Discrimination at work is treating someone unfairly because of a protected characteristic. It's illegal under the Equality Act 2010 and applies to hiring, pay, promotion, discipline, and dismissal.</div>
      <div className="answer-body">
        <p>The Equality Act 2010 protects you from discrimination based on nine protected characteristics. Your employer cannot treat you worse because of any of them—in recruitment, during employment, or dismissal.</p>
        <p>Discrimination can be obvious (directly saying "we won't hire women") or subtle (applying rules that sound neutral but actually disadvantage certain groups). Both are illegal.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">The nine protected characteristics</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li><strong>Age:</strong> You're protected at any age, whether young or old</li>
          <li><strong>Disability:</strong> Physical or mental conditions with substantial long-term effects</li>
          <li><strong>Gender reassignment:</strong> Transitioning or having transitioned</li>
          <li><strong>Marriage or civil partnership:</strong> Being married, unmarried, or in a civil partnership</li>
          <li><strong>Pregnancy and maternity:</strong> Being pregnant or on maternity leave</li>
          <li><strong>Race:</strong> Colour, nationality, ethnic origin, or national origin</li>
          <li><strong>Religion or belief:</strong> Any religion, or lack of religion</li>
          <li><strong>Sex:</strong> Being male or female</li>
          <li><strong>Sexual orientation:</strong> Being straight, gay, lesbian, or bisexual</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Types of discrimination</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Direct:</strong> Treating you worse because of a protected characteristic. E.g. "we won't hire women" or "you're too old".</li>
          <li><strong>Indirect:</strong> Applying a rule that sounds neutral but actually disadvantages people with a certain characteristic. E.g. requiring all staff to work weekends (disadvantages those with religious beliefs).</li>
          <li><strong>Harassment:</strong> Unwanted behaviour based on a protected characteristic that creates a hostile or offensive environment. E.g. racial insults, sexual advances, mocking someone's disability.</li>
          <li><strong>Victimisation:</strong> Treating you badly because you've complained about discrimination or supported someone else's complaint.</li>
          <li><strong>Failure to make reasonable adjustments:</strong> For disability, your employer must make changes to help you—refusing to do so is discrimination.</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What to do if you've been discriminated against</h2>
      <div className="answer-body">
        <p><strong>Document everything.</strong> Write down what happened, when, who was involved, and what was said. Keep emails, messages, and any evidence.</p>
        <p><strong>Report it.</strong> Tell your manager or HR in writing what happened and why you believe it's discrimination.</p>
        <p><strong>Contact ACAS.</strong> Call 0300 123 1100 for free, confidential advice. They can help you understand your rights and options.</p>
        <p><strong>Act quickly.</strong> You have 3 months minus 1 day from when the discrimination happened to start ACAS conciliation.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/discrimination/age-discrimination">What is age discrimination?</Link></li>
          <li><Link href="/discrimination/disability-discrimination">What is disability discrimination?</Link></li>
          <li><Link href="/discrimination/pregnancy-discrimination">Can my employer discriminate because I'm pregnant?</Link></li>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
