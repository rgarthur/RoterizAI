export const SOCIAL_NETWORKS = [
  'tiktok',
  'instagram',
  'facebook',
  'youtube',
  'x_twitter',
  'pinterest',
  'kwai',
  'linkedin',
] as const;

export type SocialNetwork = (typeof SOCIAL_NETWORKS)[number];
