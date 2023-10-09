import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    BeforeInsert,
    BeforeUpdate,
    OneToMany,
} from 'typeorm';
import { EntityHelper } from 'src/utils/entity-helper';
import * as bcrypt from 'bcrypt'
import { Store } from 'src/stores/entities/store.entity';

@Entity({ name: 'User' })
export class User extends EntityHelper {
    @PrimaryGeneratedColumn()
    id: string;

    @Column()
    email: string;

    @Column()
    password: string;

    @Column()
    username: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @BeforeInsert()
    @BeforeUpdate()
    async setPassword() {
        if (this.password) {
            const salt = await bcrypt.genSalt();
            console.log(salt.toString());
            this.password = await bcrypt.hash(this.password, salt);
        }
    }

    @OneToMany(() => Store, (store) => store.user)
    stores: Store[]; // Define the One-to-Many relationship
}