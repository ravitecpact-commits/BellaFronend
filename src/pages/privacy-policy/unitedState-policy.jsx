import { Link } from 'react-router-dom';
import BellaLogo from "../../assets/logo.png"
import { ArrowLeft } from '@phosphor-icons/react';

const USPrivacy = () => {
    return (
        <div className="flex flex-col items-center min-h-screen text-white md:p-8 bg-gradient-to-br from-gray-800 via-gray-900 to-black">
          <div className="max-w-4xl p-6 pt-0 space-y-2 bg-transparent rounded-lg shadow-lg">
            <div className="flex justify-end mt-2 ">
              <Link to={'/'} className="flex items-center gap-1 text-white group hover:underline -me-2">
                <ArrowLeft className="transition-all duration-200 group-hover:-translate-x-1 size-5 group-hover:scale-[1.15]" weight="bold" />
                Go back to your Be-lla
              </Link>
            </div>
            <div className="flex justify-center">
              <img src={BellaLogo} alt="BellaLogo" className="w-36 object-contain" />
            </div>
            <h1 className="pb-4 mt-0 text-3xl font-bold text-center text-white">U.S. State Privacy Notice</h1>
            <p className="mb-4 text-gray-300">Effective: July 1, 2024</p>
            <p className="mb-4 leading-relaxed text-gray-300">
              We’ve created this U.S. State Privacy Notice (“Notice”) to provide additional information for residents of U.S. states that provide for the privacy rights described below as specified under state law. Our Privacy Principles and the privacy controls we offer to all users are in line with these laws — this Notice makes sure we cover state-specific requirements. For example, all users can request a copy of their data, request deletion, and control their privacy settings in the app. For the full picture, check out our Privacy Policy. And if you’re looking for information about Bella’s collection, use, sharing, and processing of “consumer health data” under Washington and, if applicable, other similar U.S. laws, please see our Consumer Health Data Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Your Rights</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Let’s start with your rights. You have the right to know whether we sell or share your data and to opt-out if we do. Good news! We don’t sell or share your data as defined by these state laws.
            </p>
            <ul className="pl-6 mb-4 space-y-2 text-gray-300 list-disc">
              <li>
                <strong>Right to know what personal information we collect and correct it:</strong> You have the right to request details on the specific personal information we’ve collected about you and the right to correct inaccurate information.
              </li>
              <li>
                <strong>Right to know who we share your data with:</strong> We don’t sell your data or share it for cross-context behavioral advertising, but we do share it with service providers for legitimate business purposes.
              </li>
              <li>
                <strong>Right to deletion:</strong> You have the right to request deletion of your data, unless an exception applies, such as meeting legal obligations or detecting fraud.
              </li>
              <li>
                <strong>Right to get a timely response:</strong> You have the right to make two free requests in any 12-month period, and we’ll respond within 45 days.
              </li>
              <li>
                <strong>Right to non-Discrimination:</strong> We will not discriminate against you for exercising your rights.
              </li>
              <li>
                <strong>Right to opt-out of targeted advertising:</strong> You can adjust your in-app advertising preferences to turn off activity-based ads.
              </li>
              <li>
                <strong>Right to opt-out of profiling:</strong> You have the right to opt out of profiling, but good news! We don’t engage in such profiling as defined by applicable law.
              </li>
              <li>
                <strong>Right to appeal:</strong> If we deny your rights request, and you live in a state that provides for this right, you may have the right to appeal.
              </li>
            </ul>
            <h2 className="mb-4 text-2xl font-bold text-white">We Don’t Sell Your Data</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              We don’t sell your data and we don’t share it with third parties for cross-context behavioral advertising. To keep the lights on, we do show ads, but only to service providers acting on our behalf.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Information We Collect</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              As detailed in our Privacy Policy, we collect personal information for a wide range of purposes, including to offer you the best possible products and services.
            </p>
            <ul className="pl-6 mb-4 space-y-2 text-gray-300 list-disc">
              <li><strong>Identifiers:</strong> Name, address, email, and other identifiers.</li>
              <li><strong>Personal information categories:</strong> For example, your name, address, and payment information.</li>
              <li><strong>Commercial information:</strong> Purchases, browsing history, and consumption habits.</li>
              <li><strong>Geolocation data:</strong> Your physical location used to offer personalized services and ads.</li>
              <li><strong>Sensitive personal information:</strong> With your consent, we collect sensitive data such as geolocation and voice messages.</li>
            </ul>
            <h2 className="mb-4 text-2xl font-bold text-white">How Long We Keep Your Information</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              We have short retention terms for most data, and we delete data quickly. For detailed information, check out the How Long We Keep Your Information section in our Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Sharing Your Information</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              While we don’t share personal information for behavioral advertising, we may share it for business purposes with affiliates and service providers. For more details, see the Sharing Your Information section in our Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">California</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              If you live in California, you have the right to request to limit the use and disclosure of your sensitive personal information under the CCPA.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Metrics on Your Rights</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              We provide key metrics below detailing how often our users exercise their CCPA rights. 
            </p>
            <div className="space-y-2 text-gray-300">
              <p><strong>Right to Know:</strong> Received: 3, Complied with: 3, Denied: 0, Average response time: 4 days</p>
              <p><strong>Right to Delete:</strong> Received: 26, Complied with: 26, Denied: 0, Average response time: 4 days</p>
              <p><strong>Right to Limit:</strong> Received: 2, Complied with: 2, Average response time: 6 days</p>
            </div>
          </div>
        </div>
      );
}

export default USPrivacy