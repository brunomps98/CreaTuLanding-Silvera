import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const CartItem = ({ id, name, price, quantity }) => {
    // Traemos la función para eliminar un producto específico del contexto
    const { removeItem } = useContext(CartContext);

    return (
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom border-secondary">
            <div>
                <h5 className="mb-1">{name}</h5>
                <p className="mb-0 text-muted">
                    Precio unitario: ${price} | Cantidad: {quantity}
                </p>
                <p className="fw-bold mb-0 text-info">Subtotal: ${price * quantity}</p>
            </div>
            {/* Botón para eliminar este producto */}
            <button className="btn btn-danger btn-sm" onClick={() => removeItem(id)}>
                X
            </button>
        </div>
    );
};

export default CartItem;