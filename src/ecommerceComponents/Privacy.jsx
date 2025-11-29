import React from 'react';

function Privacy() {
  return (
    <div>
      <section className="py-16 bg-white min-h-screen">
        <div className="max-w-4xl mx-auto px-4">
          {/* Page Heading */}
          <h1 className="text-3xl text-center font-serif font-semibold mb-6">
            Privacy Policy
          </h1>

          {/* Top Image/Visual */}
          <div className="flex justify-center mb-10">
            <img
              src="/privacy.jpg"
              alt="Privacy illustration"
              className="w-72 h-40 object-contain"
            />
          </div>

          {/* Intro */}
          <p className="text-lg font-medium mb-8">
            At <strong>Selene Care</strong>, we are committed to protecting
            your personal data and respecting your privacy. This Privacy Policy
            explains what information we collect, how we use it, and the options
            you have in relation to your data.
          </p>

          {/* Section 1: Information We Collect */}
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information We Collect</h2>
          <ul className="list-disc ml-5 text-base text-gray-700 mb-6 space-y-2">
            <li>Personal details: name, email, phone number, billing/shipping address.</li>
            <li>Payment details: processed securely by third-party providers (we do not store card info).</li>
            <li>Account data: if you create an account, login info and preferences.</li>
            <li>Technical data: IP address, browser type, device info, and cookies.</li>
          </ul>

          {/* Section 2: How We Use Your Data */}
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. How We Use Your Information</h2>
          <ul className="list-disc ml-5 text-base text-gray-700 mb-6 space-y-2">
            <li>To process and deliver your orders.</li>
            <li>To send order updates and important notifications.</li>
            <li>To improve our services, website, and user experience.</li>
            <li>To send marketing emails or SMS (only if you opt-in).</li>
            <li>To comply with legal obligations where necessary.</li>
          </ul>

          {/* Section 3: Sharing Information */}
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Sharing of Information</h2>
          <p className="text-base text-gray-700 mb-6">
            We do not sell or rent your personal information. We only share your
            data with trusted third-party service providers such as payment processors, 
            delivery companies, and marketing/email platforms, only for business operations.
          </p>

          {/* Section 4: Cookies */}
          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Cookies & Tracking</h2>
          <p className="text-base text-gray-700 mb-6">
            We use cookies and similar technologies to improve website performance, 
            analyze traffic, and personalize your experience. You can disable cookies 
            in your browser, but certain features may not work correctly.
          </p>

          {/* Section 5: Data Security */}
          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Data Security</h2>
          <p className="text-base text-gray-700 mb-6">
            We implement appropriate security measures (encryption, firewalls, 
            restricted data access) to safeguard your information. However, 
            no system is 100% secure and we cannot guarantee absolute protection.
          </p>

          {/* Section 6: Your Rights */}
          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Your Rights</h2>
          <ul className="list-disc ml-5 text-base text-gray-700 mb-6 space-y-2">
            <li>Request access to your personal information.</li>
            <li>Request correction or deletion of your personal data.</li>
            <li>Opt out of receiving marketing communications.</li>
            <li>Withdraw consent (where applicable).</li>
          </ul>

          {/* Section 7: Refunds & Cancellation (from your content) */}
          <h2 className="text-2xl font-semibold mt-10 mb-4">7. Cancellation</h2>
          <ul className="list-disc ml-5 text-base text-gray-700 mb-8 space-y-2">
            <li>
              If you wish to cancel your order, please reach out to us at support@selenecare.in 
              or WhatsApp/Call our customer care within 24 hours with the reason for cancellation.
            </li>
            <li>
              Once orders have been dispatched, they cannot be cancelled. If you don’t wish 
              to accept the parcel, simply refuse it at delivery.
            </li>
            <li>
              If your order shows "delivered" but not received, reach out within 3 days 
              (72 hours) and our team will assist.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">8. Returns & Refunds</h2>
          <p className="mb-5 text-base text-gray-700">
            At <strong>Selene Care</strong>, we strive to give you the very best 
            shopping experience possible. However, opened or used products cannot be returned. 
          </p>
          <ul className="list-disc ml-5 text-base text-gray-700 space-y-2">
            <li>
              For damage or quality concerns, please contact us at support@selenecare.in 
              or via WhatsApp/Call. We will provide a fair resolution.
            </li>
            <li>
              If the parcel is undelivered, or if you receive a tampered or damaged item, 
              please contact us within 24 hours with photos/videos for verification.
            </li>
          </ul>

          {/* Section 9: Contact */}
          <h2 className="text-2xl font-semibold mt-10 mb-4">9. Contact Us</h2>
          <p className="text-base text-gray-700">
            For questions about this Privacy Policy, Cancellations, or Refunds, kindly contact us:  
            <br />📧 <strong>support@selenecare.in</strong>  
          </p>
        </div>
      </section>
    </div>
  );
}

export default Privacy;
