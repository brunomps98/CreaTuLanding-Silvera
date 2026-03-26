import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import CartItem from './CartItem';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, clearCart, totalQuantity, total } = useContext(CartContext);

    // Renderizado condicional: Si no hay items, mostramos un mensaje predeterminado
    if (totalQuantity === 0) {
        return (
            <div className="text-center mt-5">
                <h2>No hay items en el carrito 🛒</h2>
                <p className="text-muted">¿Qué esperas para llevarte lo mejor en tecnología?</p>
                <Link to="/" className="btn btn-primary mt-3">Ir a comprar</Link>
            </div>
        );
    }

    // Si hay items, renderizamos la lista
    return (
        <div>
            <h2 className="mb-4 text-center">Tu Compra</h2>
            <div className="card text-bg-dark border-secondary p-3 shadow">
                {/* Mapeamos el carrito para crear un CartItem por cada producto */}
                {cart.map(p => <CartItem key={p.id} {...p} />)}
                
                <div className="mt-4 d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">Total a pagar: <span className="text-success">${total}</span></h4>
                    <div>
                        <button onClick={() => clearCart()} className="btn btn-outline-danger me-2">
                            Vaciar Carrito
                        </button>
                        <Link to="/checkout" className="btn btn-success">
                            Ir al Checkout
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;