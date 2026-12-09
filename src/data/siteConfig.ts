export const siteConfig = {
  name: "Gimpex Overseas Pvt. Ltd.",
  shortName: "Gimpex Overseas",
  fullName: "Gimpex Overseas Private Limited",
  tagline: "The Tea Machinery People · Tea Leaf to Tea · Kolkata",
  established: 1995,
  logo: {
    white: "/images/brand/gimpex-overseas-logo-white.png",
    dark: "/images/brand/gimpex-overseas-logo-dark.png",
    alt: "Gimpex Overseas Pvt. Ltd. | Tea Processing Machinery Manufacturers & Suppliers",
  },
  description: "ISO 9001 tea machinery manufacturer and exporter since 1995. Manufacturing and supplying CTC, Green Tea, and Orthodox processing machinery to tea producers in 20 countries across Africa, Asia and Oceania.",
  cin: "U51909WB1999PTC089866",
  certifications: ["ISO 9001", "Star Export House"],
  address: {
    street: "98 Karnani Estate, 3rd Floor, 209 A.J.C. Bose Road",
    city: "Kolkata",
    postalCode: "700017",
    state: "West Bengal",
    country: "India",
  },
  contact: {
    phone: "+91 9903 221 141",
    phoneRaw: "+919903221141",
    landlines: ["+91 33 2283 5429", "+91 33 2283 5430"],
    fax: "+91 33 2280 4814",
    email: "gimpexcalcutta@gmail.com",
    hours: "Monday–Saturday, 08:00–17:30 IST",
  },
  stats: {
    // Source: Gimpex corporate profile (2026): commenced 1995; 66 major clients;
    // 20 countries named; EEPC export promotion awards in 2005, 2006, 2010, 2016, 2019.
    yearsOfExperience: new Date().getFullYear() - 1995,
    majorClients: 66,
    countriesExportedTo: 20,
    exportAwards: 5,
    productLines: 17,
  },
  socialLinks: {
    linkedin: "https://linkedin.com",
    email: "mailto:gimpexcalcutta@gmail.com",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Clients", href: "/clients" },
    { label: "Gallery", href: "/gallery" },
  ],
};

