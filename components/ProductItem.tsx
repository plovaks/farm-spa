import {addToCart, incrementQuantity, decrementQuantity} from "../src/store/cartSlice"
import type {ProductWithLocation, CartItem} from '../types'
import { useDispatch } from 'react-redux'
import placeholder from "../src/assets/placeholder.png"

export default function ProductItem({product, cartItem} : {product: ProductWithLocation, cartItem?: CartItem}) {
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        dispatch(addToCart(product))
    }

    const handleDecrementQuantity = () => {
        dispatch(decrementQuantity(product.id));
    }

    const handleIncrementQuantity = () => {
        dispatch(incrementQuantity(product.id))
    }

    return (
        <div>
            <img
                src={ product.images[0] ?? placeholder}
                className="mt-10 bg-[#F0FEE2] overflow-hidden w-full h-[16rem] md:h-[25rem] object-cover"
            />
            <div className="flex items-end justify-between mt-[1.5rem]">
                <div>
                    <h2 className="font-medium text-2xl"> {product.title}</h2>
                    <p className="font-medium text-xl text-[#9C9C9C]">{product?.location?.city}</p>
                </div>
                {!cartItem ? (
                    <button
                        className="border-[#68D017] border-2 rounded-lg py-[0.5rem] px-[2.5rem] font-medium cursor-pointer"
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                    >
                        Shop
                    </button>
                ) : (
                    <div className="flex items-center gap-[1rem] border-[#68D017] border-2 rounded-lg py-[0.5rem] px-[1.2rem] font-medium">
                        <button
                            className="cursor-pointer px-1 text-lg"
                            onClick={handleDecrementQuantity}
                        >
                            {'\u2212'}
                        </button>
                        <span>{cartItem.quantity}</span>
                        <button
                            className="cursor-pointer px-1 text-lg disabled:opacity-40"
                            onClick={handleIncrementQuantity}
                            disabled={cartItem.quantity >= product.stock}
                        >
                            {'\u002B'}
                        </button>
                    </div>
                )
                }

            </div>

        </div>
    )
}