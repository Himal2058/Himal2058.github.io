import { NepaliLanding } from '@/components/NepaliLanding';
import { nepaliMetadata } from '@/lib/nepali-metadata';

export const metadata = nepaliMetadata(
  '/ne/mdms-check',
  '/blog/check-phone-warranty-mdms-authenticity-nepal',
  'MDMS दर्ता र फोनको वारेन्टी जाँच नेपालमा',
  'नयाँ वा पुरानो फोन किन्नुअघि IMEI, MDMS दर्ता, बिल र वारेन्टी कसरी जाँच्ने। पसलमा सोध्ने प्रश्न र जाँच नमिले के गर्ने।'
);

const faqs = [
  {
    question: 'फोनको IMEI कसरी हेर्ने?',
    answer: 'फोनबाट *#06# डायल गर्दा IMEI नम्बर देखिन्छ। बाकस र बिलमा लेखिएको नम्बरसँग मिलाउनुहोस्। सेटिङमा पनि हेर्न सकिन्छ।'
  },
  {
    question: 'MDMS मा फोन फेला परेन भने चोरीको हो?',
    answer: 'जरुरी छैन। भर्खर आयात भएको फोन प्रणालीमा देखिन केही समय लाग्न सक्छ। तर किन्नुअघि बिक्रेताबाट दर्ताको प्रमाण मागिहाल्नुहोस्।'
  },
  {
    question: 'पुरानो फोन किन्नुअघि के हेर्ने?',
    answer: 'IMEI, बिल वा मालिकको प्रमाण, स्क्रिन र ब्याट्रीको अवस्था, क्यामेरा र चार्जिङ पोर्ट। सकेसम्म पसलमै खोलेर परीक्षण गर्नुहोस्।'
  },
  {
    question: 'नियम र शुल्क परिवर्तन भइरहन्छ?',
    answer: 'हो। दर्ताको हालको प्रक्रिया र शुल्क नेपाल दूरसञ्चार प्राधिकरण (NTA) को वेबसाइट वा दर्ता भएको बिक्रेताबाट पुष्टि गर्नुहोस्।'
  }
];

export default function Page() {
  return (
    <NepaliLanding
      eyebrow="फोन किन्ने गाइड"
      h1="MDMS दर्ता र फोनको वारेन्टी कसरी जाँच्ने"
      intro="फोन किन्दा बिल, IMEI र वारेन्टीको जाँच गर्नुहोस्। यो गाइडले के हेर्ने र बिक्रेतासँग के सोध्ने भन्ने बताउँछ। नियम परिवर्तन हुन सक्छ, हालको प्रक्रिया NTA बाट पुष्टि गर्नुहोस्।"
      sections={[
        {
          heading: 'किन्नुअघि जाँच्नुपर्ने कुरा',
          items: [
            'IMEI नम्बर (*#06# डायल गरेर) बाकस र बिलसँग मिलाउने',
            'VAT बिल वा बिक्रेताको लिखित प्रमाण',
            'वारेन्टी कार्ड वा ब्रान्डको आधिकारिक वारेन्टी',
            'फोनको दर्ताको अवस्था (MDMS), खास गरी आयात गरिएको फोनमा',
            'सिल्ड बाकस, सिरियल नम्बर र फोनभित्रको मोडल नम्बर मिल्छ कि'
          ]
        },
        {
          heading: 'जाँच नमिले के गर्ने',
          steps: [
            'भुक्तानी गर्नुअघि बिक्रेतासँग दर्ताको प्रमाण माग्नुहोस्।',
            'IMEI खाली वा फरक देखियो भने फोन नकिन्नुहोस्।',
            'नयाँ आयात भएको फोन भए केही दिनपछि फेरि जाँच्न सकिन्छ।',
            'शंका लागे NTA वा दर्ता भएको बिक्रेतासँग सोध्नुहोस्।'
          ]
        },
        {
          heading: 'हामीकहाँ फोन किन्दा',
          intro: 'हामीले बेच्ने फोनमा VAT बिल र वारेन्टी हुन्छ, र किन्नुअघि पसलमै जाँच गर्न सकिन्छ। कुनै मोडलको दर्ताको अवस्था जान्न WhatsApp मा सोध्नुहोस्।'
        },
        {
          heading: 'थप पढ्नुहोस्',
          links: [
            { href: '/blog/check-phone-warranty-mdms-authenticity-nepal', label: 'वारेन्टी र MDMS जाँच (English)' },
            { href: '/blog/imei-check-nepal-verify-phone', label: 'IMEI जाँच (English)' },
            { href: '/blog/new-vs-used-phone-buyers-checklist-nepal', label: 'नयाँ र पुरानो फोन (English)' },
            { href: '/mobile-phones', label: 'मोबाइल फोन (English)' }
          ]
        }
      ]}
      faqs={faqs}
      whatsappText="नमस्ते हिमाल, फोन किन्नुअघि MDMS र वारेन्टी बारे सोध्नु थियो। मोडल: __ ।"
      englishHref="/blog/check-phone-warranty-mdms-authenticity-nepal"
      englishLabel="Phone warranty and MDMS check in English"
    />
  );
}
