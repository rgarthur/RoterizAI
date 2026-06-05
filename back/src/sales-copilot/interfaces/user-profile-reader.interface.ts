import { UserProfile } from './user-profile.interface';

export interface UserProfileReader {
  findById(userId: string): Promise<UserProfile | null>;
}
