export interface SocialLink {
  key: 'github' | 'linkedin' | 'mail'
  label: string
  handle: string
  href: string
}

export const contactEmail = 'aditya@aurelis-digital.com'

export const socials: SocialLink[] = [
  {
    key: 'github',
    label: 'GitHub',
    handle: '@Aditya-Kale018',
    href: 'https://github.com/Aditya-Kale018',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/aditya-kale-6aa978314',
    href: 'https://www.linkedin.com/in/aditya-kale-6aa978314',
  },
  {
    key: 'mail',
    label: 'Email',
    handle: contactEmail,
    href: `mailto:${contactEmail}`,
  },
]
