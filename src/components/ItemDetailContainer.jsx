import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/config';
import ItemDetail from './ItemDetail';

const ItemDetailContainer = () => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { itemId } = useParams();

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                // Armamos la referencia al documento específico
                const docRef = doc(db, "productos", itemId);
                
                // Traemos el documento
                const res = await getDoc(docRef);
                
                // Verificamos si existe y lo guardamos
                if (res.exists()) {
                    setProduct({ id: res.id, ...res.data() });
                } else {
                    console.log("El producto no existe en la base de datos");
                }
            } catch (error) {
                console.error("Error buscando el producto:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [itemId]);

    if (loading) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
                <h3 className="mt-3 text-light">Cargando detalles...</h3>
            </div>
        );
    }

    return (
        <div className="d-flex justify-content-center mt-5">
            {product ? <ItemDetail {...product} /> : <h3 className="text-light">Producto no encontrado</h3>}
        </div>
    );
};

export default ItemDetailContainer;