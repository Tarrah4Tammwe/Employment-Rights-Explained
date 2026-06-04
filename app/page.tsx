"use client";

import { useState } from "react";
import Link from "next/link";
import AdUnit from "@/components/AdUnit";

const allAnswers = [
  { slug: "what-is-unfair-dismissal", title: "What is unfair dismissal?", category: "dismissal" },
  { slug: "when-can-i-claim-unfair-dismissal", title: "When can I claim unfair dismissal?", category: "dismissal" },
  { slug: "how-much-unfair-dismissal-compensation", title: "How much compensation can I get for unfair dismissal?", category: "dismissal" },
  { slug: "automatically-unfair-dismissal", title: "What is automatically unfair dismissal?", category: "dismissal" },
  { slug: "constructive-dismissal-explained", title: "What is constructive dismissal?", category: "dismissal" },
  { slug: "fair-dismissal-process", title: "What is a fair dismissal process?", category: "dismissal" },
  { slug: "what-is-redundancy", title: "What is redundancy?", category: "redundancy" },
  { slug: "redundancy-pay-calculator", title: "How do I calculate redundancy pay?", category: "redundancy" },
  { slug: "redundancy-vs-unfair-dismissal", title: "What is the difference between redundancy and unfair dismissal?", category: "redundancy" },
  { slug: "redundancy-consultation-period", title: "How long does an employer have to consult before redundancy?", category: "redundancy" },
  { slug: "sham-redundancy", title: "What is sham redundancy?", category: "redundancy" },
  { slug: "selection-criteria-redundancy", title: "How can an employer select me for redundancy?", category: "redundancy" },
  { slug: "statutory-sick-pay-explained", title: "What is statutory sick pay?", category: "pay-and-benefits" },
  { slug: "ssp-calculation", title: "How much statutory sick pay am I entitled to?", category: "pay-and-benefits" },
  { slug: "notice-period-rights", title: "What notice period am I entitled to?", category: "pay-and-benefits" },
  { slug: "payment-in-lieu-of-notice", title: "What is payment in lieu of notice (PILON)?", category: "pay-and-benefits" },
  { slug: "statutory-annual-leave", title: "How much annual leave am I entitled to?", category: "pay-and-benefits" },
  { slug: "discrimination-at-work", title: "What is discrimination at work?", category: "discrimination" },
  { slug: "pregnancy-discrimination", title: "Am I protected from discrimination if I am pregnant?", category: "discrimination" },
  { slug: "disability-discrimination", title: "What is disability discrimination at work?", category: "discrimination" },
  { slug: "age-discrimination", title: "Can my employer discriminate against me because of my age?", category: "discrimination" },
  { slug: "whistleblowing-protection", title: "Am I protected if I report wrongdoing at work?", category: "discrimination" },
  { slug: "settlement-agreement-explained", title: "What is a settlement agreement?", category: "settlement" },
  { slug: "tax-free-redundancy-payoff", title: "How much of my redundancy pay is tax-free?", category: "settlement" },
  { slug: "acas-early-conciliation", title: "What is ACAS early conciliation?", category: "tribunal" },
  { slug: "employment-tribunal-claim", title: "How do I make a claim at an employment tribunal?", category: "tribunal" },
  { slug: "tribunal-3-month-deadline", title: "What is the 3-month deadline for tribunal claims?", category: "tribunal" },
];

const categories = [
  { slug: "dismissal", label: "Dismissal & Termination" },
  { slug: "redundancy", label: "Redundancy" },
  { slug: "pay-and-benefits", label: "Pay & Benefits" },
  { slug: "discrimination", label: "Discrimination" },
  { slug: "settlement", label: "Settlement & Compensation" },
  { slug: "tribunal", label: "Tribunal & Legal Action" },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredAnswers = allAnswers.filter((answer) => {
    const matchesSearch = answer.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === null || answer.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8 mb-8 border border-blue-200">
        <h1 className="text-4xl font-bold text-blue-900 mb-2">Employment Rights Explained</h1>
        <p className="text-lg text-blue-800 mb-6">Plain-English answers to UK employment law. No jargon. No fees. Just the real answers you need.</p>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search your question... (e.g., 'unfair dismissal', 'redundancy pay')"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-blue-500 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${
              activeCategory === null
                ? "bg-blue-700 text-white"
                : "bg-white text-blue-700 border border-blue-300 hover:bg-blue-50"
            }`}
          >
            All Topics
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                activeCategory === cat.slug
                  ? "bg-blue-700 text-white"
                  : "bg-white text-blue-700 border border-blue-300 hover:bg-blue-50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-slate-600 mb-4">{filteredAnswers.length} {filteredAnswers.length === 1 ? "answer" : "answers"} found</p>

      {filteredAnswers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAnswers.map((answer) => (
            <Link key={answer.slug} href={`/${answer.category}/${answer.slug}`}>
              <div className="bg-white p-4 rounded-lg border border-slate-200 hover:shadow-lg hover:border-blue-500 transition-all cursor-pointer">
                <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded mb-2">
                  {categories.find((c) => c.slug === answer.category)?.label}
                </span>
                <h3 className="text-lg font-semibold text-blue-700 mb-2">{answer.title}</h3>
                <p className="text-slate-500">Click to read the full answer →</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <p className="text-yellow-900 font-medium">No answers found matching your search.</p>
          <p className="text-yellow-700 text-sm mt-2">Try a different search or browse all topics above.</p>
        </div>
      )}

      <div className="my-8">
        <AdUnit slot="2572172105" format="horizontal" />
      </div>
    </div>
  );
}
