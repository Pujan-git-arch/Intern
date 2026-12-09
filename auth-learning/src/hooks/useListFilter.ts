import { useState } from "react";



export type ListQuery = {
  page: number;
  pageSize: number;
  search: string;
  filters: {
    gender: string;
    age: string;
  };
};

export function useListFilter() {
  const [query, setQuery] = useState<ListQuery>({
    page: 0,
    pageSize: 10,
    search: "",
    filters: {
      gender: "",
      age: "",
    },
  }
);
    const onPageChange = (newPage: number) => {
    setQuery((prev) => ({
        ...prev,
        page: newPage,
    }));
    };

    const onPageSizeChange = (newPageSize: number) => {
    setQuery((prev) => ({
        ...prev,
        pageSize: newPageSize,
        page: 0,
    }));
    };

    const onSearchChange = (search: string) => {
    setQuery((prev) => ({
        ...prev,
        search,
        page: 0,
    }));
    };

    const onFilterChange = (
        filterName: keyof ListQuery["filters"], //filterName can only be:"gender" | "age"
        value: string
    ) => {
    setQuery((prev) => ({
        ...prev,
        page: 0,
        filters: {
        ...prev.filters,
        [filterName]: value,
        },
    }));
    };

    const reset = () => {
    setQuery({
        page: 0,
        pageSize: 10,
        search: "",
        filters: {
        gender: "",
        age: "",
        },
    });
    };
return { query,
  onPageChange,
  onPageSizeChange,
  onSearchChange,
  onFilterChange,
  reset, 
}
}
