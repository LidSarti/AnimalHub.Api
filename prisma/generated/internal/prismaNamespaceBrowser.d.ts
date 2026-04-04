import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models';
export type * from './prismaNamespace';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
export declare const ModelName: {
    readonly Usuario: "Usuario";
    readonly Porte: "Porte";
    readonly TipoAnimal: "TipoAnimal";
    readonly CadastroAnimal: "CadastroAnimal";
    readonly Imagem: "Imagem";
    readonly Adotante: "Adotante";
    readonly NiveisAcesso: "NiveisAcesso";
    readonly Rotina: "Rotina";
    readonly Ong: "Ong";
    readonly EFMigrationsHistory: "EFMigrationsHistory";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UsuarioScalarFieldEnum: {
    readonly id: "id";
    readonly nivel: "nivel";
    readonly senha: "senha";
    readonly usuario: "usuario";
    readonly email: "email";
};
export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum];
export declare const PorteScalarFieldEnum: {
    readonly id: "id";
    readonly porte: "porte";
};
export type PorteScalarFieldEnum = (typeof PorteScalarFieldEnum)[keyof typeof PorteScalarFieldEnum];
export declare const TipoAnimalScalarFieldEnum: {
    readonly id: "id";
    readonly animal: "animal";
    readonly porte: "porte";
};
export type TipoAnimalScalarFieldEnum = (typeof TipoAnimalScalarFieldEnum)[keyof typeof TipoAnimalScalarFieldEnum];
export declare const CadastroAnimalScalarFieldEnum: {
    readonly id: "id";
    readonly nome: "nome";
    readonly raca: "raca";
    readonly idade: "idade";
    readonly disponivel: "disponivel";
    readonly biografia: "biografia";
    readonly cidade: "cidade";
    readonly estado: "estado";
    readonly tipo_animal: "tipo_animal";
    readonly porte_animal: "porte_animal";
};
export type CadastroAnimalScalarFieldEnum = (typeof CadastroAnimalScalarFieldEnum)[keyof typeof CadastroAnimalScalarFieldEnum];
export declare const ImagemScalarFieldEnum: {
    readonly id: "id";
    readonly animal_id: "animal_id";
    readonly imagem: "imagem";
};
export type ImagemScalarFieldEnum = (typeof ImagemScalarFieldEnum)[keyof typeof ImagemScalarFieldEnum];
export declare const AdotanteScalarFieldEnum: {
    readonly id: "id";
    readonly nome: "nome";
    readonly endereco: "endereco";
    readonly animal_id: "animal_id";
    readonly data_adocao: "data_adocao";
};
export type AdotanteScalarFieldEnum = (typeof AdotanteScalarFieldEnum)[keyof typeof AdotanteScalarFieldEnum];
export declare const NiveisAcessoScalarFieldEnum: {
    readonly id: "id";
    readonly nivel: "nivel";
};
export type NiveisAcessoScalarFieldEnum = (typeof NiveisAcessoScalarFieldEnum)[keyof typeof NiveisAcessoScalarFieldEnum];
export declare const RotinaScalarFieldEnum: {
    readonly id: "id";
    readonly rotina: "rotina";
    readonly nivel_acesso: "nivel_acesso";
    readonly ativo: "ativo";
};
export type RotinaScalarFieldEnum = (typeof RotinaScalarFieldEnum)[keyof typeof RotinaScalarFieldEnum];
export declare const OngScalarFieldEnum: {
    readonly id: "id";
    readonly nome_ong: "nome_ong";
    readonly cidade: "cidade";
    readonly estado: "estado";
    readonly telefone: "telefone";
    readonly facebook: "facebook";
    readonly instagram: "instagram";
    readonly caminho_imagem_logo: "caminho_imagem_logo";
    readonly email: "email";
};
export type OngScalarFieldEnum = (typeof OngScalarFieldEnum)[keyof typeof OngScalarFieldEnum];
export declare const EFMigrationsHistoryScalarFieldEnum: {
    readonly MigrationId: "MigrationId";
    readonly ProductVersion: "ProductVersion";
};
export type EFMigrationsHistoryScalarFieldEnum = (typeof EFMigrationsHistoryScalarFieldEnum)[keyof typeof EFMigrationsHistoryScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map