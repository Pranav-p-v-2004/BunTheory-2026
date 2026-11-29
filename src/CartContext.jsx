import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
export const CartProvider = ({ children }) => {
    // Load cart items from localStorage
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem("bunTheoryCart");
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error("Error loading cart:", error);
            return [];
        }
    });

    // Save cart items whenever they change
    useEffect(() => {
        localStorage.setItem(
            "bunTheoryCart",
            JSON.stringify(cartItems)
        );
    }, [cartItems]);


    // Add product to cart
    const addToCart = (product, quantity = 1) => {
        setCartItems((previousItems) => {
            const existingItem = previousItems.find(
                (item) => item.id === product.id
            );
            if (existingItem) {
                return previousItems.map((item) =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: item.quantity + quantity
                        }
                        : item
                );
            }
            return [
                ...previousItems,
                {
                    ...product,
                    quantity
                }
            ];

        });

    };


    // Increase product quantity
    const increaseQuantity = (id) => {

        setCartItems((previousItems) =>
            previousItems.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            )
        );

    };


    // Decrease product quantity
    const decreaseQuantity = (id) => {

        setCartItems((previousItems) =>
            previousItems
                .map((item) =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: item.quantity - 1
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );

    };


    // Remove product from cart
    const removeFromCart = (id) => {

        setCartItems((previousItems) =>
            previousItems.filter(
                (item) => item.id !== id
            )
        );

    };


    // Clear entire cart after successful order
    const clearCart = () => {

        setCartItems([]);

        localStorage.removeItem("bunTheoryCart");

    };


    // Total number of products in cart
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );


    // Calculate subtotal
    const subtotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * item.quantity,
        0
    );


    return (

        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                clearCart,
                cartCount,
                subtotal
            }}
        >
            {children}
        </CartContext.Provider>
    );

};

// Custom hook
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error(
            "useCart must be used inside CartProvider"
        );
    }
    return context;

};