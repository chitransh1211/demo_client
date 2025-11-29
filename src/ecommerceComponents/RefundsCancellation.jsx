import React from "react";

function RefundsCancellation() {
  return (
    <section className="py-16 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-center mb-6">
          Refunds & Cancellation Policy
        </h1>
        {/* Visual */}
        <div className="flex justify-center mb-10">
          <img src="/return.jpg" alt="Refund Policy" className="w-72 h-40 object-contain" />
        </div>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg text-gray-800 font-medium mb-2">
            At Selene Care, we take great pride in ensuring your orders are packed and delivered
            with the utmost care. We understand, however, that unexpected issues can occasionally arise.
            Please read our Return & Refund Policy carefully before placing an order.
          </p>
          <p className="text-base text-gray-600">
            This policy outlines the terms under which returns, refunds, and cancellations are handled.
            For support, contact us at <a href="mailto:support@selenecare.in" className="text-indigo-600 underline">support@selenecare.in</a>.
          </p>
        </div>

        {/* Returns */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">1. Returns – Only Accepted for Damaged or Broken Parcels</h2>
          <ul className="list-disc ml-5 text-gray-800 space-y-1">
            <li>
              <strong>We only accept returns for products received broken or visibly damaged.</strong>
            </li>
            <li>
              Damage must be reported <b>the same day</b> the parcel is delivered.
            </li>
            <li>
              Clear photo and/or video evidence of the damaged item and packaging must be provided.
            </li>
            <li>
              The product must be unused, in its original packaging, and accompanied by the invoice.
            </li>
          </ul>
          <div className="text-sm text-gray-500 italic mt-2 px-2">
            Requests raised after the delivery day, or for reasons other than transit damage (e.g. dislike, change of mind, size/color, etc.), are not eligible for return/refund.
          </div>
        </div>

        {/* Refunds */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">2. Refunds – Process & Timeline</h2>
          <ol className="list-decimal ml-5 text-gray-800 space-y-1">
            <li>
              Returned items are inspected after receipt at our facility.
            </li>
            <li>
              On approval, refunds are processed within <b>15 business days</b>.
            </li>
            <li>
              Refunds are issued to the original payment method (for prepaid) or alternate method (for COD where applicable).
            </li>
            <li>
              <b>Refunds are only issued for damaged products returned as per this policy.</b>
            </li>
            <li>
              Shipping charges are <span className="font-semibold">non-refundable</span> except where Selene Care is at fault (e.g. wrong or incomplete shipment).
            </li>
          </ol>
        </div>

        {/* Non-Delivery Policy */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">3. Non-Delivery of Prepaid Orders</h2>
          <ul className="list-disc ml-5 text-gray-800 space-y-1">
            <li>
              If a prepaid order is not delivered due to customer-side issues (incorrect address, unavailability, refusal to accept, etc.), refund is only processed after parcel is returned to us.
            </li>
            <li>
              Two-way shipping charges (to & from customer) are non-negotiable and <span className="font-semibold">deducted from refund amount</span>.
            </li>
          </ul>
        </div>

        {/* Order Cancellation */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">4. Order Cancellation Policy</h2>
          <ul className="list-disc ml-5 text-gray-800 space-y-1">
            <li>
              Orders can be cancelled <span className="font-semibold">only before shipping</span>. Once shipped, cancellation is not possible.
            </li>
            <li>
              To cancel a shipped order, refuse delivery at the door.
            </li>
            <li>
              For prepaid orders refused at delivery: refund is processed after return to us, minus both-way shipping costs.
            </li>
            <li>
              Repeated refusal of COD orders may result in restriction from placing future orders.
            </li>
          </ul>
        </div>

        {/* Additional Notes */}
        <div className="mb-8 bg-gray-50 p-4 rounded">
          <h3 className="font-bold text-xl mb-2">Important Notes</h3>
          <ul className="list-disc ml-6 text-gray-700 space-y-1">
            <li>
              All return/refund requests must be submitted by email or the contact form.
            </li>
            <li>
              Exchange/replacement is not available except in cases of verified damage.
            </li>
            <li>
              Return/refund requests not conforming to the policy may be declined at our discretion.
            </li>
          </ul>
          <div className="text-base text-gray-700 mt-3">
            Questions? <a href="mailto:support@selenecare.in" className="text-indigo-600 underline">Contact our support team</a> — we’re here to help!
          </div>
        </div>
      </div>
    </section>
  );
}

export default RefundsCancellation;
