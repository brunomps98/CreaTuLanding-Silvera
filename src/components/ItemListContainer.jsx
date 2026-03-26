import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../services/config';
import ItemList from './ItemList';

const ItemListContainer = ({ greeting }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { categoryId } = useParams();

    useEffect(() => {
        // Creamos una función asíncrona interna para manejar la petición
        const fetchProductos = async () => {
            setLoading(true); 
            
            try {
                // Armamos la referencia
                const misProductos = categoryId 
                    ? query(collection(db, "productos"), where("category", "==", categoryId))
                    : collection(db, "productos");
                
                // Pedimos los documentos con await
                const res = await getDocs(misProductos);
                
                // Adaptamos los datos
                const nuevosProductos = res.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data()
                }));
                
                setProducts(nuevosProductos);
            } catch (error) {
                console.log("Error buscando productos:", error);
            } finally {
                // Se ejecuta siempre al final, haya error o no
                setLoading(false);
            }
        };

        // Ejecutamos la función
        fetchProductos();
    }, [categoryId]);

    if (loading) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
                <h3 className="mt-3 text-light">Cargando catálogo...</h3>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-center mb-4 text-light">{greeting}</h2>
            {products.length === 0 ? (
                <h4 className="text-center text-warning">No hay productos en esta categoría.</h4>
            ) : (
                <ItemList products={products} />
            )}
        </div>
    );
};

export default ItemListContainer;