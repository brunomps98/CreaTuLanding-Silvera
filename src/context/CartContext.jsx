/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from "react";

// Creamos el contexto
export const CartContext = createContext();

// Creamos el Provider que envolverá la app
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    // Agregar al carrito evitando duplicados 
    const addItem = (item, quantity) => {
        if (!isInCart(item.id)) {
            setCart(prev => [...prev, { ...item, quantity }]);
        } else {
            setCart(prev => prev.map(prod => 
                prod.id === item.id ? { ...prod, quantity: prod.quantity + quantity } : prod
            ));
        }
    };

    // Eliminar un producto específico
    const removeItem = (itemId) => {
        const cartUpdated = cart.filter(prod => prod.id !== itemId);
        setCart(cartUpdated);
    };

    // Vaciar el carrito completo
    const clearCart = () => {
        setCart([]);
    };

    // Verificar si ya está en el carrito
    const isInCart = (itemId) => {
        return cart.some(prod => prod.id === itemId);
    };

    // Calcular cantidad total de items 
    const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);

    // Calcular precio total
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, totalQuantity, total }}>
            {children}
        </CartContext.Provider>
    );
};