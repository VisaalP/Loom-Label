import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext.js';
import { Link } from 'react-router-dom';

const ProductItem = ({ id, image, name, price }) => {
    const { currency } = useContext(ShopContext);
    const productImage = Array.isArray(image) ? image[0] : image;

    return (
        <Link className='block cursor-pointer text-gray-700' to={`/product/${id}`}>
            <div className='overflow-hidden rounded-md'>
                <img className='transition ease-in-out hover:scale-110' src={productImage} alt={name} />
            </div>
            <p className='pb-1 pt-3 text-sm'>{name}</p>
            <p className='text-sm font-medium'>{currency}{price}</p>
        </Link>
    );
};

export default ProductItem;