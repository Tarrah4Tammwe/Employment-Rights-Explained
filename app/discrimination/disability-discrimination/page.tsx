import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is disability discrimination? — Employment Rights Explained",
  description: "Plain-English answer to: what is disability discrimination?",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/discrimination/disability-discrimination" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "What is disability discrimination at work?", acceptedAnswer: { "@type": "Answer", text: "Disability discrimination is treating someone unfairly because of a disability, or because they've had a disability, or because they're thought to have a disability. It includes failing to make reasonable adjustments." } }, { "@type": "Question", name: "What counts as a disability under UK law?", acceptedAnswer: { "@type": "Answer", text: "A disability is a physical or mental condition that has a substantial and long-term negative effect on your ability to do normal daily activities. This includes chronic illness, mental health conditions, dyslexia, autism, and mobility issues." } }] }) }} />
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is disability discrimination at work?</h1>
      <div className="answer-verdict">Disability discrimination is treating you unfairly because of a disability. Your employer must also make reasonable adjustments to help you do your job.</div>
      <div className="answer-body">
        <p>The Equality Act 2010 protects you from disability discrimination. This covers physical disabilities, mental health conditions, chronic illnesses, neurodivergence (like autism and ADHD), and long-term conditions like diabetes or arthritis.</p>
        <p>Your employer cannot discriminate against you because of your disability. They must also make "reasonable adjustments" — changes to how you work or your environment — so you're not put at a disadvantage. If they don't, that's also discrimination.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What counts as disability discrimination?</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Not hiring you because of your disability</li>
          <li>Dismissing you because of your disability</li>
          <li>Not promoting you because of your disability</li>
          <li>Refusing to make reasonable adjustments (flexible hours, remote work, accessible equipment)</li>
          <li>Harassment because of your disability: mocking, exclusion, or unwanted comments</li>
          <li>Treating you worse than a non-disabled colleague in similar circumstances</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What are reasonable adjustments?</h2>
      <div className="answer-body">
        <p>Your employer must make changes that help you do your job, unless the cost or effort would be unreasonable. Examples include:</p>
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Flexible working hours or part-time arrangements</li>
          <li>Working from home</li>
          <li>Adjusting workload or deadlines</li>
          <li>Providing specialist equipment (ergonomic chairs, screen readers, hearing loops)</li>
          <li>Training or mentoring for specific tasks</li>
          <li>Accessible offices or parking</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What to do if you've been disabled discriminated against</h2>
      <div className="answer-body">
        <p><strong>Tell your employer.</strong> Request reasonable adjustments in writing if you haven't already. Explain what adjustment you need and why it would help.</p>
        <p><strong>Document everything.</strong> Keep records of your requests, your employer's responses, and any discrimination or refusal to adjust.</p>
        <p><strong>Contact ACAS.</strong> Call 0300 123 1100 to discuss your situation. You can start early conciliation with your employer.</p>
        <p><strong>Time limit.</strong> You have 3 months minus 1 day from the discrimination to start ACAS conciliation.</p>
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
