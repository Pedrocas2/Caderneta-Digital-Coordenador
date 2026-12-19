#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/dde49b9bbcd9941a72d2dafaaaef1f2f2aac97926a51f2614521d5d17a704b65/contract';
import endContract from '../../snapshots/dde49b9bbcd9941a72d2dafaaaef1f2f2aac97926a51f2614521d5d17a704b65/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'aluno',
        columns: [
          col('actualizado_em', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('criado_em', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('estado', 'text', {
            notNull: true,
            default: lit('ACTIVO'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('nome_completo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('numero_processo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('turma_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('aluno_estado_check_a4def358', sql`"estado" IN ('ACTIVO', 'INACTIVO')`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'medida',
        columns: [
          col('actualizado_em', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('aluno_id', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('criado_em', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('data_aplicacao', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('descricao', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('estado', 'text', {
            notNull: true,
            default: lit('PENDENTE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('ocorrencia_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('tipo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('utilizador_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'medida_estado_check_7e1b9463',
            sql`"estado" IN ('PENDENTE', 'EM_CUMPRIMENTO', 'CUMPRIDA')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ocorrencia',
        columns: [
          col('actualizado_em', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('categoria', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('criado_em', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('data_hora', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('descricao', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('estado', 'text', {
            notNull: true,
            default: lit('ABERTA'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('local', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('titulo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('utilizador_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ocorrencia_estado_check_b4d396e3',
            sql`"estado" IN ('ABERTA', 'EM_ACOMPANHAMENTO', 'RESOLVIDA')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ocorrencia_aluno',
        columns: [
          col('aluno_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('observacao', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('ocorrencia_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'turma',
        columns: [
          col('activa', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('actualizado_em', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('ano_lectivo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('classe', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('criado_em', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('curso', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('designacao', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('turno', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'turma_turno_check_12b726a6',
            sql`"turno" IN ('MANHA', 'TARDE', 'NOITE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'utilizador',
        columns: [
          col('activo', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('actualizado_em', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('criado_em', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('nome', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('palavra_passe_hash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('perfil', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'utilizador_perfil_check_150b899e',
            sql`"perfil" IN ('ADMINISTRADOR', 'COORDENADOR_DE_TURNO', 'DIRECCAO')`,
          ),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'aluno',
        constraint: 'aluno_numero_processo_key',
        columns: ['numero_processo'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'ocorrencia_aluno',
        constraint: 'ocorrencia_aluno_ocorrencia_id_aluno_id_key',
        columns: ['ocorrencia_id', 'aluno_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'utilizador',
        constraint: 'utilizador_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'aluno',
        index: 'aluno_turma_id_idx_10ed794f',
        columns: ['turma_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'medida',
        index: 'medida_aluno_id_idx_69a6b26d',
        columns: ['aluno_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'medida',
        index: 'medida_ocorrencia_id_idx_00a68817',
        columns: ['ocorrencia_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'medida',
        index: 'medida_utilizador_id_idx_843836ba',
        columns: ['utilizador_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ocorrencia',
        index: 'ocorrencia_utilizador_id_idx_843836ba',
        columns: ['utilizador_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ocorrencia_aluno',
        index: 'ocorrencia_aluno_aluno_id_idx_69a6b26d',
        columns: ['aluno_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ocorrencia_aluno',
        index: 'ocorrencia_aluno_ocorrencia_id_idx_00a68817',
        columns: ['ocorrencia_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'aluno',
        foreignKey: {
          name: 'aluno_turma_id_fkey',
          columns: ['turma_id'],
          references: { schema: 'public', table: 'turma', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'medida',
        foreignKey: {
          name: 'medida_aluno_id_fkey',
          columns: ['aluno_id'],
          references: { schema: 'public', table: 'aluno', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'medida',
        foreignKey: {
          name: 'medida_ocorrencia_id_fkey',
          columns: ['ocorrencia_id'],
          references: { schema: 'public', table: 'ocorrencia', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'medida',
        foreignKey: {
          name: 'medida_utilizador_id_fkey',
          columns: ['utilizador_id'],
          references: { schema: 'public', table: 'utilizador', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ocorrencia',
        foreignKey: {
          name: 'ocorrencia_utilizador_id_fkey',
          columns: ['utilizador_id'],
          references: { schema: 'public', table: 'utilizador', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ocorrencia_aluno',
        foreignKey: {
          name: 'ocorrencia_aluno_aluno_id_fkey',
          columns: ['aluno_id'],
          references: { schema: 'public', table: 'aluno', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ocorrencia_aluno',
        foreignKey: {
          name: 'ocorrencia_aluno_ocorrencia_id_fkey',
          columns: ['ocorrencia_id'],
          references: { schema: 'public', table: 'ocorrencia', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
