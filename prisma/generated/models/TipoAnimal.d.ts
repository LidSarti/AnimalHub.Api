import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model TipoAnimal
 *
 */
export type TipoAnimalModel = runtime.Types.Result.DefaultSelection<Prisma.$TipoAnimalPayload>;
export type AggregateTipoAnimal = {
    _count: TipoAnimalCountAggregateOutputType | null;
    _avg: TipoAnimalAvgAggregateOutputType | null;
    _sum: TipoAnimalSumAggregateOutputType | null;
    _min: TipoAnimalMinAggregateOutputType | null;
    _max: TipoAnimalMaxAggregateOutputType | null;
};
export type TipoAnimalAvgAggregateOutputType = {
    id: number | null;
    porte: number | null;
};
export type TipoAnimalSumAggregateOutputType = {
    id: number | null;
    porte: number | null;
};
export type TipoAnimalMinAggregateOutputType = {
    id: number | null;
    animal: string | null;
    porte: number | null;
};
export type TipoAnimalMaxAggregateOutputType = {
    id: number | null;
    animal: string | null;
    porte: number | null;
};
export type TipoAnimalCountAggregateOutputType = {
    id: number;
    animal: number;
    porte: number;
    _all: number;
};
export type TipoAnimalAvgAggregateInputType = {
    id?: true;
    porte?: true;
};
export type TipoAnimalSumAggregateInputType = {
    id?: true;
    porte?: true;
};
export type TipoAnimalMinAggregateInputType = {
    id?: true;
    animal?: true;
    porte?: true;
};
export type TipoAnimalMaxAggregateInputType = {
    id?: true;
    animal?: true;
    porte?: true;
};
export type TipoAnimalCountAggregateInputType = {
    id?: true;
    animal?: true;
    porte?: true;
    _all?: true;
};
export type TipoAnimalAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TipoAnimal to aggregate.
     */
    where?: Prisma.TipoAnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TipoAnimals to fetch.
     */
    orderBy?: Prisma.TipoAnimalOrderByWithRelationInput | Prisma.TipoAnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TipoAnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TipoAnimals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TipoAnimals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned TipoAnimals
    **/
    _count?: true | TipoAnimalCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: TipoAnimalAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: TipoAnimalSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TipoAnimalMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TipoAnimalMaxAggregateInputType;
};
export type GetTipoAnimalAggregateType<T extends TipoAnimalAggregateArgs> = {
    [P in keyof T & keyof AggregateTipoAnimal]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTipoAnimal[P]> : Prisma.GetScalarType<T[P], AggregateTipoAnimal[P]>;
};
export type TipoAnimalGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TipoAnimalWhereInput;
    orderBy?: Prisma.TipoAnimalOrderByWithAggregationInput | Prisma.TipoAnimalOrderByWithAggregationInput[];
    by: Prisma.TipoAnimalScalarFieldEnum[] | Prisma.TipoAnimalScalarFieldEnum;
    having?: Prisma.TipoAnimalScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TipoAnimalCountAggregateInputType | true;
    _avg?: TipoAnimalAvgAggregateInputType;
    _sum?: TipoAnimalSumAggregateInputType;
    _min?: TipoAnimalMinAggregateInputType;
    _max?: TipoAnimalMaxAggregateInputType;
};
export type TipoAnimalGroupByOutputType = {
    id: number;
    animal: string;
    porte: number;
    _count: TipoAnimalCountAggregateOutputType | null;
    _avg: TipoAnimalAvgAggregateOutputType | null;
    _sum: TipoAnimalSumAggregateOutputType | null;
    _min: TipoAnimalMinAggregateOutputType | null;
    _max: TipoAnimalMaxAggregateOutputType | null;
};
type GetTipoAnimalGroupByPayload<T extends TipoAnimalGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TipoAnimalGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TipoAnimalGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TipoAnimalGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TipoAnimalGroupByOutputType[P]>;
}>>;
export type TipoAnimalWhereInput = {
    AND?: Prisma.TipoAnimalWhereInput | Prisma.TipoAnimalWhereInput[];
    OR?: Prisma.TipoAnimalWhereInput[];
    NOT?: Prisma.TipoAnimalWhereInput | Prisma.TipoAnimalWhereInput[];
    id?: Prisma.IntFilter<"TipoAnimal"> | number;
    animal?: Prisma.StringFilter<"TipoAnimal"> | string;
    porte?: Prisma.IntFilter<"TipoAnimal"> | number;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalListRelationFilter;
    porte_tipo_animal_porteToporte?: Prisma.XOR<Prisma.PorteScalarRelationFilter, Prisma.PorteWhereInput>;
};
export type TipoAnimalOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    animal?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalOrderByRelationAggregateInput;
    porte_tipo_animal_porteToporte?: Prisma.PorteOrderByWithRelationInput;
};
export type TipoAnimalWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.TipoAnimalWhereInput | Prisma.TipoAnimalWhereInput[];
    OR?: Prisma.TipoAnimalWhereInput[];
    NOT?: Prisma.TipoAnimalWhereInput | Prisma.TipoAnimalWhereInput[];
    animal?: Prisma.StringFilter<"TipoAnimal"> | string;
    porte?: Prisma.IntFilter<"TipoAnimal"> | number;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalListRelationFilter;
    porte_tipo_animal_porteToporte?: Prisma.XOR<Prisma.PorteScalarRelationFilter, Prisma.PorteWhereInput>;
}, "id">;
export type TipoAnimalOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    animal?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
    _count?: Prisma.TipoAnimalCountOrderByAggregateInput;
    _avg?: Prisma.TipoAnimalAvgOrderByAggregateInput;
    _max?: Prisma.TipoAnimalMaxOrderByAggregateInput;
    _min?: Prisma.TipoAnimalMinOrderByAggregateInput;
    _sum?: Prisma.TipoAnimalSumOrderByAggregateInput;
};
export type TipoAnimalScalarWhereWithAggregatesInput = {
    AND?: Prisma.TipoAnimalScalarWhereWithAggregatesInput | Prisma.TipoAnimalScalarWhereWithAggregatesInput[];
    OR?: Prisma.TipoAnimalScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TipoAnimalScalarWhereWithAggregatesInput | Prisma.TipoAnimalScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"TipoAnimal"> | number;
    animal?: Prisma.StringWithAggregatesFilter<"TipoAnimal"> | string;
    porte?: Prisma.IntWithAggregatesFilter<"TipoAnimal"> | number;
};
export type TipoAnimalCreateInput = {
    animal: string;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalCreateNestedManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput;
    porte_tipo_animal_porteToporte: Prisma.PorteCreateNestedOneWithoutTipo_animal_tipo_animal_porteToporteInput;
};
export type TipoAnimalUncheckedCreateInput = {
    id?: number;
    animal: string;
    porte: number;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalUncheckedCreateNestedManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput;
};
export type TipoAnimalUpdateInput = {
    animal?: Prisma.StringFieldUpdateOperationsInput | string;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalUpdateManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput;
    porte_tipo_animal_porteToporte?: Prisma.PorteUpdateOneRequiredWithoutTipo_animal_tipo_animal_porteToporteNestedInput;
};
export type TipoAnimalUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    animal?: Prisma.StringFieldUpdateOperationsInput | string;
    porte?: Prisma.IntFieldUpdateOperationsInput | number;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalUncheckedUpdateManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput;
};
export type TipoAnimalCreateManyInput = {
    id?: number;
    animal: string;
    porte: number;
};
export type TipoAnimalUpdateManyMutationInput = {
    animal?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type TipoAnimalUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    animal?: Prisma.StringFieldUpdateOperationsInput | string;
    porte?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type TipoAnimalListRelationFilter = {
    every?: Prisma.TipoAnimalWhereInput;
    some?: Prisma.TipoAnimalWhereInput;
    none?: Prisma.TipoAnimalWhereInput;
};
export type TipoAnimalOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TipoAnimalCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    animal?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
};
export type TipoAnimalAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
};
export type TipoAnimalMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    animal?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
};
export type TipoAnimalMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    animal?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
};
export type TipoAnimalSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
};
export type TipoAnimalScalarRelationFilter = {
    is?: Prisma.TipoAnimalWhereInput;
    isNot?: Prisma.TipoAnimalWhereInput;
};
export type TipoAnimalCreateNestedManyWithoutPorte_tipo_animal_porteToporteInput = {
    create?: Prisma.XOR<Prisma.TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput, Prisma.TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput> | Prisma.TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput[] | Prisma.TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput[];
    connectOrCreate?: Prisma.TipoAnimalCreateOrConnectWithoutPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalCreateOrConnectWithoutPorte_tipo_animal_porteToporteInput[];
    createMany?: Prisma.TipoAnimalCreateManyPorte_tipo_animal_porteToporteInputEnvelope;
    connect?: Prisma.TipoAnimalWhereUniqueInput | Prisma.TipoAnimalWhereUniqueInput[];
};
export type TipoAnimalUncheckedCreateNestedManyWithoutPorte_tipo_animal_porteToporteInput = {
    create?: Prisma.XOR<Prisma.TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput, Prisma.TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput> | Prisma.TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput[] | Prisma.TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput[];
    connectOrCreate?: Prisma.TipoAnimalCreateOrConnectWithoutPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalCreateOrConnectWithoutPorte_tipo_animal_porteToporteInput[];
    createMany?: Prisma.TipoAnimalCreateManyPorte_tipo_animal_porteToporteInputEnvelope;
    connect?: Prisma.TipoAnimalWhereUniqueInput | Prisma.TipoAnimalWhereUniqueInput[];
};
export type TipoAnimalUpdateManyWithoutPorte_tipo_animal_porteToporteNestedInput = {
    create?: Prisma.XOR<Prisma.TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput, Prisma.TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput> | Prisma.TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput[] | Prisma.TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput[];
    connectOrCreate?: Prisma.TipoAnimalCreateOrConnectWithoutPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalCreateOrConnectWithoutPorte_tipo_animal_porteToporteInput[];
    upsert?: Prisma.TipoAnimalUpsertWithWhereUniqueWithoutPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalUpsertWithWhereUniqueWithoutPorte_tipo_animal_porteToporteInput[];
    createMany?: Prisma.TipoAnimalCreateManyPorte_tipo_animal_porteToporteInputEnvelope;
    set?: Prisma.TipoAnimalWhereUniqueInput | Prisma.TipoAnimalWhereUniqueInput[];
    disconnect?: Prisma.TipoAnimalWhereUniqueInput | Prisma.TipoAnimalWhereUniqueInput[];
    delete?: Prisma.TipoAnimalWhereUniqueInput | Prisma.TipoAnimalWhereUniqueInput[];
    connect?: Prisma.TipoAnimalWhereUniqueInput | Prisma.TipoAnimalWhereUniqueInput[];
    update?: Prisma.TipoAnimalUpdateWithWhereUniqueWithoutPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalUpdateWithWhereUniqueWithoutPorte_tipo_animal_porteToporteInput[];
    updateMany?: Prisma.TipoAnimalUpdateManyWithWhereWithoutPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalUpdateManyWithWhereWithoutPorte_tipo_animal_porteToporteInput[];
    deleteMany?: Prisma.TipoAnimalScalarWhereInput | Prisma.TipoAnimalScalarWhereInput[];
};
export type TipoAnimalUncheckedUpdateManyWithoutPorte_tipo_animal_porteToporteNestedInput = {
    create?: Prisma.XOR<Prisma.TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput, Prisma.TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput> | Prisma.TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput[] | Prisma.TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput[];
    connectOrCreate?: Prisma.TipoAnimalCreateOrConnectWithoutPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalCreateOrConnectWithoutPorte_tipo_animal_porteToporteInput[];
    upsert?: Prisma.TipoAnimalUpsertWithWhereUniqueWithoutPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalUpsertWithWhereUniqueWithoutPorte_tipo_animal_porteToporteInput[];
    createMany?: Prisma.TipoAnimalCreateManyPorte_tipo_animal_porteToporteInputEnvelope;
    set?: Prisma.TipoAnimalWhereUniqueInput | Prisma.TipoAnimalWhereUniqueInput[];
    disconnect?: Prisma.TipoAnimalWhereUniqueInput | Prisma.TipoAnimalWhereUniqueInput[];
    delete?: Prisma.TipoAnimalWhereUniqueInput | Prisma.TipoAnimalWhereUniqueInput[];
    connect?: Prisma.TipoAnimalWhereUniqueInput | Prisma.TipoAnimalWhereUniqueInput[];
    update?: Prisma.TipoAnimalUpdateWithWhereUniqueWithoutPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalUpdateWithWhereUniqueWithoutPorte_tipo_animal_porteToporteInput[];
    updateMany?: Prisma.TipoAnimalUpdateManyWithWhereWithoutPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalUpdateManyWithWhereWithoutPorte_tipo_animal_porteToporteInput[];
    deleteMany?: Prisma.TipoAnimalScalarWhereInput | Prisma.TipoAnimalScalarWhereInput[];
};
export type TipoAnimalCreateNestedOneWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    create?: Prisma.XOR<Prisma.TipoAnimalCreateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.TipoAnimalUncheckedCreateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
    connectOrCreate?: Prisma.TipoAnimalCreateOrConnectWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput;
    connect?: Prisma.TipoAnimalWhereUniqueInput;
};
export type TipoAnimalUpdateOneRequiredWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput = {
    create?: Prisma.XOR<Prisma.TipoAnimalCreateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.TipoAnimalUncheckedCreateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
    connectOrCreate?: Prisma.TipoAnimalCreateOrConnectWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput;
    upsert?: Prisma.TipoAnimalUpsertWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput;
    connect?: Prisma.TipoAnimalWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TipoAnimalUpdateToOneWithWhereWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.TipoAnimalUpdateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput>, Prisma.TipoAnimalUncheckedUpdateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
};
export type TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput = {
    animal: string;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalCreateNestedManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput;
};
export type TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput = {
    id?: number;
    animal: string;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalUncheckedCreateNestedManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput;
};
export type TipoAnimalCreateOrConnectWithoutPorte_tipo_animal_porteToporteInput = {
    where: Prisma.TipoAnimalWhereUniqueInput;
    create: Prisma.XOR<Prisma.TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput, Prisma.TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput>;
};
export type TipoAnimalCreateManyPorte_tipo_animal_porteToporteInputEnvelope = {
    data: Prisma.TipoAnimalCreateManyPorte_tipo_animal_porteToporteInput | Prisma.TipoAnimalCreateManyPorte_tipo_animal_porteToporteInput[];
    skipDuplicates?: boolean;
};
export type TipoAnimalUpsertWithWhereUniqueWithoutPorte_tipo_animal_porteToporteInput = {
    where: Prisma.TipoAnimalWhereUniqueInput;
    update: Prisma.XOR<Prisma.TipoAnimalUpdateWithoutPorte_tipo_animal_porteToporteInput, Prisma.TipoAnimalUncheckedUpdateWithoutPorte_tipo_animal_porteToporteInput>;
    create: Prisma.XOR<Prisma.TipoAnimalCreateWithoutPorte_tipo_animal_porteToporteInput, Prisma.TipoAnimalUncheckedCreateWithoutPorte_tipo_animal_porteToporteInput>;
};
export type TipoAnimalUpdateWithWhereUniqueWithoutPorte_tipo_animal_porteToporteInput = {
    where: Prisma.TipoAnimalWhereUniqueInput;
    data: Prisma.XOR<Prisma.TipoAnimalUpdateWithoutPorte_tipo_animal_porteToporteInput, Prisma.TipoAnimalUncheckedUpdateWithoutPorte_tipo_animal_porteToporteInput>;
};
export type TipoAnimalUpdateManyWithWhereWithoutPorte_tipo_animal_porteToporteInput = {
    where: Prisma.TipoAnimalScalarWhereInput;
    data: Prisma.XOR<Prisma.TipoAnimalUpdateManyMutationInput, Prisma.TipoAnimalUncheckedUpdateManyWithoutPorte_tipo_animal_porteToporteInput>;
};
export type TipoAnimalScalarWhereInput = {
    AND?: Prisma.TipoAnimalScalarWhereInput | Prisma.TipoAnimalScalarWhereInput[];
    OR?: Prisma.TipoAnimalScalarWhereInput[];
    NOT?: Prisma.TipoAnimalScalarWhereInput | Prisma.TipoAnimalScalarWhereInput[];
    id?: Prisma.IntFilter<"TipoAnimal"> | number;
    animal?: Prisma.StringFilter<"TipoAnimal"> | string;
    porte?: Prisma.IntFilter<"TipoAnimal"> | number;
};
export type TipoAnimalCreateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    animal: string;
    porte_tipo_animal_porteToporte: Prisma.PorteCreateNestedOneWithoutTipo_animal_tipo_animal_porteToporteInput;
};
export type TipoAnimalUncheckedCreateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    id?: number;
    animal: string;
    porte: number;
};
export type TipoAnimalCreateOrConnectWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    where: Prisma.TipoAnimalWhereUniqueInput;
    create: Prisma.XOR<Prisma.TipoAnimalCreateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.TipoAnimalUncheckedCreateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
};
export type TipoAnimalUpsertWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    update: Prisma.XOR<Prisma.TipoAnimalUpdateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.TipoAnimalUncheckedUpdateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
    create: Prisma.XOR<Prisma.TipoAnimalCreateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.TipoAnimalUncheckedCreateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
    where?: Prisma.TipoAnimalWhereInput;
};
export type TipoAnimalUpdateToOneWithWhereWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    where?: Prisma.TipoAnimalWhereInput;
    data: Prisma.XOR<Prisma.TipoAnimalUpdateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.TipoAnimalUncheckedUpdateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
};
export type TipoAnimalUpdateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    animal?: Prisma.StringFieldUpdateOperationsInput | string;
    porte_tipo_animal_porteToporte?: Prisma.PorteUpdateOneRequiredWithoutTipo_animal_tipo_animal_porteToporteNestedInput;
};
export type TipoAnimalUncheckedUpdateWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    animal?: Prisma.StringFieldUpdateOperationsInput | string;
    porte?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type TipoAnimalCreateManyPorte_tipo_animal_porteToporteInput = {
    id?: number;
    animal: string;
};
export type TipoAnimalUpdateWithoutPorte_tipo_animal_porteToporteInput = {
    animal?: Prisma.StringFieldUpdateOperationsInput | string;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalUpdateManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput;
};
export type TipoAnimalUncheckedUpdateWithoutPorte_tipo_animal_porteToporteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    animal?: Prisma.StringFieldUpdateOperationsInput | string;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.CadastroAnimalUncheckedUpdateManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput;
};
export type TipoAnimalUncheckedUpdateManyWithoutPorte_tipo_animal_porteToporteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    animal?: Prisma.StringFieldUpdateOperationsInput | string;
};
/**
 * Count Type TipoAnimalCountOutputType
 */
export type TipoAnimalCountOutputType = {
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal: number;
};
export type TipoAnimalCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: boolean | TipoAnimalCountOutputTypeCountCadastro_animal_cadastro_animal_tipo_animalTotipo_animalArgs;
};
/**
 * TipoAnimalCountOutputType without action
 */
export type TipoAnimalCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimalCountOutputType
     */
    select?: Prisma.TipoAnimalCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * TipoAnimalCountOutputType without action
 */
export type TipoAnimalCountOutputTypeCountCadastro_animal_cadastro_animal_tipo_animalTotipo_animalArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CadastroAnimalWhereInput;
};
export type TipoAnimalSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    animal?: boolean;
    porte?: boolean;
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: boolean | Prisma.TipoAnimal$cadastro_animal_cadastro_animal_tipo_animalTotipo_animalArgs<ExtArgs>;
    porte_tipo_animal_porteToporte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
    _count?: boolean | Prisma.TipoAnimalCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["tipoAnimal"]>;
export type TipoAnimalSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    animal?: boolean;
    porte?: boolean;
    porte_tipo_animal_porteToporte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["tipoAnimal"]>;
export type TipoAnimalSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    animal?: boolean;
    porte?: boolean;
    porte_tipo_animal_porteToporte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["tipoAnimal"]>;
export type TipoAnimalSelectScalar = {
    id?: boolean;
    animal?: boolean;
    porte?: boolean;
};
export type TipoAnimalOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "animal" | "porte", ExtArgs["result"]["tipoAnimal"]>;
export type TipoAnimalInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal?: boolean | Prisma.TipoAnimal$cadastro_animal_cadastro_animal_tipo_animalTotipo_animalArgs<ExtArgs>;
    porte_tipo_animal_porteToporte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
    _count?: boolean | Prisma.TipoAnimalCountOutputTypeDefaultArgs<ExtArgs>;
};
export type TipoAnimalIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    porte_tipo_animal_porteToporte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
};
export type TipoAnimalIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    porte_tipo_animal_porteToporte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
};
export type $TipoAnimalPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TipoAnimal";
    objects: {
        cadastro_animal_cadastro_animal_tipo_animalTotipo_animal: Prisma.$CadastroAnimalPayload<ExtArgs>[];
        porte_tipo_animal_porteToporte: Prisma.$PortePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        animal: string;
        porte: number;
    }, ExtArgs["result"]["tipoAnimal"]>;
    composites: {};
};
export type TipoAnimalGetPayload<S extends boolean | null | undefined | TipoAnimalDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload, S>;
export type TipoAnimalCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TipoAnimalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TipoAnimalCountAggregateInputType | true;
};
export interface TipoAnimalDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TipoAnimal'];
        meta: {
            name: 'TipoAnimal';
        };
    };
    /**
     * Find zero or one TipoAnimal that matches the filter.
     * @param {TipoAnimalFindUniqueArgs} args - Arguments to find a TipoAnimal
     * @example
     * // Get one TipoAnimal
     * const tipoAnimal = await prisma.tipoAnimal.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TipoAnimalFindUniqueArgs>(args: Prisma.SelectSubset<T, TipoAnimalFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TipoAnimalClient<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one TipoAnimal that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TipoAnimalFindUniqueOrThrowArgs} args - Arguments to find a TipoAnimal
     * @example
     * // Get one TipoAnimal
     * const tipoAnimal = await prisma.tipoAnimal.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TipoAnimalFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TipoAnimalFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TipoAnimalClient<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TipoAnimal that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoAnimalFindFirstArgs} args - Arguments to find a TipoAnimal
     * @example
     * // Get one TipoAnimal
     * const tipoAnimal = await prisma.tipoAnimal.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TipoAnimalFindFirstArgs>(args?: Prisma.SelectSubset<T, TipoAnimalFindFirstArgs<ExtArgs>>): Prisma.Prisma__TipoAnimalClient<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TipoAnimal that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoAnimalFindFirstOrThrowArgs} args - Arguments to find a TipoAnimal
     * @example
     * // Get one TipoAnimal
     * const tipoAnimal = await prisma.tipoAnimal.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TipoAnimalFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TipoAnimalFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TipoAnimalClient<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more TipoAnimals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoAnimalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TipoAnimals
     * const tipoAnimals = await prisma.tipoAnimal.findMany()
     *
     * // Get first 10 TipoAnimals
     * const tipoAnimals = await prisma.tipoAnimal.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const tipoAnimalWithIdOnly = await prisma.tipoAnimal.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TipoAnimalFindManyArgs>(args?: Prisma.SelectSubset<T, TipoAnimalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a TipoAnimal.
     * @param {TipoAnimalCreateArgs} args - Arguments to create a TipoAnimal.
     * @example
     * // Create one TipoAnimal
     * const TipoAnimal = await prisma.tipoAnimal.create({
     *   data: {
     *     // ... data to create a TipoAnimal
     *   }
     * })
     *
     */
    create<T extends TipoAnimalCreateArgs>(args: Prisma.SelectSubset<T, TipoAnimalCreateArgs<ExtArgs>>): Prisma.Prisma__TipoAnimalClient<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many TipoAnimals.
     * @param {TipoAnimalCreateManyArgs} args - Arguments to create many TipoAnimals.
     * @example
     * // Create many TipoAnimals
     * const tipoAnimal = await prisma.tipoAnimal.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TipoAnimalCreateManyArgs>(args?: Prisma.SelectSubset<T, TipoAnimalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many TipoAnimals and returns the data saved in the database.
     * @param {TipoAnimalCreateManyAndReturnArgs} args - Arguments to create many TipoAnimals.
     * @example
     * // Create many TipoAnimals
     * const tipoAnimal = await prisma.tipoAnimal.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many TipoAnimals and only return the `id`
     * const tipoAnimalWithIdOnly = await prisma.tipoAnimal.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends TipoAnimalCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TipoAnimalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a TipoAnimal.
     * @param {TipoAnimalDeleteArgs} args - Arguments to delete one TipoAnimal.
     * @example
     * // Delete one TipoAnimal
     * const TipoAnimal = await prisma.tipoAnimal.delete({
     *   where: {
     *     // ... filter to delete one TipoAnimal
     *   }
     * })
     *
     */
    delete<T extends TipoAnimalDeleteArgs>(args: Prisma.SelectSubset<T, TipoAnimalDeleteArgs<ExtArgs>>): Prisma.Prisma__TipoAnimalClient<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one TipoAnimal.
     * @param {TipoAnimalUpdateArgs} args - Arguments to update one TipoAnimal.
     * @example
     * // Update one TipoAnimal
     * const tipoAnimal = await prisma.tipoAnimal.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TipoAnimalUpdateArgs>(args: Prisma.SelectSubset<T, TipoAnimalUpdateArgs<ExtArgs>>): Prisma.Prisma__TipoAnimalClient<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more TipoAnimals.
     * @param {TipoAnimalDeleteManyArgs} args - Arguments to filter TipoAnimals to delete.
     * @example
     * // Delete a few TipoAnimals
     * const { count } = await prisma.tipoAnimal.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TipoAnimalDeleteManyArgs>(args?: Prisma.SelectSubset<T, TipoAnimalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TipoAnimals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoAnimalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TipoAnimals
     * const tipoAnimal = await prisma.tipoAnimal.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TipoAnimalUpdateManyArgs>(args: Prisma.SelectSubset<T, TipoAnimalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TipoAnimals and returns the data updated in the database.
     * @param {TipoAnimalUpdateManyAndReturnArgs} args - Arguments to update many TipoAnimals.
     * @example
     * // Update many TipoAnimals
     * const tipoAnimal = await prisma.tipoAnimal.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more TipoAnimals and only return the `id`
     * const tipoAnimalWithIdOnly = await prisma.tipoAnimal.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends TipoAnimalUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TipoAnimalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one TipoAnimal.
     * @param {TipoAnimalUpsertArgs} args - Arguments to update or create a TipoAnimal.
     * @example
     * // Update or create a TipoAnimal
     * const tipoAnimal = await prisma.tipoAnimal.upsert({
     *   create: {
     *     // ... data to create a TipoAnimal
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TipoAnimal we want to update
     *   }
     * })
     */
    upsert<T extends TipoAnimalUpsertArgs>(args: Prisma.SelectSubset<T, TipoAnimalUpsertArgs<ExtArgs>>): Prisma.Prisma__TipoAnimalClient<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of TipoAnimals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoAnimalCountArgs} args - Arguments to filter TipoAnimals to count.
     * @example
     * // Count the number of TipoAnimals
     * const count = await prisma.tipoAnimal.count({
     *   where: {
     *     // ... the filter for the TipoAnimals we want to count
     *   }
     * })
    **/
    count<T extends TipoAnimalCountArgs>(args?: Prisma.Subset<T, TipoAnimalCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TipoAnimalCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a TipoAnimal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoAnimalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TipoAnimalAggregateArgs>(args: Prisma.Subset<T, TipoAnimalAggregateArgs>): Prisma.PrismaPromise<GetTipoAnimalAggregateType<T>>;
    /**
     * Group by TipoAnimal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoAnimalGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends TipoAnimalGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TipoAnimalGroupByArgs['orderBy'];
    } : {
        orderBy?: TipoAnimalGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TipoAnimalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTipoAnimalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the TipoAnimal model
     */
    readonly fields: TipoAnimalFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for TipoAnimal.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TipoAnimalClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    cadastro_animal_cadastro_animal_tipo_animalTotipo_animal<T extends Prisma.TipoAnimal$cadastro_animal_cadastro_animal_tipo_animalTotipo_animalArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TipoAnimal$cadastro_animal_cadastro_animal_tipo_animalTotipo_animalArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    porte_tipo_animal_porteToporte<T extends Prisma.PorteDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PorteDefaultArgs<ExtArgs>>): Prisma.Prisma__PorteClient<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the TipoAnimal model
 */
export interface TipoAnimalFieldRefs {
    readonly id: Prisma.FieldRef<"TipoAnimal", 'Int'>;
    readonly animal: Prisma.FieldRef<"TipoAnimal", 'String'>;
    readonly porte: Prisma.FieldRef<"TipoAnimal", 'Int'>;
}
/**
 * TipoAnimal findUnique
 */
export type TipoAnimalFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalInclude<ExtArgs> | null;
    /**
     * Filter, which TipoAnimal to fetch.
     */
    where: Prisma.TipoAnimalWhereUniqueInput;
};
/**
 * TipoAnimal findUniqueOrThrow
 */
export type TipoAnimalFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalInclude<ExtArgs> | null;
    /**
     * Filter, which TipoAnimal to fetch.
     */
    where: Prisma.TipoAnimalWhereUniqueInput;
};
/**
 * TipoAnimal findFirst
 */
export type TipoAnimalFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalInclude<ExtArgs> | null;
    /**
     * Filter, which TipoAnimal to fetch.
     */
    where?: Prisma.TipoAnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TipoAnimals to fetch.
     */
    orderBy?: Prisma.TipoAnimalOrderByWithRelationInput | Prisma.TipoAnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TipoAnimals.
     */
    cursor?: Prisma.TipoAnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TipoAnimals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TipoAnimals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TipoAnimals.
     */
    distinct?: Prisma.TipoAnimalScalarFieldEnum | Prisma.TipoAnimalScalarFieldEnum[];
};
/**
 * TipoAnimal findFirstOrThrow
 */
export type TipoAnimalFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalInclude<ExtArgs> | null;
    /**
     * Filter, which TipoAnimal to fetch.
     */
    where?: Prisma.TipoAnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TipoAnimals to fetch.
     */
    orderBy?: Prisma.TipoAnimalOrderByWithRelationInput | Prisma.TipoAnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TipoAnimals.
     */
    cursor?: Prisma.TipoAnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TipoAnimals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TipoAnimals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TipoAnimals.
     */
    distinct?: Prisma.TipoAnimalScalarFieldEnum | Prisma.TipoAnimalScalarFieldEnum[];
};
/**
 * TipoAnimal findMany
 */
export type TipoAnimalFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalInclude<ExtArgs> | null;
    /**
     * Filter, which TipoAnimals to fetch.
     */
    where?: Prisma.TipoAnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TipoAnimals to fetch.
     */
    orderBy?: Prisma.TipoAnimalOrderByWithRelationInput | Prisma.TipoAnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing TipoAnimals.
     */
    cursor?: Prisma.TipoAnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TipoAnimals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TipoAnimals.
     */
    skip?: number;
    distinct?: Prisma.TipoAnimalScalarFieldEnum | Prisma.TipoAnimalScalarFieldEnum[];
};
/**
 * TipoAnimal create
 */
export type TipoAnimalCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalInclude<ExtArgs> | null;
    /**
     * The data needed to create a TipoAnimal.
     */
    data: Prisma.XOR<Prisma.TipoAnimalCreateInput, Prisma.TipoAnimalUncheckedCreateInput>;
};
/**
 * TipoAnimal createMany
 */
export type TipoAnimalCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many TipoAnimals.
     */
    data: Prisma.TipoAnimalCreateManyInput | Prisma.TipoAnimalCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * TipoAnimal createManyAndReturn
 */
export type TipoAnimalCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * The data used to create many TipoAnimals.
     */
    data: Prisma.TipoAnimalCreateManyInput | Prisma.TipoAnimalCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * TipoAnimal update
 */
export type TipoAnimalUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalInclude<ExtArgs> | null;
    /**
     * The data needed to update a TipoAnimal.
     */
    data: Prisma.XOR<Prisma.TipoAnimalUpdateInput, Prisma.TipoAnimalUncheckedUpdateInput>;
    /**
     * Choose, which TipoAnimal to update.
     */
    where: Prisma.TipoAnimalWhereUniqueInput;
};
/**
 * TipoAnimal updateMany
 */
export type TipoAnimalUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update TipoAnimals.
     */
    data: Prisma.XOR<Prisma.TipoAnimalUpdateManyMutationInput, Prisma.TipoAnimalUncheckedUpdateManyInput>;
    /**
     * Filter which TipoAnimals to update
     */
    where?: Prisma.TipoAnimalWhereInput;
    /**
     * Limit how many TipoAnimals to update.
     */
    limit?: number;
};
/**
 * TipoAnimal updateManyAndReturn
 */
export type TipoAnimalUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * The data used to update TipoAnimals.
     */
    data: Prisma.XOR<Prisma.TipoAnimalUpdateManyMutationInput, Prisma.TipoAnimalUncheckedUpdateManyInput>;
    /**
     * Filter which TipoAnimals to update
     */
    where?: Prisma.TipoAnimalWhereInput;
    /**
     * Limit how many TipoAnimals to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * TipoAnimal upsert
 */
export type TipoAnimalUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalInclude<ExtArgs> | null;
    /**
     * The filter to search for the TipoAnimal to update in case it exists.
     */
    where: Prisma.TipoAnimalWhereUniqueInput;
    /**
     * In case the TipoAnimal found by the `where` argument doesn't exist, create a new TipoAnimal with this data.
     */
    create: Prisma.XOR<Prisma.TipoAnimalCreateInput, Prisma.TipoAnimalUncheckedCreateInput>;
    /**
     * In case the TipoAnimal was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TipoAnimalUpdateInput, Prisma.TipoAnimalUncheckedUpdateInput>;
};
/**
 * TipoAnimal delete
 */
export type TipoAnimalDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalInclude<ExtArgs> | null;
    /**
     * Filter which TipoAnimal to delete.
     */
    where: Prisma.TipoAnimalWhereUniqueInput;
};
/**
 * TipoAnimal deleteMany
 */
export type TipoAnimalDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TipoAnimals to delete
     */
    where?: Prisma.TipoAnimalWhereInput;
    /**
     * Limit how many TipoAnimals to delete.
     */
    limit?: number;
};
/**
 * TipoAnimal.cadastro_animal_cadastro_animal_tipo_animalTotipo_animal
 */
export type TipoAnimal$cadastro_animal_cadastro_animal_tipo_animalTotipo_animalArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CadastroAnimal
     */
    select?: Prisma.CadastroAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CadastroAnimal
     */
    omit?: Prisma.CadastroAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CadastroAnimalInclude<ExtArgs> | null;
    where?: Prisma.CadastroAnimalWhereInput;
    orderBy?: Prisma.CadastroAnimalOrderByWithRelationInput | Prisma.CadastroAnimalOrderByWithRelationInput[];
    cursor?: Prisma.CadastroAnimalWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CadastroAnimalScalarFieldEnum | Prisma.CadastroAnimalScalarFieldEnum[];
};
/**
 * TipoAnimal without action
 */
export type TipoAnimalDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoAnimal
     */
    select?: Prisma.TipoAnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TipoAnimal
     */
    omit?: Prisma.TipoAnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TipoAnimalInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=TipoAnimal.d.ts.map