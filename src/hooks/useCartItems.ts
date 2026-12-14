import { useState } from "react";
import { useSelector, UseSelector } from "react-redux";
import { RootState } from "../store/store";
import type { TitleSortOrder, DateFilter } from "../../types";



const date = new Date("2026-08-01T00:00:00Z");

export function useCartItems(){

    const itemsInCart = useSelector((state:RootState) => state.cart);

    const [sortType, setSortType] = useState<TitleSortOrder>('all');
    const [filterType, setFilterType] = useState<DateFilter>('all');

    const filteredProducts = itemsInCart.filter((item) => {
        if (filterType === 'all') return true;

        const updationDate = new Date(item.meta.updatedAt);

        if (filterType === 'new'){
            return updationDate > date;
        }

        if (filterType === "old") {
            return updationDate < date;
        }

        return true;

    })


    const sortedProducts = [...filteredProducts].sort((a, b) => {

        if (sortType === "asc") {
            return a.title.localeCompare(b.title);
        }
        if (sortType === "desc") {
            return b.title.localeCompare(a.title);
        }
        return 0;
    })

    return {
        items: sortedProducts,
        isEmpty: itemsInCart.length === 0,
        sortType,
        setSortType,
        filterType,
        setFilterType,
    };

}