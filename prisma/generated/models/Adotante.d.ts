import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Adotante
 *
 */
export type AdotanteModel = runtime.Types.Result.DefaultSelection<Prisma.$AdotantePayload>;
export type AggregateAdotante = {
    _count: AdotanteCountAggregateOutputType | null;
    _avg: AdotanteAvgAggregateOutputType | null;
    _sum: AdotanteSumAggregateOutputType | null;
    _min: AdotanteMinAggregateOutputType | null;
    _max: AdotanteMaxAggregateOutputType | null;
};
export type AdotanteAvgAggregateOutputType = {
    id: number | null;
    animal_id: number | null;
};
export type AdotanteSumAggregateOutputType = {
    id: number | null;
    animal_id: number | null;
};
export type AdotanteMinAggregateOutputType = {
    id: number | null;
    nome: string | null;
    endereco: string | null;
    animal_id: number | null;
    data_adocao: Date | null;
};
export type AdotanteMaxAggregateOutputType = {
    id: number | null;
    nome: string | null;
    endereco: string | null;
    animal_id: number | null;
    data_adocao: Date | null;
};
export type AdotanteCountAggregateOutputType = {
    id: number;
    nome: number;
    endereco: number;
    animal_id: number;
    data_adocao: number;
    _all: number;
};
export type AdotanteAvgAggregateInputType = {
    id?: true;
    animal_id?: true;
};
export type AdotanteSumAggregateInputType = {
    id?: true;
    animal_id?: true;
};
export type AdotanteMinAggregateInputType = {
    id?: true;
    nome?: true;
    endereco?: true;
    animal_id?: true;
    data_adocao?: true;
};
export type AdotanteMaxAggregateInputType = {
    id?: true;
    nome?: true;
    endereco?: true;
    animal_id?: true;
    data_adocao?: true;
};
export type AdotanteCountAggregateInputType = {
    id?: true;
    nome?: true;
    endereco?: true;
    animal_id?: true;
    data_adocao?: true;
    _all?: true;
};
export type AdotanteAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Adotante to aggregate.
     */
    where?: Prisma.AdotanteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Adotantes to fetch.
     */
    orderBy?: Prisma.AdotanteOrderByWithRelationInput | Prisma.AdotanteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AdotanteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Adotantes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Adotantes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Adotantes
    **/
    _count?: true | AdotanteCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AdotanteAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AdotanteSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AdotanteMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AdotanteMaxAggregateInputType;
};
export type GetAdotanteAggregateType<T extends AdotanteAggregateArgs> = {
    [P in keyof T & keyof AggregateAdotante]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAdotante[P]> : Prisma.GetScalarType<T[P], AggregateAdotante[P]>;
};
export type AdotanteGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdotanteWhereInput;
    orderBy?: Prisma.AdotanteOrderByWithAggregationInput | Prisma.AdotanteOrderByWithAggregationInput[];
    by: Prisma.AdotanteScalarFieldEnum[] | Prisma.AdotanteScalarFieldEnum;
    having?: Prisma.AdotanteScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AdotanteCountAggregateInputType | true;
    _avg?: AdotanteAvgAggregateInputType;
    _sum?: AdotanteSumAggregateInputType;
    _min?: AdotanteMinAggregateInputType;
    _max?: AdotanteMaxAggregateInputType;
};
export type AdotanteGroupByOutputType = {
    id: number;
    nome: string;
    endereco: string;
    animal_id: number;
    data_adocao: Date;
    _count: AdotanteCountAggregateOutputType | null;
    _avg: AdotanteAvgAggregateOutputType | null;
    _sum: AdotanteSumAggregateOutputType | null;
    _min: AdotanteMinAggregateOutputType | null;
    _max: AdotanteMaxAggregateOutputType | null;
};
type GetAdotanteGroupByPayload<T extends AdotanteGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AdotanteGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AdotanteGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AdotanteGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AdotanteGroupByOutputType[P]>;
}>>;
export type AdotanteWhereInput = {
    AND?: Prisma.AdotanteWhereInput | Prisma.AdotanteWhereInput[];
    OR?: Prisma.AdotanteWhereInput[];
    NOT?: Prisma.AdotanteWhereInput | Prisma.AdotanteWhereInput[];
    id?: Prisma.IntFilter<"Adotante"> | number;
    nome?: Prisma.StringFilter<"Adotante"> | string;
    endereco?: Prisma.StringFilter<"Adotante"> | string;
    animal_id?: Prisma.IntFilter<"Adotante"> | number;
    data_adocao?: Prisma.DateTimeFilter<"Adotante"> | Date | string;
    cadastro_animal?: Prisma.XOR<Prisma.CadastroAnimalScalarRelationFilter, Prisma.CadastroAnimalWhereInput>;
};
export type AdotanteOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    endereco?: Prisma.SortOrder;
    animal_id?: Prisma.SortOrder;
    data_adocao?: Prisma.SortOrder;
    cadastro_animal?: Prisma.CadastroAnimalOrderByWithRelationInput;
};
export type AdotanteWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.AdotanteWhereInput | Prisma.AdotanteWhereInput[];
    OR?: Prisma.AdotanteWhereInput[];
    NOT?: Prisma.AdotanteWhereInput | Prisma.AdotanteWhereInput[];
    nome?: Prisma.StringFilter<"Adotante"> | string;
    endereco?: Prisma.StringFilter<"Adotante"> | string;
    animal_id?: Prisma.IntFilter<"Adotante"> | number;
    data_adocao?: Prisma.DateTimeFilter<"Adotante"> | Date | string;
    cadastro_animal?: Prisma.XOR<Prisma.CadastroAnimalScalarRelationFilter, Prisma.CadastroAnimalWhereInput>;
}, "id">;
export type AdotanteOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    endereco?: Prisma.SortOrder;
    animal_id?: Prisma.SortOrder;
    data_adocao?: Prisma.SortOrder;
    _count?: Prisma.AdotanteCountOrderByAggregateInput;
    _avg?: Prisma.AdotanteAvgOrderByAggregateInput;
    _max?: Prisma.AdotanteMaxOrderByAggregateInput;
    _min?: Prisma.AdotanteMinOrderByAggregateInput;
    _sum?: Prisma.AdotanteSumOrderByAggregateInput;
};
export type AdotanteScalarWhereWithAggregatesInput = {
    AND?: Prisma.AdotanteScalarWhereWithAggregatesInput | Prisma.AdotanteScalarWhereWithAggregatesInput[];
    OR?: Prisma.AdotanteScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AdotanteScalarWhereWithAggregatesInput | Prisma.AdotanteScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Adotante"> | number;
    nome?: Prisma.StringWithAggregatesFilter<"Adotante"> | string;
    endereco?: Prisma.StringWithAggregatesFilter<"Adotante"> | string;
    animal_id?: Prisma.IntWithAggregatesFilter<"Adotante"> | number;
    data_adocao?: Prisma.DateTimeWithAggregatesFilter<"Adotante"> | Date | string;
};
export type AdotanteCreateInput = {
    nome: string;
    endereco: string;
    data_adocao: Date | string;
    cadastro_animal: Prisma.CadastroAnimalCreateNestedOneWithoutAdotanteInput;
};
export type AdotanteUncheckedCreateInput = {
    id?: number;
    nome: string;
    endereco: string;
    animal_id: number;
    data_adocao: Date | string;
};
export type AdotanteUpdateInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    endereco?: Prisma.StringFieldUpdateOperationsInput | string;
    data_adocao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    cadastro_animal?: Prisma.CadastroAnimalUpdateOneRequiredWithoutAdotanteNestedInput;
};
export type AdotanteUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    endereco?: Prisma.StringFieldUpdateOperationsInput | string;
    animal_id?: Prisma.IntFieldUpdateOperationsInput | number;
    data_adocao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdotanteCreateManyInput = {
    id?: number;
    nome: string;
    endereco: string;
    animal_id: number;
    data_adocao: Date | string;
};
export type AdotanteUpdateManyMutationInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    endereco?: Prisma.StringFieldUpdateOperationsInput | string;
    data_adocao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdotanteUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    endereco?: Prisma.StringFieldUpdateOperationsInput | string;
    animal_id?: Prisma.IntFieldUpdateOperationsInput | number;
    data_adocao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdotanteListRelationFilter = {
    every?: Prisma.AdotanteWhereInput;
    some?: Prisma.AdotanteWhereInput;
    none?: Prisma.AdotanteWhereInput;
};
export type AdotanteOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AdotanteCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    endereco?: Prisma.SortOrder;
    animal_id?: Prisma.SortOrder;
    data_adocao?: Prisma.SortOrder;
};
export type AdotanteAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    animal_id?: Prisma.SortOrder;
};
export type AdotanteMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    endereco?: Prisma.SortOrder;
    animal_id?: Prisma.SortOrder;
    data_adocao?: Prisma.SortOrder;
};
export type AdotanteMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    endereco?: Prisma.SortOrder;
    animal_id?: Prisma.SortOrder;
    data_adocao?: Prisma.SortOrder;
};
export type AdotanteSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    animal_id?: Prisma.SortOrder;
};
export type AdotanteCreateNestedManyWithoutCadastro_animalInput = {
    create?: Prisma.XOR<Prisma.AdotanteCreateWithoutCadastro_animalInput, Prisma.AdotanteUncheckedCreateWithoutCadastro_animalInput> | Prisma.AdotanteCreateWithoutCadastro_animalInput[] | Prisma.AdotanteUncheckedCreateWithoutCadastro_animalInput[];
    connectOrCreate?: Prisma.AdotanteCreateOrConnectWithoutCadastro_animalInput | Prisma.AdotanteCreateOrConnectWithoutCadastro_animalInput[];
    createMany?: Prisma.AdotanteCreateManyCadastro_animalInputEnvelope;
    connect?: Prisma.AdotanteWhereUniqueInput | Prisma.AdotanteWhereUniqueInput[];
};
export type AdotanteUncheckedCreateNestedManyWithoutCadastro_animalInput = {
    create?: Prisma.XOR<Prisma.AdotanteCreateWithoutCadastro_animalInput, Prisma.AdotanteUncheckedCreateWithoutCadastro_animalInput> | Prisma.AdotanteCreateWithoutCadastro_animalInput[] | Prisma.AdotanteUncheckedCreateWithoutCadastro_animalInput[];
    connectOrCreate?: Prisma.AdotanteCreateOrConnectWithoutCadastro_animalInput | Prisma.AdotanteCreateOrConnectWithoutCadastro_animalInput[];
    createMany?: Prisma.AdotanteCreateManyCadastro_animalInputEnvelope;
    connect?: Prisma.AdotanteWhereUniqueInput | Prisma.AdotanteWhereUniqueInput[];
};
export type AdotanteUpdateManyWithoutCadastro_animalNestedInput = {
    create?: Prisma.XOR<Prisma.AdotanteCreateWithoutCadastro_animalInput, Prisma.AdotanteUncheckedCreateWithoutCadastro_animalInput> | Prisma.AdotanteCreateWithoutCadastro_animalInput[] | Prisma.AdotanteUncheckedCreateWithoutCadastro_animalInput[];
    connectOrCreate?: Prisma.AdotanteCreateOrConnectWithoutCadastro_animalInput | Prisma.AdotanteCreateOrConnectWithoutCadastro_animalInput[];
    upsert?: Prisma.AdotanteUpsertWithWhereUniqueWithoutCadastro_animalInput | Prisma.AdotanteUpsertWithWhereUniqueWithoutCadastro_animalInput[];
    createMany?: Prisma.AdotanteCreateManyCadastro_animalInputEnvelope;
    set?: Prisma.AdotanteWhereUniqueInput | Prisma.AdotanteWhereUniqueInput[];
    disconnect?: Prisma.AdotanteWhereUniqueInput | Prisma.AdotanteWhereUniqueInput[];
    delete?: Prisma.AdotanteWhereUniqueInput | Prisma.AdotanteWhereUniqueInput[];
    connect?: Prisma.AdotanteWhereUniqueInput | Prisma.AdotanteWhereUniqueInput[];
    update?: Prisma.AdotanteUpdateWithWhereUniqueWithoutCadastro_animalInput | Prisma.AdotanteUpdateWithWhereUniqueWithoutCadastro_animalInput[];
    updateMany?: Prisma.AdotanteUpdateManyWithWhereWithoutCadastro_animalInput | Prisma.AdotanteUpdateManyWithWhereWithoutCadastro_animalInput[];
    deleteMany?: Prisma.AdotanteScalarWhereInput | Prisma.AdotanteScalarWhereInput[];
};
export type AdotanteUncheckedUpdateManyWithoutCadastro_animalNestedInput = {
    create?: Prisma.XOR<Prisma.AdotanteCreateWithoutCadastro_animalInput, Prisma.AdotanteUncheckedCreateWithoutCadastro_animalInput> | Prisma.AdotanteCreateWithoutCadastro_animalInput[] | Prisma.AdotanteUncheckedCreateWithoutCadastro_animalInput[];
    connectOrCreate?: Prisma.AdotanteCreateOrConnectWithoutCadastro_animalInput | Prisma.AdotanteCreateOrConnectWithoutCadastro_animalInput[];
    upsert?: Prisma.AdotanteUpsertWithWhereUniqueWithoutCadastro_animalInput | Prisma.AdotanteUpsertWithWhereUniqueWithoutCadastro_animalInput[];
    createMany?: Prisma.AdotanteCreateManyCadastro_animalInputEnvelope;
    set?: Prisma.AdotanteWhereUniqueInput | Prisma.AdotanteWhereUniqueInput[];
    disconnect?: Prisma.AdotanteWhereUniqueInput | Prisma.AdotanteWhereUniqueInput[];
    delete?: Prisma.AdotanteWhereUniqueInput | Prisma.AdotanteWhereUniqueInput[];
    connect?: Prisma.AdotanteWhereUniqueInput | Prisma.AdotanteWhereUniqueInput[];
    update?: Prisma.AdotanteUpdateWithWhereUniqueWithoutCadastro_animalInput | Prisma.AdotanteUpdateWithWhereUniqueWithoutCadastro_animalInput[];
    updateMany?: Prisma.AdotanteUpdateManyWithWhereWithoutCadastro_animalInput | Prisma.AdotanteUpdateManyWithWhereWithoutCadastro_animalInput[];
    deleteMany?: Prisma.AdotanteScalarWhereInput | Prisma.AdotanteScalarWhereInput[];
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type AdotanteCreateWithoutCadastro_animalInput = {
    nome: string;
    endereco: string;
    data_adocao: Date | string;
};
export type AdotanteUncheckedCreateWithoutCadastro_animalInput = {
    id?: number;
    nome: string;
    endereco: string;
    data_adocao: Date | string;
};
export type AdotanteCreateOrConnectWithoutCadastro_animalInput = {
    where: Prisma.AdotanteWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdotanteCreateWithoutCadastro_animalInput, Prisma.AdotanteUncheckedCreateWithoutCadastro_animalInput>;
};
export type AdotanteCreateManyCadastro_animalInputEnvelope = {
    data: Prisma.AdotanteCreateManyCadastro_animalInput | Prisma.AdotanteCreateManyCadastro_animalInput[];
    skipDuplicates?: boolean;
};
export type AdotanteUpsertWithWhereUniqueWithoutCadastro_animalInput = {
    where: Prisma.AdotanteWhereUniqueInput;
    update: Prisma.XOR<Prisma.AdotanteUpdateWithoutCadastro_animalInput, Prisma.AdotanteUncheckedUpdateWithoutCadastro_animalInput>;
    create: Prisma.XOR<Prisma.AdotanteCreateWithoutCadastro_animalInput, Prisma.AdotanteUncheckedCreateWithoutCadastro_animalInput>;
};
export type AdotanteUpdateWithWhereUniqueWithoutCadastro_animalInput = {
    where: Prisma.AdotanteWhereUniqueInput;
    data: Prisma.XOR<Prisma.AdotanteUpdateWithoutCadastro_animalInput, Prisma.AdotanteUncheckedUpdateWithoutCadastro_animalInput>;
};
export type AdotanteUpdateManyWithWhereWithoutCadastro_animalInput = {
    where: Prisma.AdotanteScalarWhereInput;
    data: Prisma.XOR<Prisma.AdotanteUpdateManyMutationInput, Prisma.AdotanteUncheckedUpdateManyWithoutCadastro_animalInput>;
};
export type AdotanteScalarWhereInput = {
    AND?: Prisma.AdotanteScalarWhereInput | Prisma.AdotanteScalarWhereInput[];
    OR?: Prisma.AdotanteScalarWhereInput[];
    NOT?: Prisma.AdotanteScalarWhereInput | Prisma.AdotanteScalarWhereInput[];
    id?: Prisma.IntFilter<"Adotante"> | number;
    nome?: Prisma.StringFilter<"Adotante"> | string;
    endereco?: Prisma.StringFilter<"Adotante"> | string;
    animal_id?: Prisma.IntFilter<"Adotante"> | number;
    data_adocao?: Prisma.DateTimeFilter<"Adotante"> | Date | string;
};
export type AdotanteCreateManyCadastro_animalInput = {
    id?: number;
    nome: string;
    endereco: string;
    data_adocao: Date | string;
};
export type AdotanteUpdateWithoutCadastro_animalInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    endereco?: Prisma.StringFieldUpdateOperationsInput | string;
    data_adocao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdotanteUncheckedUpdateWithoutCadastro_animalInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    endereco?: Prisma.StringFieldUpdateOperationsInput | string;
    data_adocao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdotanteUncheckedUpdateManyWithoutCadastro_animalInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    endereco?: Prisma.StringFieldUpdateOperationsInput | string;
    data_adocao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdotanteSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    endereco?: boolean;
    animal_id?: boolean;
    data_adocao?: boolean;
    cadastro_animal?: boolean | Prisma.CadastroAnimalDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["adotante"]>;
export type AdotanteSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    endereco?: boolean;
    animal_id?: boolean;
    data_adocao?: boolean;
    cadastro_animal?: boolean | Prisma.CadastroAnimalDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["adotante"]>;
export type AdotanteSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    endereco?: boolean;
    animal_id?: boolean;
    data_adocao?: boolean;
    cadastro_animal?: boolean | Prisma.CadastroAnimalDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["adotante"]>;
export type AdotanteSelectScalar = {
    id?: boolean;
    nome?: boolean;
    endereco?: boolean;
    animal_id?: boolean;
    data_adocao?: boolean;
};
export type AdotanteOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nome" | "endereco" | "animal_id" | "data_adocao", ExtArgs["result"]["adotante"]>;
export type AdotanteInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cadastro_animal?: boolean | Prisma.CadastroAnimalDefaultArgs<ExtArgs>;
};
export type AdotanteIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cadastro_animal?: boolean | Prisma.CadastroAnimalDefaultArgs<ExtArgs>;
};
export type AdotanteIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cadastro_animal?: boolean | Prisma.CadastroAnimalDefaultArgs<ExtArgs>;
};
export type $AdotantePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Adotante";
    objects: {
        cadastro_animal: Prisma.$CadastroAnimalPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        nome: string;
        endereco: string;
        animal_id: number;
        data_adocao: Date;
    }, ExtArgs["result"]["adotante"]>;
    composites: {};
};
export type AdotanteGetPayload<S extends boolean | null | undefined | AdotanteDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AdotantePayload, S>;
export type AdotanteCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AdotanteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AdotanteCountAggregateInputType | true;
};
export interface AdotanteDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Adotante'];
        meta: {
            name: 'Adotante';
        };
    };
    /**
     * Find zero or one Adotante that matches the filter.
     * @param {AdotanteFindUniqueArgs} args - Arguments to find a Adotante
     * @example
     * // Get one Adotante
     * const adotante = await prisma.adotante.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdotanteFindUniqueArgs>(args: Prisma.SelectSubset<T, AdotanteFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Adotante that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdotanteFindUniqueOrThrowArgs} args - Arguments to find a Adotante
     * @example
     * // Get one Adotante
     * const adotante = await prisma.adotante.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdotanteFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AdotanteFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Adotante that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdotanteFindFirstArgs} args - Arguments to find a Adotante
     * @example
     * // Get one Adotante
     * const adotante = await prisma.adotante.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdotanteFindFirstArgs>(args?: Prisma.SelectSubset<T, AdotanteFindFirstArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Adotante that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdotanteFindFirstOrThrowArgs} args - Arguments to find a Adotante
     * @example
     * // Get one Adotante
     * const adotante = await prisma.adotante.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdotanteFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AdotanteFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Adotantes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdotanteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Adotantes
     * const adotantes = await prisma.adotante.findMany()
     *
     * // Get first 10 Adotantes
     * const adotantes = await prisma.adotante.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const adotanteWithIdOnly = await prisma.adotante.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AdotanteFindManyArgs>(args?: Prisma.SelectSubset<T, AdotanteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Adotante.
     * @param {AdotanteCreateArgs} args - Arguments to create a Adotante.
     * @example
     * // Create one Adotante
     * const Adotante = await prisma.adotante.create({
     *   data: {
     *     // ... data to create a Adotante
     *   }
     * })
     *
     */
    create<T extends AdotanteCreateArgs>(args: Prisma.SelectSubset<T, AdotanteCreateArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Adotantes.
     * @param {AdotanteCreateManyArgs} args - Arguments to create many Adotantes.
     * @example
     * // Create many Adotantes
     * const adotante = await prisma.adotante.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AdotanteCreateManyArgs>(args?: Prisma.SelectSubset<T, AdotanteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Adotantes and returns the data saved in the database.
     * @param {AdotanteCreateManyAndReturnArgs} args - Arguments to create many Adotantes.
     * @example
     * // Create many Adotantes
     * const adotante = await prisma.adotante.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Adotantes and only return the `id`
     * const adotanteWithIdOnly = await prisma.adotante.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends AdotanteCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AdotanteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Adotante.
     * @param {AdotanteDeleteArgs} args - Arguments to delete one Adotante.
     * @example
     * // Delete one Adotante
     * const Adotante = await prisma.adotante.delete({
     *   where: {
     *     // ... filter to delete one Adotante
     *   }
     * })
     *
     */
    delete<T extends AdotanteDeleteArgs>(args: Prisma.SelectSubset<T, AdotanteDeleteArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Adotante.
     * @param {AdotanteUpdateArgs} args - Arguments to update one Adotante.
     * @example
     * // Update one Adotante
     * const adotante = await prisma.adotante.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AdotanteUpdateArgs>(args: Prisma.SelectSubset<T, AdotanteUpdateArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Adotantes.
     * @param {AdotanteDeleteManyArgs} args - Arguments to filter Adotantes to delete.
     * @example
     * // Delete a few Adotantes
     * const { count } = await prisma.adotante.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AdotanteDeleteManyArgs>(args?: Prisma.SelectSubset<T, AdotanteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Adotantes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdotanteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Adotantes
     * const adotante = await prisma.adotante.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AdotanteUpdateManyArgs>(args: Prisma.SelectSubset<T, AdotanteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Adotantes and returns the data updated in the database.
     * @param {AdotanteUpdateManyAndReturnArgs} args - Arguments to update many Adotantes.
     * @example
     * // Update many Adotantes
     * const adotante = await prisma.adotante.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Adotantes and only return the `id`
     * const adotanteWithIdOnly = await prisma.adotante.updateManyAndReturn({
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
    updateManyAndReturn<T extends AdotanteUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AdotanteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Adotante.
     * @param {AdotanteUpsertArgs} args - Arguments to update or create a Adotante.
     * @example
     * // Update or create a Adotante
     * const adotante = await prisma.adotante.upsert({
     *   create: {
     *     // ... data to create a Adotante
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Adotante we want to update
     *   }
     * })
     */
    upsert<T extends AdotanteUpsertArgs>(args: Prisma.SelectSubset<T, AdotanteUpsertArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Adotantes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdotanteCountArgs} args - Arguments to filter Adotantes to count.
     * @example
     * // Count the number of Adotantes
     * const count = await prisma.adotante.count({
     *   where: {
     *     // ... the filter for the Adotantes we want to count
     *   }
     * })
    **/
    count<T extends AdotanteCountArgs>(args?: Prisma.Subset<T, AdotanteCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AdotanteCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Adotante.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdotanteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdotanteAggregateArgs>(args: Prisma.Subset<T, AdotanteAggregateArgs>): Prisma.PrismaPromise<GetAdotanteAggregateType<T>>;
    /**
     * Group by Adotante.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdotanteGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AdotanteGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AdotanteGroupByArgs['orderBy'];
    } : {
        orderBy?: AdotanteGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AdotanteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdotanteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Adotante model
     */
    readonly fields: AdotanteFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Adotante.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AdotanteClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    cadastro_animal<T extends Prisma.CadastroAnimalDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CadastroAnimalDefaultArgs<ExtArgs>>): Prisma.Prisma__CadastroAnimalClient<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Adotante model
 */
export interface AdotanteFieldRefs {
    readonly id: Prisma.FieldRef<"Adotante", 'Int'>;
    readonly nome: Prisma.FieldRef<"Adotante", 'String'>;
    readonly endereco: Prisma.FieldRef<"Adotante", 'String'>;
    readonly animal_id: Prisma.FieldRef<"Adotante", 'Int'>;
    readonly data_adocao: Prisma.FieldRef<"Adotante", 'DateTime'>;
}
/**
 * Adotante findUnique
 */
export type AdotanteFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Adotante to fetch.
     */
    where: Prisma.AdotanteWhereUniqueInput;
};
/**
 * Adotante findUniqueOrThrow
 */
export type AdotanteFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Adotante to fetch.
     */
    where: Prisma.AdotanteWhereUniqueInput;
};
/**
 * Adotante findFirst
 */
export type AdotanteFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Adotante to fetch.
     */
    where?: Prisma.AdotanteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Adotantes to fetch.
     */
    orderBy?: Prisma.AdotanteOrderByWithRelationInput | Prisma.AdotanteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Adotantes.
     */
    cursor?: Prisma.AdotanteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Adotantes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Adotantes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Adotantes.
     */
    distinct?: Prisma.AdotanteScalarFieldEnum | Prisma.AdotanteScalarFieldEnum[];
};
/**
 * Adotante findFirstOrThrow
 */
export type AdotanteFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Adotante to fetch.
     */
    where?: Prisma.AdotanteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Adotantes to fetch.
     */
    orderBy?: Prisma.AdotanteOrderByWithRelationInput | Prisma.AdotanteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Adotantes.
     */
    cursor?: Prisma.AdotanteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Adotantes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Adotantes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Adotantes.
     */
    distinct?: Prisma.AdotanteScalarFieldEnum | Prisma.AdotanteScalarFieldEnum[];
};
/**
 * Adotante findMany
 */
export type AdotanteFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Adotantes to fetch.
     */
    where?: Prisma.AdotanteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Adotantes to fetch.
     */
    orderBy?: Prisma.AdotanteOrderByWithRelationInput | Prisma.AdotanteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Adotantes.
     */
    cursor?: Prisma.AdotanteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Adotantes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Adotantes.
     */
    skip?: number;
    distinct?: Prisma.AdotanteScalarFieldEnum | Prisma.AdotanteScalarFieldEnum[];
};
/**
 * Adotante create
 */
export type AdotanteCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Adotante.
     */
    data: Prisma.XOR<Prisma.AdotanteCreateInput, Prisma.AdotanteUncheckedCreateInput>;
};
/**
 * Adotante createMany
 */
export type AdotanteCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Adotantes.
     */
    data: Prisma.AdotanteCreateManyInput | Prisma.AdotanteCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Adotante createManyAndReturn
 */
export type AdotanteCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adotante
     */
    select?: Prisma.AdotanteSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Adotante
     */
    omit?: Prisma.AdotanteOmit<ExtArgs> | null;
    /**
     * The data used to create many Adotantes.
     */
    data: Prisma.AdotanteCreateManyInput | Prisma.AdotanteCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdotanteIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Adotante update
 */
export type AdotanteUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Adotante.
     */
    data: Prisma.XOR<Prisma.AdotanteUpdateInput, Prisma.AdotanteUncheckedUpdateInput>;
    /**
     * Choose, which Adotante to update.
     */
    where: Prisma.AdotanteWhereUniqueInput;
};
/**
 * Adotante updateMany
 */
export type AdotanteUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Adotantes.
     */
    data: Prisma.XOR<Prisma.AdotanteUpdateManyMutationInput, Prisma.AdotanteUncheckedUpdateManyInput>;
    /**
     * Filter which Adotantes to update
     */
    where?: Prisma.AdotanteWhereInput;
    /**
     * Limit how many Adotantes to update.
     */
    limit?: number;
};
/**
 * Adotante updateManyAndReturn
 */
export type AdotanteUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adotante
     */
    select?: Prisma.AdotanteSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Adotante
     */
    omit?: Prisma.AdotanteOmit<ExtArgs> | null;
    /**
     * The data used to update Adotantes.
     */
    data: Prisma.XOR<Prisma.AdotanteUpdateManyMutationInput, Prisma.AdotanteUncheckedUpdateManyInput>;
    /**
     * Filter which Adotantes to update
     */
    where?: Prisma.AdotanteWhereInput;
    /**
     * Limit how many Adotantes to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdotanteIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Adotante upsert
 */
export type AdotanteUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Adotante to update in case it exists.
     */
    where: Prisma.AdotanteWhereUniqueInput;
    /**
     * In case the Adotante found by the `where` argument doesn't exist, create a new Adotante with this data.
     */
    create: Prisma.XOR<Prisma.AdotanteCreateInput, Prisma.AdotanteUncheckedCreateInput>;
    /**
     * In case the Adotante was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AdotanteUpdateInput, Prisma.AdotanteUncheckedUpdateInput>;
};
/**
 * Adotante delete
 */
export type AdotanteDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Adotante to delete.
     */
    where: Prisma.AdotanteWhereUniqueInput;
};
/**
 * Adotante deleteMany
 */
export type AdotanteDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Adotantes to delete
     */
    where?: Prisma.AdotanteWhereInput;
    /**
     * Limit how many Adotantes to delete.
     */
    limit?: number;
};
/**
 * Adotante without action
 */
export type AdotanteDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=Adotante.d.ts.map