import { useContext, useEffect, useState } from "react"
import { Context } from "../context/Context";
import checkImg from '../assets/check.png'


function CartPage() {

    const { cartItems, setCartItems, totalAmount, setTotalAmount, setOrders, deliveryAddress } = useContext(Context);
    const [placeOrderConfirm, setPlaceOrderConfirm] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const isEmptyAddress = Object.values(deliveryAddress).some((value) => value === "")

    useEffect(() => {
        setTotalAmount(cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0).toFixed(2))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cartItems])

    const handleRemove = (index: number) => {
        setCartItems(cartItems.filter((_, i) => i !== index))
    }

    const handleItemIncrease = (index: number) => {
        setCartItems(cartItems.map((item, i) => i === index ? { id: item.id, quantity: item.quantity + 1, product: item.product } : item))
    }

    const handleItemDecrease = (index: number) => {
        setCartItems(cartItems.map((item, i) => i === index ? { id: item.id, quantity: Math.max(1, item.quantity - 1), product: item.product } : item))
    }

    const handlePlaceOrder = () => {
        cartItems.map((item) => (
            setOrders(prev => [...prev, item])
        ))
        setCartItems([])
        setPlaceOrderConfirm(false)
        setOrderPlaced(true)
    }

    return (
        <div className="max-w-5xl mx-auto p-4 min-h-screen max-sm:p-0">

            {/* <!-- Cart Title --> */}
            <h2 className="text-2xl font-semibold mb-4">My Cart ({cartItems.length})</h2>

            <div className="flex gap-4 max-md:flex-col">

                {/* <!-- LEFT SIDE – CART ITEMS --> */}
                <div className="w-2/3 space-y-4 max-md:w-full">

                    {/* <!-- Cart Item --> */}
                    {cartItems.map((item, index) => {
                        return (<div key={index} className="rounded-lg p-4 shadow-2xl flex gap-4 bg-white">
                            <img
                                src={item?.product.thumbnail}
                                className="w-28 h-28 object-cover rounded"
                                alt="product_img"
                            />

                            <div className="flex-1">
                                <h3 className="font-semibold text-lg">{item.product.title}</h3>
                                <p className="text-gray-600 text-sm mt-1">Seller: RetailHub</p>

                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-xl font-bold">${item.product.price}</span>
                                    <span className="text-green-600 font-semibold text-sm">{item.product.discountPercentage}% off</span>
                                </div>

                                {/* <!-- Quantity + Remove --> */}
                                <div className="flex items-center gap-4 mt-4">
                                    <div className="border px-3 py-1 rounded-md flex items-center gap-3">
                                        <button className="text-lg font-semibold cursor-pointer" onClick={() => { handleItemDecrease(index) }}>−</button>
                                        <span>{item.quantity}</span>
                                        <button className="text-lg font-semibold cursor-pointer" onClick={() => { handleItemIncrease(index) }}>+</button>
                                    </div>

                                    <button className="text-blue-600 font-semibold cursor-pointer" onClick={() => { handleRemove(index) }}>Remove</button>
                                </div>
                            </div>
                        </div>
                        )
                    })}

                </div>

                {/* <!-- RIGHT SIDE – PRICE DETAILS --> */}
                <div className="w-1/3 max-md:w-full">
                    <div className="bg-white shadow-2xl rounded-lg p-4">
                        <h3 className="font-semibold text-lg mb-3">PRICE DETAILS</h3>

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span>Price ({cartItems.length} items)</span>
                                <span>${totalAmount}</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Delivery Charges</span>
                                <span className="text-green-600">FREE</span>
                            </div>

                            <hr className="my-2" />


                            <div className="flex justify-between font-semibold text-lg">
                                <span>Total Amount</span>
                                <span>${totalAmount}</span>
                            </div>
                        </div>

                        {placeOrderConfirm
                            ? <div className="flex gap-1 mt-4">
                                <button className="w-2/3 bg-orange-600 hover:bg-orange-700 py-3 text-white font-semibold rounded-lg cursor-pointer" onClick={handlePlaceOrder}>
                                    Confirm
                                </button>
                                <button className="w-1/3 bg-gray-300 py-3 px-1 hover:bg-gray-400 text-white font-semibold rounded-lg cursor-pointer" onClick={() => setPlaceOrderConfirm(false)}>
                                    ❌
                                </button>

                            </div>

                            : <button className="mt-4 w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg cursor-pointer" onClick={() => {
                                if (cartItems.length !== 0 && !isEmptyAddress) {
                                    setPlaceOrderConfirm(true)
                                }
                            }}>
                                Place Order
                            </button>
                        }
                    </div>
                    
                    {orderPlaced && <div className="flex items-center gap-1 animate-[fadeIn_1s] my-2">
                        <img src={checkImg} className="w-6 h-auto" alt="check.png" />
                        <h2 className="text-green-600 font-semibold text-[1.3rem]">Congratulations, your order has been Placed!!😊</h2>
                    </div>
                    }
                    {isEmptyAddress && <div className="flex items-center gap-1 animate-[fadeIn_1s] my-2">
                        <h2 className="text-red-500 font-semibold text-[1rem]">Please update your profile with a delivery address to proceed with your order!😕</h2>
                    </div>
                    }
                </div>

            </div>
        </div>

    )
}

export default CartPage