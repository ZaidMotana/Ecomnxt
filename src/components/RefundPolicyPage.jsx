import React from 'react';

const RefundPolicyPage = () => (
  <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-12 px-4 md:px-8 text-white">
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Refund Policy</h1>
      <div className="space-y-4 text-gray-400">
        <p>1. Refunds are processed within 5-7 working days.</p>
        <p>2. Full refund is applicable if the order is cancelled before preparation.</p>
        <p>3. No refund for food items once delivered.</p>
        <p>4. For grocery/pharmacy, return is allowed within 24 hours of delivery for damaged items.</p>
      </div>
    </div>
  </div>
);

export default RefundPolicyPage;
