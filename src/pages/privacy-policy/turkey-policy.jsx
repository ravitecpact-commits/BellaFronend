import { Link } from 'react-router-dom';
import BellaLogo from "../../assets/logo.png"
import { ArrowLeft } from '@phosphor-icons/react';

const TurkeyPrivacy = () => {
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

                  <img src={BellaLogo} alt="BellaLogo" className="w-36" />
                </div>
            
            <h1 className="pb-4 mt-0 text-3xl font-bold text-center text-white">
              Turkey Privacy Notice
            </h1>
            <p className="mb-4 text-gray-300">Effective: January 13, 2022</p>
            <p className="mb-4 leading-relaxed text-gray-300">
              We’ve created this notice specifically for users in Turkey. Users in Turkey have certain privacy rights as specified under Turkish law. Our Privacy Principles and the privacy controls we offer to all users are in line with these laws—this notice makes sure we cover the Turkey-specific requirements. For example, all users can request a copy of their data, request deletion, and control their privacy settings in the app. For the full picture, check out our Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Data Controller</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              If you’re a user in Turkey, you should know that Bella Inc., located at 3000 31st Street, Santa Monica, California 90405, is the controller of your personal information.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Personal Information Collected</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Please refer to the Information We Collect section of the Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Purpose of Handling Personal Information</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Please refer to the How We Use Information section of the Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Your Rights</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              We want you to be in control of your information, so we provide you with a number of rights regarding your personal information. Please refer to the Control Over Your Information section of the Privacy Policy for details.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">International Data Transfers</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              To provide our services to you, we may collect your personal information from, transfer it to, and store and process it in the United States and other countries outside of where you live. Whenever we share information outside of where you live, we ensure that the transfer complies with your local law so that your personal information is adequately protected.
            </p>
            <p className="mb-4 leading-relaxed text-gray-300">
              <strong>Country to Which Personal Information Is Transferred:</strong> United States
            </p>
            <p className="mb-4 leading-relaxed text-gray-300">
              <strong>Transfer Date and Method:</strong> Transferred on submission for storage and processing
            </p>
            <p className="mb-4 leading-relaxed text-gray-300">
              <strong>Personal Information Transferred:</strong> Please refer to the Information We Collect section of the Privacy Policy
            </p>
            <p className="mb-4 leading-relaxed text-gray-300">
              <strong>Retention of Personal Information:</strong> Please refer to the How Long We Keep Your Information section of the Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Representative</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Bella Inc. has appointed Data Registrar Danışmanlık Hizmetleri Anonim Şirketi as its Turkey representative. You can contact the representative at:
            </p>
            <address className="mb-4 text-gray-300">
              Data Registrar Danışmanlık Hizmetleri Anonim Şirketi <br />
              Maslak Mahallesi Eski Büyükdere Caddesi İz Plaza Giz Apt. No: 9/78 Sarıyer/İstanbul 34485 <br />
              E-mail:           <a href="mailto:theteamofbella@gmail.com" className="text-blue-400 underline">theteamofbella@gmail.com</a>.

            </address>
          </div>
        </div>
      );
}

export default TurkeyPrivacy