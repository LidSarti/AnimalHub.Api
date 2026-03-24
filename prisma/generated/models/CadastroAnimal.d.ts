import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model CadastroAnimal
 *
 */
export type CadastroAnimalModel = runtime.Types.Result.DefaultSelection<Prisma.$CadastroAnimalPayload>;
export type AggregateCadastroAnimal = {
    _count: CadastroAnimalCountAggregateOutputType | null;
    _avg: CadastroAnimalAvgAggregateOutputType | null;
    _sum: CadastroAnimalSumAggregateOutputType | null;
    _min: CadastroAnimalMinAggregateOutputType | null;
    _max: CadastroAnimalMaxAggregateOutputType | null;
};
export type CadastroAnimalAvgAggregateOutputType = {
    id: number | null;
    idade: number | null;
    disponivel: number | null;
    tipo_animal: number | null;
    porte_animal: number | null;
};
export type CadastroAnimalSumAggregateOutputType = {
    id: number | null;
    idade: number | null;
    disponivel: number | null;
    tipo_animal: number | null;
    porte_animal: number | null;
};
export type CadastroAnimalMinAggregateOutputType = {
    id: number | null;
    nome: string | null;
    raca: string | null;
    idade: number | null;
    disponivel: number | null;
    biografia: string | null;
    cidade: string | null;
    estado: string | null;
    tipo_animal: number | null;
    porte_animal: number | null;
};
export type CadastroAnimalMaxAggregateOutputType = {
    id: number | null;
    nome: string | null;
    raca: string | null;
    idade: number | null;
    disponivel: number | null;
    biografia: string | null;
    cidade: string | null;
    estado: string | null;
    tipo_animal: number | null;
    porte_animal: number | null;
};
export type CadastroAnimalCountAggregateOutputType = {
    id: number;
    nome: number;
    raca: number;
    idade: number;
    disponivel: number;
    biografia: number;
    cidade: number;
    estado: number;
    tipo_animal: number;
    porte_animal: number;
    _all: number;
};
export type CadastroAnimalAvgAggregateInputType = {
    id?: true;
    idade?: true;
    disponivel?: true;
    tipo_animal?: true;
    porte_animal?: true;
};
export type CadastroAnimalSumAggregateInputType = {
    id?: true;
    idade?: true;
    disponivel?: true;
    tipo_animal?: true;
    porte_animal?: true;
};
export type CadastroAnimalMinAggregateInputType = {
    id?: true;
    nome?: true;
    raca?: true;
    idade?: true;
    disponivel?: true;
    biografia?: true;
    cidade?: true;
    estado?: true;
    tipo_animal?: true;
    porte_animal?: true;
};
export type CadastroAnimalMaxAggregateInputType = {
    id?: true;
    nome?: true;
    raca?: true;
    idade?: true;
    disponivel?: true;
    biografia?: true;
    cidade?: true;
    estado?: true;
    tipo_animal?: true;
    porte_animal?: true;
};
export type CadastroAnimalCountAggregateInputType = {
    id?: true;
    nome?: true;
    raca?: true;
    idade?: true;
    disponivel?: true;
    biografia?: true;
    cidade?: true;
    estado?: true;
    tipo_animal?: true;
    porte_animal?: true;
    _all?: true;
};
export type CadastroAnimalAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which CadastroAnimal to aggregate.
     */
    where?: Prisma.CadastroAnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CadastroAnimals to fetch.
     */
    orderBy?: Prisma.CadastroAnimalOrderByWithRelationInput | Prisma.CadastroAnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.CadastroAnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CadastroAnimals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CadastroAnimals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned CadastroAnimals
    **/
    _count?: true | CadastroAnimalCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: CadastroAnimalAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: CadastroAnimalSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: CadastroAnimalMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: CadastroAnimalMaxAggregateInputType;
};
export type GetCadastroAnimalAggregateType<T extends CadastroAnimalAggregateArgs> = {
    [P in keyof T & keyof AggregateCadastroAnimal]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCadastroAnimal[P]> : Prisma.GetScalarType<T[P], AggregateCadastroAnimal[P]>;
};
export type CadastroAnimalGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CadastroAnimalWhereInput;
    orderBy?: Prisma.CadastroAnimalOrderByWithAggregationInput | Prisma.CadastroAnimalOrderByWithAggregationInput[];
    by: Prisma.CadastroAnimalScalarFieldEnum[] | Prisma.CadastroAnimalScalarFieldEnum;
    having?: Prisma.CadastroAnimalScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CadastroAnimalCountAggregateInputType | true;
    _avg?: CadastroAnimalAvgAggregateInputType;
    _sum?: CadastroAnimalSumAggregateInputType;
    _min?: CadastroAnimalMinAggregateInputType;
    _max?: CadastroAnimalMaxAggregateInputType;
};
export type CadastroAnimalGroupByOutputType = {
    id: number;
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia: string | null;
    cidade: string;
    estado: string;
    tipo_animal: number;
    porte_animal: number;
    _count: CadastroAnimalCountAggregateOutputType | null;
    _avg: CadastroAnimalAvgAggregateOutputType | null;
    _sum: CadastroAnimalSumAggregateOutputType | null;
    _min: CadastroAnimalMinAggregateOutputType | null;
    _max: CadastroAnimalMaxAggregateOutputType | null;
};
type GetCadastroAnimalGroupByPayload<T extends CadastroAnimalGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CadastroAnimalGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CadastroAnimalGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CadastroAnimalGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CadastroAnimalGroupByOutputType[P]>;
}>>;
export type CadastroAnimalWhereInput = {
    AND?: Prisma.CadastroAnimalWhereInput | Prisma.CadastroAnimalWhereInput[];
    OR?: Prisma.CadastroAnimalWhereInput[];
    NOT?: Prisma.CadastroAnimalWhereInput | Prisma.CadastroAnimalWhereInput[];
    id?: Prisma.IntFilter<"CadastroAnimal"> | number;
    nome?: Prisma.StringFilter<"CadastroAnimal"> | string;
    raca?: Prisma.StringFilter<"CadastroAnimal"> | string;
    idade?: Prisma.IntFilter<"CadastroAnimal"> | number;
    disponivel?: Prisma.IntFilter<"CadastroAnimal"> | number;
    biografia?: Prisma.StringNullableFilter<"CadastroAnimal"> | string | null;
    cidade?: Prisma.StringFilter<"CadastroAnimal"> | string;
    estado?: Prisma.StringFilter<"CadastroAnimal"> | string;
    tipo_animal?: Prisma.IntFilter<"CadastroAnimal"> | number;
    porte_animal?: Prisma.IntFilter<"CadastroAnimal"> | number;
    adotante?: Prisma.AdotanteListRelationFilter;
    porte?: Prisma.XOR<Prisma.PorteScalarRelationFilter, Prisma.PorteWhereInput>;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.XOR<Prisma.TipoAnimalScalarRelationFilter, Prisma.TipoAnimalWhereInput>;
    imagem?: Prisma.ImagemListRelationFilter;
};
export type CadastroAnimalOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    raca?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    disponivel?: Prisma.SortOrder;
    biografia?: Prisma.SortOrderInput | Prisma.SortOrder;
    cidade?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
    tipo_animal?: Prisma.SortOrder;
    porte_animal?: Prisma.SortOrder;
    adotante?: Prisma.AdotanteOrderByRelationAggregateInput;
    porte?: Prisma.PorteOrderByWithRelationInput;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.TipoAnimalOrderByWithRelationInput;
    imagem?: Prisma.ImagemOrderByRelationAggregateInput;
};
export type CadastroAnimalWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.CadastroAnimalWhereInput | Prisma.CadastroAnimalWhereInput[];
    OR?: Prisma.CadastroAnimalWhereInput[];
    NOT?: Prisma.CadastroAnimalWhereInput | Prisma.CadastroAnimalWhereInput[];
    nome?: Prisma.StringFilter<"CadastroAnimal"> | string;
    raca?: Prisma.StringFilter<"CadastroAnimal"> | string;
    idade?: Prisma.IntFilter<"CadastroAnimal"> | number;
    disponivel?: Prisma.IntFilter<"CadastroAnimal"> | number;
    biografia?: Prisma.StringNullableFilter<"CadastroAnimal"> | string | null;
    cidade?: Prisma.StringFilter<"CadastroAnimal"> | string;
    estado?: Prisma.StringFilter<"CadastroAnimal"> | string;
    tipo_animal?: Prisma.IntFilter<"CadastroAnimal"> | number;
    porte_animal?: Prisma.IntFilter<"CadastroAnimal"> | number;
    adotante?: Prisma.AdotanteListRelationFilter;
    porte?: Prisma.XOR<Prisma.PorteScalarRelationFilter, Prisma.PorteWhereInput>;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.XOR<Prisma.TipoAnimalScalarRelationFilter, Prisma.TipoAnimalWhereInput>;
    imagem?: Prisma.ImagemListRelationFilter;
}, "id">;
export type CadastroAnimalOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    raca?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    disponivel?: Prisma.SortOrder;
    biografia?: Prisma.SortOrderInput | Prisma.SortOrder;
    cidade?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
    tipo_animal?: Prisma.SortOrder;
    porte_animal?: Prisma.SortOrder;
    _count?: Prisma.CadastroAnimalCountOrderByAggregateInput;
    _avg?: Prisma.CadastroAnimalAvgOrderByAggregateInput;
    _max?: Prisma.CadastroAnimalMaxOrderByAggregateInput;
    _min?: Prisma.CadastroAnimalMinOrderByAggregateInput;
    _sum?: Prisma.CadastroAnimalSumOrderByAggregateInput;
};
export type CadastroAnimalScalarWhereWithAggregatesInput = {
    AND?: Prisma.CadastroAnimalScalarWhereWithAggregatesInput | Prisma.CadastroAnimalScalarWhereWithAggregatesInput[];
    OR?: Prisma.CadastroAnimalScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CadastroAnimalScalarWhereWithAggregatesInput | Prisma.CadastroAnimalScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"CadastroAnimal"> | number;
    nome?: Prisma.StringWithAggregatesFilter<"CadastroAnimal"> | string;
    raca?: Prisma.StringWithAggregatesFilter<"CadastroAnimal"> | string;
    idade?: Prisma.IntWithAggregatesFilter<"CadastroAnimal"> | number;
    disponivel?: Prisma.IntWithAggregatesFilter<"CadastroAnimal"> | number;
    biografia?: Prisma.StringNullableWithAggregatesFilter<"CadastroAnimal"> | string | null;
    cidade?: Prisma.StringWithAggregatesFilter<"CadastroAnimal"> | string;
    estado?: Prisma.StringWithAggregatesFilter<"CadastroAnimal"> | string;
    tipo_animal?: Prisma.IntWithAggregatesFilter<"CadastroAnimal"> | number;
    porte_animal?: Prisma.IntWithAggregatesFilter<"CadastroAnimal"> | number;
};
export type CadastroAnimalCreateInput = {
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    adotante?: Prisma.AdotanteCreateNestedManyWithoutCadastro_animalInput;
    porte: Prisma.PorteCreateNestedOneWithoutCadastro_animalInput;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal: Prisma.TipoAnimalCreateNestedOneWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput;
    imagem?: Prisma.ImagemCreateNestedManyWithoutCadastro_animalInput;
};
export type CadastroAnimalUncheckedCreateInput = {
    id?: number;
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    tipo_animal: number;
    porte_animal: number;
    adotante?: Prisma.AdotanteUncheckedCreateNestedManyWithoutCadastro_animalInput;
    imagem?: Prisma.ImagemUncheckedCreateNestedManyWithoutCadastro_animalInput;
};
export type CadastroAnimalUpdateInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    adotante?: Prisma.AdotanteUpdateManyWithoutCadastro_animalNestedInput;
    porte?: Prisma.PorteUpdateOneRequiredWithoutCadastro_animalNestedInput;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.TipoAnimalUpdateOneRequiredWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput;
    imagem?: Prisma.ImagemUpdateManyWithoutCadastro_animalNestedInput;
};
export type CadastroAnimalUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo_animal?: Prisma.IntFieldUpdateOperationsInput | number;
    porte_animal?: Prisma.IntFieldUpdateOperationsInput | number;
    adotante?: Prisma.AdotanteUncheckedUpdateManyWithoutCadastro_animalNestedInput;
    imagem?: Prisma.ImagemUncheckedUpdateManyWithoutCadastro_animalNestedInput;
};
export type CadastroAnimalCreateManyInput = {
    id?: number;
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    tipo_animal: number;
    porte_animal: number;
};
export type CadastroAnimalUpdateManyMutationInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CadastroAnimalUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo_animal?: Prisma.IntFieldUpdateOperationsInput | number;
    porte_animal?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CadastroAnimalListRelationFilter = {
    every?: Prisma.CadastroAnimalWhereInput;
    some?: Prisma.CadastroAnimalWhereInput;
    none?: Prisma.CadastroAnimalWhereInput;
};
export type CadastroAnimalOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CadastroAnimalCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    raca?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    disponivel?: Prisma.SortOrder;
    biografia?: Prisma.SortOrder;
    cidade?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
    tipo_animal?: Prisma.SortOrder;
    porte_animal?: Prisma.SortOrder;
};
export type CadastroAnimalAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    disponivel?: Prisma.SortOrder;
    tipo_animal?: Prisma.SortOrder;
    porte_animal?: Prisma.SortOrder;
};
export type CadastroAnimalMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    raca?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    disponivel?: Prisma.SortOrder;
    biografia?: Prisma.SortOrder;
    cidade?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
    tipo_animal?: Prisma.SortOrder;
    porte_animal?: Prisma.SortOrder;
};
export type CadastroAnimalMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    raca?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    disponivel?: Prisma.SortOrder;
    biografia?: Prisma.SortOrder;
    cidade?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
    tipo_animal?: Prisma.SortOrder;
    porte_animal?: Prisma.SortOrder;
};
export type CadastroAnimalSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    disponivel?: Prisma.SortOrder;
    tipo_animal?: Prisma.SortOrder;
    porte_animal?: Prisma.SortOrder;
};
export type CadastroAnimalScalarRelationFilter = {
    is?: Prisma.CadastroAnimalWhereInput;
    isNot?: Prisma.CadastroAnimalWhereInput;
};
export type CadastroAnimalCreateNestedManyWithoutPorteInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutPorteInput, Prisma.CadastroAnimalUncheckedCreateWithoutPorteInput> | Prisma.CadastroAnimalCreateWithoutPorteInput[] | Prisma.CadastroAnimalUncheckedCreateWithoutPorteInput[];
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutPorteInput | Prisma.CadastroAnimalCreateOrConnectWithoutPorteInput[];
    createMany?: Prisma.CadastroAnimalCreateManyPorteInputEnvelope;
    connect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
};
export type CadastroAnimalUncheckedCreateNestedManyWithoutPorteInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutPorteInput, Prisma.CadastroAnimalUncheckedCreateWithoutPorteInput> | Prisma.CadastroAnimalCreateWithoutPorteInput[] | Prisma.CadastroAnimalUncheckedCreateWithoutPorteInput[];
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutPorteInput | Prisma.CadastroAnimalCreateOrConnectWithoutPorteInput[];
    createMany?: Prisma.CadastroAnimalCreateManyPorteInputEnvelope;
    connect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
};
export type CadastroAnimalUpdateManyWithoutPorteNestedInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutPorteInput, Prisma.CadastroAnimalUncheckedCreateWithoutPorteInput> | Prisma.CadastroAnimalCreateWithoutPorteInput[] | Prisma.CadastroAnimalUncheckedCreateWithoutPorteInput[];
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutPorteInput | Prisma.CadastroAnimalCreateOrConnectWithoutPorteInput[];
    upsert?: Prisma.CadastroAnimalUpsertWithWhereUniqueWithoutPorteInput | Prisma.CadastroAnimalUpsertWithWhereUniqueWithoutPorteInput[];
    createMany?: Prisma.CadastroAnimalCreateManyPorteInputEnvelope;
    set?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    disconnect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    delete?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    connect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    update?: Prisma.CadastroAnimalUpdateWithWhereUniqueWithoutPorteInput | Prisma.CadastroAnimalUpdateWithWhereUniqueWithoutPorteInput[];
    updateMany?: Prisma.CadastroAnimalUpdateManyWithWhereWithoutPorteInput | Prisma.CadastroAnimalUpdateManyWithWhereWithoutPorteInput[];
    deleteMany?: Prisma.CadastroAnimalScalarWhereInput | Prisma.CadastroAnimalScalarWhereInput[];
};
export type CadastroAnimalUncheckedUpdateManyWithoutPorteNestedInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutPorteInput, Prisma.CadastroAnimalUncheckedCreateWithoutPorteInput> | Prisma.CadastroAnimalCreateWithoutPorteInput[] | Prisma.CadastroAnimalUncheckedCreateWithoutPorteInput[];
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutPorteInput | Prisma.CadastroAnimalCreateOrConnectWithoutPorteInput[];
    upsert?: Prisma.CadastroAnimalUpsertWithWhereUniqueWithoutPorteInput | Prisma.CadastroAnimalUpsertWithWhereUniqueWithoutPorteInput[];
    createMany?: Prisma.CadastroAnimalCreateManyPorteInputEnvelope;
    set?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    disconnect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    delete?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    connect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    update?: Prisma.CadastroAnimalUpdateWithWhereUniqueWithoutPorteInput | Prisma.CadastroAnimalUpdateWithWhereUniqueWithoutPorteInput[];
    updateMany?: Prisma.CadastroAnimalUpdateManyWithWhereWithoutPorteInput | Prisma.CadastroAnimalUpdateManyWithWhereWithoutPorteInput[];
    deleteMany?: Prisma.CadastroAnimalScalarWhereInput | Prisma.CadastroAnimalScalarWhereInput[];
};
export type CadastroAnimalCreateNestedManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput> | Prisma.CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[] | Prisma.CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalCreateOrConnectWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    createMany?: Prisma.CadastroAnimalCreateManyTipo_animal_cadastro_animal_tipo_animalTotipo_animalInputEnvelope;
    connect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
};
export type CadastroAnimalUncheckedCreateNestedManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput> | Prisma.CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[] | Prisma.CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalCreateOrConnectWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    createMany?: Prisma.CadastroAnimalCreateManyTipo_animal_cadastro_animal_tipo_animalTotipo_animalInputEnvelope;
    connect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
};
export type CadastroAnimalUpdateManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput> | Prisma.CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[] | Prisma.CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalCreateOrConnectWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    upsert?: Prisma.CadastroAnimalUpsertWithWhereUniqueWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalUpsertWithWhereUniqueWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    createMany?: Prisma.CadastroAnimalCreateManyTipo_animal_cadastro_animal_tipo_animalTotipo_animalInputEnvelope;
    set?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    disconnect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    delete?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    connect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    update?: Prisma.CadastroAnimalUpdateWithWhereUniqueWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalUpdateWithWhereUniqueWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    updateMany?: Prisma.CadastroAnimalUpdateManyWithWhereWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalUpdateManyWithWhereWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    deleteMany?: Prisma.CadastroAnimalScalarWhereInput | Prisma.CadastroAnimalScalarWhereInput[];
};
export type CadastroAnimalUncheckedUpdateManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput> | Prisma.CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[] | Prisma.CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalCreateOrConnectWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    upsert?: Prisma.CadastroAnimalUpsertWithWhereUniqueWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalUpsertWithWhereUniqueWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    createMany?: Prisma.CadastroAnimalCreateManyTipo_animal_cadastro_animal_tipo_animalTotipo_animalInputEnvelope;
    set?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    disconnect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    delete?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    connect?: Prisma.CadastroAnimalWhereUniqueInput | Prisma.CadastroAnimalWhereUniqueInput[];
    update?: Prisma.CadastroAnimalUpdateWithWhereUniqueWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalUpdateWithWhereUniqueWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    updateMany?: Prisma.CadastroAnimalUpdateManyWithWhereWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalUpdateManyWithWhereWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    deleteMany?: Prisma.CadastroAnimalScalarWhereInput | Prisma.CadastroAnimalScalarWhereInput[];
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type CadastroAnimalCreateNestedOneWithoutImagemInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutImagemInput, Prisma.CadastroAnimalUncheckedCreateWithoutImagemInput>;
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutImagemInput;
    connect?: Prisma.CadastroAnimalWhereUniqueInput;
};
export type CadastroAnimalUpdateOneRequiredWithoutImagemNestedInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutImagemInput, Prisma.CadastroAnimalUncheckedCreateWithoutImagemInput>;
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutImagemInput;
    upsert?: Prisma.CadastroAnimalUpsertWithoutImagemInput;
    connect?: Prisma.CadastroAnimalWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CadastroAnimalUpdateToOneWithWhereWithoutImagemInput, Prisma.CadastroAnimalUpdateWithoutImagemInput>, Prisma.CadastroAnimalUncheckedUpdateWithoutImagemInput>;
};
export type CadastroAnimalCreateNestedOneWithoutAdotanteInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutAdotanteInput, Prisma.CadastroAnimalUncheckedCreateWithoutAdotanteInput>;
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutAdotanteInput;
    connect?: Prisma.CadastroAnimalWhereUniqueInput;
};
export type CadastroAnimalUpdateOneRequiredWithoutAdotanteNestedInput = {
    create?: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutAdotanteInput, Prisma.CadastroAnimalUncheckedCreateWithoutAdotanteInput>;
    connectOrCreate?: Prisma.CadastroAnimalCreateOrConnectWithoutAdotanteInput;
    upsert?: Prisma.CadastroAnimalUpsertWithoutAdotanteInput;
    connect?: Prisma.CadastroAnimalWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CadastroAnimalUpdateToOneWithWhereWithoutAdotanteInput, Prisma.CadastroAnimalUpdateWithoutAdotanteInput>, Prisma.CadastroAnimalUncheckedUpdateWithoutAdotanteInput>;
};
export type CadastroAnimalCreateWithoutPorteInput = {
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    adotante?: Prisma.AdotanteCreateNestedManyWithoutCadastro_animalInput;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal: Prisma.TipoAnimalCreateNestedOneWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput;
    imagem?: Prisma.ImagemCreateNestedManyWithoutCadastro_animalInput;
};
export type CadastroAnimalUncheckedCreateWithoutPorteInput = {
    id?: number;
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    tipo_animal: number;
    adotante?: Prisma.AdotanteUncheckedCreateNestedManyWithoutCadastro_animalInput;
    imagem?: Prisma.ImagemUncheckedCreateNestedManyWithoutCadastro_animalInput;
};
export type CadastroAnimalCreateOrConnectWithoutPorteInput = {
    where: Prisma.CadastroAnimalWhereUniqueInput;
    create: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutPorteInput, Prisma.CadastroAnimalUncheckedCreateWithoutPorteInput>;
};
export type CadastroAnimalCreateManyPorteInputEnvelope = {
    data: Prisma.CadastroAnimalCreateManyPorteInput | Prisma.CadastroAnimalCreateManyPorteInput[];
    skipDuplicates?: boolean;
};
export type CadastroAnimalUpsertWithWhereUniqueWithoutPorteInput = {
    where: Prisma.CadastroAnimalWhereUniqueInput;
    update: Prisma.XOR<Prisma.CadastroAnimalUpdateWithoutPorteInput, Prisma.CadastroAnimalUncheckedUpdateWithoutPorteInput>;
    create: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutPorteInput, Prisma.CadastroAnimalUncheckedCreateWithoutPorteInput>;
};
export type CadastroAnimalUpdateWithWhereUniqueWithoutPorteInput = {
    where: Prisma.CadastroAnimalWhereUniqueInput;
    data: Prisma.XOR<Prisma.CadastroAnimalUpdateWithoutPorteInput, Prisma.CadastroAnimalUncheckedUpdateWithoutPorteInput>;
};
export type CadastroAnimalUpdateManyWithWhereWithoutPorteInput = {
    where: Prisma.CadastroAnimalScalarWhereInput;
    data: Prisma.XOR<Prisma.CadastroAnimalUpdateManyMutationInput, Prisma.CadastroAnimalUncheckedUpdateManyWithoutPorteInput>;
};
export type CadastroAnimalScalarWhereInput = {
    AND?: Prisma.CadastroAnimalScalarWhereInput | Prisma.CadastroAnimalScalarWhereInput[];
    OR?: Prisma.CadastroAnimalScalarWhereInput[];
    NOT?: Prisma.CadastroAnimalScalarWhereInput | Prisma.CadastroAnimalScalarWhereInput[];
    id?: Prisma.IntFilter<"CadastroAnimal"> | number;
    nome?: Prisma.StringFilter<"CadastroAnimal"> | string;
    raca?: Prisma.StringFilter<"CadastroAnimal"> | string;
    idade?: Prisma.IntFilter<"CadastroAnimal"> | number;
    disponivel?: Prisma.IntFilter<"CadastroAnimal"> | number;
    biografia?: Prisma.StringNullableFilter<"CadastroAnimal"> | string | null;
    cidade?: Prisma.StringFilter<"CadastroAnimal"> | string;
    estado?: Prisma.StringFilter<"CadastroAnimal"> | string;
    tipo_animal?: Prisma.IntFilter<"CadastroAnimal"> | number;
    porte_animal?: Prisma.IntFilter<"CadastroAnimal"> | number;
};
export type CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    adotante?: Prisma.AdotanteCreateNestedManyWithoutCadastro_animalInput;
    porte: Prisma.PorteCreateNestedOneWithoutCadastro_animalInput;
    imagem?: Prisma.ImagemCreateNestedManyWithoutCadastro_animalInput;
};
export type CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    id?: number;
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    porte_animal: number;
    adotante?: Prisma.AdotanteUncheckedCreateNestedManyWithoutCadastro_animalInput;
    imagem?: Prisma.ImagemUncheckedCreateNestedManyWithoutCadastro_animalInput;
};
export type CadastroAnimalCreateOrConnectWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    where: Prisma.CadastroAnimalWhereUniqueInput;
    create: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
};
export type CadastroAnimalCreateManyTipo_animal_cadastro_animal_tipo_animalTotipo_animalInputEnvelope = {
    data: Prisma.CadastroAnimalCreateManyTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput | Prisma.CadastroAnimalCreateManyTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput[];
    skipDuplicates?: boolean;
};
export type CadastroAnimalUpsertWithWhereUniqueWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    where: Prisma.CadastroAnimalWhereUniqueInput;
    update: Prisma.XOR<Prisma.CadastroAnimalUpdateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.CadastroAnimalUncheckedUpdateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
    create: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.CadastroAnimalUncheckedCreateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
};
export type CadastroAnimalUpdateWithWhereUniqueWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    where: Prisma.CadastroAnimalWhereUniqueInput;
    data: Prisma.XOR<Prisma.CadastroAnimalUpdateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput, Prisma.CadastroAnimalUncheckedUpdateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
};
export type CadastroAnimalUpdateManyWithWhereWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    where: Prisma.CadastroAnimalScalarWhereInput;
    data: Prisma.XOR<Prisma.CadastroAnimalUpdateManyMutationInput, Prisma.CadastroAnimalUncheckedUpdateManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput>;
};
export type CadastroAnimalCreateWithoutImagemInput = {
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    adotante?: Prisma.AdotanteCreateNestedManyWithoutCadastro_animalInput;
    porte: Prisma.PorteCreateNestedOneWithoutCadastro_animalInput;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal: Prisma.TipoAnimalCreateNestedOneWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput;
};
export type CadastroAnimalUncheckedCreateWithoutImagemInput = {
    id?: number;
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    tipo_animal: number;
    porte_animal: number;
    adotante?: Prisma.AdotanteUncheckedCreateNestedManyWithoutCadastro_animalInput;
};
export type CadastroAnimalCreateOrConnectWithoutImagemInput = {
    where: Prisma.CadastroAnimalWhereUniqueInput;
    create: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutImagemInput, Prisma.CadastroAnimalUncheckedCreateWithoutImagemInput>;
};
export type CadastroAnimalUpsertWithoutImagemInput = {
    update: Prisma.XOR<Prisma.CadastroAnimalUpdateWithoutImagemInput, Prisma.CadastroAnimalUncheckedUpdateWithoutImagemInput>;
    create: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutImagemInput, Prisma.CadastroAnimalUncheckedCreateWithoutImagemInput>;
    where?: Prisma.CadastroAnimalWhereInput;
};
export type CadastroAnimalUpdateToOneWithWhereWithoutImagemInput = {
    where?: Prisma.CadastroAnimalWhereInput;
    data: Prisma.XOR<Prisma.CadastroAnimalUpdateWithoutImagemInput, Prisma.CadastroAnimalUncheckedUpdateWithoutImagemInput>;
};
export type CadastroAnimalUpdateWithoutImagemInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    adotante?: Prisma.AdotanteUpdateManyWithoutCadastro_animalNestedInput;
    porte?: Prisma.PorteUpdateOneRequiredWithoutCadastro_animalNestedInput;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.TipoAnimalUpdateOneRequiredWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput;
};
export type CadastroAnimalUncheckedUpdateWithoutImagemInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo_animal?: Prisma.IntFieldUpdateOperationsInput | number;
    porte_animal?: Prisma.IntFieldUpdateOperationsInput | number;
    adotante?: Prisma.AdotanteUncheckedUpdateManyWithoutCadastro_animalNestedInput;
};
export type CadastroAnimalCreateWithoutAdotanteInput = {
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    porte: Prisma.PorteCreateNestedOneWithoutCadastro_animalInput;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal: Prisma.TipoAnimalCreateNestedOneWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalInput;
    imagem?: Prisma.ImagemCreateNestedManyWithoutCadastro_animalInput;
};
export type CadastroAnimalUncheckedCreateWithoutAdotanteInput = {
    id?: number;
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    tipo_animal: number;
    porte_animal: number;
    imagem?: Prisma.ImagemUncheckedCreateNestedManyWithoutCadastro_animalInput;
};
export type CadastroAnimalCreateOrConnectWithoutAdotanteInput = {
    where: Prisma.CadastroAnimalWhereUniqueInput;
    create: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutAdotanteInput, Prisma.CadastroAnimalUncheckedCreateWithoutAdotanteInput>;
};
export type CadastroAnimalUpsertWithoutAdotanteInput = {
    update: Prisma.XOR<Prisma.CadastroAnimalUpdateWithoutAdotanteInput, Prisma.CadastroAnimalUncheckedUpdateWithoutAdotanteInput>;
    create: Prisma.XOR<Prisma.CadastroAnimalCreateWithoutAdotanteInput, Prisma.CadastroAnimalUncheckedCreateWithoutAdotanteInput>;
    where?: Prisma.CadastroAnimalWhereInput;
};
export type CadastroAnimalUpdateToOneWithWhereWithoutAdotanteInput = {
    where?: Prisma.CadastroAnimalWhereInput;
    data: Prisma.XOR<Prisma.CadastroAnimalUpdateWithoutAdotanteInput, Prisma.CadastroAnimalUncheckedUpdateWithoutAdotanteInput>;
};
export type CadastroAnimalUpdateWithoutAdotanteInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    porte?: Prisma.PorteUpdateOneRequiredWithoutCadastro_animalNestedInput;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.TipoAnimalUpdateOneRequiredWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput;
    imagem?: Prisma.ImagemUpdateManyWithoutCadastro_animalNestedInput;
};
export type CadastroAnimalUncheckedUpdateWithoutAdotanteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo_animal?: Prisma.IntFieldUpdateOperationsInput | number;
    porte_animal?: Prisma.IntFieldUpdateOperationsInput | number;
    imagem?: Prisma.ImagemUncheckedUpdateManyWithoutCadastro_animalNestedInput;
};
export type CadastroAnimalCreateManyPorteInput = {
    id?: number;
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    tipo_animal: number;
};
export type CadastroAnimalUpdateWithoutPorteInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    adotante?: Prisma.AdotanteUpdateManyWithoutCadastro_animalNestedInput;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: Prisma.TipoAnimalUpdateOneRequiredWithoutCadastro_animal_cadastro_animal_tipo_animalTotipo_animalNestedInput;
    imagem?: Prisma.ImagemUpdateManyWithoutCadastro_animalNestedInput;
};
export type CadastroAnimalUncheckedUpdateWithoutPorteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo_animal?: Prisma.IntFieldUpdateOperationsInput | number;
    adotante?: Prisma.AdotanteUncheckedUpdateManyWithoutCadastro_animalNestedInput;
    imagem?: Prisma.ImagemUncheckedUpdateManyWithoutCadastro_animalNestedInput;
};
export type CadastroAnimalUncheckedUpdateManyWithoutPorteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo_animal?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CadastroAnimalCreateManyTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    id?: number;
    nome: string;
    raca: string;
    idade: number;
    disponivel: number;
    biografia?: string | null;
    cidade: string;
    estado: string;
    porte_animal: number;
};
export type CadastroAnimalUpdateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    adotante?: Prisma.AdotanteUpdateManyWithoutCadastro_animalNestedInput;
    porte?: Prisma.PorteUpdateOneRequiredWithoutCadastro_animalNestedInput;
    imagem?: Prisma.ImagemUpdateManyWithoutCadastro_animalNestedInput;
};
export type CadastroAnimalUncheckedUpdateWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    porte_animal?: Prisma.IntFieldUpdateOperationsInput | number;
    adotante?: Prisma.AdotanteUncheckedUpdateManyWithoutCadastro_animalNestedInput;
    imagem?: Prisma.ImagemUncheckedUpdateManyWithoutCadastro_animalNestedInput;
};
export type CadastroAnimalUncheckedUpdateManyWithoutTipo_animal_cadastro_animal_tipo_animalTotipo_animalInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    raca?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    disponivel?: Prisma.IntFieldUpdateOperationsInput | number;
    biografia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    porte_animal?: Prisma.IntFieldUpdateOperationsInput | number;
};
/**
 * Count Type CadastroAnimalCountOutputType
 */
export type CadastroAnimalCountOutputType = {
    adotante: number;
    imagem: number;
};
export type CadastroAnimalCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    adotante?: boolean | CadastroAnimalCountOutputTypeCountAdotanteArgs;
    imagem?: boolean | CadastroAnimalCountOutputTypeCountImagemArgs;
};
/**
 * CadastroAnimalCountOutputType without action
 */
export type CadastroAnimalCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CadastroAnimalCountOutputType
     */
    select?: Prisma.CadastroAnimalCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * CadastroAnimalCountOutputType without action
 */
export type CadastroAnimalCountOutputTypeCountAdotanteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdotanteWhereInput;
};
/**
 * CadastroAnimalCountOutputType without action
 */
export type CadastroAnimalCountOutputTypeCountImagemArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImagemWhereInput;
};
export type CadastroAnimalSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    raca?: boolean;
    idade?: boolean;
    disponivel?: boolean;
    biografia?: boolean;
    cidade?: boolean;
    estado?: boolean;
    tipo_animal?: boolean;
    porte_animal?: boolean;
    adotante?: boolean | Prisma.CadastroAnimal$adotanteArgs<ExtArgs>;
    porte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: boolean | Prisma.TipoAnimalDefaultArgs<ExtArgs>;
    imagem?: boolean | Prisma.CadastroAnimal$imagemArgs<ExtArgs>;
    _count?: boolean | Prisma.CadastroAnimalCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["cadastroAnimal"]>;
export type CadastroAnimalSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    raca?: boolean;
    idade?: boolean;
    disponivel?: boolean;
    biografia?: boolean;
    cidade?: boolean;
    estado?: boolean;
    tipo_animal?: boolean;
    porte_animal?: boolean;
    porte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: boolean | Prisma.TipoAnimalDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["cadastroAnimal"]>;
export type CadastroAnimalSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    raca?: boolean;
    idade?: boolean;
    disponivel?: boolean;
    biografia?: boolean;
    cidade?: boolean;
    estado?: boolean;
    tipo_animal?: boolean;
    porte_animal?: boolean;
    porte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: boolean | Prisma.TipoAnimalDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["cadastroAnimal"]>;
export type CadastroAnimalSelectScalar = {
    id?: boolean;
    nome?: boolean;
    raca?: boolean;
    idade?: boolean;
    disponivel?: boolean;
    biografia?: boolean;
    cidade?: boolean;
    estado?: boolean;
    tipo_animal?: boolean;
    porte_animal?: boolean;
};
export type CadastroAnimalOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nome" | "raca" | "idade" | "disponivel" | "biografia" | "cidade" | "estado" | "tipo_animal" | "porte_animal", ExtArgs["result"]["cadastroAnimal"]>;
export type CadastroAnimalInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    adotante?: boolean | Prisma.CadastroAnimal$adotanteArgs<ExtArgs>;
    porte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: boolean | Prisma.TipoAnimalDefaultArgs<ExtArgs>;
    imagem?: boolean | Prisma.CadastroAnimal$imagemArgs<ExtArgs>;
    _count?: boolean | Prisma.CadastroAnimalCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CadastroAnimalIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    porte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: boolean | Prisma.TipoAnimalDefaultArgs<ExtArgs>;
};
export type CadastroAnimalIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    porte?: boolean | Prisma.PorteDefaultArgs<ExtArgs>;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal?: boolean | Prisma.TipoAnimalDefaultArgs<ExtArgs>;
};
export type $CadastroAnimalPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CadastroAnimal";
    objects: {
        adotante: Prisma.$AdotantePayload<ExtArgs>[];
        porte: Prisma.$PortePayload<ExtArgs>;
        tipo_animal_cadastro_animal_tipo_animalTotipo_animal: Prisma.$TipoAnimalPayload<ExtArgs>;
        imagem: Prisma.$ImagemPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        nome: string;
        raca: string;
        idade: number;
        disponivel: number;
        biografia: string | null;
        cidade: string;
        estado: string;
        tipo_animal: number;
        porte_animal: number;
    }, ExtArgs["result"]["cadastroAnimal"]>;
    composites: {};
};
export type CadastroAnimalGetPayload<S extends boolean | null | undefined | CadastroAnimalDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload, S>;
export type CadastroAnimalCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CadastroAnimalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CadastroAnimalCountAggregateInputType | true;
};
export interface CadastroAnimalDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CadastroAnimal'];
        meta: {
            name: 'CadastroAnimal';
        };
    };
    /**
     * Find zero or one CadastroAnimal that matches the filter.
     * @param {CadastroAnimalFindUniqueArgs} args - Arguments to find a CadastroAnimal
     * @example
     * // Get one CadastroAnimal
     * const cadastroAnimal = await prisma.cadastroAnimal.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CadastroAnimalFindUniqueArgs>(args: Prisma.SelectSubset<T, CadastroAnimalFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CadastroAnimalClient<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one CadastroAnimal that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CadastroAnimalFindUniqueOrThrowArgs} args - Arguments to find a CadastroAnimal
     * @example
     * // Get one CadastroAnimal
     * const cadastroAnimal = await prisma.cadastroAnimal.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CadastroAnimalFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CadastroAnimalFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CadastroAnimalClient<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first CadastroAnimal that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CadastroAnimalFindFirstArgs} args - Arguments to find a CadastroAnimal
     * @example
     * // Get one CadastroAnimal
     * const cadastroAnimal = await prisma.cadastroAnimal.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CadastroAnimalFindFirstArgs>(args?: Prisma.SelectSubset<T, CadastroAnimalFindFirstArgs<ExtArgs>>): Prisma.Prisma__CadastroAnimalClient<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first CadastroAnimal that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CadastroAnimalFindFirstOrThrowArgs} args - Arguments to find a CadastroAnimal
     * @example
     * // Get one CadastroAnimal
     * const cadastroAnimal = await prisma.cadastroAnimal.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CadastroAnimalFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CadastroAnimalFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CadastroAnimalClient<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more CadastroAnimals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CadastroAnimalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CadastroAnimals
     * const cadastroAnimals = await prisma.cadastroAnimal.findMany()
     *
     * // Get first 10 CadastroAnimals
     * const cadastroAnimals = await prisma.cadastroAnimal.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const cadastroAnimalWithIdOnly = await prisma.cadastroAnimal.findMany({ select: { id: true } })
     *
     */
    findMany<T extends CadastroAnimalFindManyArgs>(args?: Prisma.SelectSubset<T, CadastroAnimalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a CadastroAnimal.
     * @param {CadastroAnimalCreateArgs} args - Arguments to create a CadastroAnimal.
     * @example
     * // Create one CadastroAnimal
     * const CadastroAnimal = await prisma.cadastroAnimal.create({
     *   data: {
     *     // ... data to create a CadastroAnimal
     *   }
     * })
     *
     */
    create<T extends CadastroAnimalCreateArgs>(args: Prisma.SelectSubset<T, CadastroAnimalCreateArgs<ExtArgs>>): Prisma.Prisma__CadastroAnimalClient<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many CadastroAnimals.
     * @param {CadastroAnimalCreateManyArgs} args - Arguments to create many CadastroAnimals.
     * @example
     * // Create many CadastroAnimals
     * const cadastroAnimal = await prisma.cadastroAnimal.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends CadastroAnimalCreateManyArgs>(args?: Prisma.SelectSubset<T, CadastroAnimalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many CadastroAnimals and returns the data saved in the database.
     * @param {CadastroAnimalCreateManyAndReturnArgs} args - Arguments to create many CadastroAnimals.
     * @example
     * // Create many CadastroAnimals
     * const cadastroAnimal = await prisma.cadastroAnimal.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many CadastroAnimals and only return the `id`
     * const cadastroAnimalWithIdOnly = await prisma.cadastroAnimal.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends CadastroAnimalCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CadastroAnimalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a CadastroAnimal.
     * @param {CadastroAnimalDeleteArgs} args - Arguments to delete one CadastroAnimal.
     * @example
     * // Delete one CadastroAnimal
     * const CadastroAnimal = await prisma.cadastroAnimal.delete({
     *   where: {
     *     // ... filter to delete one CadastroAnimal
     *   }
     * })
     *
     */
    delete<T extends CadastroAnimalDeleteArgs>(args: Prisma.SelectSubset<T, CadastroAnimalDeleteArgs<ExtArgs>>): Prisma.Prisma__CadastroAnimalClient<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one CadastroAnimal.
     * @param {CadastroAnimalUpdateArgs} args - Arguments to update one CadastroAnimal.
     * @example
     * // Update one CadastroAnimal
     * const cadastroAnimal = await prisma.cadastroAnimal.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends CadastroAnimalUpdateArgs>(args: Prisma.SelectSubset<T, CadastroAnimalUpdateArgs<ExtArgs>>): Prisma.Prisma__CadastroAnimalClient<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more CadastroAnimals.
     * @param {CadastroAnimalDeleteManyArgs} args - Arguments to filter CadastroAnimals to delete.
     * @example
     * // Delete a few CadastroAnimals
     * const { count } = await prisma.cadastroAnimal.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends CadastroAnimalDeleteManyArgs>(args?: Prisma.SelectSubset<T, CadastroAnimalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more CadastroAnimals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CadastroAnimalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CadastroAnimals
     * const cadastroAnimal = await prisma.cadastroAnimal.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends CadastroAnimalUpdateManyArgs>(args: Prisma.SelectSubset<T, CadastroAnimalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more CadastroAnimals and returns the data updated in the database.
     * @param {CadastroAnimalUpdateManyAndReturnArgs} args - Arguments to update many CadastroAnimals.
     * @example
     * // Update many CadastroAnimals
     * const cadastroAnimal = await prisma.cadastroAnimal.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more CadastroAnimals and only return the `id`
     * const cadastroAnimalWithIdOnly = await prisma.cadastroAnimal.updateManyAndReturn({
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
    updateManyAndReturn<T extends CadastroAnimalUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CadastroAnimalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one CadastroAnimal.
     * @param {CadastroAnimalUpsertArgs} args - Arguments to update or create a CadastroAnimal.
     * @example
     * // Update or create a CadastroAnimal
     * const cadastroAnimal = await prisma.cadastroAnimal.upsert({
     *   create: {
     *     // ... data to create a CadastroAnimal
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CadastroAnimal we want to update
     *   }
     * })
     */
    upsert<T extends CadastroAnimalUpsertArgs>(args: Prisma.SelectSubset<T, CadastroAnimalUpsertArgs<ExtArgs>>): Prisma.Prisma__CadastroAnimalClient<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of CadastroAnimals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CadastroAnimalCountArgs} args - Arguments to filter CadastroAnimals to count.
     * @example
     * // Count the number of CadastroAnimals
     * const count = await prisma.cadastroAnimal.count({
     *   where: {
     *     // ... the filter for the CadastroAnimals we want to count
     *   }
     * })
    **/
    count<T extends CadastroAnimalCountArgs>(args?: Prisma.Subset<T, CadastroAnimalCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CadastroAnimalCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a CadastroAnimal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CadastroAnimalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CadastroAnimalAggregateArgs>(args: Prisma.Subset<T, CadastroAnimalAggregateArgs>): Prisma.PrismaPromise<GetCadastroAnimalAggregateType<T>>;
    /**
     * Group by CadastroAnimal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CadastroAnimalGroupByArgs} args - Group by arguments.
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
    groupBy<T extends CadastroAnimalGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CadastroAnimalGroupByArgs['orderBy'];
    } : {
        orderBy?: CadastroAnimalGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CadastroAnimalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCadastroAnimalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the CadastroAnimal model
     */
    readonly fields: CadastroAnimalFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for CadastroAnimal.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__CadastroAnimalClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    adotante<T extends Prisma.CadastroAnimal$adotanteArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CadastroAnimal$adotanteArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    porte<T extends Prisma.PorteDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PorteDefaultArgs<ExtArgs>>): Prisma.Prisma__PorteClient<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    tipo_animal_cadastro_animal_tipo_animalTotipo_animal<T extends Prisma.TipoAnimalDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TipoAnimalDefaultArgs<ExtArgs>>): Prisma.Prisma__TipoAnimalClient<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    imagem<T extends Prisma.CadastroAnimal$imagemArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CadastroAnimal$imagemArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImagemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the CadastroAnimal model
 */
export interface CadastroAnimalFieldRefs {
    readonly id: Prisma.FieldRef<"CadastroAnimal", 'Int'>;
    readonly nome: Prisma.FieldRef<"CadastroAnimal", 'String'>;
    readonly raca: Prisma.FieldRef<"CadastroAnimal", 'String'>;
    readonly idade: Prisma.FieldRef<"CadastroAnimal", 'Int'>;
    readonly disponivel: Prisma.FieldRef<"CadastroAnimal", 'Int'>;
    readonly biografia: Prisma.FieldRef<"CadastroAnimal", 'String'>;
    readonly cidade: Prisma.FieldRef<"CadastroAnimal", 'String'>;
    readonly estado: Prisma.FieldRef<"CadastroAnimal", 'String'>;
    readonly tipo_animal: Prisma.FieldRef<"CadastroAnimal", 'Int'>;
    readonly porte_animal: Prisma.FieldRef<"CadastroAnimal", 'Int'>;
}
/**
 * CadastroAnimal findUnique
 */
export type CadastroAnimalFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which CadastroAnimal to fetch.
     */
    where: Prisma.CadastroAnimalWhereUniqueInput;
};
/**
 * CadastroAnimal findUniqueOrThrow
 */
export type CadastroAnimalFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which CadastroAnimal to fetch.
     */
    where: Prisma.CadastroAnimalWhereUniqueInput;
};
/**
 * CadastroAnimal findFirst
 */
export type CadastroAnimalFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which CadastroAnimal to fetch.
     */
    where?: Prisma.CadastroAnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CadastroAnimals to fetch.
     */
    orderBy?: Prisma.CadastroAnimalOrderByWithRelationInput | Prisma.CadastroAnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for CadastroAnimals.
     */
    cursor?: Prisma.CadastroAnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CadastroAnimals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CadastroAnimals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CadastroAnimals.
     */
    distinct?: Prisma.CadastroAnimalScalarFieldEnum | Prisma.CadastroAnimalScalarFieldEnum[];
};
/**
 * CadastroAnimal findFirstOrThrow
 */
export type CadastroAnimalFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which CadastroAnimal to fetch.
     */
    where?: Prisma.CadastroAnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CadastroAnimals to fetch.
     */
    orderBy?: Prisma.CadastroAnimalOrderByWithRelationInput | Prisma.CadastroAnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for CadastroAnimals.
     */
    cursor?: Prisma.CadastroAnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CadastroAnimals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CadastroAnimals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CadastroAnimals.
     */
    distinct?: Prisma.CadastroAnimalScalarFieldEnum | Prisma.CadastroAnimalScalarFieldEnum[];
};
/**
 * CadastroAnimal findMany
 */
export type CadastroAnimalFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which CadastroAnimals to fetch.
     */
    where?: Prisma.CadastroAnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CadastroAnimals to fetch.
     */
    orderBy?: Prisma.CadastroAnimalOrderByWithRelationInput | Prisma.CadastroAnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing CadastroAnimals.
     */
    cursor?: Prisma.CadastroAnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CadastroAnimals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CadastroAnimals.
     */
    skip?: number;
    distinct?: Prisma.CadastroAnimalScalarFieldEnum | Prisma.CadastroAnimalScalarFieldEnum[];
};
/**
 * CadastroAnimal create
 */
export type CadastroAnimalCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a CadastroAnimal.
     */
    data: Prisma.XOR<Prisma.CadastroAnimalCreateInput, Prisma.CadastroAnimalUncheckedCreateInput>;
};
/**
 * CadastroAnimal createMany
 */
export type CadastroAnimalCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many CadastroAnimals.
     */
    data: Prisma.CadastroAnimalCreateManyInput | Prisma.CadastroAnimalCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * CadastroAnimal createManyAndReturn
 */
export type CadastroAnimalCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CadastroAnimal
     */
    select?: Prisma.CadastroAnimalSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the CadastroAnimal
     */
    omit?: Prisma.CadastroAnimalOmit<ExtArgs> | null;
    /**
     * The data used to create many CadastroAnimals.
     */
    data: Prisma.CadastroAnimalCreateManyInput | Prisma.CadastroAnimalCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CadastroAnimalIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * CadastroAnimal update
 */
export type CadastroAnimalUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a CadastroAnimal.
     */
    data: Prisma.XOR<Prisma.CadastroAnimalUpdateInput, Prisma.CadastroAnimalUncheckedUpdateInput>;
    /**
     * Choose, which CadastroAnimal to update.
     */
    where: Prisma.CadastroAnimalWhereUniqueInput;
};
/**
 * CadastroAnimal updateMany
 */
export type CadastroAnimalUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update CadastroAnimals.
     */
    data: Prisma.XOR<Prisma.CadastroAnimalUpdateManyMutationInput, Prisma.CadastroAnimalUncheckedUpdateManyInput>;
    /**
     * Filter which CadastroAnimals to update
     */
    where?: Prisma.CadastroAnimalWhereInput;
    /**
     * Limit how many CadastroAnimals to update.
     */
    limit?: number;
};
/**
 * CadastroAnimal updateManyAndReturn
 */
export type CadastroAnimalUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CadastroAnimal
     */
    select?: Prisma.CadastroAnimalSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the CadastroAnimal
     */
    omit?: Prisma.CadastroAnimalOmit<ExtArgs> | null;
    /**
     * The data used to update CadastroAnimals.
     */
    data: Prisma.XOR<Prisma.CadastroAnimalUpdateManyMutationInput, Prisma.CadastroAnimalUncheckedUpdateManyInput>;
    /**
     * Filter which CadastroAnimals to update
     */
    where?: Prisma.CadastroAnimalWhereInput;
    /**
     * Limit how many CadastroAnimals to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CadastroAnimalIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * CadastroAnimal upsert
 */
export type CadastroAnimalUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the CadastroAnimal to update in case it exists.
     */
    where: Prisma.CadastroAnimalWhereUniqueInput;
    /**
     * In case the CadastroAnimal found by the `where` argument doesn't exist, create a new CadastroAnimal with this data.
     */
    create: Prisma.XOR<Prisma.CadastroAnimalCreateInput, Prisma.CadastroAnimalUncheckedCreateInput>;
    /**
     * In case the CadastroAnimal was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.CadastroAnimalUpdateInput, Prisma.CadastroAnimalUncheckedUpdateInput>;
};
/**
 * CadastroAnimal delete
 */
export type CadastroAnimalDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which CadastroAnimal to delete.
     */
    where: Prisma.CadastroAnimalWhereUniqueInput;
};
/**
 * CadastroAnimal deleteMany
 */
export type CadastroAnimalDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which CadastroAnimals to delete
     */
    where?: Prisma.CadastroAnimalWhereInput;
    /**
     * Limit how many CadastroAnimals to delete.
     */
    limit?: number;
};
/**
 * CadastroAnimal.adotante
 */
export type CadastroAnimal$adotanteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adotante
     */
    select?: Prisma.AdotanteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adotante
     */
    omit?: Prisma.AdotanteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdotanteInclude<ExtArgs> | null;
    where?: Prisma.AdotanteWhereInput;
    orderBy?: Prisma.AdotanteOrderByWithRelationInput | Prisma.AdotanteOrderByWithRelationInput[];
    cursor?: Prisma.AdotanteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdotanteScalarFieldEnum | Prisma.AdotanteScalarFieldEnum[];
};
/**
 * CadastroAnimal.imagem
 */
export type CadastroAnimal$imagemArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Imagem
     */
    select?: Prisma.ImagemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Imagem
     */
    omit?: Prisma.ImagemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ImagemInclude<ExtArgs> | null;
    where?: Prisma.ImagemWhereInput;
    orderBy?: Prisma.ImagemOrderByWithRelationInput | Prisma.ImagemOrderByWithRelationInput[];
    cursor?: Prisma.ImagemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ImagemScalarFieldEnum | Prisma.ImagemScalarFieldEnum[];
};
/**
 * CadastroAnimal without action
 */
export type CadastroAnimalDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=CadastroAnimal.d.ts.map