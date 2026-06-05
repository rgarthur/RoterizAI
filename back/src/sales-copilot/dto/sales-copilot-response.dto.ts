import { SocialNetwork } from '../constants/social-network.constant';

export type SalesMaterialType =
  | 'short_video_script'
  | 'feed_post'
  | 'carousel_post'
  | 'story_sequence'
  | 'long_video_outline'
  | 'thread'
  | 'professional_post'
  | 'visual_pin'
  | 'community_post';

export interface SalesMaterial {
  type: SalesMaterialType;
  title: string;
  content: string;
  callToAction: string;
}

export interface SocialNetworkSalesMaterials {
  strategy: string;
  materials: SalesMaterial[];
}

export type SalesCopilotResponseDto = Partial<
  Record<SocialNetwork, SocialNetworkSalesMaterials>
>;
