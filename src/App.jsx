import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';

function App() {
  return (
    <div className="bg-dark min-vh-100 w-100 d-flex flex-column text-light">
      <BrowserRouter>
        <NavBar />
        
        <div className="flex-grow-1 container mt-4">
          <Routes>
            <Route path="/" element={<ItemListContainer greeting="Todos nuestros productos" />} />
            <Route path="/category/:categoryId" element={<ItemListContainer greeting="Productos por Categoría" />} />
            <Route path="/item/:itemId" element={<ItemDetailContainer />} />
            <Route path="*" element={<h2 className="text-center mt-5">404 NOT FOUND - La página no existe</h2>} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;