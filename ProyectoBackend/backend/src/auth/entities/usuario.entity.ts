
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  usuario: string;

  @Column({ length: 255 })
  password_hash: string;

  @Column({ length: 20, default: 'usuario' })
  rol: string;

  @Column({ type: 'tinyint', default: 1 })
  estado: number;

  @Column({ length: 100, nullable: true })
  correo: string;

  intentos_fallidos: number;

  @Column({ type: 'datetime', nullable: true })
  bloqueado_hasta: Date | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  token_recuperacion: string | null;

  @Column({ type: 'datetime', nullable: true })
  token_recuperacion_expira: Date | null;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_creacion: Date;
}
