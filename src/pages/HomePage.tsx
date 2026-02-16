import beautyImg from '../assets/beauty.jpg'
import fragrancesImg from '../assets/fragrances.jpg'
import furnitureImg from '../assets/furniture.jpg'
import groceriesImg from '../assets/groceries.jpg'
import homeDecorationImg from '../assets/home decoration.jpg'
import kitchenAccessoriesImg from '../assets/kitchen accessories.jpg'
import laptopsImg from '../assets/laptops.jpg'
import menShoesImg from '../assets/men shoes.jpg'
import menWatchesImg from '../assets/men watches.jpg'
import menShirtsImg from '../assets/men shirts.jpg'
import mobileAccessoriesImg from '../assets/mobile accessories.jpg'
import skincareImg from '../assets/skincare.jpg'
import smartphonesImg from '../assets/smartphones.jpg'
import sportsAccessoriesImg from '../assets/sports accessories.jpg'
import sunglassesImg from '../assets/sunglasses.jpg'
import tabletsImg from '../assets/tablets.jpg'
import womenBagsImg from '../assets/women bags.jpg'
import womenDressesImg from '../assets/women dresses.jpg'
import womenJewelleryImg from '../assets/women jewellery.jpg'
import womenShoesImg from '../assets/women shoes.jpg'
import womenWatchesImg from '../assets/women watches.jpg'
import { Link } from 'react-router-dom'

const categories = [
  { id: 1, title: 'Beauty', image: beautyImg, description: 'Explore premium beauty products that nourish, pamper, and elevate your everyday routine. Your self-care journey starts here.', categoryName: 'beauty' },
  { id: 2, title: 'Fragrances', image: fragrancesImg, description: 'Explore a range of bold, refreshing, and contemporary scents. Find the perfect fragrance that matches your personality and lifestyle.', categoryName: 'fragrances' },
  { id: 3, title: 'Furniture', image: furnitureImg, description: 'Create a home you love with furniture that brings comfort, character, and everyday practicality to every room.', categoryName: 'furniture' },
  { id: 4, title: 'Laptops', image: laptopsImg, description: 'Discover the latest laptops built for speed, power, and performance-perfect for work, study, and entertainment.', categoryName: 'laptops' },
  { id: 5, title: 'Home-decoration', image: homeDecorationImg, description: 'Discover stylish and functional home decoration items designed to elevate your interior with clean lines and contemporary touches.', categoryName: 'home-decoration' },
  { id: 6, title: 'Kitchen-accessories', image: kitchenAccessoriesImg, description: 'Upgrade your cooking space with essential kitchen accessories designed for convenience, durability, and everyday use.', categoryName: 'kitchen-accessories' },
  { id: 7, title: 'Men\'s Shoes', image: menShoesImg, description: 'Step into style with men\'s shoes designed for comfort, durability, and, everyday confidence.', categoryName: 'mens-shoes' },
  { id: 8, title: 'Men\'s Watches', image: menWatchesImg, description: 'Find the perfect watch to match your style, from casual daily wear to formal luxury designs.', categoryName: 'mens-watches' },
  { id: 9, title: 'Men\'s Shirt', image: menShirtsImg, description: 'Explore the latest shirt styles, from casual prints to sharp formal cuts, designed to elevate your wardrobe.', categoryName: 'mens-shirts' },
  { id: 10, title: 'Skin-care', image: skincareImg, description: 'Discover skincare essentials crafted to nourish, hydrate, and enhance your natural glow.', categoryName: 'skin-care' },
  { id: 11, title: 'Sports-accessories', image: sportsAccessoriesImg, description: 'Explore top-tier accessories crafted for athletes who demand reliability, effeciency, and long-lasting quality.', categoryName: 'sports-accessories' },
  { id: 12, title: 'Sunglasses', image: sunglassesImg, description: 'Shop high-quality sunglasses crafted with durable materials and stylish details for a bold fashion statement.', categoryName: 'sunglasses' },
  { id: 13, title: 'Tablets', image: tabletsImg, description: 'Discover tablets designed for work, entertainment, and everything in between-portable power at your fingertips.', categoryName: 'tablets' },
  { id: 14, title: 'Women\'s Bags', image: womenBagsImg, description: 'Discover women\'s bags that blend fashion, function, and everyday elegance-perfect for any occasion.', categoryName: 'womens-bags' },
  { id: 15, title: 'Women\'s Dresses', image: womenDressesImg, description: 'Find beautifully crafted dresses made with quality fabrics and timeless designs for a polished, refined look.', categoryName: 'womens-dresses' },
  { id: 16, title: 'Women\'s Shoes', image: womenShoesImg, description: 'Find the perfect pair for work, weekends, parties, and timeless designs for every occasion.', categoryName: 'womens-shoes' },
  { id: 17, title: 'Women\'s Watches', image: womenWatchesImg, description: 'Find the perfect watch for work, casual outings, or special events-where style meets functionality.', categoryName: 'womens-watches' },
  { id: 18, title: 'Women\'s Jewellery', image: womenJewelleryImg, description: 'Find the perfect necklaces, earrings, bracelets, and rings to complete your style effortlessly.', categoryName: 'womens-jewellery' },
  { id: 19, title: 'Smartphones', image: smartphonesImg, description: 'Discover the latest smartphones packed with cutting-edge technology, sleek designs, and top performance.', categoryName: 'smartphones' },
  { id: 20, title: 'Groceries', image: groceriesImg, description: 'Find everything you need for your kitchen- fruits, vegetables, snacks, beverages, and more.', categoryName: 'groceries' },
  { id: 21, title: 'Mobile-accessories', image: mobileAccessoriesImg, description: 'Find high-quality accessories built for durability, effeciency, and seamless connectivity.', categoryName: 'mobile-accessories' },
]

function HomePage() {
  return (
    <>
      <div className="flex justify-center my-6">
        <h1 className="bg-white text-[25px] px-6 py-3 rounded-full shadow-md font-semibold text-[#3f4752]">
          Top Categories
        </h1>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] px-6 py-[1.3rem] gap-4 cursor-pointer max-sm:px-0">
        {categories.map((category) => (
          <Link to={`/category/${category.categoryName}`} key={category.id} className="bg-white px-4 rounded-[5px] shadow-2xl max-sm:w-screen">
            <h3 className='my-6 text-[1.5rem] font-semibold text-gray-600'>{category.title}</h3>

            <div>
              <img className='rounded-[5px]' src={category.image} alt={`${category.title} thumbnail`} />
            </div>

            <hr className='mt-6 mb-2 border-t-2 border-gray-300' />

            <p className='mb-6 text-[14px] text-[#546e7a]'>
              {category.description}
            </p>
          </Link>
        ))}
      </div>
    </>
  )
}

export default HomePage