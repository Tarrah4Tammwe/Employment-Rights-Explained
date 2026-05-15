import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Can my employer discriminate based on age? — Employment Rights Explained",
  description: "Plain-English answer to: can my employer discriminate based on age?",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/discrimination/age-discrimination" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "What is age discrimination at work?", acceptedAnswer: { "@type": "Answer", text: "Age discrimination means treating you unfairly because of your age — whether you're younger or older. It covers recruitment, pay, promotion, dismissal, and harassment. It's illegal in the UK and applies to all ages." } }, { "@type": "Question", name: "Does age discrimination protection cover all ages?", acceptedAnswer: { "@type": "Answer", text: "Yes. UK law protects you from age discrimination whether you're 18, 35, 50, or 65. There's no upper age limit. If you're treated worse because of your age, that's discrimination — regardless of your actual years." } }] }) }} />
      <h1 className="text-4xl font-bold text-blue-900 mb-6">Can my employer discriminate based on age?</h1>
      <div className="answer-verdict">No. Age discrimination is illegal at any age. Your employer cannot treat you unfairly because of when you were born.</div>
      <div className="answer-body">
        <p>UK law protects you from discrimination because of your age, whether you're 20 or 65. The Equality Act 2010 makes it illegal for your employer to treat you unfairly in hiring, pay, promotion, training, or dismissal based on age.</p>
        <p>Age discrimination happens at both ends: young workers told they're "inexperienced" and denied opportunities, older workers told they're "not a digital native" or "should be thinking about retirement". Both are illegal.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Common examples of age discrimination</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Not shortlisted for a job because you're seen as "overqualified" or "past your prime"</li>
          <li>Comments about your age: "you're too young to understand", "shouldn't you be retired?"</li>
          <li>Being excluded from training because of your age</li>
          <li>Passed over for promotion in favour of younger colleagues</li>
          <li>Being made redundant while younger staff are kept on</li>
          <li>Dismissal disguised as performance issues when age is really the reason</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What to do if you've been age discriminated against</h2>
      <div className="answer-body">
        <p><strong>Document everything.</strong> Write down what happened, when, who was involved, and what was said. Keep emails and messages that suggest age was a factor.</p>
        <p><strong>Tell someone.</strong> Report it to your manager or HR in writing. Describe what happened and why you believe it's age-related. Keep a copy.</p>
        <p><strong>Contact ACAS.</strong> Call 0300 123 1100 (free and confidential). They'll help you understand your options and can start early conciliation with your employer.</p>
        <p><strong>Act quickly.</strong> You have 3 months minus 1 day from when the discrimination happened to start ACAS conciliation. After that, you lose the right to claim.</p>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/discrimination/discrimination-at-work">What is discrimination at work?</Link></li>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
