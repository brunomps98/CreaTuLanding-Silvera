import ItemCount from './ItemCount';

const ItemDetail = ({ name, img, category, description, price, stock }) => {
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
                        
                        {/* Aquí integramos el ItemCount */}
                        <div className="mt-4">
                            <ItemCount initial={1} stock={stock} onAdd={(quantity) => console.log('Cantidad agregada', quantity)} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemDetail;