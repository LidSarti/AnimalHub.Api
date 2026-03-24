import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Rotina
 *
 */
export type RotinaModel = runtime.Types.Result.DefaultSelection<Prisma.$RotinaPayload>;
export type AggregateRotina = {
    _count: RotinaCountAggregateOutputType | null;
    _avg: RotinaAvgAggregateOutputType | null;
    _sum: RotinaSumAggregateOutputType | null;
    _min: RotinaMinAggregateOutputType | null;
    _max: RotinaMaxAggregateOutputType | null;
};
export type RotinaAvgAggregateOutputType = {
    id: number | null;
    nivel_acesso: number | null;
    ativo: number | null;
};
export type RotinaSumAggregateOutputType = {
    id: number | null;
    nivel_acesso: number | null;
    ativo: number | null;
};
export type RotinaMinAggregateOutputType = {
    id: number | null;
    rotina: string | null;
    nivel_acesso: number | null;
    ativo: number | null;
};
export type RotinaMaxAggregateOutputType = {
    id: number | null;
    rotina: string | null;
    nivel_acesso: number | null;
    ativo: number | null;
};
export type RotinaCountAggregateOutputType = {
    id: number;
    rotina: number;
    nivel_acesso: number;
    ativo: number;
    _all: number;
};
export type RotinaAvgAggregateInputType = {
    id?: true;
    nivel_acesso?: true;
    ativo?: true;
};
export type RotinaSumAggregateInputType = {
    id?: true;
    nivel_acesso?: true;
    ativo?: true;
};
export type RotinaMinAggregateInputType = {
    id?: true;
    rotina?: true;
    nivel_acesso?: true;
    ativo?: true;
};
export type RotinaMaxAggregateInputType = {
    id?: true;
    rotina?: true;
    nivel_acesso?: true;
    ativo?: true;
};
export type RotinaCountAggregateInputType = {
    id?: true;
    rotina?: true;
    nivel_acesso?: true;
    ativo?: true;
    _all?: true;
};
export type RotinaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Rotina to aggregate.
     */
    where?: Prisma.RotinaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Rotinas to fetch.
     */
    orderBy?: Prisma.RotinaOrderByWithRelationInput | Prisma.RotinaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.RotinaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Rotinas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Rotinas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Rotinas
    **/
    _count?: true | RotinaCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: RotinaAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: RotinaSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RotinaMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RotinaMaxAggregateInputType;
};
export type GetRotinaAggregateType<T extends RotinaAggregateArgs> = {
    [P in keyof T & keyof AggregateRotina]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRotina[P]> : Prisma.GetScalarType<T[P], AggregateRotina[P]>;
};
export type RotinaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RotinaWhereInput;
    orderBy?: Prisma.RotinaOrderByWithAggregationInput | Prisma.RotinaOrderByWithAggregationInput[];
    by: Prisma.RotinaScalarFieldEnum[] | Prisma.RotinaScalarFieldEnum;
    having?: Prisma.RotinaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RotinaCountAggregateInputType | true;
    _avg?: RotinaAvgAggregateInputType;
    _sum?: RotinaSumAggregateInputType;
    _min?: RotinaMinAggregateInputType;
    _max?: RotinaMaxAggregateInputType;
};
export type RotinaGroupByOutputType = {
    id: number;
    rotina: string;
    nivel_acesso: number;
    ativo: number;
    _count: RotinaCountAggregateOutputType | null;
    _avg: RotinaAvgAggregateOutputType | null;
    _sum: RotinaSumAggregateOutputType | null;
    _min: RotinaMinAggregateOutputType | null;
    _max: RotinaMaxAggregateOutputType | null;
};
type GetRotinaGroupByPayload<T extends RotinaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RotinaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RotinaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RotinaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RotinaGroupByOutputType[P]>;
}>>;
export type RotinaWhereInput = {
    AND?: Prisma.RotinaWhereInput | Prisma.RotinaWhereInput[];
    OR?: Prisma.RotinaWhereInput[];
    NOT?: Prisma.RotinaWhereInput | Prisma.RotinaWhereInput[];
    id?: Prisma.IntFilter<"Rotina"> | number;
    rotina?: Prisma.StringFilter<"Rotina"> | string;
    nivel_acesso?: Prisma.IntFilter<"Rotina"> | number;
    ativo?: Prisma.IntFilter<"Rotina"> | number;
    niveis_acesso?: Prisma.XOR<Prisma.NiveisAcessoScalarRelationFilter, Prisma.NiveisAcessoWhereInput>;
};
export type RotinaOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    rotina?: Prisma.SortOrder;
    nivel_acesso?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
    niveis_acesso?: Prisma.NiveisAcessoOrderByWithRelationInput;
};
export type RotinaWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.RotinaWhereInput | Prisma.RotinaWhereInput[];
    OR?: Prisma.RotinaWhereInput[];
    NOT?: Prisma.RotinaWhereInput | Prisma.RotinaWhereInput[];
    rotina?: Prisma.StringFilter<"Rotina"> | string;
    nivel_acesso?: Prisma.IntFilter<"Rotina"> | number;
    ativo?: Prisma.IntFilter<"Rotina"> | number;
    niveis_acesso?: Prisma.XOR<Prisma.NiveisAcessoScalarRelationFilter, Prisma.NiveisAcessoWhereInput>;
}, "id">;
export type RotinaOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    rotina?: Prisma.SortOrder;
    nivel_acesso?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
    _count?: Prisma.RotinaCountOrderByAggregateInput;
    _avg?: Prisma.RotinaAvgOrderByAggregateInput;
    _max?: Prisma.RotinaMaxOrderByAggregateInput;
    _min?: Prisma.RotinaMinOrderByAggregateInput;
    _sum?: Prisma.RotinaSumOrderByAggregateInput;
};
export type RotinaScalarWhereWithAggregatesInput = {
    AND?: Prisma.RotinaScalarWhereWithAggregatesInput | Prisma.RotinaScalarWhereWithAggregatesInput[];
    OR?: Prisma.RotinaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RotinaScalarWhereWithAggregatesInput | Prisma.RotinaScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Rotina"> | number;
    rotina?: Prisma.StringWithAggregatesFilter<"Rotina"> | string;
    nivel_acesso?: Prisma.IntWithAggregatesFilter<"Rotina"> | number;
    ativo?: Prisma.IntWithAggregatesFilter<"Rotina"> | number;
};
export type RotinaCreateInput = {
    rotina: string;
    ativo: number;
    niveis_acesso: Prisma.NiveisAcessoCreateNestedOneWithoutRotinaInput;
};
export type RotinaUncheckedCreateInput = {
    id?: number;
    rotina: string;
    nivel_acesso: number;
    ativo: number;
};
export type RotinaUpdateInput = {
    rotina?: Prisma.StringFieldUpdateOperationsInput | string;
    ativo?: Prisma.IntFieldUpdateOperationsInput | number;
    niveis_acesso?: Prisma.NiveisAcessoUpdateOneRequiredWithoutRotinaNestedInput;
};
export type RotinaUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    rotina?: Prisma.StringFieldUpdateOperationsInput | string;
    nivel_acesso?: Prisma.IntFieldUpdateOperationsInput | number;
    ativo?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RotinaCreateManyInput = {
    id?: number;
    rotina: string;
    nivel_acesso: number;
    ativo: number;
};
export type RotinaUpdateManyMutationInput = {
    rotina?: Prisma.StringFieldUpdateOperationsInput | string;
    ativo?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RotinaUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    rotina?: Prisma.StringFieldUpdateOperationsInput | string;
    nivel_acesso?: Prisma.IntFieldUpdateOperationsInput | number;
    ativo?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RotinaListRelationFilter = {
    every?: Prisma.RotinaWhereInput;
    some?: Prisma.RotinaWhereInput;
    none?: Prisma.RotinaWhereInput;
};
export type RotinaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RotinaCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rotina?: Prisma.SortOrder;
    nivel_acesso?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
};
export type RotinaAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nivel_acesso?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
};
export type RotinaMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rotina?: Prisma.SortOrder;
    nivel_acesso?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
};
export type RotinaMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rotina?: Prisma.SortOrder;
    nivel_acesso?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
};
export type RotinaSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nivel_acesso?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
};
export type RotinaCreateNestedManyWithoutNiveis_acessoInput = {
    create?: Prisma.XOR<Prisma.RotinaCreateWithoutNiveis_acessoInput, Prisma.RotinaUncheckedCreateWithoutNiveis_acessoInput> | Prisma.RotinaCreateWithoutNiveis_acessoInput[] | Prisma.RotinaUncheckedCreateWithoutNiveis_acessoInput[];
    connectOrCreate?: Prisma.RotinaCreateOrConnectWithoutNiveis_acessoInput | Prisma.RotinaCreateOrConnectWithoutNiveis_acessoInput[];
    createMany?: Prisma.RotinaCreateManyNiveis_acessoInputEnvelope;
    connect?: Prisma.RotinaWhereUniqueInput | Prisma.RotinaWhereUniqueInput[];
};
export type RotinaUncheckedCreateNestedManyWithoutNiveis_acessoInput = {
    create?: Prisma.XOR<Prisma.RotinaCreateWithoutNiveis_acessoInput, Prisma.RotinaUncheckedCreateWithoutNiveis_acessoInput> | Prisma.RotinaCreateWithoutNiveis_acessoInput[] | Prisma.RotinaUncheckedCreateWithoutNiveis_acessoInput[];
    connectOrCreate?: Prisma.RotinaCreateOrConnectWithoutNiveis_acessoInput | Prisma.RotinaCreateOrConnectWithoutNiveis_acessoInput[];
    createMany?: Prisma.RotinaCreateManyNiveis_acessoInputEnvelope;
    connect?: Prisma.RotinaWhereUniqueInput | Prisma.RotinaWhereUniqueInput[];
};
export type RotinaUpdateManyWithoutNiveis_acessoNestedInput = {
    create?: Prisma.XOR<Prisma.RotinaCreateWithoutNiveis_acessoInput, Prisma.RotinaUncheckedCreateWithoutNiveis_acessoInput> | Prisma.RotinaCreateWithoutNiveis_acessoInput[] | Prisma.RotinaUncheckedCreateWithoutNiveis_acessoInput[];
    connectOrCreate?: Prisma.RotinaCreateOrConnectWithoutNiveis_acessoInput | Prisma.RotinaCreateOrConnectWithoutNiveis_acessoInput[];
    upsert?: Prisma.RotinaUpsertWithWhereUniqueWithoutNiveis_acessoInput | Prisma.RotinaUpsertWithWhereUniqueWithoutNiveis_acessoInput[];
    createMany?: Prisma.RotinaCreateManyNiveis_acessoInputEnvelope;
    set?: Prisma.RotinaWhereUniqueInput | Prisma.RotinaWhereUniqueInput[];
    disconnect?: Prisma.RotinaWhereUniqueInput | Prisma.RotinaWhereUniqueInput[];
    delete?: Prisma.RotinaWhereUniqueInput | Prisma.RotinaWhereUniqueInput[];
    connect?: Prisma.RotinaWhereUniqueInput | Prisma.RotinaWhereUniqueInput[];
    update?: Prisma.RotinaUpdateWithWhereUniqueWithoutNiveis_acessoInput | Prisma.RotinaUpdateWithWhereUniqueWithoutNiveis_acessoInput[];
    updateMany?: Prisma.RotinaUpdateManyWithWhereWithoutNiveis_acessoInput | Prisma.RotinaUpdateManyWithWhereWithoutNiveis_acessoInput[];
    deleteMany?: Prisma.RotinaScalarWhereInput | Prisma.RotinaScalarWhereInput[];
};
export type RotinaUncheckedUpdateManyWithoutNiveis_acessoNestedInput = {
    create?: Prisma.XOR<Prisma.RotinaCreateWithoutNiveis_acessoInput, Prisma.RotinaUncheckedCreateWithoutNiveis_acessoInput> | Prisma.RotinaCreateWithoutNiveis_acessoInput[] | Prisma.RotinaUncheckedCreateWithoutNiveis_acessoInput[];
    connectOrCreate?: Prisma.RotinaCreateOrConnectWithoutNiveis_acessoInput | Prisma.RotinaCreateOrConnectWithoutNiveis_acessoInput[];
    upsert?: Prisma.RotinaUpsertWithWhereUniqueWithoutNiveis_acessoInput | Prisma.RotinaUpsertWithWhereUniqueWithoutNiveis_acessoInput[];
    createMany?: Prisma.RotinaCreateManyNiveis_acessoInputEnvelope;
    set?: Prisma.RotinaWhereUniqueInput | Prisma.RotinaWhereUniqueInput[];
    disconnect?: Prisma.RotinaWhereUniqueInput | Prisma.RotinaWhereUniqueInput[];
    delete?: Prisma.RotinaWhereUniqueInput | Prisma.RotinaWhereUniqueInput[];
    connect?: Prisma.RotinaWhereUniqueInput | Prisma.RotinaWhereUniqueInput[];
    update?: Prisma.RotinaUpdateWithWhereUniqueWithoutNiveis_acessoInput | Prisma.RotinaUpdateWithWhereUniqueWithoutNiveis_acessoInput[];
    updateMany?: Prisma.RotinaUpdateManyWithWhereWithoutNiveis_acessoInput | Prisma.RotinaUpdateManyWithWhereWithoutNiveis_acessoInput[];
    deleteMany?: Prisma.RotinaScalarWhereInput | Prisma.RotinaScalarWhereInput[];
};
export type RotinaCreateWithoutNiveis_acessoInput = {
    rotina: string;
    ativo: number;
};
export type RotinaUncheckedCreateWithoutNiveis_acessoInput = {
    id?: number;
    rotina: string;
    ativo: number;
};
export type RotinaCreateOrConnectWithoutNiveis_acessoInput = {
    where: Prisma.RotinaWhereUniqueInput;
    create: Prisma.XOR<Prisma.RotinaCreateWithoutNiveis_acessoInput, Prisma.RotinaUncheckedCreateWithoutNiveis_acessoInput>;
};
export type RotinaCreateManyNiveis_acessoInputEnvelope = {
    data: Prisma.RotinaCreateManyNiveis_acessoInput | Prisma.RotinaCreateManyNiveis_acessoInput[];
    skipDuplicates?: boolean;
};
export type RotinaUpsertWithWhereUniqueWithoutNiveis_acessoInput = {
    where: Prisma.RotinaWhereUniqueInput;
    update: Prisma.XOR<Prisma.RotinaUpdateWithoutNiveis_acessoInput, Prisma.RotinaUncheckedUpdateWithoutNiveis_acessoInput>;
    create: Prisma.XOR<Prisma.RotinaCreateWithoutNiveis_acessoInput, Prisma.RotinaUncheckedCreateWithoutNiveis_acessoInput>;
};
export type RotinaUpdateWithWhereUniqueWithoutNiveis_acessoInput = {
    where: Prisma.RotinaWhereUniqueInput;
    data: Prisma.XOR<Prisma.RotinaUpdateWithoutNiveis_acessoInput, Prisma.RotinaUncheckedUpdateWithoutNiveis_acessoInput>;
};
export type RotinaUpdateManyWithWhereWithoutNiveis_acessoInput = {
    where: Prisma.RotinaScalarWhereInput;
    data: Prisma.XOR<Prisma.RotinaUpdateManyMutationInput, Prisma.RotinaUncheckedUpdateManyWithoutNiveis_acessoInput>;
};
export type RotinaScalarWhereInput = {
    AND?: Prisma.RotinaScalarWhereInput | Prisma.RotinaScalarWhereInput[];
    OR?: Prisma.RotinaScalarWhereInput[];
    NOT?: Prisma.RotinaScalarWhereInput | Prisma.RotinaScalarWhereInput[];
    id?: Prisma.IntFilter<"Rotina"> | number;
    rotina?: Prisma.StringFilter<"Rotina"> | string;
    nivel_acesso?: Prisma.IntFilter<"Rotina"> | number;
    ativo?: Prisma.IntFilter<"Rotina"> | number;
};
export type RotinaCreateManyNiveis_acessoInput = {
    id?: number;
    rotina: string;
    ativo: number;
};
export type RotinaUpdateWithoutNiveis_acessoInput = {
    rotina?: Prisma.StringFieldUpdateOperationsInput | string;
    ativo?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RotinaUncheckedUpdateWithoutNiveis_acessoInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    rotina?: Prisma.StringFieldUpdateOperationsInput | string;
    ativo?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RotinaUncheckedUpdateManyWithoutNiveis_acessoInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    rotina?: Prisma.StringFieldUpdateOperationsInput | string;
    ativo?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RotinaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rotina?: boolean;
    nivel_acesso?: boolean;
    ativo?: boolean;
    niveis_acesso?: boolean | Prisma.NiveisAcessoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rotina"]>;
export type RotinaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rotina?: boolean;
    nivel_acesso?: boolean;
    ativo?: boolean;
    niveis_acesso?: boolean | Prisma.NiveisAcessoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rotina"]>;
export type RotinaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rotina?: boolean;
    nivel_acesso?: boolean;
    ativo?: boolean;
    niveis_acesso?: boolean | Prisma.NiveisAcessoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rotina"]>;
export type RotinaSelectScalar = {
    id?: boolean;
    rotina?: boolean;
    nivel_acesso?: boolean;
    ativo?: boolean;
};
export type RotinaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "rotina" | "nivel_acesso" | "ativo", ExtArgs["result"]["rotina"]>;
export type RotinaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    niveis_acesso?: boolean | Prisma.NiveisAcessoDefaultArgs<ExtArgs>;
};
export type RotinaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    niveis_acesso?: boolean | Prisma.NiveisAcessoDefaultArgs<ExtArgs>;
};
export type RotinaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    niveis_acesso?: boolean | Prisma.NiveisAcessoDefaultArgs<ExtArgs>;
};
export type $RotinaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Rotina";
    objects: {
        niveis_acesso: Prisma.$NiveisAcessoPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        rotina: string;
        nivel_acesso: number;
        ativo: number;
    }, ExtArgs["result"]["rotina"]>;
    composites: {};
};
export type RotinaGetPayload<S extends boolean | null | undefined | RotinaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RotinaPayload, S>;
export type RotinaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RotinaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RotinaCountAggregateInputType | true;
};
export interface RotinaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Rotina'];
        meta: {
            name: 'Rotina';
        };
    };
    /**
     * Find zero or one Rotina that matches the filter.
     * @param {RotinaFindUniqueArgs} args - Arguments to find a Rotina
     * @example
     * // Get one Rotina
     * const rotina = await prisma.rotina.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RotinaFindUniqueArgs>(args: Prisma.SelectSubset<T, RotinaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RotinaClient<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Rotina that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RotinaFindUniqueOrThrowArgs} args - Arguments to find a Rotina
     * @example
     * // Get one Rotina
     * const rotina = await prisma.rotina.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RotinaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RotinaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RotinaClient<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Rotina that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RotinaFindFirstArgs} args - Arguments to find a Rotina
     * @example
     * // Get one Rotina
     * const rotina = await prisma.rotina.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RotinaFindFirstArgs>(args?: Prisma.SelectSubset<T, RotinaFindFirstArgs<ExtArgs>>): Prisma.Prisma__RotinaClient<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Rotina that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RotinaFindFirstOrThrowArgs} args - Arguments to find a Rotina
     * @example
     * // Get one Rotina
     * const rotina = await prisma.rotina.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RotinaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RotinaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RotinaClient<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Rotinas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RotinaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rotinas
     * const rotinas = await prisma.rotina.findMany()
     *
     * // Get first 10 Rotinas
     * const rotinas = await prisma.rotina.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const rotinaWithIdOnly = await prisma.rotina.findMany({ select: { id: true } })
     *
     */
    findMany<T extends RotinaFindManyArgs>(args?: Prisma.SelectSubset<T, RotinaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Rotina.
     * @param {RotinaCreateArgs} args - Arguments to create a Rotina.
     * @example
     * // Create one Rotina
     * const Rotina = await prisma.rotina.create({
     *   data: {
     *     // ... data to create a Rotina
     *   }
     * })
     *
     */
    create<T extends RotinaCreateArgs>(args: Prisma.SelectSubset<T, RotinaCreateArgs<ExtArgs>>): Prisma.Prisma__RotinaClient<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Rotinas.
     * @param {RotinaCreateManyArgs} args - Arguments to create many Rotinas.
     * @example
     * // Create many Rotinas
     * const rotina = await prisma.rotina.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends RotinaCreateManyArgs>(args?: Prisma.SelectSubset<T, RotinaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Rotinas and returns the data saved in the database.
     * @param {RotinaCreateManyAndReturnArgs} args - Arguments to create many Rotinas.
     * @example
     * // Create many Rotinas
     * const rotina = await prisma.rotina.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Rotinas and only return the `id`
     * const rotinaWithIdOnly = await prisma.rotina.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends RotinaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RotinaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Rotina.
     * @param {RotinaDeleteArgs} args - Arguments to delete one Rotina.
     * @example
     * // Delete one Rotina
     * const Rotina = await prisma.rotina.delete({
     *   where: {
     *     // ... filter to delete one Rotina
     *   }
     * })
     *
     */
    delete<T extends RotinaDeleteArgs>(args: Prisma.SelectSubset<T, RotinaDeleteArgs<ExtArgs>>): Prisma.Prisma__RotinaClient<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Rotina.
     * @param {RotinaUpdateArgs} args - Arguments to update one Rotina.
     * @example
     * // Update one Rotina
     * const rotina = await prisma.rotina.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends RotinaUpdateArgs>(args: Prisma.SelectSubset<T, RotinaUpdateArgs<ExtArgs>>): Prisma.Prisma__RotinaClient<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Rotinas.
     * @param {RotinaDeleteManyArgs} args - Arguments to filter Rotinas to delete.
     * @example
     * // Delete a few Rotinas
     * const { count } = await prisma.rotina.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends RotinaDeleteManyArgs>(args?: Prisma.SelectSubset<T, RotinaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Rotinas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RotinaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rotinas
     * const rotina = await prisma.rotina.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends RotinaUpdateManyArgs>(args: Prisma.SelectSubset<T, RotinaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Rotinas and returns the data updated in the database.
     * @param {RotinaUpdateManyAndReturnArgs} args - Arguments to update many Rotinas.
     * @example
     * // Update many Rotinas
     * const rotina = await prisma.rotina.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Rotinas and only return the `id`
     * const rotinaWithIdOnly = await prisma.rotina.updateManyAndReturn({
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
    updateManyAndReturn<T extends RotinaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RotinaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Rotina.
     * @param {RotinaUpsertArgs} args - Arguments to update or create a Rotina.
     * @example
     * // Update or create a Rotina
     * const rotina = await prisma.rotina.upsert({
     *   create: {
     *     // ... data to create a Rotina
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Rotina we want to update
     *   }
     * })
     */
    upsert<T extends RotinaUpsertArgs>(args: Prisma.SelectSubset<T, RotinaUpsertArgs<ExtArgs>>): Prisma.Prisma__RotinaClient<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Rotinas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RotinaCountArgs} args - Arguments to filter Rotinas to count.
     * @example
     * // Count the number of Rotinas
     * const count = await prisma.rotina.count({
     *   where: {
     *     // ... the filter for the Rotinas we want to count
     *   }
     * })
    **/
    count<T extends RotinaCountArgs>(args?: Prisma.Subset<T, RotinaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RotinaCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Rotina.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RotinaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RotinaAggregateArgs>(args: Prisma.Subset<T, RotinaAggregateArgs>): Prisma.PrismaPromise<GetRotinaAggregateType<T>>;
    /**
     * Group by Rotina.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RotinaGroupByArgs} args - Group by arguments.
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
    groupBy<T extends RotinaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RotinaGroupByArgs['orderBy'];
    } : {
        orderBy?: RotinaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RotinaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRotinaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Rotina model
     */
    readonly fields: RotinaFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Rotina.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__RotinaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    niveis_acesso<T extends Prisma.NiveisAcessoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.NiveisAcessoDefaultArgs<ExtArgs>>): Prisma.Prisma__NiveisAcessoClient<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Rotina model
 */
export interface RotinaFieldRefs {
    readonly id: Prisma.FieldRef<"Rotina", 'Int'>;
    readonly rotina: Prisma.FieldRef<"Rotina", 'String'>;
    readonly nivel_acesso: Prisma.FieldRef<"Rotina", 'Int'>;
    readonly ativo: Prisma.FieldRef<"Rotina", 'Int'>;
}
/**
 * Rotina findUnique
 */
export type RotinaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaInclude<ExtArgs> | null;
    /**
     * Filter, which Rotina to fetch.
     */
    where: Prisma.RotinaWhereUniqueInput;
};
/**
 * Rotina findUniqueOrThrow
 */
export type RotinaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaInclude<ExtArgs> | null;
    /**
     * Filter, which Rotina to fetch.
     */
    where: Prisma.RotinaWhereUniqueInput;
};
/**
 * Rotina findFirst
 */
export type RotinaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaInclude<ExtArgs> | null;
    /**
     * Filter, which Rotina to fetch.
     */
    where?: Prisma.RotinaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Rotinas to fetch.
     */
    orderBy?: Prisma.RotinaOrderByWithRelationInput | Prisma.RotinaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Rotinas.
     */
    cursor?: Prisma.RotinaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Rotinas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Rotinas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Rotinas.
     */
    distinct?: Prisma.RotinaScalarFieldEnum | Prisma.RotinaScalarFieldEnum[];
};
/**
 * Rotina findFirstOrThrow
 */
export type RotinaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaInclude<ExtArgs> | null;
    /**
     * Filter, which Rotina to fetch.
     */
    where?: Prisma.RotinaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Rotinas to fetch.
     */
    orderBy?: Prisma.RotinaOrderByWithRelationInput | Prisma.RotinaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Rotinas.
     */
    cursor?: Prisma.RotinaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Rotinas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Rotinas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Rotinas.
     */
    distinct?: Prisma.RotinaScalarFieldEnum | Prisma.RotinaScalarFieldEnum[];
};
/**
 * Rotina findMany
 */
export type RotinaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaInclude<ExtArgs> | null;
    /**
     * Filter, which Rotinas to fetch.
     */
    where?: Prisma.RotinaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Rotinas to fetch.
     */
    orderBy?: Prisma.RotinaOrderByWithRelationInput | Prisma.RotinaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Rotinas.
     */
    cursor?: Prisma.RotinaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Rotinas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Rotinas.
     */
    skip?: number;
    distinct?: Prisma.RotinaScalarFieldEnum | Prisma.RotinaScalarFieldEnum[];
};
/**
 * Rotina create
 */
export type RotinaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaInclude<ExtArgs> | null;
    /**
     * The data needed to create a Rotina.
     */
    data: Prisma.XOR<Prisma.RotinaCreateInput, Prisma.RotinaUncheckedCreateInput>;
};
/**
 * Rotina createMany
 */
export type RotinaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Rotinas.
     */
    data: Prisma.RotinaCreateManyInput | Prisma.RotinaCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Rotina createManyAndReturn
 */
export type RotinaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * The data used to create many Rotinas.
     */
    data: Prisma.RotinaCreateManyInput | Prisma.RotinaCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Rotina update
 */
export type RotinaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaInclude<ExtArgs> | null;
    /**
     * The data needed to update a Rotina.
     */
    data: Prisma.XOR<Prisma.RotinaUpdateInput, Prisma.RotinaUncheckedUpdateInput>;
    /**
     * Choose, which Rotina to update.
     */
    where: Prisma.RotinaWhereUniqueInput;
};
/**
 * Rotina updateMany
 */
export type RotinaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Rotinas.
     */
    data: Prisma.XOR<Prisma.RotinaUpdateManyMutationInput, Prisma.RotinaUncheckedUpdateManyInput>;
    /**
     * Filter which Rotinas to update
     */
    where?: Prisma.RotinaWhereInput;
    /**
     * Limit how many Rotinas to update.
     */
    limit?: number;
};
/**
 * Rotina updateManyAndReturn
 */
export type RotinaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * The data used to update Rotinas.
     */
    data: Prisma.XOR<Prisma.RotinaUpdateManyMutationInput, Prisma.RotinaUncheckedUpdateManyInput>;
    /**
     * Filter which Rotinas to update
     */
    where?: Prisma.RotinaWhereInput;
    /**
     * Limit how many Rotinas to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Rotina upsert
 */
export type RotinaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaInclude<ExtArgs> | null;
    /**
     * The filter to search for the Rotina to update in case it exists.
     */
    where: Prisma.RotinaWhereUniqueInput;
    /**
     * In case the Rotina found by the `where` argument doesn't exist, create a new Rotina with this data.
     */
    create: Prisma.XOR<Prisma.RotinaCreateInput, Prisma.RotinaUncheckedCreateInput>;
    /**
     * In case the Rotina was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.RotinaUpdateInput, Prisma.RotinaUncheckedUpdateInput>;
};
/**
 * Rotina delete
 */
export type RotinaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaInclude<ExtArgs> | null;
    /**
     * Filter which Rotina to delete.
     */
    where: Prisma.RotinaWhereUniqueInput;
};
/**
 * Rotina deleteMany
 */
export type RotinaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Rotinas to delete
     */
    where?: Prisma.RotinaWhereInput;
    /**
     * Limit how many Rotinas to delete.
     */
    limit?: number;
};
/**
 * Rotina without action
 */
export type RotinaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rotina
     */
    select?: Prisma.RotinaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rotina
     */
    omit?: Prisma.RotinaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RotinaInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=Rotina.d.ts.map