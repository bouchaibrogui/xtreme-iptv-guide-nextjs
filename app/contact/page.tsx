import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support',
  description:
    'Contact Xtreme IPTV Guide on WhatsApp: +212 604 034 330 or support@xtreme-iptv-guide.com. Free fast installation help, trials and support in English.',
  alternates: { canonical: 'https://xtreme-iptv-guide.com/contact', languages: { en: 'https://xtreme-iptv-guide.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
