import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CompanyProductEntity } from './company-product.entity';

@Entity({ name: 'companies' })
export class CompanyEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 150 })
  name!: string;

  @Column({ type: 'text' })
  bio!: string;

  @OneToMany(() => CompanyProductEntity, (product) => product.company)
  products!: CompanyProductEntity[];
}
