import { useState } from "react";
import type { TitleSortOrder, DateFilter } from "../types";
import { useCartItems } from "../src/hooks/useCartItems";
import { Link } from "react-router-dom";
import FilterIcon from "../components/icons/FilterIcon";
import MapIcon from "../components/icons/MapIcon"

export default function Shop(){
    const [showMap, setShowMap] = useState<boolean>(false);
    const { items, isEmpty, sortType, setSortType, filterType, setFilterType } = useCartItems();
    const points = items.filter((item) => item.location).map((item) => `${item.location!.lng},${item.location!.lat},pm2gnm`).join("~");
    const mapUrl = `https://static-maps.yandex.ru/v1?lang=ru_RU&pt=${points}&apikey=${process.env.YANDEX_API_KEY}`;

    if (isEmpty){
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
                            <option value="all">All</option>
                            <option value="asc">Ascending order</option>
                            <option value="desc">Descending order</option>
                        </select>
                    </label>
                </div>

                <div>
                    <label>
                        <p className="flex gap-[1rem] items-center border p-[10px] rounded-xl">
                            Filter
                            <FilterIcon/>
                            <select
                                id="filter"
                                className="font-medium"
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value as DateFilter)}
                            >
                                <option value="all">All</option>
                                <option value="new">New</option>
                                <option value="old">Old</option>
                            </select>
                        </p>
                    </label>
                </div>

                <button
                    className="flex items-center gap-[0.8rem] text-white bg-[#68D017] rounded-xl py-[0.8rem] px-[2rem] cursor-pointer"
                    onClick={() => setShowMap((prev) => !prev)}
                >
                    <MapIcon/>
                    {showMap ? "Hide map" : "Map"}
                </button>
                 </div>
                <div className={showMap ? "flex flex-col lg:flex-row gap-[2rem] lg:gap-[6rem] justify-between items-start" : ""}>
                    <div
                        className={
                            showMap
                                ? "flex flex-col gap-[1.5rem] max-h-[30rem] overflow-y-auto px-[0.5rem] w-full lg:w-[35rem] lg:shrink-0"
                                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1.5rem] md:gap-[2rem]"
                        }
                    >
                        {items.map((product) => (
                            <div key={product.id} className="bg-[#F1F1F1] rounded-2xl">
                                <img
                                    src={product.images[0]}
                                    className="w-[12rem] sm:w-[15rem] mx-auto block"
                                />
                                <div className="p-[1rem] md:p-[1.8rem] flex flex-col gap-[0.8rem]">
                                    <h2 className="font-medium text-[1.5rem]">{product.title}</h2>
                                    <p>{product?.location?.country}</p>
                                    <p>{product.description}</p>
                                    <p>Price: {product.price} $</p>
                                    <p>Quantity: {product.quantity}</p>
                                    <div className="flex flex-wrap mt-[0.8rem] gap-[0.8rem]">
                                        <button className="cursor-pointer bg-transparent font-medium border-2 rounded-xl border-[#68D017] py-[0.8rem] px-[2rem]">
                                            Invest
                                        </button>
                                        <button className="cursor-pointer text-[#68D017] bg-transparent border-none font-medium py-[1rem] px-[2rem]">
                                            Reserve
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    
                    {showMap && (
                        <div className="w-full lg:w-auto lg:shrink-0">
                            {points ? (
                                <img src={mapUrl} alt="Map" className="rounded-2xl w-full max-w-[450px] h-auto mx-auto" />
                            ) : (
                                <p className="text-gray-500">No coordinates</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
            
        </>
    )
}

