import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SocialNetwork } from '../../sales-copilot/constants/social-network.constant';
import { UserEntity } from './user.entity';

@Entity({ name: 'user_social_networks' })
export class UserSocialNetworkEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId!: string;

  @Column({ type: 'varchar', length: 30 })
  network!: SocialNetwork;

  @ManyToOne(() => UserEntity, (user) => user.socialNetworks, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user!: UserEntity;
}
