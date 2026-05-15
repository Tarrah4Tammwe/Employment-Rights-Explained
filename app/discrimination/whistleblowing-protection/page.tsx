import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Am I protected if I report wrongdoing? — Employment Rights Explained",
  description: "Plain-English answer to: am i protected if i report wrongdoing?",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/discrimination/whistleblowing-protection" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Am I protected if I report wrongdoing?", acceptedAnswer: { "@type": "Answer", text: "Yes. Whistleblower protection means you cannot be dismissed, demoted, or treated badly for reporting wrongdoing in good faith—even if the allegation is unfounded." } }, { "@type": "Question", name: "What kind of wrongdoing is protected?", acceptedAnswer: { "@type": "Answer", text: "Reporting illegal conduct, breaches of regulation, dangers to health and safety, environmental damage, or other matters in the public interest. You're protected whether you report internally or externally." } }] }) }} />
      <h1 className="text-4xl font-bold text-blue-900 mb-6">Am I protected if I report wrongdoing?</h1>
      <div className="answer-verdict">Yes. You have whistleblower protection under the Public Interest Disclosure Act (PIDA). You cannot be dismissed, demoted, or treated badly for reporting wrongdoing—even if you were wrong about the facts.</div>
      <div className="answer-body">
        <p>If you report something in good faith, you're protected from dismissal, demotion, harassment, or any other unfair treatment, regardless of whether your allegation is actually true. This protection covers reporting to your employer internally or to external bodies like regulators, the police, or a solicitor.</p>
        <p>PIDA protection is very strong: even if you have less than 2 years' service, you cannot be fairly dismissed for whistleblowing.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What wrongdoing is protected?</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Illegal conduct (fraud, theft, money laundering, bribery)</li>
          <li>Breaches of regulation (financial rules, employment law, health standards)</li>
          <li>Health and safety violations or dangers</li>
          <li>Environmental damage</li>
          <li>Miscarriage of justice</li>
          <li>Cover-ups of any of the above</li>
          <li>Discrimination or harassment that's illegal</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">How to report safely</h2>
      <div className="answer-body">
        <p><strong>Internal first:</strong> Tell your manager or HR if it's safe to do so. Put it in writing and keep a copy. Internal reporting is usually the first step.</p>
        <p><strong>External options:</strong> You can report to a regulator (Health and Safety Executive, Financial Conduct Authority, Information Commissioner's Office), the police, or a solicitor in confidence. You remain protected.</p>
        <p><strong>In good faith:</strong> You're protected as long as you genuinely believed the disclosure was true and in the public interest. You don't need proof—you just need to have believed it.</p>
        <p><strong>Legal advice:</strong> You can consult a solicitor confidentially without losing protection. A solicitor cannot disclose your identity without your consent.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What protection covers</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Cannot be dismissed (unfair dismissal claim with no time limit once ACAS conciliation starts)</li>
          <li>Cannot be demoted, suspended, or transferred to worse work</li>
          <li>Cannot be harassed, bullied, or excluded</li>
          <li>Cannot be denied promotion, training, or opportunities</li>
          <li>Cannot be subjected to any "detriment" for reporting</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What to do if you're treated badly for whistleblowing</h2>
      <div className="answer-body">
        <p><strong>Document everything.</strong> Record what you reported, when, to whom, and what happened afterwards. Keep emails and evidence of the negative treatment.</p>
        <p><strong>Contact ACAS.</strong> Call 0300 123 1100 for free advice. You can start early conciliation with your employer.</p>
        <p><strong>Time limit:</strong> You have 3 months minus 1 day to start ACAS conciliation, but whistleblowing claims have no time limit after ACAS conciliation begins.</p>
        <p><strong>Consider support:</strong> Contact Protect (www.protect-advice.org.uk) for free, confidential whistleblowing advice and support.</p>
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
