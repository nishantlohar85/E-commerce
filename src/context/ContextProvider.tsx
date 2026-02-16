import { useState, type JSX } from "react"
import { Context, type Item, type FormData, type addressDetails, type OrderProps } from "./Context";

type ContextProviderProps = {
    children: JSX.Element;
}

function ContextProvider({ children }: ContextProviderProps) {

    const [search, setSearch] = useState("");
    const [searchClick, setSearchClick] = useState(false);
    const [cartItems, setCartItems] = useState<Item[]>([]);
    const [totalAmount, setTotalAmount] = useState("");
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        phoneNumber: "",
        password: "",
    });
    const [accountDetails, setAccountDetails] = useState<FormData>({
        name: "",
        email: "",
        phoneNumber: "",
        password: "",
    });
    const [deliveryAddress, setDeliveryAddress] = useState<addressDetails>({
        name: "",
        address: "",
        city: "",
        phone: "",
    });
    const [orders, setOrders] = useState<OrderProps[]>([]);

    const contextValue = {
        search,
        setSearch,
        searchClick,
        setSearchClick,
        cartItems,
        setCartItems,
        totalAmount,
        setTotalAmount,
        formData,
        setFormData,
        accountDetails,
        setAccountDetails,
        deliveryAddress,
        setDeliveryAddress,
        orders,
        setOrders
    }

    return (
        <Context.Provider value={contextValue}>
            {children}
        </Context.Provider>
    )
}

export default ContextProvider