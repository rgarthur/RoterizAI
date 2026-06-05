import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserSocialNetworkEntity } from './user-social-network.entity';

@Entity({ name: 'users' })
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 150 })
  name!: string;

  @Column({ type: 'varchar', length: 30 })
  document!: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  cellphone!: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  phone!: string | null;

  @OneToMany(
    () => UserSocialNetworkEntity,
    (socialNetwork) => socialNetwork.user,
  )
  socialNetworks!: UserSocialNetworkEntity[];
}
