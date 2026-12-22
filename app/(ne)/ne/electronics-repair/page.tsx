import type { Metadata } from 'next';
import { NepaliLanding } from '@/components/NepaliLanding';
import { canonicalUrl } from '@/lib/seo';
import { shareImage } from '@/lib/seo';

const path = "/ne/electronics-repair";

export const metadata: Metadata = {
  title: "इटहरी नजिक इलेक्ट्रोनिक्स मर्मत | टिभी, ल्यापटप",
  description: "इटहरी, विराटनगर र धरानका लागि टिभी, ल्यापटप, स्पिकर, कन्सोल, पावर बैंक र गिजर मर्मत। फोटो पठाउनुहोस्, मर्मत सार्थक छ कि छैन इमानदारीसँग बताउँछौं। सोध्नुहोस्।",
  alternates: {
    canonical: canonicalUrl(path),
    languages: { 'ne-NP': canonicalUrl(path), 'en-NP': canonicalUrl('/electronics-repair'), 'x-default': canonicalUrl('/electronics-repair') }
  },
  openGraph: { images: [shareImage], url: canonicalUrl(path), title: "इटहरी नजिक इलेक्ट्रोनिक्स मर्मत | टिभी, ल्यापटप", description: "इटहरी, विराटनगर र धरानका लागि टिभी, ल्यापटप, स्पिकर, कन्सोल, पावर बैंक र गिजर मर्मत। फोटो पठाउनुहोस्, मर्मत सार्थक छ कि छैन इमानदारीसँग बताउँछौं। सोध्नुहोस्।", locale: 'ne_NP', type: 'website', siteName: 'Himal Electronics' }
};

const faqs = [
  {
    "question": "के हरेक ब्रान्डको सामान हेर्नुहुन्छ?",
    "answer": "धेरैजसो चल्तीका ब्रान्ड हेर्छौं। पार्ट पाइन्छ कि पाइँदैन भनी जान्न मोडल नम्बर पठाउनुहोस्।"
  },
  {
    "question": "फोटो पठाएर मूल्य थाहा हुन्छ?",
    "answer": "सामान्य अनुमान दिन सकिन्छ, तर निश्चित मूल्य जाँचपछि मात्र भन्न सकिन्छ। जाँच निःशुल्क हुन्छ।"
  },
  {
    "question": "ठूलो टिभी ल्याउनै पर्छ?",
    "answer": "पहिले भिडियो वा फोटोबाट सम्भावित समस्या बताउन सकिन्छ। आवश्यक परे सामान ल्याउने वा लैजाने बारे कुरा गर्छौं।"
  },
  {
    "question": "ग्यारेन्टी हुन्छ?",
    "answer": "फेरिएका पार्टमा सीमित ग्यारेन्टी हुन्छ। विवरण मर्मत गर्नुअघि भनिन्छ।"
  }
];

export default function Page() {
  return (
    <NepaliLanding
      eyebrow={"इलेक्ट्रोनिक्स मर्मत"}
      h1={"इटहरी नजिक इलेक्ट्रोनिक्स मर्मत"}
      intro={"टिभी, ल्यापटप, स्पिकर, कन्सोल, पावर बैंक, गिजर र अन्य घरेलु इलेक्ट्रोनिक सामानको जाँच र मर्मत एकै वर्कशपमा।"}
      sections={[
        {
          "heading": "के के जाँच गर्छौं",
          "items": [
            "टिभी: आवाज आउने तर तस्बिर नआउने, अन नहुने, ब्याकलाइट र पावर बोर्ड",
            "ल्यापटप: तातिने, ढिलो चल्ने, चार्ज नहुने, पंखा र सफाइ",
            "ब्लुटुथ स्पिकर र इयरबड: आवाज नआउने, चार्ज नहुने",
            "Xbox र PlayStation: तस्बिर नआउने, अन नहुने, कन्ट्रोलर समस्या",
            "पावर बैंक: चार्ज नहुने वा छिट्टै सकिने (फुलेको भए प्रयोग नगर्नुहोस्)",
            "गिजर र रुम हिटर: न तातिने, फ्यूज वा तार समस्या",
            "बच्चाका इलेक्ट्रोनिक खेलौना",
            "स्मार्टवाच र साना गजेट"
          ]
        },
        {
          "heading": "सुरक्षाका लागि ध्यान दिनुहोस्",
          "intro": "फुलेको ब्याट्री, जलेको पावर बोर्ड र बिजुलीको तार बिग्रेको अवस्थामा सामान चलाइरहनु हुँदैन। टिभी र राउटरलाई चट्याङको बेला प्लगबाट निकाल्नुहोस्।"
        },
        {
          "heading": "मर्मत सार्थक छ कि छैन",
          "intro": "पुरानो सामानको मर्मत खर्च नयाँ सामानको आधाभन्दा बढी पर्ने भए नयाँ लिनु राम्रो हुन सक्छ। हामी जाँचेर इमानदारीसँग सल्लाह दिन्छौं।"
        },
        {
          "heading": "थप पढ्नुहोस्",
          "links": [
            { "href": "/ne/playstation-xbox-repair", "label": "PlayStation र Xbox मर्मत" },
            { "href": "/ne/power-banks", "label": "पावर बैंक" },
            {
              "href": "/gadget-repair",
              "label": "गजेट र कन्सोल मर्मत (English)"
            },
            {
              "href": "/computer-robotics-services",
              "label": "ल्यापटप र रोबोटिक्स (English)"
            },
            {
              "href": "/winter-heating-repair",
              "label": "गिजर र हिटर (English)"
            },
            {
              "href": "/blog/tv-no-picture-backlight-fault-nepal",
              "label": "टिभी तस्बिर समस्या गाइड (English)"
            }
          ]
        }
      ]}
      faqs={faqs}
      whatsappText={"नमस्ते हिमाल, मेरो सामान मर्मत गर्नु छ। सामान: __ । मोडल: __ । समस्या: __ ।"}
      englishHref={"/electronics-repair"}
      englishLabel={"Electronics repair in English"}
    />
  );
}
