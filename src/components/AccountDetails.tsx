import { useContext, useState } from "react"
import { Context } from "../context/Context";


function AccountDetails() {

    const { accountDetails, setAccountDetails } = useContext(Context);
    const [detailsForm, setDetailsForm] = useState(false);

    const handleFormON = () => {
        setDetailsForm(true)
    }

    const handleFormOFF = () => {
        setDetailsForm(false)
    }

    const handleOnChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = evt.target;

        if (name === 'phoneNumber') {
            if (value === "" || /^\d+$/.test(value)) {
                setAccountDetails(prev => ({
                    ...prev,
                    [name]: value
                }));
            }
            else return
        }
        else {
            setAccountDetails(prev => ({
                ...prev,
                [name]: value
            }));
        }
    }

    return (
        <>
            {detailsForm
                ? <form className="space-y-4">

                    {/* <!-- Name --> */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={accountDetails.name}
                            placeholder="Enter your name"
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={handleOnChange}
                        />
                    </div>

                    {/* <!-- Email --> */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={accountDetails.email}
                            placeholder="Enter your email"
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={handleOnChange}
                        />
                    </div>

                    {/* <!-- phone no. --> */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Phone No.</label>
                        <input
                            type="text"
                            name="phoneNumber"
                            value={accountDetails.phoneNumber}
                            placeholder="Enter your Phone No."
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={handleOnChange}
                        />
                    </div>

                    {/* <!-- Password --> */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Password</label>
                        <input
                            type="text"
                            name="password"
                            value={accountDetails.password}
                            placeholder="Enter your password"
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
                : < div className="bg-white shadow-lg rounded-xl p-6 relative" >
                    {/* <!-- Account Details Card -->  */}
                    <h3 className="text-xl font-semibold mb-4">Account Details</h3>

                    <div className="space-y-2 text-gray-700">
                        <p><span className="font-medium">Full Name:</span> {accountDetails.name}</p>
                        <p><span className="font-medium">Email:</span> {accountDetails.email}</p>
                        <p><span className="font-medium">Phone No:</span> +91 {accountDetails.phoneNumber}</p>
                    </div>

                    <button className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg cursor-pointer max-sm:bottom-auto max-sm:top-4" onClick={handleFormON}>
                        Edit
                    </button>
                </div >
            }
        </>
    )
}

export default AccountDetails