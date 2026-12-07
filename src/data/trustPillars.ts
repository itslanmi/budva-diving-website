export type TrustPillarIcon =
  | 'heritage'
  | 'padi'
  | 'dan'
  | 'eco'
  | 'groups'
  | 'boat';

export interface TrustPillar {
  id: string;
  icon: TrustPillarIcon;
  title: string;
  description: string;
}

export const trustPillars: TrustPillar[] = [
  {
    id: 'est-1994',
    icon: 'heritage',
    title: 'Est. 1994 (30+ Years Experience)',
    description:
      'As Budva’s longest-running dive center, we know every hidden reef, cave, and wreck in the area.',
  },
  {
    id: 'padi-5-star',
    icon: 'padi',
    title: 'PADI 5-Star Dive Center',
    description:
      'Recognized for the highest standards in diver education, safety, and operational excellence.',
  },
  {
    id: 'dan-insured',
    icon: 'dan',
    title: 'DAN Insured & Covered',
    description:
      'Your safety is our priority. We operate with full Divers Alert Network (DAN) coverage for complete peace of mind.',
  },
  {
    id: 'eco-friendly',
    icon: 'eco',
    title: 'Eco-Friendly Practices',
    description:
      'Committed to protecting the Adriatic. We practice zero-impact diving and strictly respect marine life.',
  },
  {
    id: 'small-groups',
    icon: 'groups',
    title: 'Small Groups & 1-on-1 Focus',
    description:
      'No crowded boats. We guarantee small groups for certified divers and 1-on-1 guidance for beginners.',
  },
  {
    id: 'custom-boat',
    icon: 'boat',
    title: 'Premium Gear & Dive Boats',
    description:
      'Dive comfortably with top-tier, regularly serviced equipment and our custom-built dive boats.',
  },
];
