import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Ong
 *
 */
export type OngModel = runtime.Types.Result.DefaultSelection<Prisma.$OngPayload>;
export type AggregateOng = {
    _count: OngCountAggregateOutputType | null;
    _avg: OngAvgAggregateOutputType | null;
    _sum: OngSumAggregateOutputType | null;
    _min: OngMinAggregateOutputType | null;
    _max: OngMaxAggregateOutputType | null;
};
export type OngAvgAggregateOutputType = {
    id: number | null;
};
export type OngSumAggregateOutputType = {
    id: number | null;
};
export type OngMinAggregateOutputType = {
    id: number | null;
    nome_ong: string | null;
    cidade: string | null;
    estado: string | null;
    telefone: string | null;
    facebook: string | null;
    instagram: string | null;
    caminho_imagem_logo: string | null;
    email: string | null;
};
export type OngMaxAggregateOutputType = {
    id: number | null;
    nome_ong: string | null;
    cidade: string | null;
    estado: string | null;
    telefone: string | null;
    facebook: string | null;
    instagram: string | null;
    caminho_imagem_logo: string | null;
    email: string | null;
};
export type OngCountAggregateOutputType = {
    id: number;
    nome_ong: number;
    cidade: number;
    estado: number;
    telefone: number;
    facebook: number;
    instagram: number;
    caminho_imagem_logo: number;
    email: number;
    _all: number;
};
export type OngAvgAggregateInputType = {
    id?: true;
};
export type OngSumAggregateInputType = {
    id?: true;
};
export type OngMinAggregateInputType = {
    id?: true;
    nome_ong?: true;
    cidade?: true;
    estado?: true;
    telefone?: true;
    facebook?: true;
    instagram?: true;
    caminho_imagem_logo?: true;
    email?: true;
};
export type OngMaxAggregateInputType = {
    id?: true;
    nome_ong?: true;
    cidade?: true;
    estado?: true;
    telefone?: true;
    facebook?: true;
    instagram?: true;
    caminho_imagem_logo?: true;
    email?: true;
};
export type OngCountAggregateInputType = {
    id?: true;
    nome_ong?: true;
    cidade?: true;
    estado?: true;
    telefone?: true;
    facebook?: true;
    instagram?: true;
    caminho_imagem_logo?: true;
    email?: true;
    _all?: true;
};
export type OngAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Ong to aggregate.
     */
    where?: Prisma.OngWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Ongs to fetch.
     */
    orderBy?: Prisma.OngOrderByWithRelationInput | Prisma.OngOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.OngWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Ongs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Ongs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Ongs
    **/
    _count?: true | OngCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: OngAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: OngSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: OngMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: OngMaxAggregateInputType;
};
export type GetOngAggregateType<T extends OngAggregateArgs> = {
    [P in keyof T & keyof AggregateOng]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateOng[P]> : Prisma.GetScalarType<T[P], AggregateOng[P]>;
};
export type OngGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OngWhereInput;
    orderBy?: Prisma.OngOrderByWithAggregationInput | Prisma.OngOrderByWithAggregationInput[];
    by: Prisma.OngScalarFieldEnum[] | Prisma.OngScalarFieldEnum;
    having?: Prisma.OngScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: OngCountAggregateInputType | true;
    _avg?: OngAvgAggregateInputType;
    _sum?: OngSumAggregateInputType;
    _min?: OngMinAggregateInputType;
    _max?: OngMaxAggregateInputType;
};
export type OngGroupByOutputType = {
    id: number;
    nome_ong: string;
    cidade: string;
    estado: string;
    telefone: string;
    facebook: string;
    instagram: string;
    caminho_imagem_logo: string;
    email: string;
    _count: OngCountAggregateOutputType | null;
    _avg: OngAvgAggregateOutputType | null;
    _sum: OngSumAggregateOutputType | null;
    _min: OngMinAggregateOutputType | null;
    _max: OngMaxAggregateOutputType | null;
};
type GetOngGroupByPayload<T extends OngGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<OngGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof OngGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], OngGroupByOutputType[P]> : Prisma.GetScalarType<T[P], OngGroupByOutputType[P]>;
}>>;
export type OngWhereInput = {
    AND?: Prisma.OngWhereInput | Prisma.OngWhereInput[];
    OR?: Prisma.OngWhereInput[];
    NOT?: Prisma.OngWhereInput | Prisma.OngWhereInput[];
    id?: Prisma.IntFilter<"Ong"> | number;
    nome_ong?: Prisma.StringFilter<"Ong"> | string;
    cidade?: Prisma.StringFilter<"Ong"> | string;
    estado?: Prisma.StringFilter<"Ong"> | string;
    telefone?: Prisma.StringFilter<"Ong"> | string;
    facebook?: Prisma.StringFilter<"Ong"> | string;
    instagram?: Prisma.StringFilter<"Ong"> | string;
    caminho_imagem_logo?: Prisma.StringFilter<"Ong"> | string;
    email?: Prisma.StringFilter<"Ong"> | string;
};
export type OngOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nome_ong?: Prisma.SortOrder;
    cidade?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
    telefone?: Prisma.SortOrder;
    facebook?: Prisma.SortOrder;
    instagram?: Prisma.SortOrder;
    caminho_imagem_logo?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
};
export type OngWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.OngWhereInput | Prisma.OngWhereInput[];
    OR?: Prisma.OngWhereInput[];
    NOT?: Prisma.OngWhereInput | Prisma.OngWhereInput[];
    nome_ong?: Prisma.StringFilter<"Ong"> | string;
    cidade?: Prisma.StringFilter<"Ong"> | string;
    estado?: Prisma.StringFilter<"Ong"> | string;
    telefone?: Prisma.StringFilter<"Ong"> | string;
    facebook?: Prisma.StringFilter<"Ong"> | string;
    instagram?: Prisma.StringFilter<"Ong"> | string;
    caminho_imagem_logo?: Prisma.StringFilter<"Ong"> | string;
    email?: Prisma.StringFilter<"Ong"> | string;
}, "id">;
export type OngOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nome_ong?: Prisma.SortOrder;
    cidade?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
    telefone?: Prisma.SortOrder;
    facebook?: Prisma.SortOrder;
    instagram?: Prisma.SortOrder;
    caminho_imagem_logo?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    _count?: Prisma.OngCountOrderByAggregateInput;
    _avg?: Prisma.OngAvgOrderByAggregateInput;
    _max?: Prisma.OngMaxOrderByAggregateInput;
    _min?: Prisma.OngMinOrderByAggregateInput;
    _sum?: Prisma.OngSumOrderByAggregateInput;
};
export type OngScalarWhereWithAggregatesInput = {
    AND?: Prisma.OngScalarWhereWithAggregatesInput | Prisma.OngScalarWhereWithAggregatesInput[];
    OR?: Prisma.OngScalarWhereWithAggregatesInput[];
    NOT?: Prisma.OngScalarWhereWithAggregatesInput | Prisma.OngScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Ong"> | number;
    nome_ong?: Prisma.StringWithAggregatesFilter<"Ong"> | string;
    cidade?: Prisma.StringWithAggregatesFilter<"Ong"> | string;
    estado?: Prisma.StringWithAggregatesFilter<"Ong"> | string;
    telefone?: Prisma.StringWithAggregatesFilter<"Ong"> | string;
    facebook?: Prisma.StringWithAggregatesFilter<"Ong"> | string;
    instagram?: Prisma.StringWithAggregatesFilter<"Ong"> | string;
    caminho_imagem_logo?: Prisma.StringWithAggregatesFilter<"Ong"> | string;
    email?: Prisma.StringWithAggregatesFilter<"Ong"> | string;
};
export type OngCreateInput = {
    nome_ong: string;
    cidade: string;
    estado: string;
    telefone: string;
    facebook: string;
    instagram: string;
    caminho_imagem_logo: string;
    email: string;
};
export type OngUncheckedCreateInput = {
    id?: number;
    nome_ong: string;
    cidade: string;
    estado: string;
    telefone: string;
    facebook: string;
    instagram: string;
    caminho_imagem_logo: string;
    email: string;
};
export type OngUpdateInput = {
    nome_ong?: Prisma.StringFieldUpdateOperationsInput | string;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    telefone?: Prisma.StringFieldUpdateOperationsInput | string;
    facebook?: Prisma.StringFieldUpdateOperationsInput | string;
    instagram?: Prisma.StringFieldUpdateOperationsInput | string;
    caminho_imagem_logo?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type OngUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome_ong?: Prisma.StringFieldUpdateOperationsInput | string;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    telefone?: Prisma.StringFieldUpdateOperationsInput | string;
    facebook?: Prisma.StringFieldUpdateOperationsInput | string;
    instagram?: Prisma.StringFieldUpdateOperationsInput | string;
    caminho_imagem_logo?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type OngCreateManyInput = {
    id?: number;
    nome_ong: string;
    cidade: string;
    estado: string;
    telefone: string;
    facebook: string;
    instagram: string;
    caminho_imagem_logo: string;
    email: string;
};
export type OngUpdateManyMutationInput = {
    nome_ong?: Prisma.StringFieldUpdateOperationsInput | string;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    telefone?: Prisma.StringFieldUpdateOperationsInput | string;
    facebook?: Prisma.StringFieldUpdateOperationsInput | string;
    instagram?: Prisma.StringFieldUpdateOperationsInput | string;
    caminho_imagem_logo?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type OngUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome_ong?: Prisma.StringFieldUpdateOperationsInput | string;
    cidade?: Prisma.StringFieldUpdateOperationsInput | string;
    estado?: Prisma.StringFieldUpdateOperationsInput | string;
    telefone?: Prisma.StringFieldUpdateOperationsInput | string;
    facebook?: Prisma.StringFieldUpdateOperationsInput | string;
    instagram?: Prisma.StringFieldUpdateOperationsInput | string;
    caminho_imagem_logo?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type OngCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome_ong?: Prisma.SortOrder;
    cidade?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
    telefone?: Prisma.SortOrder;
    facebook?: Prisma.SortOrder;
    instagram?: Prisma.SortOrder;
    caminho_imagem_logo?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
};
export type OngAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type OngMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome_ong?: Prisma.SortOrder;
    cidade?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
    telefone?: Prisma.SortOrder;
    facebook?: Prisma.SortOrder;
    instagram?: Prisma.SortOrder;
    caminho_imagem_logo?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
};
export type OngMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome_ong?: Prisma.SortOrder;
    cidade?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
    telefone?: Prisma.SortOrder;
    facebook?: Prisma.SortOrder;
    instagram?: Prisma.SortOrder;
    caminho_imagem_logo?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
};
export type OngSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type OngSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome_ong?: boolean;
    cidade?: boolean;
    estado?: boolean;
    telefone?: boolean;
    facebook?: boolean;
    instagram?: boolean;
    caminho_imagem_logo?: boolean;
    email?: boolean;
}, ExtArgs["result"]["ong"]>;
export type OngSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome_ong?: boolean;
    cidade?: boolean;
    estado?: boolean;
    telefone?: boolean;
    facebook?: boolean;
    instagram?: boolean;
    caminho_imagem_logo?: boolean;
    email?: boolean;
}, ExtArgs["result"]["ong"]>;
export type OngSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome_ong?: boolean;
    cidade?: boolean;
    estado?: boolean;
    telefone?: boolean;
    facebook?: boolean;
    instagram?: boolean;
    caminho_imagem_logo?: boolean;
    email?: boolean;
}, ExtArgs["result"]["ong"]>;
export type OngSelectScalar = {
    id?: boolean;
    nome_ong?: boolean;
    cidade?: boolean;
    estado?: boolean;
    telefone?: boolean;
    facebook?: boolean;
    instagram?: boolean;
    caminho_imagem_logo?: boolean;
    email?: boolean;
};
export type OngOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nome_ong" | "cidade" | "estado" | "telefone" | "facebook" | "instagram" | "caminho_imagem_logo" | "email", ExtArgs["result"]["ong"]>;
export type $OngPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Ong";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        nome_ong: string;
        cidade: string;
        estado: string;
        telefone: string;
        facebook: string;
        instagram: string;
        caminho_imagem_logo: string;
        email: string;
    }, ExtArgs["result"]["ong"]>;
    composites: {};
};
export type OngGetPayload<S extends boolean | null | undefined | OngDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$OngPayload, S>;
export type OngCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<OngFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: OngCountAggregateInputType | true;
};
export interface OngDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Ong'];
        meta: {
            name: 'Ong';
        };
    };
    /**
     * Find zero or one Ong that matches the filter.
     * @param {OngFindUniqueArgs} args - Arguments to find a Ong
     * @example
     * // Get one Ong
     * const ong = await prisma.ong.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OngFindUniqueArgs>(args: Prisma.SelectSubset<T, OngFindUniqueArgs<ExtArgs>>): Prisma.Prisma__OngClient<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Ong that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OngFindUniqueOrThrowArgs} args - Arguments to find a Ong
     * @example
     * // Get one Ong
     * const ong = await prisma.ong.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OngFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, OngFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__OngClient<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ong that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OngFindFirstArgs} args - Arguments to find a Ong
     * @example
     * // Get one Ong
     * const ong = await prisma.ong.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OngFindFirstArgs>(args?: Prisma.SelectSubset<T, OngFindFirstArgs<ExtArgs>>): Prisma.Prisma__OngClient<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ong that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OngFindFirstOrThrowArgs} args - Arguments to find a Ong
     * @example
     * // Get one Ong
     * const ong = await prisma.ong.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OngFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, OngFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__OngClient<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Ongs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OngFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Ongs
     * const ongs = await prisma.ong.findMany()
     *
     * // Get first 10 Ongs
     * const ongs = await prisma.ong.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const ongWithIdOnly = await prisma.ong.findMany({ select: { id: true } })
     *
     */
    findMany<T extends OngFindManyArgs>(args?: Prisma.SelectSubset<T, OngFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Ong.
     * @param {OngCreateArgs} args - Arguments to create a Ong.
     * @example
     * // Create one Ong
     * const Ong = await prisma.ong.create({
     *   data: {
     *     // ... data to create a Ong
     *   }
     * })
     *
     */
    create<T extends OngCreateArgs>(args: Prisma.SelectSubset<T, OngCreateArgs<ExtArgs>>): Prisma.Prisma__OngClient<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Ongs.
     * @param {OngCreateManyArgs} args - Arguments to create many Ongs.
     * @example
     * // Create many Ongs
     * const ong = await prisma.ong.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends OngCreateManyArgs>(args?: Prisma.SelectSubset<T, OngCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Ongs and returns the data saved in the database.
     * @param {OngCreateManyAndReturnArgs} args - Arguments to create many Ongs.
     * @example
     * // Create many Ongs
     * const ong = await prisma.ong.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Ongs and only return the `id`
     * const ongWithIdOnly = await prisma.ong.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends OngCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, OngCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Ong.
     * @param {OngDeleteArgs} args - Arguments to delete one Ong.
     * @example
     * // Delete one Ong
     * const Ong = await prisma.ong.delete({
     *   where: {
     *     // ... filter to delete one Ong
     *   }
     * })
     *
     */
    delete<T extends OngDeleteArgs>(args: Prisma.SelectSubset<T, OngDeleteArgs<ExtArgs>>): Prisma.Prisma__OngClient<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Ong.
     * @param {OngUpdateArgs} args - Arguments to update one Ong.
     * @example
     * // Update one Ong
     * const ong = await prisma.ong.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends OngUpdateArgs>(args: Prisma.SelectSubset<T, OngUpdateArgs<ExtArgs>>): Prisma.Prisma__OngClient<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Ongs.
     * @param {OngDeleteManyArgs} args - Arguments to filter Ongs to delete.
     * @example
     * // Delete a few Ongs
     * const { count } = await prisma.ong.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends OngDeleteManyArgs>(args?: Prisma.SelectSubset<T, OngDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Ongs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OngUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Ongs
     * const ong = await prisma.ong.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends OngUpdateManyArgs>(args: Prisma.SelectSubset<T, OngUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Ongs and returns the data updated in the database.
     * @param {OngUpdateManyAndReturnArgs} args - Arguments to update many Ongs.
     * @example
     * // Update many Ongs
     * const ong = await prisma.ong.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Ongs and only return the `id`
     * const ongWithIdOnly = await prisma.ong.updateManyAndReturn({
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
    updateManyAndReturn<T extends OngUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, OngUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Ong.
     * @param {OngUpsertArgs} args - Arguments to update or create a Ong.
     * @example
     * // Update or create a Ong
     * const ong = await prisma.ong.upsert({
     *   create: {
     *     // ... data to create a Ong
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Ong we want to update
     *   }
     * })
     */
    upsert<T extends OngUpsertArgs>(args: Prisma.SelectSubset<T, OngUpsertArgs<ExtArgs>>): Prisma.Prisma__OngClient<runtime.Types.Result.GetResult<Prisma.$OngPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Ongs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OngCountArgs} args - Arguments to filter Ongs to count.
     * @example
     * // Count the number of Ongs
     * const count = await prisma.ong.count({
     *   where: {
     *     // ... the filter for the Ongs we want to count
     *   }
     * })
    **/
    count<T extends OngCountArgs>(args?: Prisma.Subset<T, OngCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], OngCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Ong.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OngAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OngAggregateArgs>(args: Prisma.Subset<T, OngAggregateArgs>): Prisma.PrismaPromise<GetOngAggregateType<T>>;
    /**
     * Group by Ong.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OngGroupByArgs} args - Group by arguments.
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
    groupBy<T extends OngGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: OngGroupByArgs['orderBy'];
    } : {
        orderBy?: OngGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, OngGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOngGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Ong model
     */
    readonly fields: OngFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Ong.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__OngClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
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
 * Fields of the Ong model
 */
export interface OngFieldRefs {
    readonly id: Prisma.FieldRef<"Ong", 'Int'>;
    readonly nome_ong: Prisma.FieldRef<"Ong", 'String'>;
    readonly cidade: Prisma.FieldRef<"Ong", 'String'>;
    readonly estado: Prisma.FieldRef<"Ong", 'String'>;
    readonly telefone: Prisma.FieldRef<"Ong", 'String'>;
    readonly facebook: Prisma.FieldRef<"Ong", 'String'>;
    readonly instagram: Prisma.FieldRef<"Ong", 'String'>;
    readonly caminho_imagem_logo: Prisma.FieldRef<"Ong", 'String'>;
    readonly email: Prisma.FieldRef<"Ong", 'String'>;
}
/**
 * Ong findUnique
 */
export type OngFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * Filter, which Ong to fetch.
     */
    where: Prisma.OngWhereUniqueInput;
};
/**
 * Ong findUniqueOrThrow
 */
export type OngFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * Filter, which Ong to fetch.
     */
    where: Prisma.OngWhereUniqueInput;
};
/**
 * Ong findFirst
 */
export type OngFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * Filter, which Ong to fetch.
     */
    where?: Prisma.OngWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Ongs to fetch.
     */
    orderBy?: Prisma.OngOrderByWithRelationInput | Prisma.OngOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Ongs.
     */
    cursor?: Prisma.OngWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Ongs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Ongs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Ongs.
     */
    distinct?: Prisma.OngScalarFieldEnum | Prisma.OngScalarFieldEnum[];
};
/**
 * Ong findFirstOrThrow
 */
export type OngFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * Filter, which Ong to fetch.
     */
    where?: Prisma.OngWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Ongs to fetch.
     */
    orderBy?: Prisma.OngOrderByWithRelationInput | Prisma.OngOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Ongs.
     */
    cursor?: Prisma.OngWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Ongs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Ongs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Ongs.
     */
    distinct?: Prisma.OngScalarFieldEnum | Prisma.OngScalarFieldEnum[];
};
/**
 * Ong findMany
 */
export type OngFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * Filter, which Ongs to fetch.
     */
    where?: Prisma.OngWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Ongs to fetch.
     */
    orderBy?: Prisma.OngOrderByWithRelationInput | Prisma.OngOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Ongs.
     */
    cursor?: Prisma.OngWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Ongs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Ongs.
     */
    skip?: number;
    distinct?: Prisma.OngScalarFieldEnum | Prisma.OngScalarFieldEnum[];
};
/**
 * Ong create
 */
export type OngCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * The data needed to create a Ong.
     */
    data: Prisma.XOR<Prisma.OngCreateInput, Prisma.OngUncheckedCreateInput>;
};
/**
 * Ong createMany
 */
export type OngCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Ongs.
     */
    data: Prisma.OngCreateManyInput | Prisma.OngCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Ong createManyAndReturn
 */
export type OngCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * The data used to create many Ongs.
     */
    data: Prisma.OngCreateManyInput | Prisma.OngCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Ong update
 */
export type OngUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * The data needed to update a Ong.
     */
    data: Prisma.XOR<Prisma.OngUpdateInput, Prisma.OngUncheckedUpdateInput>;
    /**
     * Choose, which Ong to update.
     */
    where: Prisma.OngWhereUniqueInput;
};
/**
 * Ong updateMany
 */
export type OngUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Ongs.
     */
    data: Prisma.XOR<Prisma.OngUpdateManyMutationInput, Prisma.OngUncheckedUpdateManyInput>;
    /**
     * Filter which Ongs to update
     */
    where?: Prisma.OngWhereInput;
    /**
     * Limit how many Ongs to update.
     */
    limit?: number;
};
/**
 * Ong updateManyAndReturn
 */
export type OngUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * The data used to update Ongs.
     */
    data: Prisma.XOR<Prisma.OngUpdateManyMutationInput, Prisma.OngUncheckedUpdateManyInput>;
    /**
     * Filter which Ongs to update
     */
    where?: Prisma.OngWhereInput;
    /**
     * Limit how many Ongs to update.
     */
    limit?: number;
};
/**
 * Ong upsert
 */
export type OngUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * The filter to search for the Ong to update in case it exists.
     */
    where: Prisma.OngWhereUniqueInput;
    /**
     * In case the Ong found by the `where` argument doesn't exist, create a new Ong with this data.
     */
    create: Prisma.XOR<Prisma.OngCreateInput, Prisma.OngUncheckedCreateInput>;
    /**
     * In case the Ong was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.OngUpdateInput, Prisma.OngUncheckedUpdateInput>;
};
/**
 * Ong delete
 */
export type OngDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
    /**
     * Filter which Ong to delete.
     */
    where: Prisma.OngWhereUniqueInput;
};
/**
 * Ong deleteMany
 */
export type OngDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Ongs to delete
     */
    where?: Prisma.OngWhereInput;
    /**
     * Limit how many Ongs to delete.
     */
    limit?: number;
};
/**
 * Ong without action
 */
export type OngDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ong
     */
    select?: Prisma.OngSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ong
     */
    omit?: Prisma.OngOmit<ExtArgs> | null;
};
export {};
//# sourceMappingURL=Ong.d.ts.map