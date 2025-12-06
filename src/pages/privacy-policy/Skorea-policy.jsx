import { Link } from 'react-router-dom';
import BellaLogo from "../../assets/logo.png"
import { ArrowLeft } from '@phosphor-icons/react';

const KoreaPrivacy = () => {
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
              Republic of Korea Privacy Notice
            </h1>
            <p className="mb-4 text-gray-300">Effective: May 22, 2024</p>
            <p className="mb-4 leading-relaxed text-gray-300">
              We’ve created this notice specifically for users in the Republic of Korea. Users in the Republic of Korea have certain privacy rights as specified under Republic of Korea law, including the <em>Personal Information Protection Act</em>. Our Privacy Principles and the privacy controls we offer to all users are in line with these laws—this notice makes sure we cover the Republic of Korea-specific requirements. For example, all users can request a copy of their data, request deletion, and control their privacy settings in the app. For the full picture, check out our Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Data Controller</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              If you’re a user in the Republic of Korea, you should know that Bella Inc. is the controller of your personal information.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Personal Information Collected</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Please refer to the Information We Collect section of the Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Purpose of Handling Personal Information</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Please refer to the How We Use Information section of the Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Disclosure of Personal Information to Third Parties</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Certain third-party service providers and/or Bella’s affiliates within the Bella Inc. family of companies may perform functions on behalf of Bella and may have access to your personal information as needed to perform those functions. We may also share information with partners and creators to add fun features to Bella. Please refer to their privacy policies for applicable retention periods. Personal information will not be shared without your consent unless permitted by law.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Procedures and Methods of Destruction of Personal Information</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              We’ll destroy your personal information when it is no longer necessary or when the consented time period has expired. As described in our Privacy Policy, you can request deletion of your account, and we’ll take reasonable measures to ensure the data is permanently destroyed.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Your Rights</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Please refer to the Control Over Your Information section of the Privacy Policy for details on your rights regarding personal information.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">International Data Transfers</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Personal information may be transferred and processed by Bella Inc. and third-party providers in the United States and other countries. These transfers comply with local laws to ensure your data is adequately protected. Refer to the Privacy Policy for more details.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Department in Charge of Protecting Personal Information and Handling Complaints</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Bella’s Privacy Officer can be contacted via Bella’s Local Agent:
            </p>
            <address className="mb-4 text-gray-300">
              General Agent Co. Ltd (Representative: Ms. Eun-Mi Kim) <br />
              Rm. 1216, 28, Saemunan-ro 5ga-gil, Jongno-gu, Seoul <br />
              Telephone: 02 735 6118 <br />
              E-mail:           <a href="mailto:theteamofbella@gmail.com" className="text-blue-400 underline">theteamofbella@gmail.com</a>.

            </address>
            <p className="mb-4 leading-relaxed text-gray-300">
              You can also contact Bella’s Privacy Officer in the United States at:
            </p>
            <address className="mb-4 text-gray-300">
              Bella Inc. <br />
              Attn: Legal Dept. (Korean member query) <br />
              3000 31st Street, Santa Monica, CA 90405, USA <br />
              Telephone: 02 735 6118 <br />
              <a href="mailto:theteamofbella@gmail.com" className="text-blue-400 underline">theteamofbella@gmail.com</a>.

            </address>
          </div>
        </div>
      );
}

export default KoreaPrivacy