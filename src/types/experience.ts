export type ExperienceFilter =
  | 'all'
  | 'beginners'
  | 'certified'
  | 'snorkeling'
  | 'courses';

export type ExperienceCategory = Exclude<ExperienceFilter, 'all'>;

export type BadgeVariant = 'orange' | 'blue' | 'green' | 'teal' | 'grey' | 'red';

/** Icon shown in front of a card detail line. Pictures are mapped in components/common/Icons.tsx. */
export type ExperienceMetaIcon =
  | 'duration'
  | 'schedule'
  | 'boat'
  | 'group'
  | 'depth'
  | 'certification'
  | 'safety'
  | 'bottom-time';

export interface ExperienceMeta {
  icon: ExperienceMetaIcon;
  label: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  categories: ExperienceCategory[];
  badge: {
    label: string;
    variant: BadgeVariant;
    /** Adds a star in front of the label (e.g. "Most Popular"). */
    starred?: boolean;
  };
  image: string;
  imageAlt: string;
  meta: ExperienceMeta[];
  perks: string[];
  /** Tip shown under the perks with a lightbulb icon. */
  note?: string;
  priceEur: number;
  trekksoftItemId: string;
}
