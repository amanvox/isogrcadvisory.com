// Long-form content for lead pages. Facts with dates were checked on 28 Dec 2026 against:
//   ISO 9001:2026 — ISO/TC 176 news (23 Sep 2026) and DNV's revision page
//   ISO/IEC 27701:2025 — DNV, Schellman and Singapore SAC transition notices
//   ISO/IEC 27017:2026, ISO/IEC 27018:2025 — iso.org and IEC webstore
// Don't add prices, timelines, client names or outcome promises here: scope comes after a call.

export interface GuideSection {
  h: string;
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
  note?: string;
}
export interface Guide {
  sections: GuideSection[];
  checklist: { title: string; intro: string; items: string[] };
  related: { href: string; t: string; d: string }[];
}
export interface LeadPageData extends Guide {
  title: string;
  description: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  points: string[];
  pointsTitle: string;
  form: { heading: string; sub: string; standards: string[] };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string; href: string; label: string };
}

export const privacyGuide: Guide = {
  sections: [
    {
      h: 'What changed in the 2025 edition',
      p: [
        'The 2019 edition was an extension: you needed an ISO/IEC 27001 system before you could certify privacy. ISO/IEC 27701:2025 is a standalone management system standard, so an organisation can now certify its privacy management without holding ISO 27001 first.',
        'If you already have ISO 27001, the two still fit together well. Risk assessment, internal audit, management review and many security controls can be shared.',
      ],
      table: {
        head: ['', '2019 edition', '2025 edition'],
        rows: [
          ['ISO 27001 needed first?', 'Yes', 'No, it stands alone'],
          ['Structure', 'Additions to ISO 27001 and 27002', 'Its own management system requirements'],
          ['Controls', 'Controller and processor guidance added to the ISO 27002 controls', 'Controls for controllers, controls for processors, and a set of security controls'],
          ['Already certified?', 'Several accreditation programmes are working to an October 2028 end date', 'Confirm the dates that apply with your certification body'],
        ],
      },
    },
    {
      h: 'ISO 27701 and the Saudi and UAE privacy laws',
      p: [
        'ISO 27701 is voluntary. The Saudi PDPL and the UAE’s data protection laws are not. A certificate does not prove legal compliance, but the system behind it produces much of the evidence you need to manage those obligations day to day.',
      ],
      table: {
        head: ['What privacy law asks about', 'What an ISO 27701 system gives you'],
        rows: [
          ['What personal data you hold, and why', 'An inventory and records of processing, with owners'],
          ['Requests from individuals', 'A defined process with responsibilities and records'],
          ['Vendors and processors', 'Due diligence, contract terms and review'],
          ['Breaches', 'A tested response process, including who decides on notification'],
          ['Transfers outside the country', 'A register of transfers and the basis for each one'],
        ],
      },
      note: 'General information, not legal advice. Free zones such as DIFC and ADGM have their own data protection laws.',
    },
    {
      h: 'Controller, processor or both?',
      p: ['This decision shapes the whole project, because the controls differ. Many SaaS companies are both.'],
      list: [
        'Controller: you decide why and how personal data is used, for example your own staff, leads and customers.',
        'Processor: you handle personal data on a customer’s instructions, for example the records customers store in your platform.',
      ],
    },
  ],
  checklist: {
    title: 'ISO 27701 gap checklist',
    intro: 'If you can’t answer yes and show evidence, it is a gap to plan for.',
    items: [
      'We know which personal data we hold, where it is stored and who can access it.',
      'We have decided where we act as a controller and where we act as a processor.',
      'Each use of personal data has a documented purpose and legal basis.',
      'Privacy notices match what we actually do.',
      'We can find, correct and delete one person’s data on request.',
      'Contracts with processors cover privacy, security and sub-processors.',
      'Our incident process says who decides whether to notify, and how quickly.',
      'We assess privacy risk before launching a new product or using a new vendor.',
      'Someone with authority owns privacy, and leadership reviews it.',
    ],
  },
  related: [
    { href: '/grc/saudi-pdpl/', t: 'Saudi PDPL guide', d: 'Who it applies to and how organisations typically prepare.' },
    { href: '/grc/uae-pdpl/', t: 'UAE PDPL guide', d: 'Onshore and free-zone rules in one programme.' },
    { href: '/iso/cloud-security/', t: 'ISO 27001, 27017 and 27018 for cloud', d: 'If customers’ data sits in your cloud service.' },
  ],
};

export const cloudPage: LeadPageData = {
  title: 'ISO 27001, 27017 & 27018 for Cloud and SaaS | UAE & KSA',
  description: 'One project for ISO 27001, 27017 and 27018: security and privacy assurance for SaaS, cloud and hosting providers in the UAE and Saudi Arabia.',
  crumb: 'Cloud security',
  eyebrow: 'ISO/IEC 27001 + 27017 + 27018',
  h1: 'Cloud security standards for SaaS and hosting providers',
  lead: 'Enterprise and government buyers want to know how you protect their data in the cloud. Plan ISO 27001 with the two cloud standards as one project, with one risk assessment and one set of evidence.',
  pointsTitle: 'Typically needed when',
  points: [
    'A bank, government entity or enterprise customer sends a cloud security questionnaire',
    'A tender names ISO 27017 or ISO 27018 alongside ISO 27001',
    'You host customers’ personal data and need to show how it is handled',
  ],
  form: { heading: 'Scope your cloud security project', sub: 'Tell us what your customer or tender is asking for.', standards: ['ISO/IEC 27001', 'ISO/IEC 27017', 'ISO/IEC 27018'] },
  sections: [
    {
      h: 'What each standard covers',
      table: {
        head: ['Standard', 'What it does', 'Who it is for', 'How it is assessed'],
        rows: [
          ['ISO/IEC 27001:2022', 'The information security management system', 'Any organisation', 'Certifiable on its own'],
          ['ISO/IEC 27017:2026', 'Security controls guidance specific to cloud services', 'Cloud providers and cloud customers', 'Usually added to an ISO 27001 audit'],
          ['ISO/IEC 27018:2025', 'Protecting personal data in public cloud services', 'Public cloud providers acting as processors', 'Usually added to an ISO 27001 audit'],
        ],
      },
      note: 'ISO 27017 and 27018 are guidance standards, not management systems. How they appear on a certificate or statement depends on the certification body, so confirm this before you commit to a customer.',
    },
    {
      h: 'Both cloud standards have new editions',
      p: [
        'ISO/IEC 27018 was updated in August 2025 and ISO/IEC 27017 in July 2026, replacing the 2015 edition. Both now align with the control structure of ISO/IEC 27002:2022.',
        'If a tender or an existing certificate quotes an older edition, ask the buyer and your certification body which one they will accept.',
      ],
    },
    {
      h: 'Do you need all three?',
      list: [
        'Start with ISO 27001. The other two build on it, and most buyers ask for it first.',
        'Add ISO 27017 if you provide cloud services, or rely heavily on them, and need to show who is responsible for what.',
        'Add ISO 27018 if you process personal data for customers in a public cloud service.',
        'Look at ISO 27701 instead of, or as well as, 27018 if you need a full privacy management system covering your own data too.',
      ],
    },
    {
      h: 'Local cloud requirements to plan for',
      p: [
        'Saudi Arabia’s National Cybersecurity Authority has separate Cloud Cybersecurity Controls for providers and their customers. In the UAE, requirements vary by emirate, sector and customer. ISO certification does not replace any of them, but mapping the controls once avoids collecting the same evidence twice.',
      ],
    },
  ],
  checklist: {
    title: 'Cloud security gap checklist',
    intro: 'These are common questions in customer reviews. Mark the ones you can’t evidence today.',
    items: [
      'We have a written split of security responsibilities between us, our cloud host and our customers.',
      'Customer environments are separated, and we can show how.',
      'Administrator access uses multi-factor authentication and is logged and reviewed.',
      'We know the countries where customer data and backups are stored.',
      'Customers can get their data back, and we delete it at the end of the contract.',
      'Virtual machines, containers and cloud accounts are built to a hardened baseline.',
      'We maintain a list of sub-processors and tell customers about changes.',
      'We have tested restoring from backup.',
      'Our incident process covers when and how customers are told.',
    ],
  },
  related: [
    { href: '/iso/iso-27001/', t: 'ISO/IEC 27001', d: 'The foundation for the two cloud standards.' },
    { href: '/iso/iso-27701/', t: 'ISO/IEC 27701', d: 'A full privacy management system.' },
    { href: '/grc/nca-cloud-cybersecurity-controls/', t: 'NCA Cloud Cybersecurity Controls', d: 'Saudi requirements for cloud providers and users.' },
    { href: '/resources/iso-27001-vs-soc-2/', t: 'ISO 27001 vs SOC 2', d: 'Which one your customers will accept.' },
  ],
  faqTitle: 'Cloud security questions',
  faqs: [
    { q: 'Can we be certified to ISO 27017 or ISO 27018 on their own?', a: 'Usually not. They are guidance standards, normally assessed together with ISO 27001. Ask your certification body how it would show them on your certificate.' },
    { q: 'We run on AWS, Azure or Google Cloud. Doesn’t their certification cover us?', a: 'Only their part. Your provider’s certificates cover its infrastructure. You remain responsible for your application, access, configuration and the data you handle.' },
    { q: 'Can we add the cloud standards later?', a: 'Yes. If you already hold ISO 27001 they can be added to the scope. If you are starting now, planning for them early avoids reworking the risk assessment and control set.' },
    { q: 'Do you issue the certificate?', a: 'No. We help you prepare. Certification bodies carry out the audit and make the certification decision.' },
  ],
  cta: { title: 'Got a customer questionnaire or tender clause?', text: 'Send us the wording and we’ll help you work out which of the three standards it calls for.', href: '/enquire/?route=iso-consulting&standard=ISO%2FIEC%2027001', label: 'Ask about a requirement' },
};

export const transitionPage: LeadPageData = {
  title: 'ISO 9001:2026 Transition Gap Assessment | UAE & KSA',
  description: 'ISO 9001:2015 certificates stop being valid after 30 September 2029. See what changed in ISO 9001:2026 and plan your transition in the UAE or KSA.',
  crumb: 'ISO 9001:2026 transition',
  eyebrow: 'ISO 9001:2015 → ISO 9001:2026',
  h1: 'Move your ISO 9001 certificate to the 2026 edition',
  lead: 'ISO 9001:2026 was published on 16 September 2026. If you are certified to the 2015 edition, you have until 30 September 2029 to complete the transition. A gap assessment shows what needs to change, and what doesn’t.',
  pointsTitle: 'This is for you if',
  points: [
    'You hold an ISO 9001:2015 certificate and want to plan the move around an audit you already have scheduled',
    'You are partway through a first ISO 9001 project and need to choose the edition',
    'You run an integrated system with ISO 14001 or ISO 45001',
  ],
  form: { heading: 'Plan your ISO 9001:2026 transition', sub: 'If you know it, add your next audit date in the message.', standards: ['ISO 9001'] },
  sections: [
    {
      h: 'The dates that matter',
      table: {
        head: ['Date', 'What happens'],
        rows: [
          ['16 September 2026', 'ISO 9001:2026 published'],
          ['30 September 2027', 'Accreditation bodies due to complete their transition decisions for certification bodies'],
          ['31 March 2028', 'From this date, new and initial accredited certificates may only be issued to the 2026 edition'],
          ['30 September 2029', 'Deadline for organisations certified to the 2015 edition to complete their transition'],
        ],
      },
      note: 'Source: ISO/TC 176, the ISO committee responsible for ISO 9001. Your certification body may set earlier cut-off dates for booking a transition audit, so ask for its own schedule.',
    },
    {
      h: 'What changed',
      p: ['The changes are moderate, and smaller than the move to the 2015 edition. A working 2015 system should need targeted updates, not a rebuild.'],
      table: {
        head: ['Area', 'What is different'],
        rows: [
          ['Leadership (5.1.1)', 'Top management is expected to promote quality culture and ethical behaviour, which also appears under awareness (7.3) and the work environment (7.1.4)'],
          ['Risks and opportunities (6.1)', 'Risks and opportunities are separated more clearly, in new subclauses'],
          ['Managing changes (6.3)', 'Stronger requirements for planning changes to the quality system'],
          ['Improvement (10.1)', 'Continual improvement requirements are brought together in one clause'],
          ['Climate change (4.1, 4.2)', 'The 2024 climate amendment is now part of the main text'],
          ['Annex A', 'Much fuller guidance on what the requirements mean'],
        ],
      },
    },
    {
      h: 'A sensible way to transition',
      list: [
        'Ask your certification body when it will offer 2026 audits and whether yours can be combined with a surveillance or recertification visit.',
        'Compare your current system with the new edition, clause by clause.',
        'Update policy, risk and opportunity records, change planning and awareness material.',
        'Brief leadership and retrain internal auditors on the new edition.',
        'Run an internal audit and management review against the 2026 edition before the transition audit.',
      ],
    },
    {
      h: 'Starting ISO 9001 for the first time?',
      p: ['Build to the 2026 edition unless a customer or tender specifically needs the 2015 one. Otherwise you will face a transition soon after your first certificate. Check that your chosen certification body is ready to audit the new edition in time for your deadline.'],
    },
  ],
  checklist: {
    title: 'ISO 9001:2026 transition checklist',
    intro: 'A quick first pass for certificate holders. Any “no” belongs in your transition plan.',
    items: [
      'We know our certificate’s expiry date and our next audit date.',
      'Our certification body has told us how and when it will handle transition audits.',
      'Leadership can explain how it promotes quality culture and ethical behaviour.',
      'We record and act on opportunities separately from risks.',
      'Changes to the quality system are planned, communicated and reviewed.',
      'We have considered whether climate change is relevant to our system.',
      'Our internal auditors have been trained on the 2026 edition.',
      'We know which customers or tenders refer to ISO 9001:2015 by name.',
    ],
  },
  related: [
    { href: '/iso/iso-9001/', t: 'ISO 9001', d: 'Quality management, from first gap assessment to audit.' },
    { href: '/iso/iso-14001/', t: 'ISO 14001', d: 'Also revised in 2026. Plan both together if you hold both.' },
    { href: '/resources/internal-vs-lead-auditor/', t: 'Internal or lead auditor?', d: 'Which training your team needs.' },
  ],
  faqTitle: 'ISO 9001:2026 questions',
  faqs: [
    { q: 'Is our ISO 9001:2015 certificate still valid?', a: 'Yes, during the transition period, provided you keep up your normal audits. ISO 9001:2015 certificates stop being valid after 30 September 2029.' },
    { q: 'Do we need a separate transition audit?', a: 'Not always. The transition can take place during a scheduled surveillance or recertification audit, or through a separate audit. Your certification body will confirm the options and any extra audit time.' },
    { q: 'Do we have to rewrite our quality manual?', a: 'Probably not. The changes are moderate. A gap assessment identifies which documents and practices need updating, so you don’t change what already works.' },
    { q: 'Will tenders ask for the 2026 edition straight away?', a: 'It depends on the buyer. Tender wording often lags behind a new edition. If a tender names a specific edition, ask the buyer whether a certificate to the other one is accepted.' },
  ],
  cta: { title: 'Still certified to ISO 9001:2015?', text: 'Tell us your next audit date and we’ll talk through how the transition could fit around it.', href: '/enquire/?route=iso-consulting&standard=ISO%209001', label: 'Plan my transition' },
};

export const soc2Page: LeadPageData = {
  title: 'ISO 27001 vs SOC 2: Which Do You Need? | UAE & KSA',
  description: 'ISO 27001 or SOC 2? Compare who asks for each, who issues it and how to choose, for SaaS and technology companies in the UAE and Saudi Arabia.',
  crumb: 'ISO 27001 vs SOC 2',
  eyebrow: 'Guide for SaaS and technology companies',
  h1: 'ISO 27001 vs SOC 2: which do you need?',
  lead: 'Let your customers decide. Buyers in the Gulf, Europe and Asia usually ask for ISO 27001. US buyers often ask for SOC 2. If you sell to both, build one set of controls and use it for both.',
  pointsTitle: 'The short answer',
  points: [
    'Selling mainly in the UAE, Saudi Arabia or Europe: start with ISO 27001',
    'A US customer has asked for a SOC 2 report: prepare for SOC 2',
    'Selling in both markets: plan them together and share the evidence',
  ],
  form: { heading: 'Work out which one you need', sub: 'Tell us who is asking and what they asked for.', standards: ['ISO/IEC 27001', 'SOC 2 readiness'] },
  sections: [
    {
      h: 'Side by side',
      table: {
        head: ['', 'ISO/IEC 27001', 'SOC 2'],
        rows: [
          ['What it is', 'An international standard for an information security management system', 'A US attestation report on a service provider’s controls'],
          ['What you receive', 'A certificate', 'A detailed report with the auditor’s opinion. It is not a certificate'],
          ['Who issues it', 'A certification body, ideally one accredited for ISO 27001', 'An independent licensed CPA firm'],
          ['What it covers', 'Your risk-based management system and the controls you select', 'Security, plus availability, processing integrity, confidentiality or privacy where relevant'],
          ['Period', 'Usually a three-year cycle with surveillance audits', 'Type 1: a point in time. Type 2: how controls worked over a period of months'],
          ['Sharing it', 'The certificate can be shown publicly', 'Restricted to intended readers, usually under a confidentiality agreement'],
        ],
      },
    },
    {
      h: 'SOC 2 Type 1 or Type 2?',
      p: [
        'Type 1 looks at whether controls are suitably designed on a given date. Type 2 also tests whether they worked over a period, so it carries more weight with buyers. Some companies begin with Type 1 while evidence for Type 2 builds up. Ask your customer which one they will accept before you start.',
      ],
    },
    {
      h: 'How much work can you reuse?',
      p: ['A good deal. The two overlap in most day-to-day security practices, so these can serve both:'],
      list: ['Risk assessment and security policies', 'Access control, joiners and leavers', 'Change management and vulnerability management', 'Supplier reviews', 'Incident response, backup and recovery', 'Staff awareness training'],
      note: 'What does not carry over: ISO 27001 needs a working management system with internal audit and management review. SOC 2 needs a system description and, for Type 2, evidence covering the whole review period.',
    },
    {
      h: 'Where we fit in',
      p: ['We help you prepare: scoping, gap assessment, policies, control design and evidence. We do not issue ISO certificates or SOC 2 reports. A certification body or a CPA firm does that separately, which keeps the result impartial.'],
    },
  ],
  checklist: {
    title: 'Questions to ask before you choose',
    intro: 'Ten minutes with your sales team on these can save you preparing for the wrong one.',
    items: [
      'Which customers or prospects have asked, and what exact words did they use?',
      'Is it a condition of signing, or one line in a questionnaire?',
      'Would they accept the other one instead?',
      'For SOC 2: do they need Type 1 or Type 2, and which categories?',
      'By what date do they need it, and will a plan or progress letter do for now?',
      'Which product, team and locations need to be in scope?',
      'Which markets are you selling into over the next two years?',
    ],
  },
  related: [
    { href: '/iso/iso-27001/', t: 'ISO/IEC 27001', d: 'What it involves in the UAE and Saudi Arabia.' },
    { href: '/iso/cloud-security/', t: 'ISO 27001, 27017 and 27018 for cloud', d: 'For SaaS, cloud and hosting providers.' },
    { href: '/iso/iso-27701/', t: 'ISO/IEC 27701', d: 'When buyers ask about personal data.' },
  ],
  faqTitle: 'ISO 27001 and SOC 2 questions',
  faqs: [
    { q: 'Is SOC 2 a certification?', a: 'No. SOC 2 results in an attestation report containing a CPA firm’s opinion. People often say “SOC 2 certified”, but there is no SOC 2 certificate.' },
    { q: 'Will a US customer accept ISO 27001 instead of SOC 2?', a: 'Some will, some won’t. Ask before you start. Offering your ISO 27001 certificate with the Statement of Applicability sometimes answers the question.' },
    { q: 'Can you issue our SOC 2 report?', a: 'No. Only an independent licensed CPA firm can issue it. We can help with readiness: scope, gaps, controls and evidence.' },
    { q: 'Can we do both at once?', a: 'Yes, with one shared set of controls. The two audits remain separate, and it usually helps to finish the one a customer is waiting for first.' },
  ],
  cta: { title: 'Not sure what your customer is asking for?', text: 'Send us the wording from the questionnaire or contract and we’ll help you interpret it.', href: '/enquire/?route=iso-consulting&standard=ISO%2FIEC%2027001', label: 'Ask us' },
};
