import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model NiveisAcesso
 *
 */
export type NiveisAcessoModel = runtime.Types.Result.DefaultSelection<Prisma.$NiveisAcessoPayload>;
export type AggregateNiveisAcesso = {
    _count: NiveisAcessoCountAggregateOutputType | null;
    _avg: NiveisAcessoAvgAggregateOutputType | null;
    _sum: NiveisAcessoSumAggregateOutputType | null;
    _min: NiveisAcessoMinAggregateOutputType | null;
    _max: NiveisAcessoMaxAggregateOutputType | null;
};
export type NiveisAcessoAvgAggregateOutputType = {
    id: number | null;
};
export type NiveisAcessoSumAggregateOutputType = {
    id: number | null;
};
export type NiveisAcessoMinAggregateOutputType = {
    id: number | null;
    nivel: string | null;
};
export type NiveisAcessoMaxAggregateOutputType = {
    id: number | null;
    nivel: string | null;
};
export type NiveisAcessoCountAggregateOutputType = {
    id: number;
    nivel: number;
    _all: number;
};
export type NiveisAcessoAvgAggregateInputType = {
    id?: true;
};
export type NiveisAcessoSumAggregateInputType = {
    id?: true;
};
export type NiveisAcessoMinAggregateInputType = {
    id?: true;
    nivel?: true;
};
export type NiveisAcessoMaxAggregateInputType = {
    id?: true;
    nivel?: true;
};
export type NiveisAcessoCountAggregateInputType = {
    id?: true;
    nivel?: true;
    _all?: true;
};
export type NiveisAcessoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which NiveisAcesso to aggregate.
     */
    where?: Prisma.NiveisAcessoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of NiveisAcessos to fetch.
     */
    orderBy?: Prisma.NiveisAcessoOrderByWithRelationInput | Prisma.NiveisAcessoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.NiveisAcessoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` NiveisAcessos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` NiveisAcessos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned NiveisAcessos
    **/
    _count?: true | NiveisAcessoCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: NiveisAcessoAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: NiveisAcessoSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: NiveisAcessoMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: NiveisAcessoMaxAggregateInputType;
};
export type GetNiveisAcessoAggregateType<T extends NiveisAcessoAggregateArgs> = {
    [P in keyof T & keyof AggregateNiveisAcesso]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateNiveisAcesso[P]> : Prisma.GetScalarType<T[P], AggregateNiveisAcesso[P]>;
};
export type NiveisAcessoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NiveisAcessoWhereInput;
    orderBy?: Prisma.NiveisAcessoOrderByWithAggregationInput | Prisma.NiveisAcessoOrderByWithAggregationInput[];
    by: Prisma.NiveisAcessoScalarFieldEnum[] | Prisma.NiveisAcessoScalarFieldEnum;
    having?: Prisma.NiveisAcessoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: NiveisAcessoCountAggregateInputType | true;
    _avg?: NiveisAcessoAvgAggregateInputType;
    _sum?: NiveisAcessoSumAggregateInputType;
    _min?: NiveisAcessoMinAggregateInputType;
    _max?: NiveisAcessoMaxAggregateInputType;
};
export type NiveisAcessoGroupByOutputType = {
    id: number;
    nivel: string;
    _count: NiveisAcessoCountAggregateOutputType | null;
    _avg: NiveisAcessoAvgAggregateOutputType | null;
    _sum: NiveisAcessoSumAggregateOutputType | null;
    _min: NiveisAcessoMinAggregateOutputType | null;
    _max: NiveisAcessoMaxAggregateOutputType | null;
};
type GetNiveisAcessoGroupByPayload<T extends NiveisAcessoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<NiveisAcessoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof NiveisAcessoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], NiveisAcessoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], NiveisAcessoGroupByOutputType[P]>;
}>>;
export type NiveisAcessoWhereInput = {
    AND?: Prisma.NiveisAcessoWhereInput | Prisma.NiveisAcessoWhereInput[];
    OR?: Prisma.NiveisAcessoWhereInput[];
    NOT?: Prisma.NiveisAcessoWhereInput | Prisma.NiveisAcessoWhereInput[];
    id?: Prisma.IntFilter<"NiveisAcesso"> | number;
    nivel?: Prisma.StringFilter<"NiveisAcesso"> | string;
    rotina?: Prisma.RotinaListRelationFilter;
};
export type NiveisAcessoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nivel?: Prisma.SortOrder;
    rotina?: Prisma.RotinaOrderByRelationAggregateInput;
};
export type NiveisAcessoWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.NiveisAcessoWhereInput | Prisma.NiveisAcessoWhereInput[];
    OR?: Prisma.NiveisAcessoWhereInput[];
    NOT?: Prisma.NiveisAcessoWhereInput | Prisma.NiveisAcessoWhereInput[];
    nivel?: Prisma.StringFilter<"NiveisAcesso"> | string;
    rotina?: Prisma.RotinaListRelationFilter;
}, "id">;
export type NiveisAcessoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nivel?: Prisma.SortOrder;
    _count?: Prisma.NiveisAcessoCountOrderByAggregateInput;
    _avg?: Prisma.NiveisAcessoAvgOrderByAggregateInput;
    _max?: Prisma.NiveisAcessoMaxOrderByAggregateInput;
    _min?: Prisma.NiveisAcessoMinOrderByAggregateInput;
    _sum?: Prisma.NiveisAcessoSumOrderByAggregateInput;
};
export type NiveisAcessoScalarWhereWithAggregatesInput = {
    AND?: Prisma.NiveisAcessoScalarWhereWithAggregatesInput | Prisma.NiveisAcessoScalarWhereWithAggregatesInput[];
    OR?: Prisma.NiveisAcessoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.NiveisAcessoScalarWhereWithAggregatesInput | Prisma.NiveisAcessoScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"NiveisAcesso"> | number;
    nivel?: Prisma.StringWithAggregatesFilter<"NiveisAcesso"> | string;
};
export type NiveisAcessoCreateInput = {
    nivel: string;
    rotina?: Prisma.RotinaCreateNestedManyWithoutNiveis_acessoInput;
};
export type NiveisAcessoUncheckedCreateInput = {
    id?: number;
    nivel: string;
    rotina?: Prisma.RotinaUncheckedCreateNestedManyWithoutNiveis_acessoInput;
};
export type NiveisAcessoUpdateInput = {
    nivel?: Prisma.StringFieldUpdateOperationsInput | string;
    rotina?: Prisma.RotinaUpdateManyWithoutNiveis_acessoNestedInput;
};
export type NiveisAcessoUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nivel?: Prisma.StringFieldUpdateOperationsInput | string;
    rotina?: Prisma.RotinaUncheckedUpdateManyWithoutNiveis_acessoNestedInput;
};
export type NiveisAcessoCreateManyInput = {
    id?: number;
    nivel: string;
};
export type NiveisAcessoUpdateManyMutationInput = {
    nivel?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type NiveisAcessoUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nivel?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type NiveisAcessoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nivel?: Prisma.SortOrder;
};
export type NiveisAcessoAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type NiveisAcessoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nivel?: Prisma.SortOrder;
};
export type NiveisAcessoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nivel?: Prisma.SortOrder;
};
export type NiveisAcessoSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type NiveisAcessoScalarRelationFilter = {
    is?: Prisma.NiveisAcessoWhereInput;
    isNot?: Prisma.NiveisAcessoWhereInput;
};
export type NiveisAcessoCreateNestedOneWithoutRotinaInput = {
    create?: Prisma.XOR<Prisma.NiveisAcessoCreateWithoutRotinaInput, Prisma.NiveisAcessoUncheckedCreateWithoutRotinaInput>;
    connectOrCreate?: Prisma.NiveisAcessoCreateOrConnectWithoutRotinaInput;
    connect?: Prisma.NiveisAcessoWhereUniqueInput;
};
export type NiveisAcessoUpdateOneRequiredWithoutRotinaNestedInput = {
    create?: Prisma.XOR<Prisma.NiveisAcessoCreateWithoutRotinaInput, Prisma.NiveisAcessoUncheckedCreateWithoutRotinaInput>;
    connectOrCreate?: Prisma.NiveisAcessoCreateOrConnectWithoutRotinaInput;
    upsert?: Prisma.NiveisAcessoUpsertWithoutRotinaInput;
    connect?: Prisma.NiveisAcessoWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.NiveisAcessoUpdateToOneWithWhereWithoutRotinaInput, Prisma.NiveisAcessoUpdateWithoutRotinaInput>, Prisma.NiveisAcessoUncheckedUpdateWithoutRotinaInput>;
};
export type NiveisAcessoCreateWithoutRotinaInput = {
    nivel: string;
};
export type NiveisAcessoUncheckedCreateWithoutRotinaInput = {
    id?: number;
    nivel: string;
};
export type NiveisAcessoCreateOrConnectWithoutRotinaInput = {
    where: Prisma.NiveisAcessoWhereUniqueInput;
    create: Prisma.XOR<Prisma.NiveisAcessoCreateWithoutRotinaInput, Prisma.NiveisAcessoUncheckedCreateWithoutRotinaInput>;
};
export type NiveisAcessoUpsertWithoutRotinaInput = {
    update: Prisma.XOR<Prisma.NiveisAcessoUpdateWithoutRotinaInput, Prisma.NiveisAcessoUncheckedUpdateWithoutRotinaInput>;
    create: Prisma.XOR<Prisma.NiveisAcessoCreateWithoutRotinaInput, Prisma.NiveisAcessoUncheckedCreateWithoutRotinaInput>;
    where?: Prisma.NiveisAcessoWhereInput;
};
export type NiveisAcessoUpdateToOneWithWhereWithoutRotinaInput = {
    where?: Prisma.NiveisAcessoWhereInput;
    data: Prisma.XOR<Prisma.NiveisAcessoUpdateWithoutRotinaInput, Prisma.NiveisAcessoUncheckedUpdateWithoutRotinaInput>;
};
export type NiveisAcessoUpdateWithoutRotinaInput = {
    nivel?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type NiveisAcessoUncheckedUpdateWithoutRotinaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nivel?: Prisma.StringFieldUpdateOperationsInput | string;
};
/**
 * Count Type NiveisAcessoCountOutputType
 */
export type NiveisAcessoCountOutputType = {
    rotina: number;
};
export type NiveisAcessoCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rotina?: boolean | NiveisAcessoCountOutputTypeCountRotinaArgs;
};
/**
 * NiveisAcessoCountOutputType without action
 */
export type NiveisAcessoCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcessoCountOutputType
     */
    select?: Prisma.NiveisAcessoCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * NiveisAcessoCountOutputType without action
 */
export type NiveisAcessoCountOutputTypeCountRotinaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RotinaWhereInput;
};
export type NiveisAcessoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nivel?: boolean;
    rotina?: boolean | Prisma.NiveisAcesso$rotinaArgs<ExtArgs>;
    _count?: boolean | Prisma.NiveisAcessoCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["niveisAcesso"]>;
export type NiveisAcessoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nivel?: boolean;
}, ExtArgs["result"]["niveisAcesso"]>;
export type NiveisAcessoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nivel?: boolean;
}, ExtArgs["result"]["niveisAcesso"]>;
export type NiveisAcessoSelectScalar = {
    id?: boolean;
    nivel?: boolean;
};
export type NiveisAcessoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nivel", ExtArgs["result"]["niveisAcesso"]>;
export type NiveisAcessoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rotina?: boolean | Prisma.NiveisAcesso$rotinaArgs<ExtArgs>;
    _count?: boolean | Prisma.NiveisAcessoCountOutputTypeDefaultArgs<ExtArgs>;
};
export type NiveisAcessoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type NiveisAcessoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $NiveisAcessoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "NiveisAcesso";
    objects: {
        rotina: Prisma.$RotinaPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        nivel: string;
    }, ExtArgs["result"]["niveisAcesso"]>;
    composites: {};
};
export type NiveisAcessoGetPayload<S extends boolean | null | undefined | NiveisAcessoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload, S>;
export type NiveisAcessoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<NiveisAcessoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: NiveisAcessoCountAggregateInputType | true;
};
export interface NiveisAcessoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['NiveisAcesso'];
        meta: {
            name: 'NiveisAcesso';
        };
    };
    /**
     * Find zero or one NiveisAcesso that matches the filter.
     * @param {NiveisAcessoFindUniqueArgs} args - Arguments to find a NiveisAcesso
     * @example
     * // Get one NiveisAcesso
     * const niveisAcesso = await prisma.niveisAcesso.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NiveisAcessoFindUniqueArgs>(args: Prisma.SelectSubset<T, NiveisAcessoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__NiveisAcessoClient<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one NiveisAcesso that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NiveisAcessoFindUniqueOrThrowArgs} args - Arguments to find a NiveisAcesso
     * @example
     * // Get one NiveisAcesso
     * const niveisAcesso = await prisma.niveisAcesso.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NiveisAcessoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, NiveisAcessoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__NiveisAcessoClient<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first NiveisAcesso that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NiveisAcessoFindFirstArgs} args - Arguments to find a NiveisAcesso
     * @example
     * // Get one NiveisAcesso
     * const niveisAcesso = await prisma.niveisAcesso.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NiveisAcessoFindFirstArgs>(args?: Prisma.SelectSubset<T, NiveisAcessoFindFirstArgs<ExtArgs>>): Prisma.Prisma__NiveisAcessoClient<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first NiveisAcesso that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NiveisAcessoFindFirstOrThrowArgs} args - Arguments to find a NiveisAcesso
     * @example
     * // Get one NiveisAcesso
     * const niveisAcesso = await prisma.niveisAcesso.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NiveisAcessoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, NiveisAcessoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__NiveisAcessoClient<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more NiveisAcessos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NiveisAcessoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NiveisAcessos
     * const niveisAcessos = await prisma.niveisAcesso.findMany()
     *
     * // Get first 10 NiveisAcessos
     * const niveisAcessos = await prisma.niveisAcesso.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const niveisAcessoWithIdOnly = await prisma.niveisAcesso.findMany({ select: { id: true } })
     *
     */
    findMany<T extends NiveisAcessoFindManyArgs>(args?: Prisma.SelectSubset<T, NiveisAcessoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a NiveisAcesso.
     * @param {NiveisAcessoCreateArgs} args - Arguments to create a NiveisAcesso.
     * @example
     * // Create one NiveisAcesso
     * const NiveisAcesso = await prisma.niveisAcesso.create({
     *   data: {
     *     // ... data to create a NiveisAcesso
     *   }
     * })
     *
     */
    create<T extends NiveisAcessoCreateArgs>(args: Prisma.SelectSubset<T, NiveisAcessoCreateArgs<ExtArgs>>): Prisma.Prisma__NiveisAcessoClient<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many NiveisAcessos.
     * @param {NiveisAcessoCreateManyArgs} args - Arguments to create many NiveisAcessos.
     * @example
     * // Create many NiveisAcessos
     * const niveisAcesso = await prisma.niveisAcesso.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends NiveisAcessoCreateManyArgs>(args?: Prisma.SelectSubset<T, NiveisAcessoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many NiveisAcessos and returns the data saved in the database.
     * @param {NiveisAcessoCreateManyAndReturnArgs} args - Arguments to create many NiveisAcessos.
     * @example
     * // Create many NiveisAcessos
     * const niveisAcesso = await prisma.niveisAcesso.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many NiveisAcessos and only return the `id`
     * const niveisAcessoWithIdOnly = await prisma.niveisAcesso.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends NiveisAcessoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, NiveisAcessoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a NiveisAcesso.
     * @param {NiveisAcessoDeleteArgs} args - Arguments to delete one NiveisAcesso.
     * @example
     * // Delete one NiveisAcesso
     * const NiveisAcesso = await prisma.niveisAcesso.delete({
     *   where: {
     *     // ... filter to delete one NiveisAcesso
     *   }
     * })
     *
     */
    delete<T extends NiveisAcessoDeleteArgs>(args: Prisma.SelectSubset<T, NiveisAcessoDeleteArgs<ExtArgs>>): Prisma.Prisma__NiveisAcessoClient<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one NiveisAcesso.
     * @param {NiveisAcessoUpdateArgs} args - Arguments to update one NiveisAcesso.
     * @example
     * // Update one NiveisAcesso
     * const niveisAcesso = await prisma.niveisAcesso.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends NiveisAcessoUpdateArgs>(args: Prisma.SelectSubset<T, NiveisAcessoUpdateArgs<ExtArgs>>): Prisma.Prisma__NiveisAcessoClient<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more NiveisAcessos.
     * @param {NiveisAcessoDeleteManyArgs} args - Arguments to filter NiveisAcessos to delete.
     * @example
     * // Delete a few NiveisAcessos
     * const { count } = await prisma.niveisAcesso.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends NiveisAcessoDeleteManyArgs>(args?: Prisma.SelectSubset<T, NiveisAcessoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more NiveisAcessos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NiveisAcessoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NiveisAcessos
     * const niveisAcesso = await prisma.niveisAcesso.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends NiveisAcessoUpdateManyArgs>(args: Prisma.SelectSubset<T, NiveisAcessoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more NiveisAcessos and returns the data updated in the database.
     * @param {NiveisAcessoUpdateManyAndReturnArgs} args - Arguments to update many NiveisAcessos.
     * @example
     * // Update many NiveisAcessos
     * const niveisAcesso = await prisma.niveisAcesso.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more NiveisAcessos and only return the `id`
     * const niveisAcessoWithIdOnly = await prisma.niveisAcesso.updateManyAndReturn({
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
    updateManyAndReturn<T extends NiveisAcessoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, NiveisAcessoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one NiveisAcesso.
     * @param {NiveisAcessoUpsertArgs} args - Arguments to update or create a NiveisAcesso.
     * @example
     * // Update or create a NiveisAcesso
     * const niveisAcesso = await prisma.niveisAcesso.upsert({
     *   create: {
     *     // ... data to create a NiveisAcesso
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NiveisAcesso we want to update
     *   }
     * })
     */
    upsert<T extends NiveisAcessoUpsertArgs>(args: Prisma.SelectSubset<T, NiveisAcessoUpsertArgs<ExtArgs>>): Prisma.Prisma__NiveisAcessoClient<runtime.Types.Result.GetResult<Prisma.$NiveisAcessoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of NiveisAcessos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NiveisAcessoCountArgs} args - Arguments to filter NiveisAcessos to count.
     * @example
     * // Count the number of NiveisAcessos
     * const count = await prisma.niveisAcesso.count({
     *   where: {
     *     // ... the filter for the NiveisAcessos we want to count
     *   }
     * })
    **/
    count<T extends NiveisAcessoCountArgs>(args?: Prisma.Subset<T, NiveisAcessoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], NiveisAcessoCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a NiveisAcesso.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NiveisAcessoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends NiveisAcessoAggregateArgs>(args: Prisma.Subset<T, NiveisAcessoAggregateArgs>): Prisma.PrismaPromise<GetNiveisAcessoAggregateType<T>>;
    /**
     * Group by NiveisAcesso.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NiveisAcessoGroupByArgs} args - Group by arguments.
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
    groupBy<T extends NiveisAcessoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: NiveisAcessoGroupByArgs['orderBy'];
    } : {
        orderBy?: NiveisAcessoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, NiveisAcessoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNiveisAcessoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the NiveisAcesso model
     */
    readonly fields: NiveisAcessoFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for NiveisAcesso.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__NiveisAcessoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    rotina<T extends Prisma.NiveisAcesso$rotinaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.NiveisAcesso$rotinaArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RotinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the NiveisAcesso model
 */
export interface NiveisAcessoFieldRefs {
    readonly id: Prisma.FieldRef<"NiveisAcesso", 'Int'>;
    readonly nivel: Prisma.FieldRef<"NiveisAcesso", 'String'>;
}
/**
 * NiveisAcesso findUnique
 */
export type NiveisAcessoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NiveisAcessoInclude<ExtArgs> | null;
    /**
     * Filter, which NiveisAcesso to fetch.
     */
    where: Prisma.NiveisAcessoWhereUniqueInput;
};
/**
 * NiveisAcesso findUniqueOrThrow
 */
export type NiveisAcessoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NiveisAcessoInclude<ExtArgs> | null;
    /**
     * Filter, which NiveisAcesso to fetch.
     */
    where: Prisma.NiveisAcessoWhereUniqueInput;
};
/**
 * NiveisAcesso findFirst
 */
export type NiveisAcessoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NiveisAcessoInclude<ExtArgs> | null;
    /**
     * Filter, which NiveisAcesso to fetch.
     */
    where?: Prisma.NiveisAcessoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of NiveisAcessos to fetch.
     */
    orderBy?: Prisma.NiveisAcessoOrderByWithRelationInput | Prisma.NiveisAcessoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for NiveisAcessos.
     */
    cursor?: Prisma.NiveisAcessoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` NiveisAcessos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` NiveisAcessos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of NiveisAcessos.
     */
    distinct?: Prisma.NiveisAcessoScalarFieldEnum | Prisma.NiveisAcessoScalarFieldEnum[];
};
/**
 * NiveisAcesso findFirstOrThrow
 */
export type NiveisAcessoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NiveisAcessoInclude<ExtArgs> | null;
    /**
     * Filter, which NiveisAcesso to fetch.
     */
    where?: Prisma.NiveisAcessoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of NiveisAcessos to fetch.
     */
    orderBy?: Prisma.NiveisAcessoOrderByWithRelationInput | Prisma.NiveisAcessoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for NiveisAcessos.
     */
    cursor?: Prisma.NiveisAcessoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` NiveisAcessos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` NiveisAcessos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of NiveisAcessos.
     */
    distinct?: Prisma.NiveisAcessoScalarFieldEnum | Prisma.NiveisAcessoScalarFieldEnum[];
};
/**
 * NiveisAcesso findMany
 */
export type NiveisAcessoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NiveisAcessoInclude<ExtArgs> | null;
    /**
     * Filter, which NiveisAcessos to fetch.
     */
    where?: Prisma.NiveisAcessoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of NiveisAcessos to fetch.
     */
    orderBy?: Prisma.NiveisAcessoOrderByWithRelationInput | Prisma.NiveisAcessoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing NiveisAcessos.
     */
    cursor?: Prisma.NiveisAcessoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` NiveisAcessos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` NiveisAcessos.
     */
    skip?: number;
    distinct?: Prisma.NiveisAcessoScalarFieldEnum | Prisma.NiveisAcessoScalarFieldEnum[];
};
/**
 * NiveisAcesso create
 */
export type NiveisAcessoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NiveisAcessoInclude<ExtArgs> | null;
    /**
     * The data needed to create a NiveisAcesso.
     */
    data: Prisma.XOR<Prisma.NiveisAcessoCreateInput, Prisma.NiveisAcessoUncheckedCreateInput>;
};
/**
 * NiveisAcesso createMany
 */
export type NiveisAcessoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many NiveisAcessos.
     */
    data: Prisma.NiveisAcessoCreateManyInput | Prisma.NiveisAcessoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * NiveisAcesso createManyAndReturn
 */
export type NiveisAcessoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * The data used to create many NiveisAcessos.
     */
    data: Prisma.NiveisAcessoCreateManyInput | Prisma.NiveisAcessoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * NiveisAcesso update
 */
export type NiveisAcessoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NiveisAcessoInclude<ExtArgs> | null;
    /**
     * The data needed to update a NiveisAcesso.
     */
    data: Prisma.XOR<Prisma.NiveisAcessoUpdateInput, Prisma.NiveisAcessoUncheckedUpdateInput>;
    /**
     * Choose, which NiveisAcesso to update.
     */
    where: Prisma.NiveisAcessoWhereUniqueInput;
};
/**
 * NiveisAcesso updateMany
 */
export type NiveisAcessoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update NiveisAcessos.
     */
    data: Prisma.XOR<Prisma.NiveisAcessoUpdateManyMutationInput, Prisma.NiveisAcessoUncheckedUpdateManyInput>;
    /**
     * Filter which NiveisAcessos to update
     */
    where?: Prisma.NiveisAcessoWhereInput;
    /**
     * Limit how many NiveisAcessos to update.
     */
    limit?: number;
};
/**
 * NiveisAcesso updateManyAndReturn
 */
export type NiveisAcessoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * The data used to update NiveisAcessos.
     */
    data: Prisma.XOR<Prisma.NiveisAcessoUpdateManyMutationInput, Prisma.NiveisAcessoUncheckedUpdateManyInput>;
    /**
     * Filter which NiveisAcessos to update
     */
    where?: Prisma.NiveisAcessoWhereInput;
    /**
     * Limit how many NiveisAcessos to update.
     */
    limit?: number;
};
/**
 * NiveisAcesso upsert
 */
export type NiveisAcessoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NiveisAcessoInclude<ExtArgs> | null;
    /**
     * The filter to search for the NiveisAcesso to update in case it exists.
     */
    where: Prisma.NiveisAcessoWhereUniqueInput;
    /**
     * In case the NiveisAcesso found by the `where` argument doesn't exist, create a new NiveisAcesso with this data.
     */
    create: Prisma.XOR<Prisma.NiveisAcessoCreateInput, Prisma.NiveisAcessoUncheckedCreateInput>;
    /**
     * In case the NiveisAcesso was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.NiveisAcessoUpdateInput, Prisma.NiveisAcessoUncheckedUpdateInput>;
};
/**
 * NiveisAcesso delete
 */
export type NiveisAcessoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NiveisAcessoInclude<ExtArgs> | null;
    /**
     * Filter which NiveisAcesso to delete.
     */
    where: Prisma.NiveisAcessoWhereUniqueInput;
};
/**
 * NiveisAcesso deleteMany
 */
export type NiveisAcessoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which NiveisAcessos to delete
     */
    where?: Prisma.NiveisAcessoWhereInput;
    /**
     * Limit how many NiveisAcessos to delete.
     */
    limit?: number;
};
/**
 * NiveisAcesso.rotina
 */
export type NiveisAcesso$rotinaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.RotinaWhereInput;
    orderBy?: Prisma.RotinaOrderByWithRelationInput | Prisma.RotinaOrderByWithRelationInput[];
    cursor?: Prisma.RotinaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RotinaScalarFieldEnum | Prisma.RotinaScalarFieldEnum[];
};
/**
 * NiveisAcesso without action
 */
export type NiveisAcessoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NiveisAcesso
     */
    select?: Prisma.NiveisAcessoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NiveisAcesso
     */
    omit?: Prisma.NiveisAcessoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NiveisAcessoInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=NiveisAcesso.d.ts.map