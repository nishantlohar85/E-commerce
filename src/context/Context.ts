import { createContext } from "react";
import type { Review } from "../pages/ProductPage";

export type Item = {
    id: number;
    quantity: number;
    product: {
        thumbnail: string,
        title: string,
        price: number,
        discountPercentage: number,
        rating: number
        reviews: Review[];
        shippingInformation: string
    }
}

export type FormData = {
    name: string;
    email: string;
    phoneNumber: string;
    password: string;
};

export type addressDetails = {
    name: string;
    address: string;
    city: string;
    phone: string;
}

export type OrderProps = {
    id: number;
    quantity: number;
    product: {
        rating: number
        reviews: Review[];
        thumbnail: string,
        discountPercentage: number,
        title: string,
        price: number,
        shippingInformation: string
    }
}

type ContextProps = {
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;
    searchClick: boolean;
    setSearchClick: React.Dispatch<React.SetStateAction<boolean>>;
    cartItems: Item[];
    setCartItems: React.Dispatch<React.SetStateAction<Item[]>>;
    totalAmount: string;
    setTotalAmount: React.Dispatch<React.SetStateAction<string>>;
    formData: FormData;
    setFormData: React.Dispatch<React.SetStateAction<FormData>>;
    accountDetails: FormData;
    setAccountDetails: React.Dispatch<React.SetStateAction<FormData>>;
    deliveryAddress: addressDetails;
    setDeliveryAddress: React.Dispatch<React.SetStateAction<addressDetails>>;
    orders: OrderProps[];
    setOrders: React.Dispatch<React.SetStateAction<OrderProps[]>>
};


export const Context = createContext<ContextProps>({
    search: "",
    setSearch: () => { },
    searchClick: false,
    setSearchClick: () => { },
    cartItems: [],
    setCartItems: () => { },
    totalAmount: "",
    setTotalAmount: () => { },
    formData: {
        name: "",
        email: "",
        phoneNumber: "",
        password: ""
    },
    setFormData: () => { },
    accountDetails: {
        name: "",
        email: "",
        phoneNumber: "",
        password: ""
    },
    setAccountDetails: () => { },
    deliveryAddress: {
        name: "",
        address: "",
        city: "",
        phone: ""
    },
    setDeliveryAddress: () => { },
    orders: [],
    setOrders: () => { }
});
