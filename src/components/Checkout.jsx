import { useState, useContext } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../services/config';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Checkout = () => {
    // Estados para los datos del usuario
    const [nombre, setNombre] = useState('');
    const [telefono, setTelefono] = useState('');
    const [email, setEmail] = useState('');
    const [emailConfirmacion, setEmailConfirmacion] = useState('');
    
    // Estados para el manejo de la orden y errores
    const [error, setError] = useState('');
    const [ordenId, setOrdenId] = useState('');
    const [generando, setGenerando] = useState(false);

    // Traemos los datos del carrito
    const { cart, total, clearCart } = useContext(CartContext);

    const handleConfirm = async (event) => {
        event.preventDefault(); // Evitamos que recargue la página

        // Validación 1: Emails coinciden
        if (email !== emailConfirmacion) {
            setError("Los campos de email no coinciden.");
            return;
        }

        // Validación 2: Carrito no vacío 
        if (cart.length === 0) {
            setError("No hay productos en el carrito.");
            return;
        }

        setError(''); // Limpiamos errores previos
        setGenerando(true); // Activamos estado de carga

        // Armamos el objeto de la orden tal cual lo pide la rúbrica
        const orden = {
            buyer: {
                nombre,
                telefono,
                email
            },
            items: cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),
            total: total,
            date: new Date() // Fecha actual
        };

        try {
            // Guardamos la orden en la colección ordenes de Firebase
            const docRef = await addDoc(collection(db, "ordenes"), orden);
            
            // Si todo salió bien, guardamos el ID generado
            setOrdenId(docRef.id);
            clearCart(); // Vaciamos el carrito
        } catch (error) {
            console.error("Error al crear la orden", error);
            setError("Hubo un error al procesar la orden. Intenta nuevamente.");
        } finally {
            setGenerando(false);
        }
    };

    // Renderizado condicional: Si ya hay un ID de orden, mostramos el mensaje de éxito
    if (ordenId) {
        return (
            <div className="text-center mt-5">
                <h2>¡Gracias por tu compra, {nombre}!</h2>
                <div className="alert alert-success d-inline-block mt-3 shadow-sm">
                    <p className="mb-0 fs-5">Tu número de orden es: <strong>{ordenId}</strong></p>
                </div>
                <p className="mt-3 text-muted">Guarda este código para el seguimiento de tu pedido.</p>
                <Link to="/" className="btn btn-primary mt-3">Volver al inicio</Link>
            </div>
        );
    }

    // Renderizado del formulario (si aún no hay orden generada)
    return (
        <div className="d-flex justify-content-center mt-5">
            <div className="card text-bg-dark border-secondary p-4 w-100 shadow" style={{ maxWidth: '500px' }}>
                <h3 className="text-center mb-4">Finalizar Compra</h3>
                
                {/* Mensaje de error visual */}
                {error && <p className="text-danger text-center fw-bold">{error}</p>}
                
                <form onSubmit={handleConfirm}>
                    <div className="mb-3">
                        <label className="form-label">Nombre y Apellido</label>
                        <input type="text" className="form-control" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Teléfono</label>
                        <input type="text" className="form-control" value={telefono} onChange={(e) => setTelefono(e.target.value)} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Confirmar Email</label>
                        <input type="email" className="form-control" value={emailConfirmacion} onChange={(e) => setEmailConfirmacion(e.target.value)} required />
                    </div>
                    
                    {/* Botón dinámico que se deshabilita mientras carga */}
                    <button type="submit" className="btn btn-success w-100 mt-3 fs-5" disabled={generando}>
                        {generando ? "Procesando..." : "Generar Orden"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Checkout;