import type {CartItem} from "../types"
import placeholder from "../src/assets/placeholder.png"

export default function CartItem({product} : {product:CartItem}) {
    return (
        <div className="bg-[#F1F1F1] rounded-2xl cursor-pointer hover:shadow-2xl">
            <img
                src={ product.images[0] ?? placeholder}
                className="w-[12rem] sm:w-[15rem] mx-auto block mt-10"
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
    )
}