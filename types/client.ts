export interface ClientBusiness {
  slug: string;
  legalName: string;
  displayName: string;
  tagline: string;
  phone: string;
  trackingPhone: string;
  email: string;
  websiteDomain: string;
  licenseNumber: string;
  yearsInBusiness: string;
  hours: Record<string, string>;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    note?: string;
  };
  agency: {
    name: string;
    email: string;
    phone: string;
  };
  notificationRecipients: {
    emails: string[];
    smsNumbers: string[];
    note?: string;
  };
}

export interface ClientBranding {
  logoUrl: string;
  colors: {
    primary: string;
    primaryDark: string;
    primaryLight: string;
    accent: string;
  };
  fontFamily: string;
  note?: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ClientService {
  slug: string;
  name: string;
  shortName: string;
  priority: number;
  isEmergency: boolean;
  summary: string;
  commonProblems: string[];
  faqs: ServiceFaq[];
}

export interface ClientServices {
  primary: string;
  secondary: string;
  services: ClientService[];
}

export interface ClientLocationZip {
  zip: string;
  city: string;
  neighborhood: string;
}

export interface ClientLocations {
  region: string;
  state: string;
  launchZipCodes: ClientLocationZip[];
  expansionCities: string[];
  note?: string;
}

export interface ClientOffers {
  primaryOffer: {
    headline: string;
    subheadline: string;
    cta: string;
    secondaryCta: string;
    trustPoints: string[];
  };
  leadMagnet: { type: string; note?: string };
  guarantees: { note?: string };
}

export interface ClientIntegrations {
  analytics: { ga4MeasurementId: string; gtmContainerId: string };
  googleAds: {
    conversionId: string;
    leadConversionLabel: string;
    callConversionLabel: string;
  };
  callTracking: { provider: string; trackingNumber: string; note?: string };
  sms: { provider: string; missedCallTextBackEnabled: boolean };
  email: { provider: string; fromAddress: string };
  calendar: { provider: string; calendarId: string };
  crm: { provider: string; note?: string };
}

export interface ClientConfig {
  business: ClientBusiness;
  branding: ClientBranding;
  services: ClientServices;
  locations: ClientLocations;
  offers: ClientOffers;
  integrations: ClientIntegrations;
}
