import { useContext } from "react"
import AccountDetails from "../components/AccountDetails"
import DeliveryAddress from "../components/DeliveryAddress"
import { Context } from "../context/Context";
import { Link } from "react-router-dom";


function ProfilePage() {

    const { accountDetails, setAccountDetails } = useContext(Context);
    const isEmptyAccount = Object.values(accountDetails).some((value) => value === "")

    const handleLogOut = () => {
        setAccountDetails({ name: "", email: "", password: "", phoneNumber: ""})
    }

    return (
        <>{isEmptyAccount
            ? <div className="min-h-[90vh] flex justify-center items-center">
                <h1 className="text-[2rem] text-gray-500 font-semibold">Please Sign Up to continue 🙂</h1>
            </div>

            : <div className="min-h-screen bg-gray-100 p-4 flex justify-center">
                <div className="w-full max-w-3xl space-y-6">

                    {/* <!-- Page Title --> */}
                    <h2 className="text-2xl font-semibold mb-6 text-center">My Profile</h2>

                    <AccountDetails />

                    <DeliveryAddress />

                    {/* <!-- View Orders --> */}
                    <div className="bg-white shadow-lg rounded-xl p-6 flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold">Your Orders</h3>
                            <p className="text-gray-600 text-sm">View your recent and past orders</p>
                        </div>
                        <Link to={'/orders'} className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg cursor-pointer max-sm:px-2 max-sm:text-center">
                            View Orders
                        </Link>
                    </div>

                    {/* <!-- Logout --> */}
                    <div className="bg-white shadow-lg rounded-xl p-6 text-center cursor-pointer">
                        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg w-full cursor-pointer" onClick={handleLogOut}>
                            Logout
                        </button>
                    </div>

                </div>
            </div>
        }

        </>
    )
}

export default ProfilePage