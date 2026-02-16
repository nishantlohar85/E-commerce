import { useEffect, useState } from "react";
import type { productItem } from "./SearchPage";
import { Link, useParams } from "react-router-dom";


function CategoryPage() {

    const [products, setProducts] = useState<productItem[] | null>(null);
    const { categoryName } = useParams();

    const fetchData = async () => {
        const productList_url = `https://dummyjson.com/products/category/${categoryName}`;
        const response = await fetch(productList_url);
        const data = await response.json();
        setProducts(data.products);
        console.log(data.products);
    }

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <>
            {products === null ? <div className="min-h-screen"></div> :
                products.length === 0 ? (
                    <div className="min-h-[90vh] flex justify-center items-center">
                        <h1 className="text-[2.5rem] font-bold text-gray-500">Sorry, No Result Found 😓</h1>
                    </div>
                ) : (
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] px-6 py-[1.3rem] gap-4 cursor-pointer min-h-screen max-sm:px-0">
                        {products.map((product, index) => (
                            <Link to={`/product/${product.id}`} key={index} className="bg-white shadow-sm rounded-md p-4 hover:shadow-md transition cursor-pointer max-h-[436px] max-sm:w-screen">
                                <div className="flex justify-center">
                                    <img src={product.thumbnail} alt="Product" className="h-70 object-contain" />
                                </div>

                                <h3 className="text-sm font-medium mt-3 text-gray-800 line-clamp-2">
                                    {product.title} - {product.description}
                                </h3>

                                <div className="flex items-center gap-2 mt-2">
                                    <span className="bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                                        {product.rating} ★
                                    </span>
                                    <span className="text-xs text-gray-500">{product.reviews.length} reviews</span>
                                </div>

                                <div className="mt-3">
                                    <span className="text-lg font-bold text-gray-900">${product.price}</span>
                                    <span className="text-sm text-green-600 font-semibold ml-2">{product.discountPercentage}% off</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )
            }
        </>
    );
}

export default CategoryPage