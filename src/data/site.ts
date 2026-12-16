export const site = {
  owner: '[Your full professional name]',
  shortName: '[Your name]',
  role: '[Your primary role / professional identity]',
  location: '[City, country or remote availability]',
  availability: '[Current availability / collaboration status]',
  email: '[Professional email address]',
  intro:
    '[A concise statement about the systems you build, the problems you care about, and the kind of engineering work you want to do next.]',
  bio:
    '[A grounded professional biography covering your career path, domains, working style, and current direction. Add only details you are comfortable publishing.]',
  currentFocus: [
    '[Primary technical focus]',
    '[Domain or industry focus]',
    '[Capability you are currently developing]'
  ],
  principles: [
    {
      number: '01',
      title: '[Engineering principle]',
      text: '[Explain how this principle changes a real design, delivery, or verification decision.]'
    },
    {
      number: '02',
      title: '[Engineering principle]',
      text: '[Explain a trade-off you make intentionally and the situations where it may not apply.]'
    },
    {
      number: '03',
      title: '[Engineering principle]',
      text: '[Explain how you treat evidence, testing, failure, or operational constraints.]'
    }
  ],
  socials: [
    { label: 'GitHub', value: '[GitHub profile URL]', href: '#' },
    { label: 'LinkedIn', value: '[LinkedIn profile URL]', href: '#' },
    { label: 'Email', value: '[Professional email]', href: '#' }
  ]
} as const;

export const proofStrip = [
  { label: 'Projects', value: '[00+]' },
  { label: 'Domains', value: '[00]' },
  { label: 'Years building', value: '[00]' },
  { label: 'Current focus', value: '[Add focus]' }
] as const;
