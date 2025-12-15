"use client";
import React from "react";

const TermsOfService = () => {
  return (
    <div className="bg-white text-gray-800 min-h-screen py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold mb-8 text-black border-b-4 border-amber-600 inline-block pb-2">
          Terms of Service
        </h1>
        <p className="mb-6 text-gray-600 text-sm">
          Last updated: December 15, 2025
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              1. Acceptance of Terms
            </h2>
            <p className="leading-relaxed">
              By accessing or using the MA Constructions website ("Service"),
              you agree to be bound by these Terms of Service ("Terms"). If you
              disagree with any part of the terms, then you may not access the
              Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              2. Use of License
            </h2>
            <p className="leading-relaxed mb-4">
              Permission is granted to temporarily download one copy of the
              materials (information or software) on MA Constructions' website
              for personal, non-commercial transitory viewing only. This is the
              grant of a license, not a transfer of title, and under this
              license you may not:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Modify or copy the materials;</li>
              <li>
                Use the materials for any commercial purpose, or for any public
                display (commercial or non-commercial);
              </li>
              <li>
                Attempt to decompile or reverse engineer any software contained
                on MA Constructions' website;
              </li>
              <li>
                Transfer the materials to another person or "mirror" the
                materials on any other server.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              3. Disclaimer
            </h2>
            <p className="leading-relaxed">
              The materials on MA Constructions' website are provided on an 'as
              is' basis. MA Constructions makes no warranties, expressed or
              implied, and hereby disclaims and negates all other warranties
              including, without limitation, implied warranties or conditions of
              merchantability, fitness for a particular purpose, or
              non-infringement of intellectual property or other violation of
              rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              4. Limitations
            </h2>
            <p className="leading-relaxed">
              In no event shall MA Constructions or its suppliers be liable for
              any damages (including, without limitation, damages for loss of
              data or profit, or due to business interruption) arising out of
              the use or inability to use the materials on MA Constructions'
              website, even if MA Constructions or a MA Constructions authorized
              representative has been notified orally or in writing of the
              possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              5. Accuracy of Materials
            </h2>
            <p className="leading-relaxed">
              The materials appearing on MA Constructions' website could include
              technical, typographical, or photographic errors. MA Constructions
              does not warrant that any of the materials on its website are
              accurate, complete or current. MA Constructions may make changes
              to the materials contained on its website at any time without
              notice. However MA Constructions does not make any commitment to
              update the materials.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              6. Governing Law
            </h2>
            <p className="leading-relaxed">
              These terms and conditions are governed by and construed in
              accordance with the laws of India and you irrevocably submit to
              the exclusive jurisdiction of the courts in that State or
              location.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
