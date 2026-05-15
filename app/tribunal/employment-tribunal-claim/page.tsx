import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How do I make a claim at an employment tribunal? — Employment Rights Explained",
  description: "Submit ET1 form to employment tribunal after ACAS conciliation. You can represent yourself or get legal help.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/tribunal/employment-tribunal-claim" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">How do I make a claim at an employment tribunal?</h1>
      <div className="answer-verdict">Submit an ET1 form to your local employment tribunal. You need an ACAS certificate first. You can represent yourself or use a solicitor.</div>
      <div className="answer-body">
        <p>Once ACAS conciliation is finished (or a certificate issued), you can make a claim to the employment tribunal. The process is relatively straightforward—you fill in a form (ET1), submit it, and prepare for a hearing.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Step-by-step</h2>
      <div className="answer-body">
        <ol className="list-decimal list-inside space-y-3 ml-2">
          <li><strong>Get ACAS certificate.</strong> Conciliation must have happened first (or been exempt, rarely).</li>
          <li><strong>Fill ET1 form.</strong> This is the claim form. You describe what happened, who was involved, what law was broken, and what you're claiming.</li>
          <li><strong>Submit to tribunal.</strong> Online at employmenttribunals.gov.uk or by post. Include ACAS certificate.</li>
          <li><strong>Tribunal acknowledges.</strong> They confirm receipt and send case number.</li>
          <li><strong>Your employer responds.</strong> They have 28 days to submit an ET3 form (response).</li>
          <li><strong>Pre-hearing stage.</strong> Tribunal may hold a preliminary hearing to settle issues.</li>
          <li><strong>Main hearing.</strong> You present your case, your employer presents theirs, witnesses give evidence, judge decides.</li>
        </ol>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">ET1 form—what to include</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li>Your name, address, contact details</li>
          <li>Your employer's name and address</li>
          <li>Your employment dates and job title</li>
          <li>Your pay and hours</li>
          <li>What happened (chronological account of key events)</li>
          <li>Which laws were broken (unfair dismissal, discrimination, etc.)</li>
          <li>What you're claiming (compensation, reinstatement, etc.)</li>
          <li>ACAS certificate number</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Do you need a solicitor?</h2>
      <div className="answer-body">
        <p><strong>No—you can represent yourself.</strong> Many people do. The tribunal is meant to be accessible without lawyers.</p>
        <p><strong>But a solicitor helps.</strong> They can advise on law, help draft the ET1, represent you at hearing, and advise on settlement. Legal aid may be available for some cases—ask a solicitor.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">Timeline</h2>
      <div className="answer-body">
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>Submit ET1: within 3 months of ACAS certificate</li>
          <li>Employer's response (ET3): 28 days after served</li>
          <li>Pre-hearing: 4-6 weeks later (if needed)</li>
          <li>Main hearing: 2-6 months later (varies)</li>
        </ul>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
          <li><Link href="/tribunal/tribunal-3-month-deadline">What is the 3-month deadline?</Link></li>
          <li><Link href="/dismissal/what-is-unfair-dismissal">What is unfair dismissal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026</div>
    </article>
  );
}
