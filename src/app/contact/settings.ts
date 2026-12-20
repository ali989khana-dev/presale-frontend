export const inbox = 'metanewsblockchain@gmail.com';
export const topics = [
  'General inquiry',
  'Partnerships',
  'Press & media',
  'Community',
  'Technical support'
] as const;

export const applicationFields = {
  creator: {
    title: 'Creator application',
    prompt: 'What would you like to create?',
    labels: [
      'Primary channel',
      'Portfolio or profile URL',
      'Audience size',
      'Languages'
    ]
  },
  collaborations: {
    title: 'Project proposal',
    prompt: 'What would we build together?',
    labels: [
      'Organization',
      'Organization URL',
      'Project timeline',
      'Type of collaboration'
    ]
  }
} as const;
