import * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../models";
import { type PrismaClient } from "./class";
export type * from '../models';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
/**
 * Prisma Errors
 */
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
/**
 * Re-export of sql-template-tag
 */
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
/**
 * Decimal.js
 */
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
/**
 * Metrics
 */
export type Metrics = runtime.Metrics;
export type Metric<T> = runtime.Metric<T>;
export type MetricHistogram = runtime.MetricHistogram;
export type MetricHistogramBucket = runtime.MetricHistogramBucket;
/**
* Extensions
*/
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
/**
 * Prisma Client JS version: 6.19.2
 * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
 */
export declare const prismaVersion: PrismaVersion;
/**
 * Utility Types
 */
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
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
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
/**
 * From T, pick a set of properties whose keys are in the union K
 */
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
/**
 * Subset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
 */
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
/**
 * SelectSubset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
 * Additionally, it validates, if both select and include are present. If the case, it errors.
 */
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
/**
 * Subset + Intersection
 * @desc From `T` pick properties that exist in `U` and intersect `K`
 */
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
/**
 * XOR is needed to have a real mutually exclusive union type
 * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
 */
export type XOR<T, U> = T extends object ? U extends object ? (Without<T, U> & U) | (Without<U, T> & T) : U : T;
/**
 * Is T a Record?
 */
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
/**
 * If it's T[], return T
 */
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
/**
 * From ts-toolbelt
 */
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
/** Helper Types for "Merge" **/
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
/** End Helper Types for "Merge" **/
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
/**
 * Convert tuple to union
 */
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
/**
 * Like `Pick`, but additionally can also accept an array of keys
 */
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
/**
 * Exclude all keys with underscores
 */
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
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
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "usuario" | "porte" | "tipoAnimal" | "cadastroAnimal" | "imagem" | "adotante" | "niveisAcesso" | "rotina" | "ong" | "eFMigrationsHistory";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Usuario: {
            payload: Prisma.$UsuarioPayload<ExtArgs>;
            fields: Prisma.UsuarioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UsuarioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UsuarioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                findFirst: {
                    args: Prisma.UsuarioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UsuarioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                findMany: {
                    args: Prisma.UsuarioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>[];
                };
                create: {
                    args: Prisma.UsuarioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                createMany: {
                    args: Prisma.UsuarioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.UsuarioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>[];
                };
                delete: {
                    args: Prisma.UsuarioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                update: {
                    args: Prisma.UsuarioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                deleteMany: {
                    args: Prisma.UsuarioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UsuarioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.UsuarioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>[];
                };
                upsert: {
                    args: Prisma.UsuarioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>;
                };
                aggregate: {
                    args: Prisma.UsuarioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUsuario>;
                };
                groupBy: {
                    args: Prisma.UsuarioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsuarioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UsuarioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsuarioCountAggregateOutputType> | number;
                };
            };
        };
        Porte: {
            payload: Prisma.$PortePayload<ExtArgs>;
            fields: Prisma.PorteFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PorteFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PorteFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload>;
                };
                findFirst: {
                    args: Prisma.PorteFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PorteFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload>;
                };
                findMany: {
                    args: Prisma.PorteFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload>[];
                };
                create: {
                    args: Prisma.PorteCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload>;
                };
                createMany: {
                    args: Prisma.PorteCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PorteCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload>[];
                };
                delete: {
                    args: Prisma.PorteDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload>;
                };
                update: {
                    args: Prisma.PorteUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload>;
                };
                deleteMany: {
                    args: Prisma.PorteDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PorteUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PorteUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload>[];
                };
                upsert: {
                    args: Prisma.PorteUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PortePayload>;
                };
                aggregate: {
                    args: Prisma.PorteAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePorte>;
                };
                groupBy: {
                    args: Prisma.PorteGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PorteGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PorteCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PorteCountAggregateOutputType> | number;
                };
            };
        };
        TipoAnimal: {
            payload: Prisma.$TipoAnimalPayload<ExtArgs>;
            fields: Prisma.TipoAnimalFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TipoAnimalFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TipoAnimalFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload>;
                };
                findFirst: {
                    args: Prisma.TipoAnimalFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TipoAnimalFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload>;
                };
                findMany: {
                    args: Prisma.TipoAnimalFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload>[];
                };
                create: {
                    args: Prisma.TipoAnimalCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload>;
                };
                createMany: {
                    args: Prisma.TipoAnimalCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TipoAnimalCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload>[];
                };
                delete: {
                    args: Prisma.TipoAnimalDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload>;
                };
                update: {
                    args: Prisma.TipoAnimalUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload>;
                };
                deleteMany: {
                    args: Prisma.TipoAnimalDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TipoAnimalUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TipoAnimalUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload>[];
                };
                upsert: {
                    args: Prisma.TipoAnimalUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TipoAnimalPayload>;
                };
                aggregate: {
                    args: Prisma.TipoAnimalAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTipoAnimal>;
                };
                groupBy: {
                    args: Prisma.TipoAnimalGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TipoAnimalGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TipoAnimalCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TipoAnimalCountAggregateOutputType> | number;
                };
            };
        };
        CadastroAnimal: {
            payload: Prisma.$CadastroAnimalPayload<ExtArgs>;
            fields: Prisma.CadastroAnimalFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CadastroAnimalFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CadastroAnimalFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload>;
                };
                findFirst: {
                    args: Prisma.CadastroAnimalFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CadastroAnimalFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload>;
                };
                findMany: {
                    args: Prisma.CadastroAnimalFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload>[];
                };
                create: {
                    args: Prisma.CadastroAnimalCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload>;
                };
                createMany: {
                    args: Prisma.CadastroAnimalCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.CadastroAnimalCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload>[];
                };
                delete: {
                    args: Prisma.CadastroAnimalDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload>;
                };
                update: {
                    args: Prisma.CadastroAnimalUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload>;
                };
                deleteMany: {
                    args: Prisma.CadastroAnimalDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CadastroAnimalUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.CadastroAnimalUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload>[];
                };
                upsert: {
                    args: Prisma.CadastroAnimalUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CadastroAnimalPayload>;
                };
                aggregate: {
                    args: Prisma.CadastroAnimalAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCadastroAnimal>;
                };
                groupBy: {
                    args: Prisma.CadastroAnimalGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CadastroAnimalGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CadastroAnimalCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CadastroAnimalCountAggregateOutputType> | number;
                };
            };
        };
        Imagem: {
            payload: Prisma.$ImagemPayload<ExtArgs>;
            fields: Prisma.ImagemFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ImagemFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ImagemFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload>;
                };
                findFirst: {
                    args: Prisma.ImagemFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ImagemFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload>;
                };
                findMany: {
                    args: Prisma.ImagemFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload>[];
                };
                create: {
                    args: Prisma.ImagemCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload>;
                };
                createMany: {
                    args: Prisma.ImagemCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ImagemCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload>[];
                };
                delete: {
                    args: Prisma.ImagemDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload>;
                };
                update: {
                    args: Prisma.ImagemUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload>;
                };
                deleteMany: {
                    args: Prisma.ImagemDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ImagemUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ImagemUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload>[];
                };
                upsert: {
                    args: Prisma.ImagemUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImagemPayload>;
                };
                aggregate: {
                    args: Prisma.ImagemAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateImagem>;
                };
                groupBy: {
                    args: Prisma.ImagemGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ImagemGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ImagemCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ImagemCountAggregateOutputType> | number;
                };
            };
        };
        Adotante: {
            payload: Prisma.$AdotantePayload<ExtArgs>;
            fields: Prisma.AdotanteFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AdotanteFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AdotanteFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>;
                };
                findFirst: {
                    args: Prisma.AdotanteFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AdotanteFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>;
                };
                findMany: {
                    args: Prisma.AdotanteFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>[];
                };
                create: {
                    args: Prisma.AdotanteCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>;
                };
                createMany: {
                    args: Prisma.AdotanteCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AdotanteCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>[];
                };
                delete: {
                    args: Prisma.AdotanteDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>;
                };
                update: {
                    args: Prisma.AdotanteUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>;
                };
                deleteMany: {
                    args: Prisma.AdotanteDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AdotanteUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AdotanteUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>[];
                };
                upsert: {
                    args: Prisma.AdotanteUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>;
                };
                aggregate: {
                    args: Prisma.AdotanteAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAdotante>;
                };
                groupBy: {
                    args: Prisma.AdotanteGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AdotanteGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AdotanteCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AdotanteCountAggregateOutputType> | number;
                };
            };
        };
        NiveisAcesso: {
            payload: Prisma.$NiveisAcessoPayload<ExtArgs>;
            fields: Prisma.NiveisAcessoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.NiveisAcessoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.NiveisAcessoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload>;
                };
                findFirst: {
                    args: Prisma.NiveisAcessoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.NiveisAcessoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload>;
                };
                findMany: {
                    args: Prisma.NiveisAcessoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload>[];
                };
                create: {
                    args: Prisma.NiveisAcessoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload>;
                };
                createMany: {
                    args: Prisma.NiveisAcessoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.NiveisAcessoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload>[];
                };
                delete: {
                    args: Prisma.NiveisAcessoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload>;
                };
                update: {
                    args: Prisma.NiveisAcessoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload>;
                };
                deleteMany: {
                    args: Prisma.NiveisAcessoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.NiveisAcessoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.NiveisAcessoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload>[];
                };
                upsert: {
                    args: Prisma.NiveisAcessoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NiveisAcessoPayload>;
                };
                aggregate: {
                    args: Prisma.NiveisAcessoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateNiveisAcesso>;
                };
                groupBy: {
                    args: Prisma.NiveisAcessoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NiveisAcessoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.NiveisAcessoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NiveisAcessoCountAggregateOutputType> | number;
                };
            };
        };
        Rotina: {
            payload: Prisma.$RotinaPayload<ExtArgs>;
            fields: Prisma.RotinaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RotinaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RotinaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload>;
                };
                findFirst: {
                    args: Prisma.RotinaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RotinaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload>;
                };
                findMany: {
                    args: Prisma.RotinaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload>[];
                };
                create: {
                    args: Prisma.RotinaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload>;
                };
                createMany: {
                    args: Prisma.RotinaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RotinaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload>[];
                };
                delete: {
                    args: Prisma.RotinaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload>;
                };
                update: {
                    args: Prisma.RotinaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload>;
                };
                deleteMany: {
                    args: Prisma.RotinaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RotinaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RotinaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload>[];
                };
                upsert: {
                    args: Prisma.RotinaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RotinaPayload>;
                };
                aggregate: {
                    args: Prisma.RotinaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRotina>;
                };
                groupBy: {
                    args: Prisma.RotinaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RotinaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RotinaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RotinaCountAggregateOutputType> | number;
                };
            };
        };
        Ong: {
            payload: Prisma.$OngPayload<ExtArgs>;
            fields: Prisma.OngFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.OngFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.OngFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload>;
                };
                findFirst: {
                    args: Prisma.OngFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.OngFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload>;
                };
                findMany: {
                    args: Prisma.OngFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload>[];
                };
                create: {
                    args: Prisma.OngCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload>;
                };
                createMany: {
                    args: Prisma.OngCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.OngCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload>[];
                };
                delete: {
                    args: Prisma.OngDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload>;
                };
                update: {
                    args: Prisma.OngUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload>;
                };
                deleteMany: {
                    args: Prisma.OngDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.OngUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.OngUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload>[];
                };
                upsert: {
                    args: Prisma.OngUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OngPayload>;
                };
                aggregate: {
                    args: Prisma.OngAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateOng>;
                };
                groupBy: {
                    args: Prisma.OngGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OngGroupByOutputType>[];
                };
                count: {
                    args: Prisma.OngCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OngCountAggregateOutputType> | number;
                };
            };
        };
        EFMigrationsHistory: {
            payload: Prisma.$EFMigrationsHistoryPayload<ExtArgs>;
            fields: Prisma.EFMigrationsHistoryFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EFMigrationsHistoryFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EFMigrationsHistoryFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload>;
                };
                findFirst: {
                    args: Prisma.EFMigrationsHistoryFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EFMigrationsHistoryFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload>;
                };
                findMany: {
                    args: Prisma.EFMigrationsHistoryFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload>[];
                };
                create: {
                    args: Prisma.EFMigrationsHistoryCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload>;
                };
                createMany: {
                    args: Prisma.EFMigrationsHistoryCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EFMigrationsHistoryCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload>[];
                };
                delete: {
                    args: Prisma.EFMigrationsHistoryDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload>;
                };
                update: {
                    args: Prisma.EFMigrationsHistoryUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload>;
                };
                deleteMany: {
                    args: Prisma.EFMigrationsHistoryDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EFMigrationsHistoryUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EFMigrationsHistoryUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload>[];
                };
                upsert: {
                    args: Prisma.EFMigrationsHistoryUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EFMigrationsHistoryPayload>;
                };
                aggregate: {
                    args: Prisma.EFMigrationsHistoryAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEFMigrationsHistory>;
                };
                groupBy: {
                    args: Prisma.EFMigrationsHistoryGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EFMigrationsHistoryGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EFMigrationsHistoryCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EFMigrationsHistoryCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
/**
 * Enums
 */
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
/**
 * Field references
 */
/**
 * Reference to a field of type 'Int'
 */
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
/**
 * Reference to a field of type 'Int[]'
 */
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
/**
 * Reference to a field of type 'String'
 */
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
/**
 * Reference to a field of type 'String[]'
 */
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
/**
 * Reference to a field of type 'DateTime'
 */
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
/**
 * Reference to a field of type 'DateTime[]'
 */
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
/**
 * Reference to a field of type 'Float'
 */
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
/**
 * Reference to a field of type 'Float[]'
 */
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
/**
 * Batch Payload for updateMany & deleteMany & createMany
 */
export type BatchPayload = {
    count: number;
};
export type Datasource = {
    url?: string;
};
export type Datasources = {
    db?: Datasource;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources;
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string;
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat;
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     *
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     *
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     *
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[];
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null;
    /**
     * Global configuration for omitting model fields by default.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: GlobalOmitConfig;
}
export type GlobalOmitConfig = {
    usuario?: Prisma.UsuarioOmit;
    porte?: Prisma.PorteOmit;
    tipoAnimal?: Prisma.TipoAnimalOmit;
    cadastroAnimal?: Prisma.CadastroAnimalOmit;
    imagem?: Prisma.ImagemOmit;
    adotante?: Prisma.AdotanteOmit;
    niveisAcesso?: Prisma.NiveisAcessoOmit;
    rotina?: Prisma.RotinaOmit;
    ong?: Prisma.OngOmit;
    eFMigrationsHistory?: Prisma.EFMigrationsHistoryOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
/**
 * `PrismaClient` proxy available in interactive transactions.
 */
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
//# sourceMappingURL=prismaNamespace.d.ts.map