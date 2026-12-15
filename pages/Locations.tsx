import { useGetGroceriesQuery, useGetLocationsQuery } from "../src/store/productsApi"
import { useState } from "react";
import { TitleSortOrder, DateFilter } from "../types";
import { useSelector } from "react-redux";
import { RootState } from "../src/store/store";
import Map from "../components/Map";
import ProductItem from '../components/ProductItem'
import Loading from "../components/Loading";
import ErrorComponent from "../components/ErrorComponent";
import Search from '../components/Search';
import FilterItem from '../components/icons/FilterIcon';
import { filtersArr, sortTypesArr } from '../data';

export default function Locations(){
    const cart = useSelector((state:RootState) => state.cart)

    const [sortType, setSortType] = useState<TitleSortOrder>('all');
    const [filterType, setFilterType] = useState<DateFilter>('all');
    const [search, setSearch] = useState<string>('');

    const {data: products, isLoading: isProductsLoading, isError:  isProductsError, refetch:refetchProducts} = useGetGroceriesQuery({
        limit:10,
        sortType,
        dateFilter:filterType
    });

    const {data: locations, isLoading:isLocationsLoading, isError:isLocationsError, refetch:refetchLocations} = useGetLocationsQuery(10);

    const isLoading = isProductsLoading || isLocationsLoading;
    const isError = isProductsError || isLocationsError;

    const handleRetry = () => {
        if (isProductsError) refetchProducts();
        if (isLocationsError) refetchLocations();
    };

    const combinedItems = products?.map((product, index) => ({
        ...product,
        location: locations?.[index]
    })) ?? [];

    const query = search.trim().toLowerCase();

    const filteredItems = combinedItems.filter((item) => {
        if (!query) return true;

        const matchTitle = item.title.toLowerCase().includes(query);
        const matchCity = item.location?.city.toLowerCase().includes(query);
        const matchCountry = item.location?.country.toLowerCase().includes(query);

        return matchTitle || matchCity || matchCountry;
    })

    const points = filteredItems.filter((item) => item.location).map((item) => `${item.location!.lng},${item.location!.lat},pm2gnm`).join("~");

    
    const mapUrl = `https://static-maps.yandex.ru/v1?lang=ru_RU&pt=${points}&apikey=${process.env.YANDEX_API_KEY}`;
    return(
        <>
           <div className="flex flex-col items-center justify-center gap-[3.5rem]">
                <div className="w-full max-w-4xl mb-[2rem] md:mb-[3.4rem] mt-[2rem] md:mt-[5rem] px-4">
                    <h1 className="font-normal font-serif text-[#353640] text-[2.5rem] text-center mb-[3.1rem] md:text-[4rem] mb-[1.5rem] md:mb-[3.1rem]">Locations</h1>
                    <Search onSearch={setSearch}/>
                </div>
            </div>

            {isLoading && (
                <Loading/>
            )}

            {isError && (
                <ErrorComponent tryAgain={handleRetry}/>
            )}

           {!isLoading && !isError && (
           <div className="flex flex-col lg:flex-row items-stretch w-full max-w-[120rem] mx-auto gap-[2rem] lg:gap-[3rem] px-4">
                <div className="w-full lg:w-1/2 flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-[1rem] mb-[1rem]">
                        <div>
                            <label>Sort by 
                                <select 
                                    id="sort" 
                                    className="font-medium "
                                    value={sortType}
                                    onChange={(e) => setSortType(e.target.value as TitleSortOrder)}
                                    >
                                    {sortTypesArr.map((sortType) => (
                                        <option key={sortType.value} value={sortType.value}>{sortType.name}</option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <label>
                            <p className="flex gap-[1rem] items-center border p-[10px] rounded-xl">
                                Filter
                                <FilterItem/>
                                <select 
                                    id="filter"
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
                    <div className="flex flex-col gap-[1.5rem] h-[26rem] overflow-y-auto pr-[0.5rem] w-full">
                        {filteredItems?.map((product) => {
                            const cartItem = cart.find((item) => item.id === product.id)
                            return (
                                <ProductItem
                                    key={product.id}
                                    product={product}
                                    cartItem={cartItem}
                                />
                        )})}
                    </div>
                </div>

                <div className="w-full lg:w-1/2 h-[26rem] lg:h-auto">
                    {points && (
                        <Map points={points} mapUrl={mapUrl}/>
                    )}
                </div>
           </div>
           )}


        </>
        
    )
}