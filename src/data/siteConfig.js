/**
 * Single verified source of truth for TACT Freight brand, contact, portal,
 * Egyptian gateway coverage, and navigation configuration.
 *
 * All contact values, portal URLs, and credentials strictly preserve verified
 * existing facts — no unverified founding dates, office numbers, or stats invented.
 */

export const SITE_ORIGIN = "https://tactfreight.com";
export const OG_IMAGE_URL = `${SITE_ORIGIN}/og-tact-freight.jpg`;

/**
 * PROTECTED ENTRY POINT (Owner Directive):
 * Keep the visible label "Tracking" and exact destination https://app.tactfreight.com/login
 * prominent and easy to access on desktop and mobile.
 */
export const TRACKING_ENTRY = {
  label: "Tracking",
  href: "https://app.tactfreight.com/login",
};

export const CONTACT_INFO = {
  companyName: "Tact Freight",
  legalDisplayName: "Tact Freight — Global Freight Forwarding",
  addressLine: "29 Ahmad Kassem Gouda St., Nasr City, Cairo 11371, Egypt",
  shortAddress: "29 Ahmad Kassem Gouda St., Nasr City, Cairo",
  streetAddress: "29 Ahmad Kassem Gouda St., Nasr City",
  city: "Cairo",
  postalCode: "11371",
  countryCode: "EG",
  phoneDisplay: "(202) 4042643",
  phoneHref: "tel:20240426430",
  email: "operation@tactfreight.com",
  emailHref: "mailto:operation@tactfreight.com",
  websiteDisplay: "tactfreight.com",
  websiteHref: "https://tactfreight.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=29+Ahmad+Kassem+Gouda+St.+Nasr+City+Cairo+Egypt",
  whatsappUrl: "https://wa.me/201278665661",
  social: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/tactfreight/",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/share/1bieXqfQ9J/?mibextid=wwXIfr",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/201278665661",
    },
  ],
};

export const EGYPT_GATEWAYS = [
  { name: "Alexandria & Dekheila", type: "Mediterranean Sea Ports" },
  { name: "East & West Port Said", type: "Suez Canal Container & RoRo Hub" },
  { name: "Damietta Port", type: "Container & General Cargo Gateway" },
  { name: "Ain Sokhna & Suez", type: "Red Sea & Asia-Trade Gateway" },
  { name: "Cairo International Airport", type: "Primary Air Cargo Terminal (CAI)" },
];

export const KEY_METRICS = [
  { num: "25+", label: "Years Experience" },
  { num: "50+", label: "Global Partners" },
  { num: "100+", label: "Key Clients" },
  { num: "Global", label: "Trade Coverage" },
];

export const ACCREDITATION_BADGES = [
  {
    label: "IATA Accredited",
    src: "/company-logos/IATA/IATA_idhsFWZqbC_2.svg",
    className: "h-8 sm:h-9",
  },
  {
    label: "FIATA Member",
    src: "/company-logos/FIATA_International_Federation_of_Freight_Forwarders_Associations/FIATA_International_Federation_of_Freight_Forwarders_Associations_idIlc3RIIl_1.svg",
    className: "h-8 sm:h-9",
  },
  {
    label: "DF Alliance",
    src: "/company-logos/download-idBNWckQzW-1776908347387/Digital_Freight_Alliance/Digital_Freight_Alliance_idX1R5R1cM_3.jpeg",
    className: "h-8 sm:h-9",
  },
];

export const NETWORK_MEMBERSHIPS = [
  {
    name: "IATA",
    full: "International Air Transport Association",
    logo: "/company-logos/IATA/IATA_idhsFWZqbC_2.svg",
    logoClassName: "max-h-11",
    desc: "Recognized accreditation supporting direct air cargo airline coordination and international air freight standards.",
  },
  {
    name: "FIATA",
    full: "International Federation of Freight Forwarders Associations",
    logo: "/company-logos/FIATA_International_Federation_of_Freight_Forwarders_Associations/FIATA_International_Federation_of_Freight_Forwarders_Associations_idIlc3RIIl_1.svg",
    logoClassName: "max-h-11",
    desc: "Membership in the global freight forwarding federation aligning operations with established international trade documentation standards.",
  },
  {
    name: "DP World",
    full: "DP World Global Network",
    logo: "/company-logos/DP_World/DP_World_idYmx1Uuqx_2.svg",
    logoClassName: "max-h-11",
    desc: "Strategic network affiliation supporting international port, container terminal, and corridor coordination.",
  },
  {
    name: "DF Alliance",
    full: "Digital Freight Alliance",
    logo: "/company-logos/Digital_Freight_Alliance.png",
    logoClassName: "max-h-10 max-w-[220px]",
    darkBg: true,
    desc: "Global digital freight network connecting vetted independent forwarders for reciprocal origin and destination coverage.",
  },
  {
    name: "AllForward",
    full: "AllForward Global Logistics Network",
    logo: "/company-logos/All_Forward/All_Forward_idCvYQyRyv_3.png",
    logoClassName: "max-h-11",
    desc: "International freight forwarder network supporting cross-border agency partnerships and coordinated door-to-door moves.",
  },
  {
    name: "Freightnet",
    full: "Freightnet International",
    logo: "/company-logos/Freightnet/Freightnet_idpY7kul3W_0.png",
    logoClassName: "max-h-10",
    desc: "International logistics network linking freight forwarders across key export and import hubs worldwide.",
  },
];
