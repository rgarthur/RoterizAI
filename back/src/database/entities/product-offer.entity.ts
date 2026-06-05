import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CompanyProductEntity } from './company-product.entity';

@Entity({ name: 'product_offers' })
export class ProductOfferEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'product_id', type: 'uuid' })
  productId!: string;

  @Column({ type: 'varchar', length: 180 })
  name!: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  price!: string;

  @Column({
    name: 'commission_percentage',
    type: 'numeric',
    precision: 5,
    scale: 2,
  })
  commissionPercentage!: string;

  @Column({
    name: 'commission_amount',
    type: 'numeric',
    precision: 10,
    scale: 2,
  })
  commissionAmount!: string;

  @ManyToOne(() => CompanyProductEntity, (product) => product.offers, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'product_id' })
  product!: CompanyProductEntity;
}
