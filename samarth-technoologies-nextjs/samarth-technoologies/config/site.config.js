/**
 * config/site.config.js
 * ---------------------------------------------------------------
 * Single source of truth for company identity, contact details and
 * statutory/credential data. Update the values here and the entire
 * site (header, footer, contact page, structured data, metadata)
 * updates automatically. Do not hardcode this data anywhere else.
 * ---------------------------------------------------------------
 */

const siteConfig = {
  name: "Samarth Technoologies",
  legalName: "Samarth Technoologies",
  shortName: "Samarth Technoologies",
  tagline: "Food safety & management-systems consultancy",
  description:
    "Samarth Technoologies is a Pune-based consultancy founded in 2015, helping food businesses and manufacturers achieve ISO, HACCP, GMP, BRC and FSSAI-linked certifications with audit-ready documentation and hands-on training.",
  url: "https://www.samarthtechnoologies.com",

  founder: {
    name: "Mr. Amrendra Mahamuni",
    role: "Founder & Director",
    bio:
      "A Food Engineering & Technologist from ICT Mumbai, Amrendra Mahamuni is an FSSAI FoSTaC trainer & assessor and a National Resource Person (Master Trainer) empanelled with the Ministry of Food Processing Industries (MOFPI), Government of India. He is US FDA / PCQI approved for human food and has audited and trained food businesses across Maharashtra since 2015.",
    qualifications: [
      "B.Sc. Chemistry",
      "B.Tech, Food Engineering & Technology — ICT, Mumbai",
      "DBM",
      "FSSAI / FoSTaC Trainer, Assessor & Auditor",
      "US FDA / PCQI approved for human food",
    ],
    credentials: [
      "ISO 9001 & ISO 22000 Lead Auditor",
      "Internal Auditor for NABH",
      "Internal Auditor for ISO 17020:2012 (CII & Institute of Quality)",
      "FSSAI FoSTaC Trainer & Assessor — Milk & Milk Products",
      "FSSAI FoSTaC Trainer & Assessor — Advanced Manufacturing",
      "FSSAI FoSTaC Trainer & Assessor — Street Food Vendors",
      "FSSAI FoSTaC Trainer & Assessor — Catering, Advanced Catering & Advanced Bakery",
      "FSSAI FoSTaC Trainer & Assessor — Water & Water-based Beverages",
      "FSSAI FoSTaC Trainer & Assessor — COVID-19 protocols",
      "FSSAI-authorised auditor — Schedule 4, Eat Right Campus, Hygiene Rating & BHOG",
    ],
  },

  team: [
    {
      name: "Mr. Amrendra Mahamuni",
      role: "Founder & Director",
    },
    {
      name: "Mrs. Aaditi Mahamuni",
      role: "Commercial Manager",
    },
  ],

  contact: {
    phoneDisplay: "+91 91300 30363",
    phoneHref: "+919130030363",
    whatsappHref: "https://wa.me/919130030363",
    email: "amrendramahamuni@gmail.com",
    emailAlt: "amrendramahamuni07@gmail.com",
    addressLines: [
      "Vijayashree Co-op. Housing Society Ltd.",
      "S.R. No. 129, Flat B-36, Near Global Hospital",
      "Dattawadi, Pune, Maharashtra – 411030, India",
    ],
    mapQuery: "Dattawadi, Pune, Maharashtra 411030",
  },

  credentials: {
    establishedYear: 2015,
    ownerName: "Mr. Amrendra Mahamuni",
    natureOfBusiness: "Service Provider — Certification & Compliance Consultancy",
    numberOfConsultants: 24,
    qciMembership: "ORG/CS/WR/445",
    gstNumber: "27ADCFS4679J1ZI",
    panNumber: "ADCFS4679J",
    udyogAadhar: "MH26D0234096",
  },

  social: {
    // Update with live profile URLs when available.
    facebook: "",
    linkedin: "",
    instagram: "",
  },

  // Used for the footer "developed by" line — update or remove as needed.
  builtWith: "Two Registers",
};

module.exports = siteConfig;
