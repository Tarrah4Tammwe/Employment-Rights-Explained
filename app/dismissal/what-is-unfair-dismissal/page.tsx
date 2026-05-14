import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What is unfair dismissal? — Employment Rights Explained",
  description: "Unfair dismissal means losing your job without a fair reason or fair process. UK law protects most employees. Learn what counts, what doesn't, and how to claim.",
  alternates: { canonical: "https://employmentrightsexplained.co.uk/dismissal/what-is-unfair-dismissal" },
};

export default function Page() {
  return (
    <article className="answer-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "What is unfair dismissal?", acceptedAnswer: { "@type": "Answer", text: "Unfair dismissal is when your employer ends your job without a fair reason (like misconduct, poor performance, or genuine redundancy) or without following a fair process. UK law protects you from this unless you've worked there less than 2 years (though this is changing to 6 months in January 2027)." } }, { "@type": "Question", name: "Can my employer fire me for any reason?", acceptedAnswer: { "@type": "Answer", text: "No. Your employer needs a fair reason AND must follow a fair process. The five potentially fair reasons are: conduct (misconduct), capability (poor performance), redundancy, statutory breach (breaking the law to employ you), or some other substantial reason. Without one of these, dismissal is unfair." } }, { "@type": "Question", name: "What is automatically unfair dismissal?", acceptedAnswer: { "@type": "Answer", text: "Automatically unfair dismissal means your employer fired you for a protected reason—like pregnancy, whistleblowing, asserting your rights, or taking parental leave—regardless of how long you've worked there. No qualifying period applies. You can claim immediately." } }] }) }} />
      <h1 className="text-4xl font-bold text-blue-900 mb-6">What is unfair dismissal?</h1>
      <div className="answer-verdict">Unfair dismissal is when your employer ends your job without a fair reason or without following a fair process. UK law protects you from this, but the rules have changed.</div>
      <div className="answer-body">
        <p>If you've been employed for at least <strong>2 years</strong>, you have the right not to be unfairly dismissed. This means your employer can't just sack you—they need a legally valid reason AND they must handle it fairly.</p>
        <p>But here's the big change: <strong>from January 1, 2027</strong>, that 2-year requirement drops to just <strong>6 months</strong>. If you'll be in a job for 6 months or longer, you're protected.</p>
        <p>This matters because unfair dismissal claims can result in compensation of up to £123,543 (as of April 2026). Employers know this. That's why many won't fire you without a solid reason—or at least without making it look like they have one.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">The five potentially fair reasons for dismissal</h2>
      <div className="answer-body">
        <p>Your employer can only fairly dismiss you for one of these five reasons:</p>
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Conduct:</strong> Genuine misconduct (theft, violence, gross insubordination, breaking company policy). But they must investigate fairly and give you a chance to defend yourself.</li>
          <li><strong>Capability:</strong> You can't do the job properly (poor performance, lack of qualifications). They must give you training, warnings, and a fair chance to improve.</li>
          <li><strong>Redundancy:</strong> Your role genuinely no longer exists. The business is closing, relocating, or needs fewer people. But selection must be fair and objective.</li>
          <li><strong>Statutory:</strong> Keeping you employed would break the law (e.g., a lorry driver loses their license and can't legally do the job).</li>
          <li><strong>Some other substantial reason (SOSR):</strong> Rare circumstances—usually reorganisations or business reasons. Must be legitimate and serious.</li>
        </ul>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What makes a dismissal fair, even with a valid reason?</h2>
      <div className="answer-body">
        <p>Just having a reason isn't enough. Your employer must also follow a fair process:</p>
        <ul className="list-disc list-inside space-y-3 ml-2">
          <li><strong>Investigation:</strong> If it's misconduct, they must gather facts and evidence first. They can't just assume you're guilty.</li>
          <li><strong>Notification:</strong> You must know what you're accused of and what the evidence is. In writing, with enough detail to respond.</li>
          <li><strong>Right to be heard:</strong> You get a disciplinary hearing where you can explain yourself and bring a colleague or union rep with you.</li>
          <li><strong>Right to appeal:</strong> If you're dismissed, you can appeal to a senior manager who wasn't involved in the original decision.</li>
        </ul>
        <p className="mt-4">If your employer skips these steps, the dismissal is unfair—even if they had a fair reason.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What is automatically unfair dismissal?</h2>
      <div className="answer-body">
        <p>Some reasons for dismissal are <strong>automatically unfair</strong> regardless of how long you've worked there or whether the process was fair. These include:</p>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>Pregnancy or pregnancy-related illness</li>
          <li>Parental leave (maternity, paternity, adoption)</li>
          <li>Whistleblowing (reporting wrongdoing, health and safety issues, or legal breaches)</li>
          <li>Protected activities (asserting your rights, like asking for written terms or requesting time off)</li>
          <li>Trade union activity</li>
          <li>Jury service</li>
          <li>Asserting minimum wage or working time rights (the Working Time Regulations)</li>
        </ul>
        <p className="mt-4">If you're dismissed for any of these reasons, it's automatically unfair. No qualifying period. No "fair process" exception. You can claim immediately.</p>
      </div>
      <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">What do I do if I think I've been unfairly dismissed?</h2>
      <div className="answer-body">
        <p>First: <strong>act quickly</strong>. You have 3 months minus 1 day from the date you were dismissed to start ACAS early conciliation. After that, you lose the right to claim.</p>
        <ol className="list-decimal list-inside space-y-3 ml-2">
          <li><strong>Contact ACAS (0300 123 1100)</strong> to start early conciliation. This is free and confidential. You don't need a solicitor.</li>
          <li><strong>ACAS will try to help you and your employer agree</strong> on a settlement (often better than going to tribunal).</li>
          <li><strong>If conciliation fails</strong>, ACAS will issue a certificate after a month. You then have 3 months to submit your claim (ET1 form) to the Employment Tribunal.</li>
          <li><strong>You can represent yourself at tribunal</strong>, but many people use a solicitor or union rep.</li>
        </ol>
      </div>
      <div className="related-questions">
        <h3>Related questions</h3>
        <ul>
          <li><Link href="/dismissal/when-can-i-claim-unfair-dismissal">When can I claim unfair dismissal?</Link></li>
          <li><Link href="/dismissal/how-much-unfair-dismissal-compensation">How much compensation can I get for unfair dismissal?</Link></li>
          <li><Link href="/dismissal/automatically-unfair-dismissal">What is automatically unfair dismissal?</Link></li>
          <li><Link href="/dismissal/fair-dismissal-process">What is a fair dismissal process?</Link></li>
          <li><Link href="/tribunal/acas-early-conciliation">What is ACAS early conciliation?</Link></li>
          <li><Link href="/tribunal/employment-tribunal-claim">How do I make a claim at an employment tribunal?</Link></li>
        </ul>
      </div>
      <div className="last-verified">Last verified: May 2026. This page reflects UK employment law as of April 2026 and upcoming changes for January 2027.</div>
    </article>
  );
}
