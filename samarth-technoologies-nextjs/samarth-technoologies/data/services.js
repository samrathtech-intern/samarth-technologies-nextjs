/**
 * data/services.js
 * ---------------------------------------------------------------
 * One entry per consultancy service. `slug` drives the URL at
 * /consultancy-services/[slug]. Edit copy here — no other file
 * needs to change when you add, remove or rewrite a service.
 * ---------------------------------------------------------------
 */

const services = [
  {
    slug: "iso-9001-2015-consultancy",
    category: "Quality Management",
    name: "ISO 9001:2015 Consultancy",
    tagline: "Build a quality management system auditors actually approve.",
    summary:
      "End-to-end ISO 9001:2015 implementation — gap analysis, documentation, internal audits and certification-body liaison.",
    body: [
      "ISO 9001:2015 is the world's most widely used quality management standard, built around customer focus, process thinking and continual improvement. We translate the clauses of the standard into documents, records and habits that match how your business actually runs, rather than handing you a generic manual.",
      "Our engagement covers a gap assessment against your current practice, a documented QMS (manual, procedures, work instructions and formats), employee awareness training, internal auditor training, a pre-certification internal audit, and coordination with the certification body of your choice through to the closure of the final certification audit.",
    ],
  },
  {
    slug: "iso-22000-2018-consultancy-training",
    category: "Food Safety",
    name: "ISO 22000:2018 Consultancy & Training",
    tagline: "A food safety management system that prevents hazards before they reach the line.",
    summary:
      "Hazard identification, critical control points and a documented FSMS for food processors, dairies, bakeries and cold-chain operators.",
    body: [
      "We work with food processing units, dairies, bakeries, cold-chain operators, retailers and CFAs to identify physical, chemical and microbiological hazards across the process flow and define the critical control points needed to keep them from recurring.",
      "The engagement includes hazard analysis workshops, FSMS documentation aligned to ISO 22000:2018, operational PRP and HACCP plan development, staff training, and support through internal and certification audits.",
    ],
  },
  {
    slug: "iso-17020-accreditation-consultancy",
    category: "Lab & Inspection Accreditation",
    name: "ISO 17020 Accreditation Consultancy",
    tagline: "Get your inspection body accredited by NABCB / QCI.",
    summary:
      "Conformity-assessment system design for inspection bodies seeking NABCB / QCI accreditation under ISO/IEC 17020:2012.",
    body: [
      "ISO/IEC 17020:2012 sets out the requirements for the competence and impartiality of bodies performing inspection activities. It applies to organisations carrying out third-party inspection of products, processes, services, installations or facilities.",
      "We help inspection bodies build the management system, technical procedures, impartiality safeguards and inspector competence records required for accreditation by the National Accreditation Board for Certification Bodies (NABCB) under the Quality Council of India (QCI), and support the body through assessment and surveillance.",
    ],
  },
  {
    slug: "global-gap-consultancy",
    category: "Agriculture & Farming",
    name: "Global G.A.P. (Good Agricultural Practices) Consultancy",
    tagline: "Meet international retailer requirements for safe, responsible farming.",
    summary:
      "Farm-level documentation and practice changes that satisfy GLOBALG.A.P. requirements for growers, packers and exporters.",
    body: [
      "Retailers and regulators increasingly expect farmers and growers to reduce chemical use, protect natural resources, and safeguard the welfare of workers, animals and the surrounding environment — while still proving the safety of what they grow.",
      "We guide farms and farmer groups through GLOBALG.A.P. control points: record-keeping, traceability, integrated pest and fertiliser management, worker health and safety, and the internal self-assessment needed before an external audit.",
    ],
  },
  {
    slug: "gmp-consultancy",
    category: "Quality Management",
    name: "GMP Consultancy",
    tagline: "Manufacturing controls that hold up to inspection, every batch.",
    summary:
      "Good Manufacturing Practice systems covering sanitation, equipment validation, personnel hygiene and batch documentation.",
    body: [
      "Good Manufacturing Practice (GMP) is the baseline system that keeps food and pharmaceutical production consistent and safe — minimising risks like contamination, mislabelling, and incorrect formulation that cannot be caught by testing the finished product alone.",
      "We help you build GMP controls around record-keeping, personnel qualification, sanitation, equipment verification, process validation and complaint handling, interpreted specifically for your plant and product rather than copied from a generic checklist.",
    ],
  },
  {
    slug: "ghp-consultancy",
    category: "Quality Management",
    name: "GHP Consultancy",
    tagline: "Good Hygiene Practice, built into daily plant routine.",
    summary:
      "Hygiene and sanitation systems that form the prerequisite layer beneath HACCP and ISO 22000.",
    body: [
      "Good Hygiene Practice (GHP) covers the prerequisite hygiene conditions — premises, water, waste, pest control, cleaning and personal hygiene — that every food safety management system depends on.",
      "We assess your facility against Codex and FSSAI hygiene requirements, design the supporting SOPs and checklists, and train staff so hygiene becomes routine rather than a one-time audit exercise.",
    ],
  },
  {
    slug: "fssc-22000-consultancy",
    category: "Food Safety",
    name: "FSSC 22000 Consultancy",
    tagline: "GFSI-recognised certification built on your existing ISO 22000 base.",
    summary:
      "FSSC 22000 implementation that layers GFSI-recognised requirements on top of ISO 22000 and sector-specific PRPs.",
    body: [
      "FSSC 22000 is fully recognised by the Global Food Safety Initiative (GFSI) and built on existing ISO standards, demonstrating that your food safety management system meets the expectations of global customers and consumers.",
      "We help you close the gap between ISO 22000 and FSSC 22000 — additional requirements such as food defence, food fraud mitigation, allergen management and environmental monitoring — and prepare your documentation and team for the certification audit.",
    ],
  },
  {
    slug: "iso-45001-consultancy",
    category: "Environment & Safety",
    name: "ISO 45001 Consultancy",
    tagline: "An occupational health & safety system that prevents incidents, not just paperwork.",
    summary:
      "Risk-based occupational health and safety management system design aligned to ISO 45001.",
    body: [
      "ISO 45001 gives organisations a framework to identify, control and reduce workplace health and safety risks, replacing the older OHSAS 18001 standard with a more risk- and leadership-driven approach.",
      "We run a hazard identification and risk assessment exercise specific to your operations, build the management system documentation, and train your safety committee and shop-floor supervisors to sustain it after certification.",
    ],
  },
  {
    slug: "ohsas-45001-2018-consultancy",
    category: "Environment & Safety",
    name: "OHSAS 45001:2018 Consultancy",
    tagline: "Demonstrate that employee health and safety is a leadership priority.",
    summary:
      "Occupational health and safety management certification support for manufacturing and processing units.",
    body: [
      "An internationally recognised framework for identifying, controlling and reducing the risks associated with health and safety within your organisation, OHSAS 45001:2018 sends a clear signal to employees, regulators and customers that safety is managed deliberately, not left to chance.",
      "Our consultants run the risk assessments, build the documented management system, and prepare your teams for internal and third-party audits.",
    ],
  },
  {
    slug: "iso-17025-accreditation-consultancy",
    category: "Lab & Inspection Accreditation",
    name: "ISO 17025 Accreditation Consultancy",
    tagline: "Formal recognition of your laboratory's technical competence.",
    summary:
      "NABL/NABCB-aligned ISO/IEC 17025 implementation for testing and calibration laboratories.",
    body: [
      "ISO/IEC 17025 sets out the general requirements for the competence of testing and calibration laboratories. Accreditation under the framework, administered by NABCB / QCI, is a formal recognition that a laboratory's test or measurement results can be trusted.",
      "Since 2015 we have supported testing and calibration laboratories in building the management system, technical procedures, measurement uncertainty and proficiency-testing records needed to complete accreditation without the back-and-forth that usually slows the process down.",
    ],
  },
  {
    slug: "haccp-consultancy",
    category: "Food Safety",
    name: "HACCP Consultancy",
    tagline: "Prevent hazards at the point they occur, not after the product ships.",
    summary:
      "Hazard Analysis and Critical Control Point systems built around your actual process flow.",
    body: [
      "HACCP (Hazard Analysis Critical Control Point) is the systematic, preventive approach to food safety that addresses physical, chemical and biological hazards at the point they can be controlled — rather than relying on inspecting the finished product.",
      "We map your process flow, run a formal hazard analysis, determine critical control points and critical limits, and build the monitoring and corrective-action system needed to keep your HACCP plan alive long after the certificate is issued.",
    ],
  },
  {
    slug: "brc-consultancy",
    category: "Food Safety",
    name: "BRC Consultancy",
    tagline: "A globally recognised food safety standard, built step by step.",
    summary:
      "BRCGS Food Safety Standard implementation for suppliers serving global retail and export markets.",
    body: [
      "The BRC (now BRCGS) Global Standard for Food Safety is recognised by retailers and brand owners worldwide. Certification gives your customers confidence in your food safety programme and supply chain management, while also helping reduce waste, complaints, recalls and rejected products.",
      "We take a risk-based, common-sense path to certification — gap analysis, documentation, site and product traceability systems, and staff training — so you can use the certificate as both a compliance requirement and a genuine marketing asset.",
    ],
  },
  {
    slug: "food-testing-laboratory-setup-consultancy",
    category: "Infrastructure & Setup",
    name: "Food Testing Laboratory Setup Consultancy",
    tagline: "From layout to accreditation, a lab built to pass its first audit.",
    summary:
      "Complete, step-by-step guidance for setting up a food testing laboratory, including the certifications it needs.",
    body: [
      "Setting up a food testing laboratory involves far more than buying equipment — layout, utilities, sample-handling flow, method validation and staff competence all have to be planned together.",
      "Our consultants guide you through every stage of setting up the lab and identify exactly which certifications and accreditations (such as ISO/IEC 17025) you will need, so the facility is built for accreditation from day one rather than retrofitted later.",
    ],
  },
  {
    slug: "food-processing-plant-turnkey-project-consultancy",
    category: "Infrastructure & Setup",
    name: "Food Processing Plant Turnkey Project Consultancy",
    tagline: "Complete plant setup, with technical support from concept to commissioning.",
    summary:
      "Turnkey food processing plant projects covering technology selection, layout and ongoing technical support.",
    body: [
      "We deliver turnkey food processing plant projects using current technologies and machinery, covering layout planning, process design and equipment selection matched to the product you intend to manufacture.",
      "Having completed turnkey projects across diverse food categories, we provide the complete plant along with ongoing technical support so the facility runs the way it was designed to.",
    ],
  },
  {
    slug: "food-industry-training-services",
    category: "Training",
    name: "Food Industry Training Services",
    tagline: "Train the people who actually touch the product.",
    summary:
      "Hands-on food safety, hygiene and process training for food service and processing staff.",
    body: [
      "Food safety standards are only as strong as the people following them. Our training programmes cover everything food service and processing staff are responsible for — safe food preparation, hygiene regulations, equipment cleaning, and basic process discipline.",
      "Sessions are designed for working teams: cooks, line staff, supervisors and quality personnel, with FSSAI FoSTaC-aligned modules for catering, bakery, street food, water-based beverages and advanced manufacturing.",
    ],
  },
];

module.exports = services;
