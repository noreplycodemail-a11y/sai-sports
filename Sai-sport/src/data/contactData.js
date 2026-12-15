export const CONTACT_BANNER_DATA = {
  eyebrow: "GET IN TOUCH WITH US",
  title: "Contact Us",
  image: "/images/contact-hero.jpg",
  imageAlt: "Dark navy and forest green sportswear performance fabric texture",
  breadcrumbs: [
    { label: "Home", path: "/" },
    { label: "Contact Us" },
  ],
};

export const CONTACT_SECTION_INTRO = {
  companyEyebrow: "SAI SPORTS INDIA",
  description:
    "Reach out for bulk uniform orders, custom design requests and general enquiries. We manufacture in house and deliver door-to-door anywhere in India.",
};

export const CONTACT_COMMON_INFO = {
  phones: [
    { display: "+91 93359 07252", href: "tel:+919335907252" },
    { display: "+91 92059 09941", href: "tel:+919205909941" },
    { display: "+91 83037 25117", href: "tel:+918303725117" },
  ],
  email: {
    display: "puri.saisports@gmail.com",
    href: "mailto:puri.saisports@gmail.com",
  },
  website: {
    display: "www.saisportsindia.com",
    href: "https://www.saisportsindia.com",
  },
};

export const CONTACT_FORM_DATA = {
  eyebrow: "START A CONVERSATION",
  headingLead: "Let's Talk About",
  headingAccent: "Your Requirements.",
  description: "Tell us what you need. Our team is here to help.",
  enquiryEmail: CONTACT_COMMON_INFO.email.display,
  enquiryPhoneDisplay: CONTACT_COMMON_INFO.phones[0].display,
  enquiryPhoneHref: CONTACT_COMMON_INFO.phones[0].href,
  interestedInOptions: [
    "Sportswear & Team Jerseys",
    "Track Suits",
    "T-Shirts & Polo Shirts",
    "School Uniforms",
    "Corporate & Institutional Uniforms",
    "Industrial Safety Workwear",
    "Hospitality & Medical Apparel",
    "Blazers, Jackets & Sweaters",
    "Custom Bulk Orders",
  ],
};

export const CONTACT_BRANCHES_DATA = {
  eyebrow: "VISIT OUR OFFICES",
  heading: "Connect With Us.",
  branches: [
    {
      id: "hazratganj",
      tabLabel: "Hazratganj",
      name: "K.B. Plaza",
      subtitle: "Love Lane, Hazratganj",
      addressLines: [
        "2nd Floor, K.B. Plaza, Love Lane,",
        "Hazratganj, Lucknow - 226001,",
        "Uttar Pradesh, India.",
      ],
      mapEmbedUrl:
        "https://www.google.com/maps?q=KB+Plaza,+Love+Lane,+Hazratganj,+Lucknow,+Uttar+Pradesh+226001&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=KB+Plaza+Love+Lane+Hazratganj+Lucknow+226001",
    },
    {
      id: "store",
      tabLabel: "Store",
      name: "Tej Kumar Plaza 1",
      subtitle: "T.N. Road, Lucknow",
      addressLines: [
        "Shop No. L-01, Tej Kumar Plaza 1,",
        "T.N. Road, Lucknow - 226001,",
        "Uttar Pradesh, India.",
      ],
      mapEmbedUrl:
        "https://www.google.com/maps?q=Tej+Kumar+Plaza,+1+T.N.+Road,+Hazratganj,+Lucknow,+Uttar+Pradesh+226001&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=Tej+Kumar+Plaza+1+T.N.+Road+Hazratganj+Lucknow+226001",
    },
  ],
};
