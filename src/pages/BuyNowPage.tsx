import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { ProductProps } from "./ProductPage";
import checkImg from '../assets/check.png'
import { Context } from "../context/Context";


function BuyNowPage() {

    const { id } = useParams();
    const { deliveryAddress , orders, setOrders} = useContext(Context);
    const [product, setProduct] = useState<ProductProps | null>(null);
    const [paymentMethod, setPaymentMethod] = useState("");
    const [orderPlaced, setOrderPlaced] = useState(false);
    const isEmptyAddress = Object.values(deliveryAddress).some((value) => value === "");

    useEffect(() => {
        const fetchData = async () => {
            const product_url = `https://dummyjson.com/products/${id}`;
            const response = await fetch(product_url);
            const data = await response.json();
            setProduct(data);
        }

        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handlePaymentMethod = (evt: React.ChangeEvent<HTMLInputElement>) => {
        setPaymentMethod(evt.target.value)
    }

    const handlePlaceOrder = () => {
        if (paymentMethod && !isEmptyAddress) {
            if (product && !orders.some(item => item.id === Number(id))) {
                setOrders(prev => [...prev, {id: Number(id), quantity: 1, product: product}])
                setOrderPlaced(true)
            }
        }
        else {
            alert("Please select your Payment Method / add a delivery address.")
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 p-4 flex justify-center">
            <div className="w-full max-w-4xl space-y-6">

                {/* <!-- Title --> */}
                <h2 className="text-2xl font-semibold mb-4">Checkout</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* <!-- LEFT SIDE --> */}
                    <div className="md:col-span-2 space-y-6">
                        {/* <-- product details --> */}
                        <div className="rounded-lg p-4 shadow-2xl flex gap-4 bg-white max-sm:flex-col">
                            <img
                                src={product?.thumbnail}
                                className="w-46 h-auto object-cover rounded max-sm:w-full"
                                alt="product_img"
                            />

                            <div className="flex-1">
                                <h3 className="text-[1.3rem] text-gray-700 font-semibold">{product?.title}</h3>

                                <div className="flex items-center gap-2 mt-3">
                                    <span className="bg-green-600 text-white text-[1rem] font-semibold px-3 py-1 rounded">
                                        {product?.rating} ★
                                    </span>
                                    <span className="text-[0.8rem] text-gray-600">{product?.reviews.length} reviews</span>
                                </div>

                                <div className="mt-3">
                                    <span className="text-[1.6rem] font-bold text-gray-900">${product?.price}</span>
                                    <span className="text-[1rem] text-green-600 font-semibold ml-2">{product?.discountPercentage}% off</span>
                                </div>

                                <p className="text-[1rem] text-gray-600 font-semibold mt-3">Shipping Information: {product?.shippingInformation}</p>
                            </div>
                        </div>

                        {/* <!-- Delivery Address --> */}
                        <div className="bg-white rounded-xl shadow p-6">
                            <h3 className="text-lg font-semibold mb-2">Delivery Address</h3>
                            <p className="text-gray-700">Name: {deliveryAddress.name}</p>
                            <p className="text-gray-700">Address: {deliveryAddress.address}</p>
                            <p className="text-gray-700">City: {deliveryAddress.city}</p>
                            <p className="text-gray-700">Phone: +91 {deliveryAddress.phone}</p>
                        </div>

                        {orderPlaced && <div className="flex items-center gap-1 animate-[fadeIn_1s]">
                                            <img src={checkImg} className="w-6 h-auto" alt="check.png" />
                                            <h2 className="text-green-600 font-semibold text-[1.3rem]">Congratulations, your order has been Placed!!😊</h2>
                                        </div>
                        }

                        {isEmptyAddress && <div className="flex items-center gap-1 animate-[fadeIn_1s]">
                                            <h2 className="text-red-500 font-semibold text-[1rem]">Please update your profile with a delivery address to proceed with your order!😕</h2>
                                        </div>
                        }

                    </div>

                    {/* <!-- RIGHT SIDE – ORDER SUMMARY --> */}
                    <div className="space-y-4">
                        {/* <!-- Payment Options --> */}
                        <div className="bg-white rounded-xl shadow p-6">
                            <h3 className="text-lg font-semibold mb-4">Payment Options</h3>

                            <div className="space-y-4">

                                {/* <!-- Cash on Delivery --> */}
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="radio" name="payment" className="w-5 h-5" value={"cash on delivery"} onChange={handlePaymentMethod} />
                                    <span className="text-gray-800 font-medium">Cash on Delivery</span>
                                </label>

                                {/* <!-- UPI --> */}
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="radio" name="payment" className="w-5 h-5" value={"UPI"} onChange={handlePaymentMethod} />
                                    <span className="text-gray-800 font-medium w-[80%]">UPI (Google Pay / PhonePe / Paytm)</span>
                                </label>

                                {/* <!-- Card --> */}
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="radio" name="payment" className="w-5 h-5" value={"Card"} onChange={handlePaymentMethod} />
                                    <span className="text-gray-800 font-medium">Credit / Debit / ATM Card</span>
                                </label>

                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow p-6 h-fit ">
                            <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

                            <div className="space-y-2 text-sm text-gray-700">
                                <div className="flex justify-between">
                                    <span>Item Price</span>
                                    <span>${product?.price}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Delivery Charge</span>
                                    <span className="text-green-600 font-medium">Free</span>
                                </div>

                                <hr className="my-2" />

                                <div className="flex justify-between font-semibold text-lg">
                                    <span>Total Amount</span>
                                    <span>${product?.price}</span>
                                </div>
                            </div>

                            <button className="mt-6 w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg cursor-pointer" onClick={handlePlaceOrder}>
                                Place Order
                            </button>
                        </div>

                    </div>

                </div>
            </div>
        </div>

    )
}

export default BuyNowPage