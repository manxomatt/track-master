
export type Language = 'en' | 'id';

export interface TranslationSchema {
  nav: {
    features: string;
    howItWorks: string;
    pricing: string;
    contact: string;
    login: string;
    getStarted: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    demo: string;
  };
  features: {
    title: string;
    subtitle: string;
    list: {
      title: string;
      description: string;
      icon: string;
    }[];
  };
  pricing: {
    title: string;
    subtitle: string;
    monthly: string;
    annually: string;
    plans: {
      name: string;
      price: string;
      features: string[];
      cta: string;
      popular?: boolean;
    }[];
  };
  footer: {
    about: string;
    rights: string;
    links: {
      title: string;
      items: { name: string; url: string }[];
    }[];
  };
}
