import React from "react";

function ShippingPolicy() {
  return (
    <div className="min-h-screen bg-[#FDEEF2] p-8 text-gray-800">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-10">
        <h1 className="text-3xl font-bold mb-6 text-center text-pink-700">
          Shipping Policy
        </h1>

        <p className="mb-4">
          At <strong>Selenecare</strong>, we are committed to delivering your
          products in a timely and reliable manner. This Shipping Policy
          outlines the terms and conditions of our shipping process for orders
          placed within India.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-3">1. Serviceability</h2>
        <p className="mb-4">
          We currently deliver across all major cities and towns in India.
          Remote or unserviceable pin codes may not be eligible for delivery.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-3">2. Shipping Charges</h2>
        <p className="mb-4">
          <ul className="list-disc pl-6">
            <li>Free shipping on all prepaid orders above ₹999.</li>
            <li>
              For orders below ₹999, a standard shipping charge of ₹49 may be
              applicable.
            </li>
            <li>Cash on Delivery (COD) may attract an additional handling fee.</li>
          </ul>
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-3">3. Order Processing</h2>
        <p className="mb-4">
          Orders are typically processed within <strong>1-2 business days</strong> 
          of confirmation. You will receive an email and/or SMS notification once
          your order is dispatched.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-3">4. Delivery Timelines</h2>
        <p className="mb-4">
          Estimated delivery time after dispatch:
          <ul className="list-disc pl-6">
            <li>Metro Cities: 2-5 business days</li>
            <li>Tier-2 & Tier-3 Cities: 4-7 business days</li>
            <li>Remote Areas: 7-10 business days</li>
          </ul>
          Delivery timelines may vary due to logistics partner delays,
          unforeseen weather conditions, or public holidays.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-3">5. Packaging</h2>
        <p className="mb-4">
          All products are carefully packed to ensure they reach you in perfect
          condition. In case of any damage, please contact us immediately with
          photographs of the package and product.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-3">6. Order Tracking</h2>
        <p className="mb-4">
          Once dispatched, you will receive a tracking ID via email/SMS. You can
          track your order on our website or the courier partner’s tracking
          portal.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-3">7. Delays</h2>
        <p className="mb-4">
          While we strive to ensure timely deliveries, certain delays may occur
          due to unforeseen circumstances. Selenecare is not liable for delays
          caused by courier companies, natural calamities, or other events
          beyond our control.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-3">8. Contact Us</h2>
        <p className="mb-4">
          For any questions regarding shipping or delivery, please contact us:
        </p>
        <p className="mb-2">📧 Email: support@selenecare.in</p>
        <p className="mb-2">
          🕒 Business Hours: Mon-Sat, 10:00 AM – 6:00 PM IST
        </p>

        <p className="mt-8 text-sm text-gray-500">
          Last updated: {new Date().toLocaleDateString("en-IN")}
        </p>
      </div>
    </div>
  );
}

export default ShippingPolicy;
