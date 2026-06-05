import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../entities/user.entity';
import { UserProfile } from '../../sales-copilot/interfaces/user-profile.interface';
import { UserProfileReader } from '../../sales-copilot/interfaces/user-profile-reader.interface';

@Injectable()
export class TypeOrmUserProfileReader implements UserProfileReader {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async findById(userId: string): Promise<UserProfile | null> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: {
        socialNetworks: true,
      },
    });

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      name: user.name,
      document: user.document,
      cellphone: user.cellphone ?? '',
      phone: user.phone ?? '',
      socialNetworks: user.socialNetworks.map(({ network }) => network),
    };
  }
}
