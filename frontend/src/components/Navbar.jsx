import { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext.js';

const Navbar = () => {
    const [visible, setVisible] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const { cartCount, wishlistCount, user, logoutUser } = useContext(ShopContext);

    const handleSearch = (event) => {
        const value = event.target.value.trim();
        const nextParams = new URLSearchParams(searchParams);

        if (value) {
            nextParams.set('search', value);
        } else {
            nextParams.delete('search');
        }

        setSearchParams(nextParams, { replace: true });

        if (window.location.pathname !== '/collection') {
            navigate(`/collection?${nextParams.toString()}`);
        }
    };

    const handleLogout = () => {
        logoutUser();
        navigate('/login', { replace: true });
    };

    return (
        <div className='flex items-center justify-between py-5 font-medium'>
            <Link to='/' className='flex items-center'>
                <img src={assets.logo} className='h-10 w-auto object-contain' alt='Loom & Label logo' />
            </Link>

            <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
                <NavLink to='/' className='flex flex-col items-center gap-1'>
                    <p>HOME</p>
                    <hr className='hidden h-[1.5px] w-2/4 border-none bg-gray-700' />
                </NavLink>

                <NavLink to='/collection' className='flex flex-col items-center gap-1'>
                    <p>COLLECTION</p>
                    <hr className='hidden h-[1.5px] w-2/4 border-none bg-gray-700' />
                </NavLink>

                <NavLink to='/fit-check' className='flex flex-col items-center gap-1'>
                    <p>FIT CHECK</p>
                    <hr className='hidden h-[1.5px] w-2/4 border-none bg-gray-700' />
                </NavLink>

                <NavLink to='/create-design' className='flex flex-col items-center gap-1'>
                    <p>DESIGN STUDIO</p>
                    <hr className='hidden h-[1.5px] w-2/4 border-none bg-gray-700' />
                </NavLink>

                <NavLink to='/about' className='flex flex-col items-center gap-1'>
                    <p>ABOUT</p>
                    <hr className='hidden h-[1.5px] w-2/4 border-none bg-gray-700' />
                </NavLink>

                <NavLink to='/contact' className='flex flex-col items-center gap-1'>
                    <p>CONTACT</p>
                    <hr className='hidden h-[1.5px] w-2/4 border-none bg-gray-700' />
                </NavLink>
            </ul>

            <div className='flex items-center gap-5 sm:gap-6'>
                <div className='relative hidden sm:block'>
                    <button type='button' onClick={() => setShowSearch((prev) => !prev)} className='flex items-center justify-center'>
                        <img src={assets.search_icon} className='w-5 cursor-pointer' alt='Search' />
                    </button>

                    {showSearch && (
                        <div className='absolute right-0 top-10 z-20 w-72 rounded-xl border border-gray-200 bg-white p-2 shadow-lg'>
                            <input
                                type='text'
                                defaultValue={searchParams.get('search') ?? ''}
                                onChange={handleSearch}
                                placeholder='Search products'
                                className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-500'
                            />
                        </div>
                    )}
                </div>

                <div className='group relative'>
                    <div className='flex items-center gap-2 rounded-full border border-gray-200 px-2 py-1 text-xs text-gray-600'>
                        <img src={assets.profile_icon} className='w-5 cursor-pointer' alt='Profile' />
                        <span className='hidden sm:inline'>{user.isLoggedIn ? user.name : 'Account'}</span>
                    </div>

                    <div className='dropdown-menu absolute right-0 hidden pt-4 group-hover:block'>
                        <div className='flex w-40 flex-col gap-2 rounded bg-slate-100 px-5 py-3 text-gray-500 shadow-lg'>
                            <Link to='/orders' className='cursor-pointer hover:text-black'>My Orders</Link>
                            {!user.isLoggedIn ? (
                                <Link to='/login' className='cursor-pointer hover:text-black'>Login</Link>
                            ) : (
                                <button type='button' onClick={handleLogout} className='cursor-pointer text-left hover:text-black'>Logout</button>
                            )}
                            <Link to='/support' className='cursor-pointer hover:text-black'>Support</Link>
                        </div>
                    </div>
                </div>

                <Link to='/wishlist' className='relative hidden sm:block'>
                    <span className='text-sm font-medium text-gray-700'>Wishlist</span>
                    {wishlistCount > 0 && <span className='ml-2 rounded-full bg-black px-2 py-0.5 text-[10px] text-white'>{wishlistCount}</span>}
                </Link>

                <Link to='/cart' className='relative'>
                    <img src={assets.cart_icon} className='w-5 min-w-5' alt='Cart' />
                    {cartCount > 0 && (
                        <p className='absolute -right-1 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[9px] font-medium text-white'>
                            {cartCount}
                        </p>
                    )}
                </Link>

                <img onClick={() => setVisible(true)} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt='Menu' />
            </div>

            <div className={`fixed inset-0 z-50 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={() => setVisible(false)} className='flex cursor-pointer items-center gap-4 p-3'>
                        <img src={assets.dropdown_icon} className='h-4 rotate-180' alt='' />
                        <p>Back</p>
                    </div>

                    <NavLink onClick={() => setVisible(false)} className='border py-2 pl-6' to='/'>HOME</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='border py-2 pl-6' to='/collection'>COLLECTION</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='border py-2 pl-6' to='/fit-check'>FIT CHECK</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='border py-2 pl-6' to='/create-design'>DESIGN STUDIO</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='border py-2 pl-6' to='/about'>ABOUT</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='border py-2 pl-6' to='/contact'>CONTACT</NavLink>
                    <NavLink onClick={() => setVisible(false)} className='border py-2 pl-6' to='/support'>SUPPORT</NavLink>
                </div>
            </div>
        </div>
    );
};

export default Navbar;