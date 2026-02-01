// Este componente renderiza el ícono del carrito y la burbuja de notificación

const CartWidget = () => {
    return (
        <div className="d-flex align-items-center">
            <button className="btn btn-outline-light position-relative">
                {/* Ícono de carrito */}
                🛒
                {/* Burbuja de notificación */}
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    5
                    <span className="visually-hidden">productos en el carrito</span>
                </span>
            </button>
        </div>
    );
};

export default CartWidget;