import { useContext, useState } from "react"
import { Context } from "../context/Context"


function OrdersPage() {

    const { orders, setOrders } = useContext(Context);
    const [confirmId, setConfirmId] = useState<number | null>(null);

    const handleConfirmId = (id: number) => {
        setConfirmId(id)
    }

    const handleConfirmCancel = (index: number) => {
        setOrders(orders.filter((_, i) => i !== index))
    }

    return (
        <>
        {orders.length === 0
        ? <div className="min-h-[90vh] flex justify-center items-center">
            <h1 className="text-[2rem] text-gray-500 font-semibold">You don't have any orders yet.☹️</h1>
          </div>

        :<div className="w-[55%] mx-auto p-4 min-h-screen max-lg:w-2/3 max-md:w-5/6 max-sm:w-11/12">
            <h2 className="text-2xl font-semibold mb-4">Orders</h2>

            <div className="space-y-4">
                {orders && orders.map((item, index) => (
                    <div key={index} className="rounded-lg p-4 shadow-2xl bg-white space-y-1">
                        <div className="flex gap-6 max-sm:flex-col">
                            <img
                                src={item.product.thumbnail}
                                className="w-50 h-auto object-cover rounded max-sm:w-full"
                                alt="product_img"
                            />

                            <div className="flex-1">
                                <h3 className="text-[1.3rem] text-gray-700 font-semibold">{item.product.title}</h3>

                                <div className="flex items-center gap-2 mt-2">
                                    <span className="bg-green-600 text-white text-[1rem] font-semibold px-3 py-1 rounded">
                                        {item.product.rating} ★
                                    </span>
                                    <span className="text-[0.8rem] text-gray-600">{item.product.reviews.length} reviews</span>
                                </div>

                                <p className="text-[1rem] text-gray-600 font-semibold mt-2">Quantity: {item.quantity}</p>

                                <p className="text-[1rem] text-gray-600 font-semibold mt-2">Shipping Information: {item.product.shippingInformation}</p>

                                <div className="mt-2">
                                    <span className="text-[1.6rem] font-bold text-gray-800">Grand Total: ${item.product.price * item.quantity}</span>
                                </div>
                            </div>
                        </div>

                        {/* <-- cancel order + return --> */}
                        <div className="flex gap-1">
                            {confirmId === item.id
                                ? <div className="space-x-1">
                                    <button className="bg-yellow-500 py-2 px-4 hover:bg-yellow-600 text-[#333333] font-semibold rounded-lg cursor-pointer" onClick={() => handleConfirmCancel(index)}>Confirm</button>
                                    <button className="bg-gray-300 py-2 px-1 hover:bg-gray-400 text-white font-semibold rounded-lg cursor-pointer" onClick={() => setConfirmId(null)}>❌</button>
                                </div>
                                : <button className="bg-yellow-500 py-2 px-4 hover:bg-yellow-600 text-[#333333] font-semibold rounded-lg cursor-pointer" onClick={() => handleConfirmId(item.id)}>Cancel Order</button>
                            }
                            <button className="bg-orange-500 py-2 px-4 hover:bg-orange-600 text-[#111111] font-semibold rounded-lg cursor-pointer">Return</button>
                        </div>
                    </div>

                ))}
            </div>
        </div>
        }
        </>
    )
}

export default OrdersPage