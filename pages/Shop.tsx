import { useState } from "react";
import type { TitleSortOrder, DateFilter } from "../types";
import { useCartItems } from "../src/hooks/useCartItems";
import { Link } from "react-router-dom";
import Map from "../components/Map"
import FilterIcon from "../components/icons/FilterIcon";
import MapIcon from "../components/icons/MapIcon"
import CartItem from "../components/CartItem"
import { filtersArr, sortTypesArr } from '../data';

export default function Shop() {
    const [showMap, setShowMap] = useState<boolean>(false);
    const { items, isEmpty, sortType, setSortType, filterType, setFilterType } = useCartItems();
    const points = items.filter((item) => item.location).map((item) => `${item.location!.lng},${item.location!.lat},pm2gnm`).join("~");
    const mapUrl = `https://static-maps.yandex.ru/v1?lang=ru_RU&pt=${points}&apikey=${process.env.YANDEX_API_KEY}`;

    const handleToggleMap = () => {
        setShowMap((prev) => !prev)
    }

    if (isEmpty) {
        return (
            <div className="flex flex-col  gap-[2rem] text-center my-[2rem]">
                <h1 className="font-serif text-[2rem]">Cart is empty</h1>
                <Link to="/locations">
                    <button className="bg-[#68D017] p-[0.8rem] rounded-xl text-[#FFFFFF] cursor-pointer">Go to products page</button>
                </Link>
            </div>
        )

    }
    return (
        <>
            <div>
                <div className="flex flex-wrap justify-center md:justify-end items-center gap-[1rem] md:gap-[2rem] py-[1rem] md:py-[2rem] my-[1rem]">
                    <div>
                        <label>
                            Sort by
                            <select
                                id="sort"
                                className="font-medium"
                                value={sortType}
                                onChange={(e) => setSortType(e.target.value as TitleSortOrder)}
                            >
                                {sortTypesArr.map((sortType) => (
                                    <option key={sortType.value} value={sortType.value}>{sortType.name}</option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <div>
                        <label>
                            <p className="flex gap-[1rem] items-center border p-[10px] rounded-xl">
                                Filter
                                <FilterIcon />
                                <select
                                    id="filter"
                                    className="font-medium"
                                    value={filterType}
                                    onChange={(e) => setFilterType(e.target.value as DateFilter)}
                                >
                                    {filtersArr.map((filter) => (
                                        <option key={filter.value} value={filter.value}>{filter.name}</option>
                                    ))}
                                </select>
                            </p>
                        </label>
                    </div>

                    <button
                        className="flex items-center gap-[0.8rem] text-white bg-[#68D017] rounded-xl py-[0.8rem] px-[2rem] cursor-pointer"
                        onClick={handleToggleMap}
                    >
                        <MapIcon />
                        {showMap ? "Hide map" : "Map"}
                    </button>
                </div>
                <div className={showMap ? "flex flex-col lg:flex-row items-stretch w-full max-w-[120rem] mx-auto gap-[2rem] lg:gap-[3rem]" : ""}>
                    <div
                        className={
                            showMap
                                ? "flex flex-col gap-[1.5rem] h-[26rem] overflow-y-auto pr-[0.5rem] w-full lg:w-1/2"
                                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1.5rem] md:gap-[2rem]"
                        }
                    >
                        {items.map((product) => (
                            <CartItem
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>


                    {showMap && (
                        <div className="w-full lg:w-1/2 h-[26rem]">
                            <Map points={points} mapUrl={mapUrl} />
                        </div>

                    )}
                </div>
            </div>

        </>
    )
}

