import { NepaliLanding } from '@/components/NepaliLanding';
import { nepaliMetadata } from '@/lib/nepali-metadata';

export const metadata = nepaliMetadata(
  '/ne/service-areas',
  '/service-areas',
  'मर्मत सेवा क्षेत्र | इटहरी, विराटनगर, धरान, काठमाडौं',
  'हाम्रो कार्यशाला सुन्दरहरैंचा, मोरङमा छ। इटहरी, धरान, विराटनगर, दमकका ग्राहक आउन वा पठाउन सक्छन्। काठमाडौं र जनकपुरबाट कुरियरमात्र। WhatsApp मा सोध्नुहोस्।'
);

const faqs = [
  {
    question: 'तपाईंहरूको पसल कहाँ छ?',
    answer: 'सुन्दरहरैंचा-४, मोरङ, इटहरी चोकबाट करिब १० मिनेट पूर्व, मुख्य राजमार्गमा। अन्य सहरमा हाम्रो शाखा छैन।'
  },
  {
    question: 'काठमाडौं वा जनकपुरमा शाखा छ?',
    answer: 'छैन। हामीसँग एउटै कार्यशाला छ। काठमाडौं र जनकपुरका ग्राहकले WhatsApp मा मूल्य मिलाएर कुरियरबाट उपकरण पठाउन सक्छन्, यदि मर्मत त्यसरी मिल्छ भने।'
  },
  {
    question: 'उपकरण पठाउनुअघि के गर्ने?',
    answer: 'ब्रान्ड, मोडल र समस्या WhatsApp मा पठाउनुहोस्। मूल्य, ढुवानी खर्च कसले तिर्ने र फिर्ताको तरिका पहिले तय गर्नुहोस्। हामीसँग नसोधी उपकरण नपठाउनुहोस्।'
  }
];

export default function Page() {
  return (
    <NepaliLanding
      eyebrow="सेवा क्षेत्र"
      h1="कहाँकहाँबाट मर्मत गराउन सकिन्छ"
      intro="कार्यशाला सुन्दरहरैंचा-४, मोरङमा छ। नजिकका ग्राहक आफैँ आउँछन्, टाढाका ग्राहकले पहिले WhatsApp मा मूल्य मिलाएर ट्रान्सपोर्ट वा कुरियरबाट पठाउँछन्।"
      sections={[
        {
          heading: 'आफैँ आउन मिल्ने ठाउँ',
          links: [
            { href: '/service-areas/itahari', label: 'इटहरी' },
            { href: '/service-areas/sundarharaincha-morang', label: 'सुन्दरहरैंचा' },
            { href: '/service-areas/dharan', label: 'धरान' },
            { href: '/service-areas/biratnagar', label: 'विराटनगर' },
            { href: '/service-areas/inaruwa', label: 'इनरुवा' },
            { href: '/service-areas/duhabi', label: 'दुहबी' },
            { href: '/service-areas/urlabari', label: 'उर्लाबारी' }
          ]
        },
        {
          heading: 'कुरियरबाट पठाउने ठाउँ',
          intro: 'दमक, बिर्तामोड, काठमाडौं र जनकपुरका ग्राहक WhatsApp मा अनुमानित मूल्य मिलाएर उपकरण पठाउन सक्छन्। काठमाडौं र जनकपुरमा हाम्रो शाखा छैन, त्यहाँबाट कुरियर मात्र हुन्छ।',
          links: [
            { href: '/service-areas/damak', label: 'दमक' },
            { href: '/service-areas/birtamod', label: 'बिर्तामोड' },
            { href: '/service-areas/kathmandu', label: 'काठमाडौं (कुरियर)' },
            { href: '/service-areas/janakpur', label: 'जनकपुर (कुरियर)' }
          ]
        },
        {
          heading: 'कुरियरबाट पठाउने तरिका',
          steps: [
            'ब्रान्ड, मोडल, समस्या र फोटो वा भिडियो WhatsApp मा पठाउनुहोस्।',
            'हामी सम्भावित कारण र मूल्यको दायरा बताउँछौं।',
            'मूल्य, ढुवानी खर्च र फिर्ताको तरिका पहिले मिलाउनुहोस्।',
            'डाटा ब्याकअप लिनुहोस्, SIM र मेमोरी कार्ड निकाल्नुहोस् र राम्ररी प्याक गर्नुहोस्।',
            'हामी उपकरण आइपुगेको पुष्टि गर्छौं र तपाईंले मूल्य स्वीकार गरेपछि मात्र काम सुरु गर्छौं।'
          ]
        },
        {
          heading: 'थप पढ्नुहोस्',
          links: [
            { href: '/service-areas', label: 'सेवा क्षेत्र (English)' },
            { href: '/blog/send-phone-for-repair-courier-biratnagar-dharan-damak', label: 'कुरियरबाट फोन पठाउने (English)' },
            { href: '/delivery-pickup', label: 'डेलिभरी र पिकअप (English)' },
            { href: '/ne/repair-price', label: 'मर्मत मूल्य' }
          ]
        }
      ]}
      faqs={faqs}
      whatsappText="नमस्ते हिमाल, म ___ बाट हुँ र मर्मतका लागि उपकरण पठाउन चाहन्छु। सामान: __ । समस्या: __ ।"
      englishHref="/service-areas"
      englishLabel="Service areas in English"
    />
  );
}
