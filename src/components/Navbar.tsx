import logo from '../assets/bigbuy-high-resolution-logo.png'
import cart_icon from '../assets/cart.png'
import search_icon from '../assets/search.png'
import profile_icon from '../assets/account.png'
import { useContext } from 'react'
import { Context } from '../context/Context'
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {

    const { setSearch, search, setSearchClick, cartItems } = useContext(Context);
    const navigate = useNavigate();

    const handleSearch = (evt: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(evt.target.value);
    }

    const handelSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSearchClick(prev => !prev);
        if (search.length !== 0) {
            navigate('/search');
        } else {
            navigate('/');
        }
    }

    return (
        <div className='bg-[#007bff] flex justify-between py-2 px-6 items-center sticky top-0 z-10'>
            <Link className='max-w-50 cursor-pointer max-lg:hidden' to={'/'}>
                <img className='w-full h-auto rounded-[10px]' src={logo} alt="logo.png" />
            </Link>

            <form onSubmit={handelSearchSubmit} className='w-[65%] bg-[#f0f5ff] h-10 rounded-[5px] text-[1.2rem] flex cursor-pointer max-sm:w-1/3'>
                <input className='w-full h-full border-none outline-none p-3' value={search} type="text" onChange={handleSearch} placeholder='Search for Products, Brands and More' />
                <button type='submit' className='w-[50px] bg-gray-200 flex items-center justify-center rounded-[5px]'>
                    <img className='w-[25px]' src={search_icon} alt="search.png" />
                </button>
            </form>

            <Link to={'/SignUp'} className='bg-white rounded-sm'>
                <button className='py-2 px-4 text-[#007bff] font-semibold cursor-pointer'>SignUp</button>
            </Link>

            <Link to={'/profile'} className='w-10 cursor-pointer'>
                <img src={profile_icon} alt="profile.png" />
            </Link>

            <Link to={'/cart'} className='w-10 cursor-pointer relative max-sm:w-[10%]'>
                <img src={cart_icon} alt="cart.png" />
                <p className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-red-600 text-white text-xs font-semibold px-2 min-w-6 h-[22px] flex items-center justify-center rounded-full max-sm:text-[10px] max-sm:w-[18px] max-sm:h-[18px]
                ">
                    {cartItems.length}
                </p>
            </Link>
        </div>
    )
}

export default Navbar