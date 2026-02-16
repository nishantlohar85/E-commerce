import { useContext, useState } from "react"
import { Context } from "../context/Context"


function DeliveryAddress() {

    const { deliveryAddress, setDeliveryAddress } = useContext(Context);
    const [addressForm, setAddressForm] = useState(false);

    const handleFormON = () => {
        setAddressForm(true)
    }

    const handleFormOFF = () => {
        setAddressForm(false)
    }

    const handleOnChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = evt.target;

        if (name === 'phone') {
            if (value === "" || /^\d+$/.test(value)) {
                setDeliveryAddress(prev => ({
                    ...prev,
                    [name]: value
                }));
            }
            else return
        }
        else {
            setDeliveryAddress(prev => ({
                ...prev,
                [name]: value
            }));
        }
    }

    return (
        <>
            {addressForm
                ? <form className="space-y-4">

                    {/* <!-- Name --> */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={deliveryAddress.name}
                            placeholder="Enter your name"
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={handleOnChange}
                        />
                    </div>

                    {/* <!-- Address --> */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Address</label>
                        <input
                            type="text"
                            name="address"
                            value={deliveryAddress.address}
                            placeholder="Enter your address"
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={handleOnChange}
                        />
                    </div>


                    {/* <!-- city --> */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">City</label>
                        <input
                            type="text"
                            name="city"
                            value={deliveryAddress.city}
                            placeholder="Enter your city"
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={handleOnChange}
                        />
                    </div>

                    {/* <!-- phone no. --> */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Phone No.</label>
                        <input
                            type="text"
                            name="phone"
                            value={deliveryAddress.phone}
                            placeholder="Enter your Phone No."
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={handleOnChange}
                        />
                    </div>
                    {/* <!-- Submit Button --> */}
                    <button type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition" onClick={handleFormOFF}>
                        Save Changes
                    </button>

                </form>

                : <div className="bg-white shadow-lg rounded-xl p-6 relative">
                    {/* <!-- Delivery Address Card --> */}
                    <h3 className="text-xl font-semibold mb-4">Delivery Address</h3>

                    <div className="space-y-2 text-gray-700">
                        <p><span className="font-medium">Name:</span> {deliveryAddress.name}</p>
                        <p><span className="font-medium">Address:</span> {deliveryAddress.address}</p>
                        <p><span className="font-medium">City:</span> {deliveryAddress.city}</p>
                        <p><span className="font-medium">Phone:</span> +91 {deliveryAddress.phone}</p>
                    </div>

                    <button className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg cursor-pointer max-sm:bottom-auto max-sm:top-4" onClick={handleFormON}>
                        Edit
                    </button>
                </div>
            }
        </>
    )
}

export default DeliveryAddress