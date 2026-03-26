import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import ItemCount from './ItemCount';
import { CartContext } from '../context/CartContext';

const ItemDetail = ({ id, name, img, category, description, price, stock }) => {
    // Estado local para saber si ya se agregó algo
    const [quantityAdded, setQuantityAdded] = useState(0);
    
    // Traemos la función para agregar al carrito global
    const { addItem } = useContext(CartContext);

    const handleOnAdd = (quantity) => {
        setQuantityAdded(quantity);
        
        // Armamos el objeto producto para mandarlo al contexto
        const item = { id, name, price };
        addItem(item, quantity);
    };

    return (
        <div className="card text-bg-dark border-light mb-3" style={{ maxWidth: '800px' }}>
            <div className="row g-0">
                <div className="col-md-4">
                    <img src={img} className="img-fluid rounded-start h-100" alt={name} style={{ objectFit: 'cover' }}/>
                </div>
                <div className="col-md-8">
                    <div className="card-body">
                        <h2 className="card-title">{name}</h2>
                        <p className="card-text"><small className="text-muted">Categoría: {category}</small></p>
                        <p className="card-text">{description}</p>
                        <h4 className="card-text">${price}</h4>
                        
                        <div className="mt-4">
                            {quantityAdded > 0 ? (
                                <Link to="/cart" className="btn btn-primary w-100">Terminar compra</Link>
                            ) : (
                                <ItemCount initial={1} stock={stock} onAdd={handleOnAdd} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemDetail;