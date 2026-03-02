import { Link } from 'react-router-dom';

const Item = ({ id, name, img, price, stock }) => {
    return (
        <div className="card text-bg-dark border-secondary col-12 col-md-4 col-lg-3 p-0">
            <img src={img} className="card-img-top" alt={name} style={{ height: '200px', objectFit: 'cover' }} />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{name}</h5>
                <p className="card-text mb-1">Precio: ${price}</p>
                <p className="card-text"><small className="text-muted">Stock disponible: {stock}</small></p>
                <Link to={`/item/${id}`} className="btn btn-primary mt-auto">Ver detalle</Link>
            </div>
        </div>
    );
};

export default Item;