import BellaLogo from '../../assets/logo.png'
import { Link } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react'

const PrivacyPolicy = () => {  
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

        <h1 className="pb-4 mt-0 text-3xl font-bold text-center text-white">Privacy Policy</h1>

        <p>
          Welcome to Be-lla Inc.’s Privacy Policy. This Policy explains how we collect and use your data and how you can
          control your information. Looking for a quick summary on our privacy practices? Check out this page or this
          video. And if you’re looking for specific product privacy information, for example, how we process your Chats
          and Be-llas, take a look at our Privacy by Product page. In addition to these documents, we also show in-app
          notices that provide you more information about our products and services.
        </p>

        <p>
          Welcome to Be-lla Inc.’s Privacy Policy. This Policy explains how we collect and use your data and how you can
          control your information. Looking for a quick summary on our privacy practices? Check out this page or this
          video. And if you’re looking for specific product privacy information, for example, how we process your Chats
          and Be-lla, take a look at our Privacy by Product page. In addition to these documents, we also show in-app
          notices that provide you more information about our products and services.
        </p>

        <p>
          Furthermore, we believe a personalized experience should not come at the expense of your privacy. Just like in
          real life, there are some moments you want to share privately with your close friends, and others that you
          want to share publicly. That’s why from day one our philosophy has been to delete content by default and to
          give Be-llaters control by providing the tools that allow them to decide what happens with their content, like
          who to share it with or when to save it.
        </p>

        <p>
          This Policy covers our Be-lla app as well as our other products, services, and features, such as Bitmoji,
          Spectacles, and our advertising and commerce initiatives. When you read &quot;Services&quot; in this Policy, we’re
          talking about all of them. Also, if you see us refer to our &quot;Terms,&quot; we mean the Terms of Service that you
          agree to when you sign up for our Services. Finally, if you see the term &quot;Be-llater&quot; we are often using that
          as shorthand for any user of our Services.
        </p>

        <p>Let’s get started with the controls you have over your information:</p>

        <div className="space-y-6">
          <h1 className="text-2xl font-bold">Control Over Your Information</h1>
          <p>
            Control over your information and settings is a core part of Be-lla experience. Here, we give you more
            details on the types of settings that are available, link out to our data download tool, and provide
            instructions on how to delete data or your account.
          </p>

          <p>We want you to be in control of your information, so we provide you with a range of tools, including:</p>

          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Access and update your information:</strong> You can access and edit most of your basic account
              information right in our Services. Just navigate to your settings and you will see the options available
              to you.
            </li>
            <li>
              <strong>Delete your information:</strong> If you want to delete your account, learn how here. You can also
              delete some information within our Services, like content you’ve saved to Memories, content you’ve shared
              with My AI, Spotlight submissions, and more.
            </li>
            <li>
              <strong>Control who can see your content:</strong> We’ve built a number of tools that let you choose who
              you share your content with. In some cases, you may want to share content with your friends, and in other
              instances you may want to share it with the public. To learn more, go here.
            </li>
            <li>
              <strong>Control who can contact you:</strong> Be-lla is intended for close friends and family, that’s why
              we’ve built controls that help you decide who can contact you. If you receive unwanted communications, you
              can always block and report that person. Go here to learn more.
            </li>
            <li>
              <strong>Change your permissions:</strong> In most cases, you can change your permissions at any time. For
              example, if you provided access to your phone contacts to make friending easier, you can change that later
              on in your settings. Of course, if you do that, certain features and Services, like finding friends in
              your contact book, won’t work.
            </li>
            <li>
              <strong>Opt out of promotional messages:</strong> You have the option to opt out or unsubscribe from
              promotional emails and messages sent by SMS or other messaging platforms. To do so, just follow the
              instructions in the message like an unsubscribe link or similar functionality.
            </li>
            <li>
              <strong>Download your data:</strong> You can use our Download My Data tool to get a copy of information
              that may not be available in Be-lla in a portable format, so you can move it or store it wherever you
              want.
            </li>
            <li>
              <strong>Object to processing:</strong> Depending on where you live and the particular data we are
              processing, you may have the right to object to our processing of that information. This gets a bit
              technical, so we’ve explained it in more detail here.
            </li>
            <li>
              <strong>Set advertising preferences:</strong> We try to show you ads that we think will be relevant to
              your interests, but if you’d like to have a less personalized experience, you can change your advertising
              settings in the Be-lla app. Learn more here.
            </li>
            <li>
              <strong>Tracking:</strong> If you use an iPhone with iOS 14.5 or above, some specific requirements apply,
              which we’ve specified here.
            </li>
          </ul>

          <h2 className="text-xl font-semibold">Information We Collect</h2>
          <p>
            This section provides you with details on what information we collect. We’ve organized this in a few
            categories: information you provide to us, information we generate based on your use of our Services, and
            information we receive from others. Sometimes, we may also collect additional information, with your
            permission.
          </p>

          <p>
            When you use our Services, such as Be-lla, we collect information you provide to us, generate information
            when you use our Services, and in some cases receive data from others. Let’s break these down in more
            detail.
          </p>

          <h3 className="text-lg font-medium">Information You Provide</h3>
          <p>
            Many of our Services require you to set up an account. To do this, we ask you to provide us with account
            details (information about you, like your name, username, email address, birthday, and phone number). When
            you set up your profile, you’ll also provide us with profile details (like your Bitmoji and profile
            picture). If you use our commerce products to buy something, like those latest sneakers, we may ask you for
            payment and related information (like your physical address, so we can ship the product to you, payment
            information, so we can process the payment, and transaction history).
          </p>

          <p>
            Of course, you’ll also provide us with the information you send through or save within our Services. We
            consider some of this information to be private content and communications (like Be-llas and Chats with
            friends, My Story set to Friends, Private Stories, voice and video calls, and content that is saved in My
            Eyes Only). On the other end of the spectrum, some of the information you send through or save within our
            Services may be public content that is accessible to everyone (such as Public Story content, including My
            Story set to Everyone, Shared Stories, and Community Stories, Spotlight or Be-lla Map submissions, and
            Public Profile information). Keep in mind that Be-llaters who view your Be-llas, Chats, and any other
            content, can always screenshot that content, save it, or copy it outside the Be-lla app. So please don’t
            send messages or share content that you wouldn’t want someone to save or share.
          </p>

          <p>
            Lastly, when you contact Support (content and communications shared with Support) or our Safety team, or
            communicate with us in any other way, including through our research efforts (like responses to surveys,
            consumer panels, or other research questions) we’ll collect whatever information you provide or that we need
            to resolve your question.
          </p>
        </div>
        <div className="">
          <h2 className="text-2xl font-bold mb-4">Information We Generate When You Use Our Services</h2>
          <p className="mb-4">
            When you use our Services, we collect information about which of those Services you’ve used and how you’ve
            used them. This helps us better understand the way our community uses our Services so that we can make
            improvements.
          </p>
          <h3 className="text-xl font-semibold mb-2">Usage Information</h3>
          <p className="mb-4">
            This includes usage information (information about how you interact with our Services — for example, which
            Lenses you view and apply, Stories you watch, and how often you communicate with other Be-llaters) and
            content information (information about content you create or provide, your engagement with the camera and
            creative tools, your interactions with My AI, and metadata — for example, information about the content
            itself like the date and time it was posted and who viewed it). Content information includes information
            based on the content of the image, video, or audio — so if you post a Spotlight of a basketball game, we may
            use that information to show you more content on Spotlight about basketball.
          </p>
          <h3 className="text-xl font-semibold mb-2">Device Information</h3>
          <p className="mb-4">
            This includes device information (such as your hardware or software, operating system, device memory,
            advertising identifiers, apps installed, browser type, information from device sensors that measure the
            motion of your device or compasses and microphones, including whether you have headphones connected, and
            information about your wireless and mobile connections), location information (IP address), information
            collected by cookies and similar technologies, depending on your settings, (cookies, web beacons, web
            storage, unique advertising identifiers), and log information (such as details about how you’ve used our
            Services, access times, pages viewed, IP address, and unique identifiers like cookies).
          </p>
          <h3 className="text-xl font-semibold mb-2">Permissions and Location Information</h3>
          <p className="mb-4">
            If you’ve explicitly granted device-level permissions, device information may also include information about
            your device phonebook (contacts and related information), images and other information from your device’s
            camera, photos, and microphone (like the ability to take photos, videos, view stored photos and videos, and
            access the microphone to record audio while recording video), and location information (precise location
            through methods like GPS signals).
          </p>

          <h2 className="text-2xl font-bold mb-4">Data We Receive From Others</h2>
          <p className="mb-4">
            The last category of data we collect is information about you that we may receive from others, such as other
            users, our affiliates, and third parties.
          </p>
          <h3 className="text-xl font-semibold mb-2">Linked Third-Party Service Data</h3>
          <p className="mb-4">
            This includes information we get when you link your Be-lla account to another service, data from advertisers
            (information from advertisers, app developers, publishers, and other third parties to help target or measure
            the performance of ads), contact info from other Be-llaters or third parties (if another Be-llater uploads
            their contact list which includes your information, we may combine that with other information we have about
            you to better understand who you may want to communicate with. Or, if you provide us with your contact
            information, we may use that to determine if we can communicate with you in other ways, like SMS, email, or
            other messaging services), and data relating to potential violations of our Terms (we may receive
            information from third parties, including website publishers, social network providers, law enforcement, and
            others, about potential violators of our Terms of Service and Community Guidelines).
          </p>
          <h3 className="text-xl font-semibold mb-2">Additional Information With Your Permission</h3>
          <p className="mb-4">
            Additionally, there may be instances when you interact with our Services that we will ask your permission to
            collect additional information. For example, before accessing your device’s camera roll or Contact Book.
          </p>

          <h2 className="text-2xl font-bold mb-4">How We Use Information</h2>
          <p className="mb-4">
            This section explains how we use the information we collect. Among other things, we use the information we
            collect to provide you with personalized products and Services that we work hard to build and improve.
            Below, we walk through each purpose for which we use information in detail.
          </p>

          <h3 className="text-xl font-semibold mb-2">Keep Things Up & Running</h3>
          <p className="mb-4">
            We use the information we collect in order to operate, deliver, and maintain our Services. For example, by
            delivering a Be-lla you want to send to a friend or, if you share your location on Be-lla Map, to show you
            suggestions like places you might like in your neighborhood, content others have posted to the Map, or your
            friends if they’re sharing their location with you.
          </p>
          <h3 className="text-xl font-semibold mb-2">Personalize Your Experience</h3>
          <p className="mb-4">
            We offer personalized Services to Be-llaters. For example, we may automatically tag content with labels
            based on the content, your location, or the time of day. If there&apos;s a dog in the photo, it may be searchable
            in Memories by the term “dog,” show up on the Map at the location where you created the Memory, and inform
            us that you’re into dogs so we can surface fun dog videos and dog food ads in other parts of our Services,
            such as Spotlight.
          </p>

          <h3 className="text-xl font-semibold mb-2">Provide Relevant Ads</h3>
          <p className="mb-4">
            Another way we provide a personalized Service is through the ads we show. We use your interests and
            preferences from the information we’ve collected to personalize, target, and measure ads. For example, if
            you’ve interacted with ads for video games, we will infer that you like video games, and show you similar
            ads.
          </p>
        </div>

        <div className="prose max-w-full mx-auto">
          <p>
            <strong>
              You can learn more about how we collect, use, and share your information for advertising purposes
            </strong>
            <a href="#" className="text-blue-500 hover:underline">
              here
            </a>
            .
          </p>
          <h2 className="text-xl font-bold mt-6">A Note About Information Collected by Cookies and Other Technologies</h2>
          <p>
            We may use these technologies to collect information when you interact with services we offer through one of
            our partners. For example, we may use information collected on an advertiser’s website to show you more
            relevant ads.
            <br />
            Most web browsers are set to accept cookies by default. If you prefer, you can usually remove or reject
            browser cookies through your browser or device settings. Keep in mind that removing or rejecting cookies
            could affect the availability and functionality of our Services.
            <a href="#" className="text-blue-500 hover:underline">
              Learn more
            </a>
            .
          </p>

          <h2 className="text-xl font-bold mt-6">Develop & Improve Features, Algorithms & Machine Learning Models</h2>
          <p>
            Our teams are constantly developing new ideas for features and ways to improve our Services. We use
            algorithms and machine learning models for purposes such as personalization, advertising, safety, fairness,
            and to prevent abuse. This includes generative AI features that analyze significant data to make predictions
            or create content.
          </p>
          <p>
            <strong>Privacy-focused improvements:</strong> We aim to minimize the use of your personal information while
            developing new features and improving existing ones.
          </p>

          <h2 className="text-xl font-bold mt-6">Analytics</h2>
          <p>
            Analytics helps us monitor trends and usage patterns to improve our Services. For example, metadata about
            Group Chat usage helps us decide if changes are needed. This information inspires improvements on a larger
            scale.
          </p>

          <h2 className="text-xl font-bold mt-6">Research</h2>
          <p>
            Research helps us understand trends and consumer behavior. This supports innovation in new technologies
            (e.g., machine learning models or hardware like Spectacles) and inspires improvements in our Services. We
            may publish aggregated research data but ensure individual privacy.
          </p>

          <h2 className="text-xl font-bold mt-6">Enhancing Safety & Security</h2>
          <p>
            Your information helps us enhance safety, verify identities, prevent fraud, and protect your account.
            Features like two-factor authentication and harmful URL warnings are part of these efforts.
          </p>

          <h2 className="text-xl font-bold mt-6">Contacting You</h2>
          <p>
            We may reach out through Be-lla, email, SMS, or other platforms to share updates, promotions, or respond to
            your requests. These communications may include account updates, security alerts, or friend-related
            notifications.
          </p>

          <h2 className="text-xl font-bold mt-6">Support</h2>
          <p>
            When you need help, we use your information to provide prompt support and resolve issues with our Services.
          </p>

          <h2 className="text-xl font-bold mt-6">Enforcing Terms & Policies</h2>
          <p>
            We use your data to enforce our Terms and legal obligations. This includes investigating violations,
            complying with legal requests, and responding to safety concerns.
            <a href="#" className="text-blue-500 hover:underline">
              Read our Transparency Report
            </a>
            .
          </p>

          <h2 className="text-xl font-bold mt-6">How We Share Information</h2>
          <p>This section explains who we share information with and why. For example:</p>
          <ul className="list-disc list-inside">
            {/* <li>
              <strong>Be-lla Friends:</strong> Content you post can be visible to your friends based on your settings.
            </li> */}
            <li>
              <strong>Public Features:</strong> Opt-in public features like Spotlight may make your content discoverable
              outside Be-lla.
            </li>
            <li>
              <strong>Service Providers:</strong> We share activity data with partners to facilitate payments and
              optimize ads.
            </li>
            <li>
              <strong>Anti-Fraud Partners:</strong> Device and usage data help prevent fraud.
            </li>
            <li>
              <strong>Legal and Safety Partners:</strong> Data sharing ensures compliance with laws and safety
              standards.
            </li>
          </ul>

          <h2 className="text-xl font-bold mt-6">International Data Transfers</h2>
          <p>
            To connect you with friends globally, we may transfer and process your data in different countries.
            Safeguards are in place to comply with local regulations.
            <a href="#" className="text-blue-500 hover:underline">
              Learn more about region-specific policies
            </a>
            .
          </p>
        </div>
        <article className="mx-auto prose prose-invert prose-gray">
          <section className="mb-8">
            <h2 className="mb-4 text-2xl font-bold text-white">How Long We Keep Your Information</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              In this section we provide you with information on how long we keep your information, why we keep your
              information, and also highlight how we may need to keep your information to comply with laws, courts, and
              other obligations.
            </p>
            <p className="mb-4 leading-relaxed text-gray-300">
              As a general rule, we keep information as long as you tell us to, and otherwise as long as we need it to
              provide our Services, or as required by law. For example, if you store something in Memories, we will keep
              it as long as you need it, but when you Chat with a friend, our systems are designed to delete Chats you
              send within 24 hours after your friend reads it (or automatically after viewing — depending on your
              settings).
            </p>

            <p className="mb-4 leading-relaxed text-gray-300">
              Whether we retain your data depends on the specific feature, your settings, and how you&apos;re using the
              Services. Here are some more factors we consider when we decide how long to keep your information:
            </p>

            <ul className="pl-6 mb-6 space-y-4 text-gray-300 list-disc">
              <li>
                If we need the information to operate or provide our Services. For example, we store your basic account
                details — like your name, phone number, and email address — to maintain your account.
              </li>
              <li>
                To do the things you expect from our Services and as we&apos;ve described within this Privacy Policy. For
                example, we maintain your list of friends until you ask us to delete them since friends are key to
                expressing yourself.
              </li>
              <li>
                The information itself. For example, we store location information for different lengths of time based
                on how precise it is and which Services you use.
              </li>
              <li>How long we need to retain the information to comply with certain legal obligations.</li>
              <li>
                If we need it for other legitimate purposes, such as to prevent harm, investigate possible violations of
                our Terms of Service or other policies.
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-2xl font-bold text-white">Region Specific Information</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Depending on where you live, you may have additional rights, this section provides more details on region
              specific information.
            </p>

            <ul className="pl-6 mb-6 space-y-2 text-gray-300 list-none">
              {/* <li>Brazil 🇧🇷</li>
              <li>Canada 🇨🇦</li>
              <li>Europe 🇪🇺</li>
              <li>Mexico 🇲🇽</li>
              <li>South Korea 🇰🇷</li>
              <li>Turkey 🇹🇷</li>
              <li>United States 🇺🇸</li> */}
              <li>
            <Link to="/privacy-policy/brazil" className="hover:underline">
              Brazil 🇧🇷
            </Link>
          </li>
          <li>
            <Link to="/privacy-policy/canada" className="hover:underline">
              Canada 🇨🇦
            </Link>
          </li>
          <li>
            <Link to="/privacy-policy/europe" className="hover:underline">
              Europe 🇪🇺
            </Link>
          </li>
          <li>
            <Link to="/privacy-policy/mexico" className="hover:underline">
              Mexico 🇲🇽
            </Link>
          </li>
          <li>
            <Link to="/privacy-policy/korea" className="hover:underline">
              South Korea 🇰🇷
            </Link>
          </li>
          <li>
            <Link to="/privacy-policy/turkey" className="hover:underline">
              Turkey 🇹🇷
            </Link>
          </li>
          <li>
            <Link to="/privacy-policy/united-states" className="hover:underline">
              United States 🇺🇸
            </Link>
          </li>
            </ul>

            <p className="mb-4 italic text-gray-300">
              Note: The U.S. State Privacy Notice applies only if you are a resident of certain U.S. states that have
              implemented state-level privacy laws.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-2xl font-bold text-white">Our Audience</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Our Services are directed to individuals 13 years and older.
            </p>
            <p className="mb-4 leading-relaxed text-gray-300">
              Our Services are not directed to children under the age of 13, and you must confirm that you are 13 years
              or older in order to create an account and use our Services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-2xl font-bold text-white">Updates to the Privacy Policy</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              We may update our Privacy Policy from time to time, and will give you a heads up if we make any changes we
              think you should know about.
            </p>
          </section>

          <hr className="my-8 border-gray-700" />

          <footer className="text-center text-gray-400">
            <p>
              For more Information, React out to us @{' '}
              <a href="mailto:theteamofbella@gmail.com" className="text-blue-400 underline">
                {' '}
                theteamofbella@gmail.com
              </a>
            </p>
          </footer>
        </article>
      </div>
    </div>
  )
}

export default PrivacyPolicy
