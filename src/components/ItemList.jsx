import Item from './Item';

const ItemList = ({ products }) => {
    return (
        <div className="row justify-content-center gap-3">
            {products.map(prod => (
                <Item key={prod.id} {...prod} />
            ))}
        </div>
    );
};

export default ItemList;