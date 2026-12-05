import { useEffect, useMemo, useState } from "react";
import { products } from "../assets/assets";
import { ShopContext } from "./ShopContext.js";
import { createPasswordCredential, verifyPassword } from "../utils/auth.js";

const readStoredValue = (key, fallback) => {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch {
        return fallback;
    }
};

const ShopContextProvider = ({ children }) => {
    const currency = '$';
    const delivery_fee = 10;

    const [cartItems, setCartItems] = useState(() => readStoredValue('shop-cart', []));
    const [wishlist, setWishlist] = useState(() => readStoredValue('shop-wishlist', []));
    const [orders, setOrders] = useState(() => readStoredValue('shop-orders', []));
    const [accounts, setAccounts] = useState(() => {
        const savedAccounts = readStoredValue('shop-accounts', []);
        return Array.isArray(savedAccounts) ? savedAccounts : [];
    });
    const [user, setUser] = useState(() => {
        const savedUser = readStoredValue('shop-user', { isLoggedIn: false, name: '', email: '' });
        const savedAccounts = readStoredValue('shop-accounts', []);
        const hasAccount = Array.isArray(savedAccounts) && savedAccounts.some(
            (account) => account.email === savedUser.email
        );

        return savedUser.isLoggedIn && hasAccount
            ? savedUser
            : { isLoggedIn: false, name: '', email: '' };
    });
    const [appliedCoupon, setAppliedCoupon] = useState(() => readStoredValue('shop-coupon', { code: '', discount: 0 }));

    useEffect(() => {
        localStorage.setItem('shop-cart', JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
        localStorage.setItem('shop-wishlist', JSON.stringify(wishlist));
    }, [wishlist]);

    useEffect(() => {
        localStorage.setItem('shop-orders', JSON.stringify(orders));
    }, [orders]);

    useEffect(() => {
        localStorage.setItem('shop-accounts', JSON.stringify(accounts));
    }, [accounts]);

    useEffect(() => {
        localStorage.setItem('shop-user', JSON.stringify(user));
    }, [user]);

    useEffect(() => {
        localStorage.setItem('shop-coupon', JSON.stringify(appliedCoupon));
    }, [appliedCoupon]);

    const addToCart = (itemId, size, quantity = 1) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item._id === itemId && item.size === size);

            if (existing) {
                return prev.map((item) =>
                    item._id === itemId && item.size === size
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }

            return [...prev, { _id: itemId, size, quantity }];
        });
    };

    const updateQuantity = (itemId, size, quantity) => {
        if (quantity <= 0) {
            removeFromCart(itemId, size);
            return;
        }

        setCartItems((prev) =>
            prev.map((item) =>
                item._id === itemId && item.size === size ? { ...item, quantity } : item
            )
        );
    };

    const removeFromCart = (itemId, size) => {
        setCartItems((prev) => prev.filter((item) => !(item._id === itemId && item.size === size)));
    };

    const clearCart = () => {
        setCartItems([]);
        setAppliedCoupon({ code: '', discount: 0 });
    };

    const toggleWishlist = (itemId) => {
        setWishlist((prev) =>
            prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
        );
    };

    const addOrder = (newOrder) => {
        setOrders((prev) => [newOrder, ...prev]);
    };

    const registerUser = async (userData) => {
        const name = userData.name.trim();
        const email = userData.email.trim().toLowerCase();

        if (accounts.some((account) => account.email === email)) {
            return { success: false, message: 'An account with this email already exists.' };
        }

        const credential = await createPasswordCredential(userData.password);
        const nextAccounts = [...accounts, { name, email, ...credential }];
        localStorage.setItem('shop-accounts', JSON.stringify(nextAccounts));
        setAccounts(nextAccounts);

        return { success: true, message: 'Account created. Sign in to continue.' };
    };

    const loginUser = async (userData) => {
        const email = userData.email.trim().toLowerCase();
        const account = accounts.find((savedAccount) => savedAccount.email === email);

        if (!account || !(await verifyPassword(userData.password, account))) {
            return { success: false, message: 'No matching account and password were found.' };
        }

        setUser({
            isLoggedIn: true,
            name: account.name,
            email: account.email,
        });

        return { success: true, message: 'Signed in successfully.' };
    };

    const logoutUser = () => {
        setUser({ isLoggedIn: false, name: '', email: '' });
    };

    const applyCoupon = (code) => {
        const normalized = code.trim().toUpperCase();
        const couponMap = {
            SAVE10: 10,
            NEWUSER: 15,
            FREESHIP: delivery_fee,
        };

        const discount = couponMap[normalized] ?? 0;

        if (!normalized || !discount) {
            return { valid: false, message: 'Invalid or expired coupon code.' };
        }

        setAppliedCoupon({ code: normalized, discount });
        return { valid: true, message: `Coupon ${normalized} applied successfully.` };
    };

    const clearCoupon = () => {
        setAppliedCoupon({ code: '', discount: 0 });
    };

    const cartCount = useMemo(
        () => cartItems.reduce((total, item) => total + item.quantity, 0),
        [cartItems]
    );

    const cartAmount = useMemo(
        () =>
            cartItems.reduce((total, item) => {
                const product = products.find((productItem) => productItem._id === item._id);
                return product ? total + product.price * item.quantity : total;
            }, 0),
        [cartItems]
    );

    const wishlistCount = wishlist.length;

    const value = {
        products,
        currency,
        delivery_fee,
        cartItems,
        wishlist,
        orders,
        user,
        cartCount,
        cartAmount,
        wishlistCount,
        appliedCoupon,
        addToCart,
        updateQuantity,
        removeFromCart,
        toggleWishlist,
        clearCart,
        applyCoupon,
        clearCoupon,
        addOrder,
        registerUser,
        loginUser,
        logoutUser,
    };

    return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;