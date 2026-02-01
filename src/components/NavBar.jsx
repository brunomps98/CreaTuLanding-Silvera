import CartWidget from './CartWidget';

const NavBar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                {/* Logo */}
                <a className="navbar-brand" href="#">Mi E-Commerce</a>

                {/* Botón de menú hamburguesa (para vista mobile) */}
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Enlaces de Navegación */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="#">Inicio</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Celulares</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Tablets</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Notebooks</a>
                        </li>
                    </ul>
                    
                    {/* CartWidget a la derecha */}
                    <CartWidget />
                </div>
            </div>
        </nav>
    );
};

export default NavBar;