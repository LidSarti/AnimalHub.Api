import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Porte
 *
 */
export type PorteModel = runtime.Types.Result.DefaultSelection<Prisma.$PortePayload>;
export type AggregatePorte = {
    _count: PorteCountAggregateOutputType | null;
    _avg: PorteAvgAggregateOutputType | null;
    _sum: PorteSumAggregateOutputType | null;
    _min: PorteMinAggregateOutputType | null;
    _max: PorteMaxAggregateOutputType | null;
};
export type PorteAvgAggregateOutputType = {
    id: number | null;
};
export type PorteSumAggregateOutputType = {
    id: number | null;
};
export type PorteMinAggregateOutputType = {
    id: number | null;
    porte: string | null;
};
export type PorteMaxAggregateOutputType = {
    id: number | null;
    porte: string | null;
};
export type PorteCountAggregateOutputType = {
    id: number;
    porte: number;
    _all: number;
};
export type PorteAvgAggregateInputType = {
    id?: true;
};
export type PorteSumAggregateInputType = {
    id?: true;
};
export type PorteMinAggregateInputType = {
    id?: true;
    porte?: true;
};
export type PorteMaxAggregateInputType = {
    id?: true;
    porte?: true;
};
export type PorteCountAggregateInputType = {
    id?: true;
    porte?: true;
    _all?: true;
};
export type PorteAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Porte to aggregate.
     */
    where?: Prisma.PorteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Portes to fetch.
     */
    orderBy?: Prisma.PorteOrderByWithRelationInput | Prisma.PorteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.PorteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Portes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Portes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Portes
    **/
    _count?: true | PorteCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: PorteAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: PorteSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: PorteMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: PorteMaxAggregateInputType;
};
export type GetPorteAggregateType<T extends PorteAggregateArgs> = {
    [P in keyof T & keyof AggregatePorte]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePorte[P]> : Prisma.GetScalarType<T[P], AggregatePorte[P]>;
};
export type PorteGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PorteWhereInput;
    orderBy?: Prisma.PorteOrderByWithAggregationInput | Prisma.PorteOrderByWithAggregationInput[];
    by: Prisma.PorteScalarFieldEnum[] | Prisma.PorteScalarFieldEnum;
    having?: Prisma.PorteScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PorteCountAggregateInputType | true;
    _avg?: PorteAvgAggregateInputType;
    _sum?: PorteSumAggregateInputType;
    _min?: PorteMinAggregateInputType;
    _max?: PorteMaxAggregateInputType;
};
export type PorteGroupByOutputType = {
    id: number;
    porte: string;
    _count: PorteCountAggregateOutputType | null;
    _avg: PorteAvgAggregateOutputType | null;
    _sum: PorteSumAggregateOutputType | null;
    _min: PorteMinAggregateOutputType | null;
    _max: PorteMaxAggregateOutputType | null;
};
type GetPorteGroupByPayload<T extends PorteGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PorteGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PorteGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PorteGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PorteGroupByOutputType[P]>;
}>>;
export type PorteWhereInput = {
    AND?: Prisma.PorteWhereInput | Prisma.PorteWhereInput[];
    OR?: Prisma.PorteWhereInput[];
    NOT?: Prisma.PorteWhereInput | Prisma.PorteWhereInput[];
    id?: Prisma.IntFilter<"Porte"> | number;
    porte?: Prisma.StringFilter<"Porte"> | string;
    cadastro_animal?: Prisma.CadastroAnimalListRelationFilter;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalListRelationFilter;
};
export type PorteOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
    cadastro_animal?: Prisma.CadastroAnimalOrderByRelationAggregateInput;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalOrderByRelationAggregateInput;
};
export type PorteWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.PorteWhereInput | Prisma.PorteWhereInput[];
    OR?: Prisma.PorteWhereInput[];
    NOT?: Prisma.PorteWhereInput | Prisma.PorteWhereInput[];
    porte?: Prisma.StringFilter<"Porte"> | string;
    cadastro_animal?: Prisma.CadastroAnimalListRelationFilter;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalListRelationFilter;
}, "id">;
export type PorteOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
    _count?: Prisma.PorteCountOrderByAggregateInput;
    _avg?: Prisma.PorteAvgOrderByAggregateInput;
    _max?: Prisma.PorteMaxOrderByAggregateInput;
    _min?: Prisma.PorteMinOrderByAggregateInput;
    _sum?: Prisma.PorteSumOrderByAggregateInput;
};
export type PorteScalarWhereWithAggregatesInput = {
    AND?: Prisma.PorteScalarWhereWithAggregatesInput | Prisma.PorteScalarWhereWithAggregatesInput[];
    OR?: Prisma.PorteScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PorteScalarWhereWithAggregatesInput | Prisma.PorteScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Porte"> | number;
    porte?: Prisma.StringWithAggregatesFilter<"Porte"> | string;
};
export type PorteCreateInput = {
    porte: string;
    cadastro_animal?: Prisma.CadastroAnimalCreateNestedManyWithoutPorteInput;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalCreateNestedManyWithoutPorte_tipo_animal_porteToporteInput;
};
export type PorteUncheckedCreateInput = {
    id?: number;
    porte: string;
    cadastro_animal?: Prisma.CadastroAnimalUncheckedCreateNestedManyWithoutPorteInput;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalUncheckedCreateNestedManyWithoutPorte_tipo_animal_porteToporteInput;
};
export type PorteUpdateInput = {
    porte?: Prisma.StringFieldUpdateOperationsInput | string;
    cadastro_animal?: Prisma.CadastroAnimalUpdateManyWithoutPorteNestedInput;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalUpdateManyWithoutPorte_tipo_animal_porteToporteNestedInput;
};
export type PorteUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    porte?: Prisma.StringFieldUpdateOperationsInput | string;
    cadastro_animal?: Prisma.CadastroAnimalUncheckedUpdateManyWithoutPorteNestedInput;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalUncheckedUpdateManyWithoutPorte_tipo_animal_porteToporteNestedInput;
};
export type PorteCreateManyInput = {
    id?: number;
    porte: string;
};
export type PorteUpdateManyMutationInput = {
    porte?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type PorteUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    porte?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type PorteCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
};
export type PorteAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type PorteMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
};
export type PorteMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    porte?: Prisma.SortOrder;
};
export type PorteSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type PorteScalarRelationFilter = {
    is?: Prisma.PorteWhereInput;
    isNot?: Prisma.PorteWhereInput;
};
export type PorteCreateNestedOneWithoutTipo_animal_tipo_animal_porteToporteInput = {
    create?: Prisma.XOR<Prisma.PorteCreateWithoutTipo_animal_tipo_animal_porteToporteInput, Prisma.PorteUncheckedCreateWithoutTipo_animal_tipo_animal_porteToporteInput>;
    connectOrCreate?: Prisma.PorteCreateOrConnectWithoutTipo_animal_tipo_animal_porteToporteInput;
    connect?: Prisma.PorteWhereUniqueInput;
};
export type PorteUpdateOneRequiredWithoutTipo_animal_tipo_animal_porteToporteNestedInput = {
    create?: Prisma.XOR<Prisma.PorteCreateWithoutTipo_animal_tipo_animal_porteToporteInput, Prisma.PorteUncheckedCreateWithoutTipo_animal_tipo_animal_porteToporteInput>;
    connectOrCreate?: Prisma.PorteCreateOrConnectWithoutTipo_animal_tipo_animal_porteToporteInput;
    upsert?: Prisma.PorteUpsertWithoutTipo_animal_tipo_animal_porteToporteInput;
    connect?: Prisma.PorteWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PorteUpdateToOneWithWhereWithoutTipo_animal_tipo_animal_porteToporteInput, Prisma.PorteUpdateWithoutTipo_animal_tipo_animal_porteToporteInput>, Prisma.PorteUncheckedUpdateWithoutTipo_animal_tipo_animal_porteToporteInput>;
};
export type PorteCreateNestedOneWithoutCadastro_animalInput = {
    create?: Prisma.XOR<Prisma.PorteCreateWithoutCadastro_animalInput, Prisma.PorteUncheckedCreateWithoutCadastro_animalInput>;
    connectOrCreate?: Prisma.PorteCreateOrConnectWithoutCadastro_animalInput;
    connect?: Prisma.PorteWhereUniqueInput;
};
export type PorteUpdateOneRequiredWithoutCadastro_animalNestedInput = {
    create?: Prisma.XOR<Prisma.PorteCreateWithoutCadastro_animalInput, Prisma.PorteUncheckedCreateWithoutCadastro_animalInput>;
    connectOrCreate?: Prisma.PorteCreateOrConnectWithoutCadastro_animalInput;
    upsert?: Prisma.PorteUpsertWithoutCadastro_animalInput;
    connect?: Prisma.PorteWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PorteUpdateToOneWithWhereWithoutCadastro_animalInput, Prisma.PorteUpdateWithoutCadastro_animalInput>, Prisma.PorteUncheckedUpdateWithoutCadastro_animalInput>;
};
export type PorteCreateWithoutTipo_animal_tipo_animal_porteToporteInput = {
    porte: string;
    cadastro_animal?: Prisma.CadastroAnimalCreateNestedManyWithoutPorteInput;
};
export type PorteUncheckedCreateWithoutTipo_animal_tipo_animal_porteToporteInput = {
    id?: number;
    porte: string;
    cadastro_animal?: Prisma.CadastroAnimalUncheckedCreateNestedManyWithoutPorteInput;
};
export type PorteCreateOrConnectWithoutTipo_animal_tipo_animal_porteToporteInput = {
    where: Prisma.PorteWhereUniqueInput;
    create: Prisma.XOR<Prisma.PorteCreateWithoutTipo_animal_tipo_animal_porteToporteInput, Prisma.PorteUncheckedCreateWithoutTipo_animal_tipo_animal_porteToporteInput>;
};
export type PorteUpsertWithoutTipo_animal_tipo_animal_porteToporteInput = {
    update: Prisma.XOR<Prisma.PorteUpdateWithoutTipo_animal_tipo_animal_porteToporteInput, Prisma.PorteUncheckedUpdateWithoutTipo_animal_tipo_animal_porteToporteInput>;
    create: Prisma.XOR<Prisma.PorteCreateWithoutTipo_animal_tipo_animal_porteToporteInput, Prisma.PorteUncheckedCreateWithoutTipo_animal_tipo_animal_porteToporteInput>;
    where?: Prisma.PorteWhereInput;
};
export type PorteUpdateToOneWithWhereWithoutTipo_animal_tipo_animal_porteToporteInput = {
    where?: Prisma.PorteWhereInput;
    data: Prisma.XOR<Prisma.PorteUpdateWithoutTipo_animal_tipo_animal_porteToporteInput, Prisma.PorteUncheckedUpdateWithoutTipo_animal_tipo_animal_porteToporteInput>;
};
export type PorteUpdateWithoutTipo_animal_tipo_animal_porteToporteInput = {
    porte?: Prisma.StringFieldUpdateOperationsInput | string;
    cadastro_animal?: Prisma.CadastroAnimalUpdateManyWithoutPorteNestedInput;
};
export type PorteUncheckedUpdateWithoutTipo_animal_tipo_animal_porteToporteInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    porte?: Prisma.StringFieldUpdateOperationsInput | string;
    cadastro_animal?: Prisma.CadastroAnimalUncheckedUpdateManyWithoutPorteNestedInput;
};
export type PorteCreateWithoutCadastro_animalInput = {
    porte: string;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalCreateNestedManyWithoutPorte_tipo_animal_porteToporteInput;
};
export type PorteUncheckedCreateWithoutCadastro_animalInput = {
    id?: number;
    porte: string;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalUncheckedCreateNestedManyWithoutPorte_tipo_animal_porteToporteInput;
};
export type PorteCreateOrConnectWithoutCadastro_animalInput = {
    where: Prisma.PorteWhereUniqueInput;
    create: Prisma.XOR<Prisma.PorteCreateWithoutCadastro_animalInput, Prisma.PorteUncheckedCreateWithoutCadastro_animalInput>;
};
export type PorteUpsertWithoutCadastro_animalInput = {
    update: Prisma.XOR<Prisma.PorteUpdateWithoutCadastro_animalInput, Prisma.PorteUncheckedUpdateWithoutCadastro_animalInput>;
    create: Prisma.XOR<Prisma.PorteCreateWithoutCadastro_animalInput, Prisma.PorteUncheckedCreateWithoutCadastro_animalInput>;
    where?: Prisma.PorteWhereInput;
};
export type PorteUpdateToOneWithWhereWithoutCadastro_animalInput = {
    where?: Prisma.PorteWhereInput;
    data: Prisma.XOR<Prisma.PorteUpdateWithoutCadastro_animalInput, Prisma.PorteUncheckedUpdateWithoutCadastro_animalInput>;
};
export type PorteUpdateWithoutCadastro_animalInput = {
    porte?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalUpdateManyWithoutPorte_tipo_animal_porteToporteNestedInput;
};
export type PorteUncheckedUpdateWithoutCadastro_animalInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    porte?: Prisma.StringFieldUpdateOperationsInput | string;
    tipo_animal_tipo_animal_porteToporte?: Prisma.TipoAnimalUncheckedUpdateManyWithoutPorte_tipo_animal_porteToporteNestedInput;
};
/**
 * Count Type PorteCountOutputType
 */
export type PorteCountOutputType = {
    cadastro_animal: number;
    tipo_animal_tipo_animal_porteToporte: number;
};
export type PorteCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cadastro_animal?: boolean | PorteCountOutputTypeCountCadastro_animalArgs;
    tipo_animal_tipo_animal_porteToporte?: boolean | PorteCountOutputTypeCountTipo_animal_tipo_animal_porteToporteArgs;
};
/**
 * PorteCountOutputType without action
 */
export type PorteCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PorteCountOutputType
     */
    select?: Prisma.PorteCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * PorteCountOutputType without action
 */
export type PorteCountOutputTypeCountCadastro_animalArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CadastroAnimalWhereInput;
};
/**
 * PorteCountOutputType without action
 */
export type PorteCountOutputTypeCountTipo_animal_tipo_animal_porteToporteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TipoAnimalWhereInput;
};
export type PorteSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    porte?: boolean;
    cadastro_animal?: boolean | Prisma.Porte$cadastro_animalArgs<ExtArgs>;
    tipo_animal_tipo_animal_porteToporte?: boolean | Prisma.Porte$tipo_animal_tipo_animal_porteToporteArgs<ExtArgs>;
    _count?: boolean | Prisma.PorteCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["porte"]>;
export type PorteSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    porte?: boolean;
}, ExtArgs["result"]["porte"]>;
export type PorteSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    porte?: boolean;
}, ExtArgs["result"]["porte"]>;
export type PorteSelectScalar = {
    id?: boolean;
    porte?: boolean;
};
export type PorteOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "porte", ExtArgs["result"]["porte"]>;
export type PorteInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cadastro_animal?: boolean | Prisma.Porte$cadastro_animalArgs<ExtArgs>;
    tipo_animal_tipo_animal_porteToporte?: boolean | Prisma.Porte$tipo_animal_tipo_animal_porteToporteArgs<ExtArgs>;
    _count?: boolean | Prisma.PorteCountOutputTypeDefaultArgs<ExtArgs>;
};
export type PorteIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type PorteIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $PortePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Porte";
    objects: {
        cadastro_animal: Prisma.$CadastroAnimalPayload<ExtArgs>[];
        tipo_animal_tipo_animal_porteToporte: Prisma.$TipoAnimalPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        porte: string;
    }, ExtArgs["result"]["porte"]>;
    composites: {};
};
export type PorteGetPayload<S extends boolean | null | undefined | PorteDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PortePayload, S>;
export type PorteCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PorteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PorteCountAggregateInputType | true;
};
export interface PorteDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Porte'];
        meta: {
            name: 'Porte';
        };
    };
    /**
     * Find zero or one Porte that matches the filter.
     * @param {PorteFindUniqueArgs} args - Arguments to find a Porte
     * @example
     * // Get one Porte
     * const porte = await prisma.porte.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PorteFindUniqueArgs>(args: Prisma.SelectSubset<T, PorteFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PorteClient<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Porte that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PorteFindUniqueOrThrowArgs} args - Arguments to find a Porte
     * @example
     * // Get one Porte
     * const porte = await prisma.porte.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PorteFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PorteFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PorteClient<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Porte that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PorteFindFirstArgs} args - Arguments to find a Porte
     * @example
     * // Get one Porte
     * const porte = await prisma.porte.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PorteFindFirstArgs>(args?: Prisma.SelectSubset<T, PorteFindFirstArgs<ExtArgs>>): Prisma.Prisma__PorteClient<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Porte that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PorteFindFirstOrThrowArgs} args - Arguments to find a Porte
     * @example
     * // Get one Porte
     * const porte = await prisma.porte.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PorteFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PorteFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PorteClient<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Portes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PorteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Portes
     * const portes = await prisma.porte.findMany()
     *
     * // Get first 10 Portes
     * const portes = await prisma.porte.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const porteWithIdOnly = await prisma.porte.findMany({ select: { id: true } })
     *
     */
    findMany<T extends PorteFindManyArgs>(args?: Prisma.SelectSubset<T, PorteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Porte.
     * @param {PorteCreateArgs} args - Arguments to create a Porte.
     * @example
     * // Create one Porte
     * const Porte = await prisma.porte.create({
     *   data: {
     *     // ... data to create a Porte
     *   }
     * })
     *
     */
    create<T extends PorteCreateArgs>(args: Prisma.SelectSubset<T, PorteCreateArgs<ExtArgs>>): Prisma.Prisma__PorteClient<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Portes.
     * @param {PorteCreateManyArgs} args - Arguments to create many Portes.
     * @example
     * // Create many Portes
     * const porte = await prisma.porte.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends PorteCreateManyArgs>(args?: Prisma.SelectSubset<T, PorteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Portes and returns the data saved in the database.
     * @param {PorteCreateManyAndReturnArgs} args - Arguments to create many Portes.
     * @example
     * // Create many Portes
     * const porte = await prisma.porte.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Portes and only return the `id`
     * const porteWithIdOnly = await prisma.porte.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends PorteCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PorteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Porte.
     * @param {PorteDeleteArgs} args - Arguments to delete one Porte.
     * @example
     * // Delete one Porte
     * const Porte = await prisma.porte.delete({
     *   where: {
     *     // ... filter to delete one Porte
     *   }
     * })
     *
     */
    delete<T extends PorteDeleteArgs>(args: Prisma.SelectSubset<T, PorteDeleteArgs<ExtArgs>>): Prisma.Prisma__PorteClient<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Porte.
     * @param {PorteUpdateArgs} args - Arguments to update one Porte.
     * @example
     * // Update one Porte
     * const porte = await prisma.porte.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends PorteUpdateArgs>(args: Prisma.SelectSubset<T, PorteUpdateArgs<ExtArgs>>): Prisma.Prisma__PorteClient<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Portes.
     * @param {PorteDeleteManyArgs} args - Arguments to filter Portes to delete.
     * @example
     * // Delete a few Portes
     * const { count } = await prisma.porte.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends PorteDeleteManyArgs>(args?: Prisma.SelectSubset<T, PorteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Portes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PorteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Portes
     * const porte = await prisma.porte.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends PorteUpdateManyArgs>(args: Prisma.SelectSubset<T, PorteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Portes and returns the data updated in the database.
     * @param {PorteUpdateManyAndReturnArgs} args - Arguments to update many Portes.
     * @example
     * // Update many Portes
     * const porte = await prisma.porte.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Portes and only return the `id`
     * const porteWithIdOnly = await prisma.porte.updateManyAndReturn({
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
    updateManyAndReturn<T extends PorteUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PorteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Porte.
     * @param {PorteUpsertArgs} args - Arguments to update or create a Porte.
     * @example
     * // Update or create a Porte
     * const porte = await prisma.porte.upsert({
     *   create: {
     *     // ... data to create a Porte
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Porte we want to update
     *   }
     * })
     */
    upsert<T extends PorteUpsertArgs>(args: Prisma.SelectSubset<T, PorteUpsertArgs<ExtArgs>>): Prisma.Prisma__PorteClient<runtime.Types.Result.GetResult<Prisma.$PortePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Portes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PorteCountArgs} args - Arguments to filter Portes to count.
     * @example
     * // Count the number of Portes
     * const count = await prisma.porte.count({
     *   where: {
     *     // ... the filter for the Portes we want to count
     *   }
     * })
    **/
    count<T extends PorteCountArgs>(args?: Prisma.Subset<T, PorteCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PorteCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Porte.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PorteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PorteAggregateArgs>(args: Prisma.Subset<T, PorteAggregateArgs>): Prisma.PrismaPromise<GetPorteAggregateType<T>>;
    /**
     * Group by Porte.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PorteGroupByArgs} args - Group by arguments.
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
    groupBy<T extends PorteGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PorteGroupByArgs['orderBy'];
    } : {
        orderBy?: PorteGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PorteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPorteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Porte model
     */
    readonly fields: PorteFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Porte.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__PorteClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    cadastro_animal<T extends Prisma.Porte$cadastro_animalArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Porte$cadastro_animalArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CadastroAnimalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    tipo_animal_tipo_animal_porteToporte<T extends Prisma.Porte$tipo_animal_tipo_animal_porteToporteArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Porte$tipo_animal_tipo_animal_porteToporteArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TipoAnimalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Porte model
 */
export interface PorteFieldRefs {
    readonly id: Prisma.FieldRef<"Porte", 'Int'>;
    readonly porte: Prisma.FieldRef<"Porte", 'String'>;
}
/**
 * Porte findUnique
 */
export type PorteFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PorteInclude<ExtArgs> | null;
    /**
     * Filter, which Porte to fetch.
     */
    where: Prisma.PorteWhereUniqueInput;
};
/**
 * Porte findUniqueOrThrow
 */
export type PorteFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PorteInclude<ExtArgs> | null;
    /**
     * Filter, which Porte to fetch.
     */
    where: Prisma.PorteWhereUniqueInput;
};
/**
 * Porte findFirst
 */
export type PorteFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PorteInclude<ExtArgs> | null;
    /**
     * Filter, which Porte to fetch.
     */
    where?: Prisma.PorteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Portes to fetch.
     */
    orderBy?: Prisma.PorteOrderByWithRelationInput | Prisma.PorteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Portes.
     */
    cursor?: Prisma.PorteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Portes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Portes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Portes.
     */
    distinct?: Prisma.PorteScalarFieldEnum | Prisma.PorteScalarFieldEnum[];
};
/**
 * Porte findFirstOrThrow
 */
export type PorteFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PorteInclude<ExtArgs> | null;
    /**
     * Filter, which Porte to fetch.
     */
    where?: Prisma.PorteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Portes to fetch.
     */
    orderBy?: Prisma.PorteOrderByWithRelationInput | Prisma.PorteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Portes.
     */
    cursor?: Prisma.PorteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Portes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Portes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Portes.
     */
    distinct?: Prisma.PorteScalarFieldEnum | Prisma.PorteScalarFieldEnum[];
};
/**
 * Porte findMany
 */
export type PorteFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PorteInclude<ExtArgs> | null;
    /**
     * Filter, which Portes to fetch.
     */
    where?: Prisma.PorteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Portes to fetch.
     */
    orderBy?: Prisma.PorteOrderByWithRelationInput | Prisma.PorteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Portes.
     */
    cursor?: Prisma.PorteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Portes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Portes.
     */
    skip?: number;
    distinct?: Prisma.PorteScalarFieldEnum | Prisma.PorteScalarFieldEnum[];
};
/**
 * Porte create
 */
export type PorteCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PorteInclude<ExtArgs> | null;
    /**
     * The data needed to create a Porte.
     */
    data: Prisma.XOR<Prisma.PorteCreateInput, Prisma.PorteUncheckedCreateInput>;
};
/**
 * Porte createMany
 */
export type PorteCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Portes.
     */
    data: Prisma.PorteCreateManyInput | Prisma.PorteCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Porte createManyAndReturn
 */
export type PorteCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * The data used to create many Portes.
     */
    data: Prisma.PorteCreateManyInput | Prisma.PorteCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Porte update
 */
export type PorteUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PorteInclude<ExtArgs> | null;
    /**
     * The data needed to update a Porte.
     */
    data: Prisma.XOR<Prisma.PorteUpdateInput, Prisma.PorteUncheckedUpdateInput>;
    /**
     * Choose, which Porte to update.
     */
    where: Prisma.PorteWhereUniqueInput;
};
/**
 * Porte updateMany
 */
export type PorteUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Portes.
     */
    data: Prisma.XOR<Prisma.PorteUpdateManyMutationInput, Prisma.PorteUncheckedUpdateManyInput>;
    /**
     * Filter which Portes to update
     */
    where?: Prisma.PorteWhereInput;
    /**
     * Limit how many Portes to update.
     */
    limit?: number;
};
/**
 * Porte updateManyAndReturn
 */
export type PorteUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * The data used to update Portes.
     */
    data: Prisma.XOR<Prisma.PorteUpdateManyMutationInput, Prisma.PorteUncheckedUpdateManyInput>;
    /**
     * Filter which Portes to update
     */
    where?: Prisma.PorteWhereInput;
    /**
     * Limit how many Portes to update.
     */
    limit?: number;
};
/**
 * Porte upsert
 */
export type PorteUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PorteInclude<ExtArgs> | null;
    /**
     * The filter to search for the Porte to update in case it exists.
     */
    where: Prisma.PorteWhereUniqueInput;
    /**
     * In case the Porte found by the `where` argument doesn't exist, create a new Porte with this data.
     */
    create: Prisma.XOR<Prisma.PorteCreateInput, Prisma.PorteUncheckedCreateInput>;
    /**
     * In case the Porte was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.PorteUpdateInput, Prisma.PorteUncheckedUpdateInput>;
};
/**
 * Porte delete
 */
export type PorteDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PorteInclude<ExtArgs> | null;
    /**
     * Filter which Porte to delete.
     */
    where: Prisma.PorteWhereUniqueInput;
};
/**
 * Porte deleteMany
 */
export type PorteDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Portes to delete
     */
    where?: Prisma.PorteWhereInput;
    /**
     * Limit how many Portes to delete.
     */
    limit?: number;
};
/**
 * Porte.cadastro_animal
 */
export type Porte$cadastro_animalArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Porte.tipo_animal_tipo_animal_porteToporte
 */
export type Porte$tipo_animal_tipo_animal_porteToporteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.TipoAnimalWhereInput;
    orderBy?: Prisma.TipoAnimalOrderByWithRelationInput | Prisma.TipoAnimalOrderByWithRelationInput[];
    cursor?: Prisma.TipoAnimalWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TipoAnimalScalarFieldEnum | Prisma.TipoAnimalScalarFieldEnum[];
};
/**
 * Porte without action
 */
export type PorteDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Porte
     */
    select?: Prisma.PorteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Porte
     */
    omit?: Prisma.PorteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PorteInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=Porte.d.ts.map