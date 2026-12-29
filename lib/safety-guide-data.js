// Safety guide content. Every link below was checked against the publisher's own
// website (December 2026). Where a publisher offers no direct PDF, only the
// official page is listed. Documents get revised: always check the publisher.

// Optional per organisation: logo: "/logos/nsa.svg" (file goes in public/logos/) shows its official logo.
export const VERIFIED_ON = "December 2026";

export const BRIEF = [
  {
    title: "The risk",
    text: "A large enough quantum computer could break the public-key cryptography (RSA, Diffie-Hellman, elliptic curves) that protects logins, certificates, VPNs and signed software. Attackers can already store encrypted traffic today and decrypt it later.",
  },
  {
    title: "The fix",
    text: "Post-quantum cryptography (PQC) replaces those algorithms with ones designed to resist quantum attacks. NIST published the first three standards, ML-KEM, ML-DSA and SLH-DSA, in August 2024, and governments now publish migration plans around them.",
  },
  {
    title: "The work",
    text: "Migration is slow, so authorities ask the same first steps of everyone: find where cryptography is used, rank systems by how long their data must stay secret, ask vendors for PQC support, and build in the ability to swap algorithms.",
  },
];

export const KEY_DATES = [
  { when: "2028", who: "UK NCSC", what: "Discovery done and an initial migration plan in place" },
  { when: "2030", who: "Australia ASD", what: "Stop using traditional asymmetric cryptography" },
  { when: "2031", who: "UK NCSC and Canada", what: "Highest-priority systems migrated" },
  { when: "2035", who: "NIST, UK and Canada", what: "Quantum-vulnerable algorithms disallowed or fully migrated" },
];

// Newest last. Each entry is a dated milestone from the documents below.
export const TIMELINE = [
  {
    when: "Jul 2022",
    who: "ASD",
    what: 'Publishes "Planning for post-quantum cryptography", updated since, most recently in September 2025.',
  },
  {
    when: "Sep 2022",
    who: "NSA",
    what: "Announces CNSA 2.0, the quantum-resistant algorithm requirements for US national security systems.",
  },
  { when: "Nov 2023", who: "UK NCSC", what: 'Publishes "Next steps in preparing for post-quantum cryptography" (updated August 2024).' },
  {
    when: "Apr 2024",
    who: "European Commission",
    what: "Recommends a coordinated implementation roadmap for the PQC transition across Member States.",
  },
  { when: "Aug 2024", who: "NIST", what: "Releases FIPS 203, 204 and 205, the first finalised post-quantum standards." },
  { when: "Oct 2024", who: "ETSI", what: "Publishes TR 104 016, a repeatable framework for quantum-safe migrations." },
  { when: "Dec 2024", who: "AIVD, CWI and TNO", what: "Publish the second edition of the PQC Migration Handbook." },
  { when: "Mar 2025", who: "UK NCSC", what: "Sets the 2028, 2031 and 2035 migration milestones." },
  {
    when: "Jun 2025",
    who: "EU, Canada and IETF",
    what: "EU roadmap (23 June), Canada\u2019s government roadmap (23 June) and RFC 9794 on hybrid-scheme terminology.",
  },
  {
    when: "Jul 2025",
    who: "CERT-In and MeitY",
    what: "Quantum cyber readiness whitepaper (11 July) and bill-of-materials guidelines covering CBOM and QBOM (9 July).",
  },
  {
    when: "Jan 2026",
    who: "CISA and G7 CEG",
    what: "CISA lists product categories that use PQC standards (23 January). The G7 Cyber Expert Group issues its financial-sector roadmap (13 January).",
  },
  {
    when: "May 2026",
    who: "G7 CWG, CCCS and India DST",
    what: "G7 Cybersecurity Working Group statement (29 May), updated ITSP.40.111 algorithm guidance, and India\u2019s Quantum-Safe Ecosystem report.",
  },
  {
    when: "Oct 2026",
    who: "NIST",
    what: "Publishes the final NIST IR 8547, the transition schedule for retiring quantum-vulnerable algorithms (27 October).",
  },
  {
    when: "Nov to Dec 2026",
    who: "NSA",
    what: 'Publishes vendor questions for PQC (4 November) and the advisory "Immediate Actions to Push Toward Post-Quantum" (2 December).',
  },
];

// label: link text. kind "pdf" renders as a download link.
export const COUNTRIES = [
  {
    id: "us",
    code: "US",
    name: "United States",
    orgs: [
      {
        name: "NSA",
        full: "National Security Agency",
        site: "https://www.nsa.gov/Cybersecurity/Post-Quantum-Cybersecurity-Resources/",
        docs: [
          {
            title: "Immediate Actions to Push Toward Post-Quantum",
            kind: "Cybersecurity advisory",
            year: "2026",
            desc: "Six actions for national security system owners, operators and vendors to take now, starting with an inventory of cryptographic dependencies.",
            page: "https://www.nsa.gov/cybersecurity-guidance",
            pdf: "https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF",
          },
          {
            title: "Commercial National Security Algorithm Suite 2.0 and Quantum Computing FAQ",
            kind: "Cybersecurity information sheet",
            year: "2026",
            desc: "Answers on CNSA 2.0 algorithm requirements and quantum computing. This is the October 2026 update.",
            page: "https://www.nsa.gov/Cybersecurity/Post-Quantum-Cybersecurity-Resources/",
            pdf: "https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0__FAQ_v2.2.PDF",
          },
          {
            title: "Post-quantum questions to ask your vendors",
            kind: "Cybersecurity information sheet",
            year: "2026",
            desc: "A buyer\u2019s checklist for asking suppliers about their PQC support. A shorter quick-reference list is published alongside it.",
            page: "https://www.nsa.gov/cybersecurity-guidance",
            pdf: "https://media.defense.gov/2026/Nov/04/2004022835/-1/-1/0/POST_QUANTUM_QUESTIONS_TO_ASK_YOUR_VENDORS.PDF",
          },
          {
            title: "CNSA 2.0 Cybersecurity Advisory (announcement)",
            kind: "Press release",
            year: "2022",
            desc: "NSA\u2019s announcement of the quantum-resistant algorithm requirements for national security systems.",
            page: "https://www.nsa.gov/Press-Room/News-Highlights/Article/Article/3148990/nsa-releases-future-quantum-resistant-qr-algorithm-requirements-for-national-se/",
          },
        ],
      },
      {
        name: "NIST",
        full: "National Institute of Standards and Technology",
        site: "https://csrc.nist.gov/projects/post-quantum-cryptography",
        docs: [
          {
            title: "NIST IR 8547: Transition to Post-Quantum Cryptography Standards",
            kind: "Interagency report",
            year: "2026",
            desc: "The schedule for deprecating and removing quantum-vulnerable public-key algorithms from NIST standards. Final version, October 2026.",
            page: "https://csrc.nist.gov/pubs/ir/8547/final",
            pdf: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf",
          },
          {
            title: "FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM)",
            kind: "Federal standard",
            year: "2024",
            desc: "The standard for establishing shared secret keys that resist quantum attacks.",
            page: "https://csrc.nist.gov/pubs/fips/203/final",
            pdf: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf",
          },
          {
            title: "FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA)",
            kind: "Federal standard",
            year: "2024",
            desc: "The primary post-quantum standard for digital signatures.",
            page: "https://csrc.nist.gov/pubs/fips/204/final",
            pdf: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf",
          },
          {
            title: "FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA)",
            kind: "Federal standard",
            year: "2024",
            desc: "A hash-based signature standard that serves as a backup to the lattice-based option.",
            page: "https://csrc.nist.gov/pubs/fips/205/final",
            pdf: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf",
          },
        ],
      },
      {
        name: "CISA",
        full: "Cybersecurity and Infrastructure Security Agency",
        site: "https://www.cisa.gov/quantum",
        docs: [
          {
            title: "Product Categories for Technologies That Use Post-Quantum Cryptography Standards",
            kind: "Guidance",
            year: "2026",
            desc: "Hardware and software categories that already support, or are moving to, PQC standards. Meant to guide procurement.",
            page: "https://www.cisa.gov/resources-tools/resources/product-categories-technologies-use-post-quantum-cryptography-standards",
          },
        ],
      },
    ],
  },
  {
    id: "uk",
    code: "UK",
    name: "United Kingdom",
    orgs: [
      {
        name: "NCSC",
        full: "National Cyber Security Centre",
        site: "https://www.ncsc.gov.uk/guidance/pqc-migration-timelines",
        docs: [
          {
            title: "Timelines for migration to post-quantum cryptography",
            kind: "Guidance",
            year: "2025",
            desc: "Three target dates: discovery and a plan by 2028, priority migration by 2031, and completion by 2035.",
            page: "https://www.ncsc.gov.uk/guidance/pqc-migration-timelines",
            pdf: "https://www.ncsc.gov.uk/pdfs/guidance/pqc-migration-timelines.pdf",
          },
          {
            title: "Next steps in preparing for post-quantum cryptography",
            kind: "White paper",
            year: "2024",
            desc: "What organisations can do before migrating. First published November 2023, version 2.0 in August 2024.",
            page: "https://www.ncsc.gov.uk/whitepaper/next-steps-preparing-for-post-quantum-cryptography",
            pdf: "https://www.ncsc.gov.uk/sites/default/files/pdfs/publication/next-steps-preparing-for-post-quantum-cryptography.pdf",
          },
        ],
      },
    ],
  },
  {
    id: "au",
    code: "AU",
    name: "Australia",
    orgs: [
      {
        name: "ASD / ACSC",
        full: "Australian Signals Directorate / Australian Cyber Security Centre",
        site: "https://www.cyber.gov.au/business-government/secure-design/planning-for-post-quantum-cryptography",
        docs: [
          {
            title: "Planning for post-quantum cryptography",
            kind: "Guidance",
            year: "2025",
            desc: "Introduces the five-phase LATICE framework and sets transition milestones to 2030. First published July 2022, last updated September 2025.",
            page: "https://www.cyber.gov.au/business-government/secure-design/planning-for-post-quantum-cryptography",
            pdf: "https://www.cyber.gov.au/sites/default/files/2025-09/Planning%20for%20post-quantum%20cryptography%20%28September%202025%29.pdf",
          },
        ],
      },
    ],
  },
  {
    id: "ca",
    code: "CA",
    name: "Canada",
    orgs: [
      {
        name: "Canadian Centre for Cyber Security",
        full: "Communications Security Establishment Canada",
        site: "https://www.cyber.gc.ca/",
        docs: [
          {
            title: "ITSM.40.001: Roadmap for the migration to post-quantum cryptography for the Government of Canada",
            kind: "Roadmap",
            year: "2025",
            desc: "Departmental plans from April 2026, high-priority systems migrated by the end of 2031 and the rest by the end of 2035.",
            page: "https://www.cyber.gc.ca/en/guidance/roadmap-migration-post-quantum-cryptography-government-canada-itsm40001",
            pdf: "https://www.cyber.gc.ca/sites/default/files/itsm.40.001-migration-post-quantum-cryptography-government-canada-e.pdf",
          },
          {
            title: "ITSP.40.111: Cryptographic algorithms for UNCLASSIFIED, PROTECTED A, and PROTECTED B information",
            kind: "Practitioner guidance",
            year: "2026",
            desc: "The recommended cryptographic algorithms and how to use them. Version 5, May 2026.",
            page: "https://cyber.gc.ca/en/guidance/cryptographic-algorithms-unclassified-protected-and-protected-b-information-itsp40111",
            pdf: "https://www.cyber.gc.ca/sites/default/files/itsp40111-cryptographic-algorithms-e.pdf",
          },
          {
            title: "ITSP.40.062: Guidance on securely configuring network protocols",
            kind: "Practitioner guidance",
            year: "2024",
            desc: "Secure settings for network protocols such as TLS and SSH. The Cyber Centre will update it as protocol standards add PQC algorithms.",
            page: "https://www.cyber.gc.ca/en/guidance/guidance-securely-configuring-network-protocols-itsp40062",
            pdf: "https://cyber.gc.ca/sites/default/files/itsp.40.062-en_0.pdf",
          },
        ],
      },
    ],
  },
  {
    id: "nl",
    code: "NL",
    name: "Netherlands",
    orgs: [
      {
        name: "AIVD, CWI and TNO",
        full: "General Intelligence and Security Service, Centrum Wiskunde & Informatica and TNO",
        site: "https://english.aivd.nl/",
        docs: [
          {
            title: "The PQC Migration Handbook: Guidelines for migrating to post-quantum cryptography",
            kind: "Handbook",
            year: "2024",
            desc: "Revised and extended second edition with concrete advice on finding cryptographic assets, assessing quantum risk and planning a migration.",
            page: "https://english.aivd.nl/latest/news/2024/12/03/aivd-cwi-and-tno-publish-renewed-handbook-for-quantum-safe-cryptography",
            pdf: "https://ir.cwi.nl/pub/34604/34604D.pdf",
          },
        ],
      },
    ],
  },
  {
    id: "eu",
    code: "EU",
    name: "European Union",
    orgs: [
      {
        name: "European Commission",
        full: "with the NIS Cooperation Group",
        site: "https://digital-strategy.ec.europa.eu/en/policies/post-quantum-cryptography",
        docs: [
          {
            title: "A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography",
            kind: "Roadmap",
            year: "2025",
            desc: "The first deliverable of the NIS Cooperation Group work stream on PQC, a high-level paper for Member States. Published 23 June 2025.",
            page: "https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography",
            pdf: "https://ec.europa.eu/newsroom/dae/redirection/document/117507",
            pdfLabel: "Download document",
          },
          {
            title:
              "Commission Recommendation (EU) 2024/1101 on a Coordinated Implementation Roadmap for the transition to Post-Quantum Cryptography",
            kind: "Recommendation",
            year: "2024",
            desc: "Asks Member States to develop a strategy for adopting PQC in a coordinated and synchronised way. Dated 11 April 2024.",
            page: "https://eur-lex.europa.eu/eli/reco/2024/1101/oj",
          },
        ],
      },
      {
        name: "ETSI",
        full: "European Telecommunications Standards Institute",
        site: "https://www.etsi.org/",
        docs: [
          {
            title: "ETSI TR 104 016: A Repeatable Framework for Quantum-Safe Migrations",
            kind: "Technical report",
            year: "2024",
            desc: "A divide-and-conquer framework for moving an organisation\u2019s assets from quantum-vulnerable to quantum-safe states in priority order.",
            page: "https://www.etsi.org/deliver/etsi_tr/104000_104099/104016/01.01.01_60/tr_104016v010101p.pdf",
            pageLabel: "View Official Guide",
          },
          {
            title: "ETSI TR 103 619: Migration strategies and recommendations to Quantum Safe schemes",
            kind: "Technical report",
            year: "2020",
            desc: "An earlier ETSI report defining actions an organisation should take to reach a fully quantum-safe cryptographic state.",
            page: "https://etsi.org/deliver/etsi_tr/103600_103699/103619/01.01.01_60/tr_103619v010101p.pdf",
            pageLabel: "View Official Guide",
          },
        ],
      },
    ],
  },
  {
    id: "intl",
    code: "INT",
    name: "International standards and groups",
    orgs: [
      {
        name: "IETF",
        full: "Internet Engineering Task Force",
        site: "https://www.ietf.org/",
        docs: [
          {
            title: "RFC 9794: Terminology for Post-Quantum Traditional Hybrid Schemes",
            kind: "RFC, informational",
            year: "2025",
            desc: "Shared terms for schemes that combine a post-quantum algorithm with a traditional one, so protocols and standards use the same words.",
            page: "https://www.rfc-editor.org/info/rfc9794",
            pdf: "https://www.rfc-editor.org/rfc/rfc9794.html",
            pdfLabel: "Read full text",
          },
        ],
      },
      {
        name: "G7",
        full: "Cybersecurity Working Group and Cyber Expert Group",
        site: "https://www.cyber.gc.ca/en/news-events/g7-cybersecurity-working-group-statement-preparing-post-quantum-cryptography-migration",
        docs: [
          {
            title: "G7 Cybersecurity Working Group Statement on preparing for a post-quantum cryptography migration",
            kind: "Joint statement",
            year: "2026",
            desc: 'Practical advice from G7 cyber agencies on preparing for PQC migration. The full publication is titled "Preparing for the post-quantum era: a call to action".',
            page: "https://www.cyber.gc.ca/en/news-events/g7-cybersecurity-working-group-statement-preparing-post-quantum-cryptography-migration",
          },
          {
            title: "G7 Cyber Expert Group Statement: Advancing a Coordinated Roadmap for the Transition to PQC in the Financial Sector",
            kind: "Roadmap, non-binding",
            year: "2026",
            desc: "A high-level roadmap for banks, insurers, exchanges and regulators. Published 13 January 2026.",
            page: "https://www.gov.uk/government/publications/advancing-a-coordinated-roadmap-for-the-transition-to-post-quantum-cryptography-in-the-financial-sector",
            pdf: "https://home.treasury.gov/system/files/136/G7-CEG-Quantum-Roadmap.pdf",
          },
        ],
      },
    ],
  },
  {
    id: "in",
    code: "IN",
    name: "India",
    orgs: [
      {
        name: "CERT-In and MeitY",
        full: "Indian Computer Emergency Response Team and Ministry of Electronics and Information Technology",
        site: "https://www.cert-in.org.in/",
        docs: [
          {
            title: "Transitioning to Quantum Cyber Readiness",
            kind: "White paper",
            year: "2025",
            desc: "Launched by MeitY, CERT-In and SISA on 11 July 2025 as a roadmap for organisations moving to quantum-resistant cryptography.",
            page: "https://pib.gov.in/PressReleasePage.aspx?PRID=2144023",
          },
          {
            title: "Technical Guidelines on SBOM, QBOM & CBOM, AIBOM and HBOM (Version 2.0)",
            kind: "Technical guidelines",
            year: "2025",
            desc: "Adds the Cryptographic and Quantum Bills of Materials (CBOM and QBOM), the inventories you need to plan a PQC migration. Dated 9 July 2025.",
            pdf: "https://cert-in.org.in/PDF/TechnicalGuidelines-on-SBOM,QBOM&CBOM,AIBOM_and_HBOM_ver2.0.pdf",
          },
        ],
      },
      {
        name: "DST, National Quantum Mission",
        full: "Department of Science and Technology, Task Force on quantum-safe migration",
        site: "https://dst.gov.in/quantum-safe-ecosystem-in-india",
        docs: [
          {
            title: "Quantum-Safe Ecosystem in India: Roadmap to Quantum Resiliency",
            kind: "Task force report",
            year: "2026",
            desc: "Sets national targets: quantum resiliency across critical information infrastructure by 2029 and enterprise-wide PQC adoption by 2033.",
            page: "https://dst.gov.in/quantum-safe-ecosystem-in-india",
            pdf: "https://dst.gov.in/sites/default/files/Quantum-Safe-Ecosystem-in-India.pdf",
          },
        ],
      },
    ],
  },
];
