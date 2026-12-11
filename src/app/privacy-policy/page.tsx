import type { Metadata } from 'next';

import { LandingHeader } from '@/ui/landing/landing-header';
import { LandingFooter } from '@/ui/landing/landing-footer';
import { cn } from '@/lib/utils/common';

export const metadata: Metadata = { title: 'Privacy policy' };

const ARTICLE_CLASSES = cn(
  'mx-auto w-full max-w-3xl flex-1 px-5 pb-20 pt-8 leading-relaxed',
  'text-foreground/85 sm:px-8',
  '[&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-extrabold',
  '[&_h2]:text-foreground',
  '[&_p]:mb-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5',
  '[&_strong]:text-foreground',
  '[&_a:hover]:underline [&_a]:font-bold [&_a]:text-primary',
);

export default function PrivacyPolicy() {
  return (
    <div className="flex min-h-dvh flex-col">
      <LandingHeader />
      <main className={ARTICLE_CLASSES}>
        <h1 className="text-4xl font-extrabold text-foreground">
          Privacy policy
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: October 30, 2024
        </p>

        <h2>Introduction</h2>
        <p>
          {`This Privacy Policy outlines how ${process.env.APP_NAME} (“we,” “our,” or “us”) collects, uses, and protects your personal information when you use our app to track your activities. By using our app, you agree to the collection and use of information in accordance with this Privacy Policy.`}
        </p>

        <h2>Information We Collect</h2>
        <p>
          To provide our services, we may collect the following information:
        </p>
        <ul>
          <li>
            <strong>Personal Information:</strong> We may collect personal
            information that identifies you, including your email address, a
            hashed password, and (optionally) your nickname or name.
          </li>
          <li>
            <strong>Activity Data:</strong> We also store the activities you
            create within the app, such as the types of activities (e.g.,
            sports, reading, studying) and the time you spend on each.
          </li>
        </ul>

        <h2>Use of Your Information</h2>
        <p>We use the information collected to:</p>
        <ul>
          <li>Provide, maintain, and improve our app.</li>
          <li>Ensure secure login and account management.</li>
          <li>Personalize your experience with the app.</li>
        </ul>

        <h2>Data Security</h2>
        <p>
          We implement commercially reasonable measures to protect your personal
          data. However, please note that no method of electronic storage or
          transmission over the internet is 100% secure, and we cannot guarantee
          absolute security.
        </p>

        <h2>Data Retention and Deletion</h2>
        <ul>
          <li>
            <strong>Retention:</strong> We retain your personal data for as long
            as you maintain an account with us or as necessary to fulfill the
            purposes outlined in this policy.
          </li>
          <li>
            <strong>Deletion:</strong> You may delete your account and
            associated data at any time by using the delete button in your
            account settings. This action will permanently remove your data from
            our systems.
          </li>
          <li>
            <strong>Loss or Data Deletion:</strong> During app development,
            there may be instances where your data is accidentally deleted or
            lost. We strive to minimize these occurrences, but please be aware
            that such risks may exist.
          </li>
        </ul>

        <h2>Changes to This Privacy Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. Any changes will
          be posted on this page, and you are advised to review this policy
          periodically for any updates.
        </p>

        <h2>Contact Us</h2>
        <p>
          {`If you have any questions about this Privacy Policy, please contact us at `}
          <a
            href={`mailto:${process.env.APP_SUPPORT_EMAIL}?subject=${encodeURIComponent(`${process.env.APP_SHORT_NAME}: Support Request`)}`}
          >
            {process.env.APP_SUPPORT_EMAIL}
          </a>
        </p>
      </main>
      <LandingFooter />
    </div>
  );
}
