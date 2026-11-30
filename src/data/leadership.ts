export interface LeadershipItem {
  id: string;
  name: string;
  icon: string;
  roles: {
    title: string;
    period: string;
    desc: string;
    active: boolean;
  }[];
  volunteering: {
    title: string;
    items: string[];
  };
}

export const leadershipActivities: LeadershipItem[] = [
  {
    id: 'career-fair',
    name: 'Career Fair — University of Moratuwa',
    icon: 'fa-solid fa-ribbon',
    roles: [
      {
        title: 'Member of the Organizing Committee',
        period: '2026',
        desc: 'Member of the Organizing Committee for the Official Career Fair conducted by University of Moratuwa.',
        active: true
      }
    ],
    volunteering: {
      title: 'EVENT & ROLE',
      items: [
        'Official Career Fair 2026',
        'Organizing Committee',
        'University of Moratuwa'
      ]
    }
  },
  {
    id: 'fit-moments',
    name: 'FIT Moments (Faculty Media Body)',
    icon: 'fa-solid fa-camera-retro',
    roles: [
      {
        title: 'Active Member — FIT Moments (Faculty Media Body)',
        period: '2024 – PRESENT',
        desc: 'Active member of the official Faculty of Information Technology media body (FIT Moments), contributing to university media, photography, and event coverage.',
        active: true
      }
    ],
    volunteering: {
      title: 'AFFILIATIONS & MEDIA',
      items: [
        'FIT Moments (Faculty Media)',
        'University Media Body',
        'Active Student Member'
      ]
    }
  },
  {
    id: 'legal-youth',
    name: 'Legal Youth Community Sri Lanka',
    icon: 'fa-solid fa-scale-balanced',
    roles: [
      {
        title: 'Active Member — Legal Youth Community Sri Lanka',
        period: '2024 – PRESENT',
        desc: 'Active member engaging in youth legal awareness and community forums.',
        active: true
      }
    ],
    volunteering: {
      title: 'ADVOCACY & ENGAGEMENT',
      items: [
        'Youth Legal Awareness',
        'Community Forums',
        'Active Member'
      ]
    }
  }
];

// Featured Projects Data Structure
