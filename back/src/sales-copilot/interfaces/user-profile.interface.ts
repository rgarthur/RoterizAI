import { SocialNetwork } from '../constants/social-network.constant';

export interface UserProfile {
  id: string;
  name: string;
  document: string;
  cellphone: string;
  phone: string;
  socialNetworks: SocialNetwork[];
}
