import { useMemo, useState } from "react";
import { useDebounced } from "./use-debounced";

interface Options<T> {
  items: T[] | undefined;
  searchFields: Array<(item: T) => string | undefined | null>;
  sorters: Record<string, (a: T, b: T) => number>;
  defaultSort: string;
  pageSize?: number;
  extraFilter?: (item: T) => boolean;
}

export function useCollection<T>({
  items,
  searchFields,
  sorters,
  defaultSort,
  pageSize = 24,
  extraFilter,
}: Options<T>) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(defaultSort);
  const [page, setPage] = useState(1);
  const debounced = useDebounced(query, 200);

  const filtered = useMemo(() => {
    if (!items) return [];
    const q = debounced.trim().toLowerCase();
    let arr = items;
    if (extraFilter) arr = arr.filter(extraFilter);
    if (q)
      arr = arr.filter((it) =>
        searchFields.some((f) => (f(it) || "").toLowerCase().includes(q)),
      );
    const cmp = sorters[sort];
    if (cmp) arr = [...arr].sort(cmp);
    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, debounced, sort, extraFilter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const paged = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return {
    query,
    setQuery: (v: string) => {
      setQuery(v);
      setPage(1);
    },
    sort,
    setSort: (v: string) => {
      setSort(v);
      setPage(1);
    },
    page: safePage,
    setPage,
    pageCount,
    filtered,
    paged,
  };
}
