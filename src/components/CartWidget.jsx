import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartWidget = () => {
    // Consumimos la cantidad total del contexto
    const { totalQuantity } = useContext(CartContext);

    // Si no hay items, no renderizamos el widget 
    if (totalQuantity === 0) {
        return null;
    }

    return (
        <div className="d-flex align-items-center">
            <Link to="/cart" className="btn btn-outline-light position-relative">
                🛒
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {totalQuantity}
                </span>
            </Link>
        </div>
    );
};

export default CartWidget;