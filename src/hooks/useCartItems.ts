import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import  { filters, sortTypes , type TitleSortOrder,  type DateFilter } from "../../types";

const date = new Date("2026-08-01T00:00:00Z");

export function useCartItems(){

    const itemsInCart = useSelector((state:RootState) => state.cart);

    const [sortType, setSortType] = useState<TitleSortOrder>(sortTypes.all);
    const [filterType, setFilterType] = useState<DateFilter>(filters.all);

    const filteredProducts = itemsInCart.filter((item) => {
        if (filterType ===  filters.all) return true;

        const updationDate = new Date(item.meta.updatedAt);

        if (filterType === filters.new){
            return updationDate > date;
        }

        if (filterType === filters.old) {
            return updationDate < date;
        }

        return true;

    })


    const sortedProducts = [...filteredProducts].sort((a, b) => {

        if (sortType === sortTypes.asc) {
            return a.title.localeCompare(b.title);
        }
        if (sortType === sortTypes.desc) {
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