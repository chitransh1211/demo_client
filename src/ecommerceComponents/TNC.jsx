import React from 'react';

function TNC() {
  return (
    <div className="max-w-4xl mx-auto p-6 text-gray-800 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>
      <p className="mb-4">Last Updated: 27/08/2025</p>

      <p className="mb-6">
        Welcome to <strong>Selene care</strong>! By accessing or using our website 
        <strong> selenecare.in</strong>, you agree to comply with and be bound by the 
        following Terms & Conditions. Please read them carefully before using our services.
      </p>

      {/* Section 1 */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">1. General</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>These Terms govern the use of our website, products, and services.</li>
          <li>By accessing our site, you confirm you are at least 18 years old or under parental guidance.</li>
          <li>We reserve the right to update or modify these Terms without prior notice.</li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">2. Products & Services</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>All descriptions, images, and prices of products are subject to change.</li>
          <li>We make reasonable efforts to ensure accuracy but do not guarantee completeness or reliability.</li>
          <li>Availability of products is subject to change without notice.</li>
        </ul>
      </section>

      {/* Section 3 */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">3. Orders & Payments</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>By placing an order, you agree to provide accurate and updated information.</li>
          <li>We may cancel or refuse any order at our discretion.</li>
          <li>Payments must be made through accepted payment methods only.</li>
        </ul>
      </section>

      {/* Section 4 */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">4. Shipping & Delivery</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Delivery times are estimates and may vary due to factors beyond our control.</li>
          <li>Risk of loss passes to you upon delivery.</li>
        </ul>
      </section>

      {/* Section 5 */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">5. Returns & Refunds</h2>
        <p className="mb-2">
          Our return and refund policy is outlined on our <strong>[Return Policy Page]</strong>.
        </p>
        <p>Products must be returned in original condition unless defective.</p>
      </section>

      {/* Section 6 */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">6. Intellectual Property</h2>
        <p>
          All content on this website (including text, logos, images, graphics, and code) 
          is owned by or licensed to <strong>Selene Care</strong>.  
          You may not reproduce or exploit our content without written consent.
        </p>
      </section>

      {/* Section 7 */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">7. Limitation of Liability</h2>
        <p>
          We are not liable for any indirect, incidental, or consequential damages 
          arising from your use of our website or services.
        </p>
      </section>

      {/* Section 8 */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">8. Governing Law</h2>
        <p>
          These Terms are governed by the laws of <strong>Madhya Pradesh, India</strong>.
        </p>
      </section>

      {/* Contact */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
        <p>
          If you have any questions, please contact us at:  
          <br /> 📧 <strong>support@selenecare.in</strong>
        </p>
      </section>
    </div>
  );
}

export default TNC;
