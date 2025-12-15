"use client";
import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="bg-white text-gray-800 min-h-screen py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold mb-8 text-black border-b-4 border-amber-600 inline-block pb-2">
          Privacy Policy
        </h1>
        <p className="mb-6 text-gray-600 text-sm">
          Last updated: December 15, 2025
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              1. Introduction
            </h2>
            <p className="leading-relaxed">
              Welcome to MA Constructions. We respect your privacy and are
              committed to protecting your personal data. This privacy policy
              will inform you as to how we look after your personal data when
              you visit our website (regardless of where you visit it from) and
              tell you about your privacy rights and how the law protects you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              2. Data We Collect
            </h2>
            <p className="leading-relaxed mb-4">
              We may collect, use, store and transfer different kinds of
              personal data about you which we have grouped together follows:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                <strong>Identity Data:</strong> includes first name, last name,
                username or similar identifier.
              </li>
              <li>
                <strong>Contact Data:</strong> includes billing address,
                delivery address, email address and telephone numbers.
              </li>
              <li>
                <strong>Technical Data:</strong> includes internet protocol (IP)
                address, your login data, browser type and version, time zone
                setting and location, browser plug-in types and versions,
                operating system and platform and other technology on the
                devices you use to access this website.
              </li>
              <li>
                <strong>Usage Data:</strong> includes information about how you
                use our website, products and services.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              3. How We Use Your Data
            </h2>
            <p className="leading-relaxed">
              We will only use your personal data when the law allows us to.
              Most commonly, we will use your personal data in the following
              circumstances:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-700">
              <li>To provide our construction services and products to you.</li>
              <li>
                To manage our relationship with you including notifying you
                about changes to our terms or privacy policy.
              </li>
              <li>
                To administer and protect our business and this website
                (including troubleshooting, data analysis, testing, system
                maintenance, support, reporting and hosting of data).
              </li>
              <li>
                To use data analytics to improve our website, products/services,
                marketing, customer relationships and experiences.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              4. Data Security
            </h2>
            <p className="leading-relaxed">
              We have put in place appropriate security measures to prevent your
              personal data from being accidentally lost, used or accessed in an
              unauthorised way, altered or disclosed. In addition, we limit
              access to your personal data to those employees, agents,
              contractors and other third parties who have a business need to
              know.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              5. Contact Us
            </h2>
            <p className="leading-relaxed">
              If you have any questions about this privacy policy or our privacy
              practices, please contact us at: <br />
              <a
                href="mailto:info@maconstructions.com"
                className="text-amber-600 hover:text-amber-800 font-medium"
              >
                info@maconstructions.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
