// Este contenedor recibirá una prop llamada greeting para mostrar el mensaje de bienvenida.

const ItemListContainer = ({ greeting }) => {
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8 text-center">
                    {/* Usamos un 'alert' para destacar el mensaje */}
                    <div className="alert alert-info shadow-sm" role="alert">
                        <h2 className="fs-4 m-0">{greeting}</h2>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemListContainer;