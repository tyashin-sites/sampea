import { LegalPage } from '@/components/legal/LegalPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy policy | Sampéa',
  description:
    'How Sampéa handles the details you share when you request access or write to contact@houseofsampea.com, and how to ask about them.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <LegalPage
      name="Privacy"
      path="/privacy"
      headline="How we handle your details"
      intro="This policy explains what Sampéa collects through this site and what we do with it."
      blocks={[
        {
          heading: 'Who we are',
          paragraphs: [
            'This site belongs to Sampéa, a perfume oil house offering its scents in Canada and the US. You can reach us at contact@houseofsampea.com.',
          ],
        },
        {
          heading: 'What we collect',
          paragraphs: ['We collect only what you give us and what the site needs to work.'],
          bullets: [
            'Your name and email address, when you request access or send us a message',
            'The page you sent it from, and the scent you asked about if you asked on its page',
            'Anything you write to us, by email or through the contact form',
            'Basic technical information your browser sends when you load a page, used to run and secure the site',
          ],
        },
        {
          heading: 'How we use it',
          paragraphs: [
            'We use your name and email to write to you about Sampéa, including when the collection opens, and to answer messages you send. We do not sell your details.',
          ],
        },
        {
          heading: 'Who else sees it',
          paragraphs: [
            'The companies that host this site and run the store and the list process your details on our behalf, only to provide those services.',
          ],
        },
        {
          heading: 'Your choices',
          paragraphs: [
            'You can leave the list at any time. You can also ask to see, correct or delete the details we hold about you. Write to contact@houseofsampea.com.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: ['If this policy changes, we will update this page.'],
        },
      ]}
    />
  );
}
