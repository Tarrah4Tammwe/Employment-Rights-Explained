"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function SuccessContent() {
  const searchParams = useSearchParams();

  return (
    <div className="text-center py-12">
      <div className="bg-green-100 border border-green-400 rounded-lg p-8 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-green-900 mb-4">Thank you!</h1>
        <p className="text-lg text-green-800 mb-6">Your message has been received. We'll get back to you soon.</p>
        <Link href="/" className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition-colors">
          Back to answers
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="text-center py-12"><p>Loading...</p></div>}>
      <SuccessContent />
    </Suspense>
  );
}
