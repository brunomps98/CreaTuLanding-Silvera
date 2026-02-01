import NavBar from './components/Navbar.jsx';
import ItemListContainer from './components/ItemListContainer';

function App() {
  return (
    // Agregamos 'd-flex flex-column' para manejar el layout vertical
    <div className="bg-dark min-vh-100 w-100 d-flex flex-column">
      
      <NavBar />
      
      {/* Este div es la clave:
          1. 'flex-grow-1': Ocupa todo el espacio sobrante (empuja hacia abajo).
          2. 'd-flex align-items-center': Centra verticalmente lo que tenga dentro.
          3. 'justify-content-center': Centra horizontalmente.
      */}
      <div className="flex-grow-1 d-flex align-items-center justify-content-center">
        <ItemListContainer greeting="¡Bienvenidos a la mejor tienda de tecnología!" />
      </div>
      
    </div>
  );
}

export default App;