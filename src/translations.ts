export type Language = 'cs' | 'en';

export interface Translations {
  loading: {
    messages: string[];
  };
  hero: {
    label: string;
    title1: string;
    title2: string;
    description: string;
    cta: string;
    stats: {
      projects: string;
      satisfied: string;
      experience: string;
    };
  };
  services: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  process: {
    title: string;
    subtitle: string;
    steps: Array<{
      title: string;
      description: string;
    }>;
  };
  projects: {
    title: string;
    subtitle: string;
    impactLabel: string;
    metricsLabel: string;
    items: Array<{
      title: string;
      category: string;
      description: string;
      impact: string;
      technologies: string[];
      metrics: Array<{
        label: string;
        value: string;
      }>;
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
    };
  };
  footer: {
    privacy: string;
    terms: string;
  };
}

export const translations: Record<Language, Translations> = {
  cs: {
    loading: {
      messages: [
        'INICIALIZACE SYSTÉMU...',
        'NAČÍTÁNÍ NEURONOVÉ SÍTĚ...',
        'KALIBRACE AI MODULŮ...',
        'PŘIPOJENÍ K DATABÁZI...',
        'AKTIVACE ROZHRANÍ...',
        'SYSTÉM PŘIPRAVEN'
      ]
    },
    hero: {
      label: 'AI.AGENTURA.001',
      title1: 'Umělá Inteligence',
      title2: 'pro Váš Byznys',
      description:
        'Vytváříme inovativní AI řešení, která transformují obchodní procesy a otevírají nové možnosti pro růst.',
      cta: 'Zahájit Projekt',
      stats: {
        projects: 'Projektů',
        satisfied: 'Spokojených',
        experience: 'Let zkušeností',
      },
    },
    services: {
      title: 'Naše Služby',
      subtitle:
        'Komplexní řešení umělé inteligence pro transformaci vašeho byznysu',
      items: [
        {
          title: 'Vývoj AI Řešení',
          description:
            'Vytváříme individuální řešení umělé inteligence pro automatizaci obchodních procesů a zvýšení efektivity.',
        },
        {
          title: 'Strojové Učení',
          description:
            'Vývoj a implementace modelů strojového učení pro analýzu dat a predikci.',
        },
        {
          title: 'Automatizace Procesů',
          description:
            'Inteligentní automatizace pracovních procesů s využitím pokročilých AI technologií.',
        },
        {
          title: 'AI Konzultace',
          description:
            'Strategické poradenství ohledně implementace AI řešení ve vašem byznysu.',
        },
      ],
    },
    process: {
      title: 'Náš Proces',
      subtitle:
        'Strukturovaný přístup k vývoji AI řešení od konceptu po implementaci',
      steps: [
        {
          title: 'Analýza',
          description: 'Hloubková analýza potřeb a možností',
        },
        {
          title: 'Vývoj',
          description: 'Vytvoření individuálního řešení',
        },
        {
          title: 'Testování',
          description: 'Důkladné testování a optimalizace',
        },
        {
          title: 'Implementace',
          description: 'Integrace a podpora systému',
        },
      ],
    },
    projects: {
      title: 'Naše Projekty',
      subtitle:
        'Detailní přehled realizovaných AI řešení s technickými ukazateli a výsledky implementace',
      impactLabel: 'DOPAD',
      metricsLabel: 'TECHNICKÉ UKAZATELE',
      items: [
        {
          title: 'Systém Predikce Prodeje',
          category: 'ML',
          description:
            'Inteligentní systém strojového učení pro analýzu a predikci prodeje na základě historických dat, sezónnosti a tržních trendů. Model využívá ansámblové metody a hluboké učení pro dosažení vysoké přesnosti predikcí.',
          impact:
            'Zvýšení přesnosti predikcí o 47% a optimalizace skladových zásob, což snížilo náklady o 23%',
          technologies: ['TensorFlow', 'Python', 'PostgreSQL'],
          metrics: [
            {
              label: 'Přesnost modelu',
              value: '94.7%',
            },
            {
              label: 'Doba zpracování',
              value: '0.3s',
            },
            {
              label: 'Velikost datasetu',
              value: '2.4M',
            },
          ],
        },
        {
          title: 'Chatbot Zákaznické Podpory',
          category: 'NLP',
          description:
            'Vícejazyčný virtuální asistent založený na velkých jazykových modelech pro automatizaci zákaznické podpory. Systém rozumí kontextu dialogu, zpracovává složité dotazy a poskytuje personalizované odpovědi v reálném čase.',
          impact:
            'Zkrácení doby odpovědi o 78% a zpracování 50K+ dotazů denně bez zapojení operátorů',
          technologies: ['GPT-4', 'FastAPI', 'Redis'],
          metrics: [
            {
              label: 'Rozpoznávání intentů',
              value: '98.2%',
            },
            {
              label: 'Podporovaných jazyků',
              value: '3',
            },
            {
              label: 'Dotazů za den',
              value: '50K',
            },
          ],
        },
        {
          title: 'Systém Analýzy Dokumentů',
          category: 'CV',
          description:
            'Automatizovaný systém rozpoznávání a klasifikace dokumentů s využitím počítačového vidění a OCR technologií. Podporuje množství formátů, provádí inteligentní extrakci dat a validaci informací.',
          impact:
            'Automatizace zpracování dokumentů snížila manuální práci o 85% a eliminovala lidské chyby',
          technologies: ['OpenCV', 'Tesseract', 'PyTorch'],
          metrics: [
            {
              label: 'Rychlost zpracování',
              value: '200/min',
            },
            {
              label: 'Typů dokumentů',
              value: '12',
            },
            {
              label: 'Přesnost OCR',
              value: '99.1%',
            },
          ],
        },
        {
          title: 'Doporučovací Systém E-Commerce',
          category: 'ML',
          description:
            'Personalizovaný doporučovací systém založený na kolaborativním a obsahovém filtrování. Analyzuje chování uživatelů, historii nákupů a preference pro poskytování relevantních doporučení produktů.',
          impact:
            'Zvýšení konverze o 34% a průměrného nákupu o 28% díky personalizovaným doporučením',
          technologies: ['Spark', 'Kafka', 'MongoDB'],
          metrics: [
            {
              label: 'CTR doporučení',
              value: '12.3%',
            },
            {
              label: 'Aktivních uživatelů',
              value: '1.2M',
            },
            {
              label: 'Latence',
              value: '<50ms',
            },
          ],
        },
        {
          title: 'Systém Detekce Anomálií',
          category: 'ML',
          description:
            'Řešení v reálném čase pro monitoring a detekci anomálií v průmyslových procesech. Využívá algoritmy strojového učení pro predikci selhání zařízení a prevenci havarijních situací.',
          impact:
            'Včasná detekce 96% potenciálních selhání, což snížilo prostoje výroby o 62%',
          technologies: ['Scikit-learn', 'InfluxDB', 'Grafana'],
          metrics: [
            {
              label: 'Přesnost detekce',
              value: '96.8%',
            },
            {
              label: 'Senzorů',
              value: '500+',
            },
            {
              label: 'Frekvence analýzy',
              value: '1s',
            },
          ],
        },
        {
          title: 'Generování Video a Foto Obsahu',
          category: 'CV',
          description:
            'Inovativní platforma pro automatické generování vysoce kvalitního vizuálního obsahu pomocí umělé inteligence. Systém vytváří unikátní obrázky, videa a animace na základě textových popisů a referenčních materiálů.',
          impact:
            'Snížení nákladů na produkci obsahu o 70% a zkrácení doby vytváření marketingových materiálů z týdnů na hodiny',
          technologies: ['Stable Diffusion', 'RunwayML', 'DALL-E 3'],
          metrics: [
            {
              label: 'Rozlišení výstupu',
              value: '4K',
            },
            {
              label: 'Doba generování',
              value: '<30s',
            },
            {
              label: 'Spokojenost klientů',
              value: '97%',
            },
          ],
        },
      ],
    },
    contact: {
      title: 'Kontaktujte Nás',
      subtitle:
        'Připraveni diskutovat váš projekt? Vyplňte technickou specifikaci požadavku',
      form: {
        name: "Jméno",
        namePlaceholder: 'Jan Novák',
        email: 'Email',
        emailPlaceholder: 'jan.novak@firma.cz',
        phone: 'Telefon',
        phonePlaceholder: '+420 XXX XXX XXX',
        message: 'Zpráva',
        messagePlaceholder: 'Popište váš projekt nebo požadavek...',
        submit: 'Odeslat Požadavek',
        sending: 'Odesílání...',
        success: 'Úspěšně odesláno!',
        error: 'Vyplňte všechna povinná pole',
      },
    },
    footer: {
      privacy: 'ZÁSADY.OCHRANY.SOUKROMÍ',
      terms: 'PODMÍNKY.SLUŽBY',
    },
  },
  en: {
    loading: {
      messages: [
        'SYSTEM INITIALIZATION...',
        'LOADING NEURAL NETWORK...',
        'CALIBRATING AI MODULES...',
        'CONNECTING TO DATABASE...',
        'ACTIVATING INTERFACE...',
        'SYSTEM READY'
      ]
    },
    hero: {
      label: 'AI.AGENCY.001',
      title1: 'Artificial Intelligence',
      title2: 'for Your Business',
      description:
        'We create innovative AI solutions that transform business processes and unlock new opportunities for growth.',
      cta: 'Start Project',
      stats: {
        projects: 'Projects',
        satisfied: 'Satisfied',
        experience: 'Years Experience',
      },
    },
    services: {
      title: 'Our Services',
      subtitle:
        'Comprehensive artificial intelligence solutions for transforming your business',
      items: [
        {
          title: 'AI Solutions Development',
          description:
            'We create custom artificial intelligence solutions for automating business processes and increasing efficiency.',
        },
        {
          title: 'Machine Learning',
          description:
            'Development and implementation of machine learning models for data analysis and forecasting.',
        },
        {
          title: 'Process Automation',
          description:
            'Intelligent workflow automation using advanced AI technologies.',
        },
        {
          title: 'AI Consulting',
          description:
            'Strategic consulting on implementing AI solutions in your business.',
        },
      ],
    },
    process: {
      title: 'Our Process',
      subtitle:
        'Structured approach to AI solution development from concept to implementation',
      steps: [
        {
          title: 'Analysis',
          description: 'In-depth analysis of needs and opportunities',
        },
        {
          title: 'Development',
          description: 'Creating a custom solution',
        },
        {
          title: 'Testing',
          description: 'Thorough testing and optimization',
        },
        {
          title: 'Implementation',
          description: 'System integration and support',
        },
      ],
    },
    projects: {
      title: 'Our Projects',
      subtitle:
        'Detailed overview of implemented AI solutions with technical metrics and implementation results',
      impactLabel: 'IMPACT',
      metricsLabel: 'TECHNICAL METRICS',
      items: [
        {
          title: 'Sales Forecasting System',
          category: 'ML',
          description:
            'Intelligent machine learning system for sales analysis and forecasting based on historical data, seasonality, and market trends. The model uses ensemble methods and deep learning to achieve high prediction accuracy.',
          impact:
            'Increased forecast accuracy by 47% and optimized inventory, reducing costs by 23%',
          technologies: ['TensorFlow', 'Python', 'PostgreSQL'],
          metrics: [
            {
              label: 'Model Accuracy',
              value: '94.7%',
            },
            {
              label: 'Processing Time',
              value: '0.3s',
            },
            {
              label: 'Dataset Size',
              value: '2.4M',
            },
          ],
        },
        {
          title: 'Customer Support Chatbot',
          category: 'NLP',
          description:
            'Multilingual virtual assistant based on large language models for automating customer support. The system understands dialogue context, processes complex queries, and provides personalized responses in real-time.',
          impact:
            'Reduced response time by 78% and handles 50K+ queries daily without operator involvement',
          technologies: ['GPT-4', 'FastAPI', 'Redis'],
          metrics: [
            {
              label: 'Intent Recognition',
              value: '98.2%',
            },
            {
              label: 'Supported Languages',
              value: '3',
            },
            {
              label: 'Queries Per Day',
              value: '50K',
            },
          ],
        },
        {
          title: 'Document Analysis System',
          category: 'CV',
          description:
            'Automated document recognition and classification system using computer vision and OCR technologies. Supports multiple formats, performs intelligent data extraction and information validation.',
          impact:
            'Document processing automation reduced manual work by 85% and eliminated human errors',
          technologies: ['OpenCV', 'Tesseract', 'PyTorch'],
          metrics: [
            {
              label: 'Processing Speed',
              value: '200/min',
            },
            {
              label: 'Document Types',
              value: '12',
            },
            {
              label: 'OCR Accuracy',
              value: '99.1%',
            },
          ],
        },
        {
          title: 'E-Commerce Recommendation System',
          category: 'ML',
          description:
            'Personalized recommendation system based on collaborative and content-based filtering. Analyzes user behavior, purchase history, and preferences to provide relevant product recommendations.',
          impact:
            'Increased conversion by 34% and average order value by 28% through personalized recommendations',
          technologies: ['Spark', 'Kafka', 'MongoDB'],
          metrics: [
            {
              label: 'Recommendation CTR',
              value: '12.3%',
            },
            {
              label: 'Active Users',
              value: '1.2M',
            },
            {
              label: 'Latency',
              value: '<50ms',
            },
          ],
        },
        {
          title: 'Anomaly Detection System',
          category: 'ML',
          description:
            'Real-time solution for monitoring and detecting anomalies in industrial processes. Uses machine learning algorithms to predict equipment failures and prevent emergency situations.',
          impact:
            'Early detection of 96% of potential failures, reducing production downtime by 62%',
          technologies: ['Scikit-learn', 'InfluxDB', 'Grafana'],
          metrics: [
            {
              label: 'Detection Accuracy',
              value: '96.8%',
            },
            {
              label: 'Sensors',
              value: '500+',
            },
            {
              label: 'Analysis Frequency',
              value: '1s',
            },
          ],
        },
        {
          title: 'AI Video & Photo Content Generation',
          category: 'CV',
          description:
            'Innovative platform for automatic generation of high-quality visual content using artificial intelligence. The system creates unique images, videos, and animations based on text descriptions and reference materials.',
          impact:
            'Reduced content production costs by 70% and shortened marketing material creation time from weeks to hours',
          technologies: ['Stable Diffusion', 'RunwayML', 'DALL-E 3'],
          metrics: [
            {
              label: 'Output Resolution',
              value: '4K',
            },
            {
              label: 'Generation Time',
              value: '<30s',
            },
            {
              label: 'Client Satisfaction',
              value: '97%',
            },
          ],
        },
      ],
    },
    contact: {
      title: 'Contact Us',
      subtitle:
        'Ready to discuss your project? Fill out the technical specification request',
      form: {
        name: 'Name',
        namePlaceholder: 'John Doe',
        email: 'Email',
        emailPlaceholder: 'john.doe@company.com',
        phone: 'Phone',
        phonePlaceholder: '+1 XXX XXX XXXX',
        message: 'Message',
        messagePlaceholder: 'Describe your project or request...',
        submit: 'Submit Request',
        sending: 'Sending...',
        success: 'Successfully sent!',
        error: 'Please fill all required fields',
      },
    },
    footer: {
      privacy: 'PRIVACY.POLICY',
      terms: 'TERMS.OF.SERVICE',
    },
  },
};
