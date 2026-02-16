import { Link, useParams } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { Context } from '../context/Context';

export type Review = {
    reviewerName: string;
    rating: number;
    comment: string;
};

export type ProductProps = {
    id: number;
    title: string;
    description: string;
    price: number;
    thumbnail: string;
    rating: number;
    reviews: Review[];
    discountPercentage: number;
    warrantyInformation: string;
    availabilityStatus: string
    brand: string;
    shippingInformation: string;
    dimensions: {
        width: number,
        height: number,
        depth: number,
    }
    returnPolicy: string;
    images: string[]
};

function ProductPage() {

    const { cartItems, setCartItems } = useContext(Context);
    const { id } = useParams();
    const [product, setProduct] = useState<ProductProps | null>(null);
    const [imageNum, setImageNum] = useState<number | null>(null);

    const fetchData = async () => {
        const product_url = `https://dummyjson.com/products/${id}`;
        const response = await fetch(product_url);
        const data = await response.json();
        setProduct(data);
    }

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleImageChange = (index: number) => {
        setImageNum(index);
    }

    const handleAddtoCart = () => {
        if (id && product) {
            if (!cartItems.some(item => item.id === Number(id))) {
                setCartItems(prev => [...prev, { id: Number(id), quantity: 1, product: product }]);
            }
        }
    }

    return (
        <div className="px-16 py-4 max-sm:px-0">
            <div className="bg-white flex justify-center gap-2 py-6 px-4 rounded-lg max-md:flex-col">
                <div className="w-[40%] max-md:w-full">
                    {/*<-- images -->*/}
                    <div className="flex justify-center">
                        <div className='w-[20%] flex flex-col items-center justify-center gap-4'>
                            {product?.images.map((image, index) => (
                                <img key={index} className='w-full h-auto rounded-sm cursor-pointer' src={image} onClick={() => { handleImageChange(index) }} alt="Product_imgs" />
                            ))}
                        </div>
                        <div>
                            <img src={imageNum === null ? product?.images[0] : product?.images[imageNum]} alt="Product" className="h-[60vh] object-contain" />
                        </div>
                    </div>

                    <div className="flex gap-4 mt-4">
                        {/* <!-- Add to Cart --> */}
                        <button className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 rounded-lg shadow cursor-pointer" onClick={handleAddtoCart}>
                            Add to Cart
                        </button>

                        {/* <!-- Buy Now --> */}
                        <Link to={`/buy-now/${id}`} className='flex-1 bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg shadow cursor-pointer'>
                            <button className="w-full cursor-pointer">
                                Buy Now
                            </button>
                        </Link>
                    </div>

                </div>

                <div className="w-[60%] max-md:w-full">
                    <h1 className='text-[1.2rem]'>{product?.title}</h1>

                    <p className='my-2 text-gray-500 font-semibold'>{product?.description}</p>

                    <div className="flex items-center gap-2 mt-4">
                        <span className="bg-green-600 text-white text-[0.9rem] font-semibold px-2 py-1 rounded">
                            {product?.rating} ★
                        </span>
                        <span className="text-[0.9rem] font-semibold text-gray-400">{product?.reviews.length} reviews</span>
                    </div>

                    <div className="mt-3">
                        <span className="text-[2rem] font-bold text-gray-700">${product?.price}</span>
                        <span className="text-[1.2rem] text-green-600 font-semibold ml-2">{product?.discountPercentage}% off</span>
                    </div>

                    <div className='mt-3'>
                        <h1 className='text-[1.3rem] font-semibold text-gray-800 mb-2'>Specifications</h1>
                        <div className="w-full border border-gray-400 rounded-lg overflow-hidden bg-white">
                            <div className="grid grid-cols-[30%_70%] border-b">
                                <div className="p-3 font-medium bg-gray-100 text-gray-800">Warranty</div>
                                <div className="p-3 text-gray-700">{product?.warrantyInformation}</div>
                            </div>

                            <div className="grid grid-cols-[30%_70%] border-b">
                                <div className="p-3 font-medium bg-gray-100 text-gray-800">Availability</div>
                                <div className="p-3 text-gray-700">{product?.availabilityStatus}</div>
                            </div>

                            <div className="grid grid-cols-[30%_70%] border-b">
                                <div className="p-3 font-medium bg-gray-100 text-gray-800">Brand</div>
                                <div className="p-3 text-gray-700">{product?.brand}</div>
                            </div>

                            <div className="grid grid-cols-[30%_70%] border-b">
                                <div className="p-3 font-medium bg-gray-100 text-gray-800">Shipping Information</div>
                                <div className="p-3 text-gray-700">{product?.shippingInformation}</div>
                            </div>

                            <div className="grid grid-cols-[30%_70%] border-b">
                                <div className="p-3 font-medium bg-gray-100 text-gray-800">Dimensions</div>
                                <div className="p-3 text-gray-700">Width: {product?.dimensions.width} , Height: {product?.dimensions.height}, Depth: {product?.dimensions.depth}</div>
                            </div>

                            <div className="grid grid-cols-[30%_70%] border-b">
                                <div className="p-3 font-medium bg-gray-100 text-gray-800">Return Policy</div>
                                <div className="p-3 text-gray-700">{product?.returnPolicy}</div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div className="w-full bg-white p-4 rounded-lg my-4">
                {/* <!-- Overall Rating --> */}
                <div className="mb-4">
                    <h2 className="text-xl font-semibold mb-1">Ratings & Reviews</h2>
                    <p className="text-2xl font-bold text-green-600 flex items-center gap-1">
                        {product?.rating}
                        <span className="text-yellow-500 text-xl">★</span>
                    </p>
                </div>

                {/* <!-- Review Item --> */}
                {product?.reviews.map((review, index) => (
                    <div key={index} className="border-t pt-4">
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-gray-800 mr-2">{review.reviewerName}</h3>
                            <h5 className='mr-auto text-gray-500 text-[0.8rem]'>2 hours ago</h5>
                            <span className="text-sm font-medium bg-green-600 text-white px-2 py-0.5 rounded">
                                {review.rating} ★
                            </span>
                        </div>

                        <p className="mt-2 text-gray-700">
                            {review.comment}
                        </p>
                    </div>

                ))}

            </div>
        </div>
    )
}

export default ProductPage