import type { Metadata } from 'next';
import { NepaliLanding } from '@/components/NepaliLanding';
import { canonicalUrl } from '@/lib/seo';
import { shareImage } from '@/lib/seo';

const path = "/ne";

export const metadata: Metadata = {
  title: "हिमाल इलेक्ट्रोनिक्स | इटहरी नजिक मोबाइल मर्मत",
  description: "इटहरी, विराटनगर, धरान र पूर्वी नेपालका लागि मोबाइल, ल्यापटप, टिभी, स्पिकर र पावर बैंक मर्मत। WhatsApp मा मोडल पठाउनुहोस्, मूल्य अघि नै थाहा पाउनुहोस्।",
  alternates: {
    canonical: canonicalUrl(path),
    languages: { 'ne-NP': canonicalUrl(path), 'en-NP': canonicalUrl('/'), 'x-default': canonicalUrl('/') }
  },
  openGraph: { images: [shareImage], url: canonicalUrl(path), title: "हिमाल इलेक्ट्रोनिक्स | इटहरी नजिक मोबाइल मर्मत", description: "इटहरी, विराटनगर, धरान र पूर्वी नेपालका लागि मोबाइल, ल्यापटप, टिभी, स्पिकर र पावर बैंक मर्मत। WhatsApp मा मोडल पठाउनुहोस्, मूल्य अघि नै थाहा पाउनुहोस्।", locale: 'ne_NP', type: 'website', siteName: 'Himal Electronics' }
};

const faqs = [
  {
    "question": "हिमाल इलेक्ट्रोनिक्स कहाँ छ?",
    "answer": "हामी सुन्दरहरैंचा-४, मोरङमा, इटहरी चोकबाट करिब १० मिनेट पूर्व मुख्य सडकमै छौं।"
  },
  {
    "question": "काम सुरु गर्नुअघि मूल्य थाहा हुन्छ?",
    "answer": "हो। मोडल र समस्या हेरेपछि मूल्यको दायरा बताइन्छ र तपाईंले स्वीकार गरेपछि मात्र मर्मत सुरु हुन्छ।"
  },
  {
    "question": "इटहरी बाहिरबाट पठाउन मिल्छ?",
    "answer": "मिल्छ। विराटनगर, धरान, इनरुवा, दमक, बिर्तामोड लगायत ठाउँबाट पहिले WhatsApp मा सोधेर ट्रान्सपोर्ट वा कुरियरबाट पठाउन सकिन्छ।"
  },
  {
    "question": "मर्मत नहुने भए के गर्छौं?",
    "answer": "मर्मत सार्थक नहुने भए हामी इमानदारीसँग त्यही भन्छौं र अर्को विकल्प सुझाउँछौं।"
  }
];

export default function Page() {
  return (
    <NepaliLanding
      eyebrow={"हिमाल इलेक्ट्रोनिक्स · सुन्दरहरैंचा, मोरङ"}
      h1={"इटहरी नजिक मोबाइल र इलेक्ट्रोनिक्स मर्मत"}
      intro={"हामी सुन्दरहरैंचा-४, मोरङमा मोबाइल, ट्याब्लेट, स्पिकर, पावर बैंक, ल्यापटप, टिभी र अन्य सानातिना इलेक्ट्रोनिक सामानको मर्मत गर्छौं। मोडल र समस्या WhatsApp मा पठाउनुहोस्, काम सुरु गर्नुअघि मूल्य खुलाइन्छ।"}
      sections={[
        {
          "heading": "हामी के के मर्मत गर्छौं",
          "items": [
            "मोबाइल: स्क्रिन, ब्याट्री, चार्जिङ पोर्ट, पानी परेको र सफ्टवेयर समस्या",
            "ब्लुटुथ स्पिकर, इयरबड र साउन्ड सिस्टम",
            "Xbox र PlayStation कन्सोल तथा कन्ट्रोलर",
            "पावर बैंक र चार्जर",
            "ल्यापटप सफा गर्ने, सर्भिस र चार्जिङ समस्या",
            "टिभीमा आवाज आउने तर तस्बिर नआउने जस्ता समस्या",
            "गिजर र रुम हिटर",
            "बच्चाका इलेक्ट्रोनिक खेलौना र सानातिना गजेट"
          ]
        },
        {
          "heading": "मर्मत कसरी हुन्छ",
          "steps": [
            "मोडल, समस्या र सम्भव भए फोटो WhatsApp मा पठाउनुहोस्।",
            "हामी सम्भावित कारण र मूल्यको दायरा बताउँछौं। पहिलो जाँच निःशुल्क हुन्छ।",
            "तपाईंले मूल्य स्वीकार गरेपछि मात्र मर्मत सुरु हुन्छ।",
            "मर्मतपछि परीक्षण गरेर सामान फिर्ता गरिन्छ। फरक समस्या देखिए पहिले सोधिन्छ।"
          ]
        },
        {
          "heading": "कहाँ कहाँबाट ग्राहक आउँछन्",
          "intro": "इटहरी करिडोर, मोरङ, सुनसरी र झापाका ग्राहकले पहिले WhatsApp मा सोधेर आफैँ आउन वा कुरियरबाट पठाउन सक्छन्।",
          "links": [
            {
              "href": "/service-areas/itahari",
              "label": "इटहरी"
            },
            {
              "href": "/service-areas/biratnagar",
              "label": "विराटनगर"
            },
            {
              "href": "/service-areas/dharan",
              "label": "धरान"
            },
            {
              "href": "/service-areas/inaruwa",
              "label": "इनरुवा"
            },
            {
              "href": "/service-areas/duhabi",
              "label": "दुहबी"
            },
            {
              "href": "/service-areas/urlabari",
              "label": "उर्लाबारी"
            },
            {
              "href": "/service-areas/damak",
              "label": "दमक"
            },
            {
              "href": "/service-areas/birtamod",
              "label": "बिर्तामोड"
            }
          ]
        },
        {
          "heading": "थप जानकारी",
          "links": [
            {
              "href": "/ne/mobile-repair",
              "label": "मोबाइल मर्मत"
            },
            {
              "href": "/ne/electronics-repair",
              "label": "इलेक्ट्रोनिक्स मर्मत"
            },
            { "href": "/ne/repair-price", "label": "मर्मत मूल्य" },
            { "href": "/ne/power-banks", "label": "पावर बैंक" },
            { "href": "/ne/playstation-xbox-repair", "label": "PlayStation र Xbox मर्मत" },
            { "href": "/ne/mdms-check", "label": "MDMS र वारेन्टी जाँच" },
            { "href": "/ne/service-areas", "label": "सेवा क्षेत्र" },
            {
              "href": "/blog",
              "label": "मर्मत गाइडहरू (English)"
            },
            {
              "href": "/repair-price",
              "label": "मर्मत मूल्य (English)"
            }
          ]
        }
      ]}
      faqs={faqs}
      whatsappText={"नमस्ते हिमाल, मलाई मर्मतको मूल्य जान्नु थियो। सामान: __ । मोडल: __ । समस्या: __ ।"}
      englishHref={"/"}
      englishLabel={"Read this page in English"}
    />
  );
}
