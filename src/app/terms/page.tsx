import { LegalPage } from '@/components/legal/LegalPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Terms of use | Sampéa',
  description:
    'The terms for using the Sampéa website, requesting access and writing to the house. Sampéa is offered in Canada and the US.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <LegalPage
      name="Terms"
      path="/terms"
      headline="Using this site"
      intro="These terms apply to anyone who uses the Sampéa website."
      blocks={[
        {
          heading: 'Agreement',
          paragraphs: [
            'This site is run by Sampéa. By using it, you agree to these terms. If you do not agree, please do not use the site.',
          ],
        },
        {
          heading: 'Product information',
          paragraphs: [
            'Nothing on this site is a final offer of sale. Details, availability and prices are set when a scent is released, and we may change any description on this site before then.',
            'Requesting access puts you on our list. It is not an order, and you do not have to buy anything.',
          ],
        },
        {
          heading: 'Images',
          paragraphs: [
            'Bottle images on this site are 3D renders of the Sampéa bottle. The pictures and films of people are made with AI and labelled “AI-generated”.',
          ],
        },
        {
          heading: 'Our name and content',
          paragraphs: [
            'The Sampéa name, the lotus mark, and the text and images on this site belong to Sampéa. Please don’t copy or reuse them without our written permission.',
          ],
        },
        {
          heading: 'Limits',
          paragraphs: [
            'We work to keep the information here accurate, but the site is provided as it is. To the extent the law allows, Sampéa is not liable for losses arising from use of the site.',
          ],
        },
        {
          heading: 'Questions',
          paragraphs: ['Write to contact@houseofsampea.com.'],
        },
      ]}
    />
  );
}
