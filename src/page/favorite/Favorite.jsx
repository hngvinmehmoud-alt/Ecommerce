import React, { useContext } from 'react'
import Product from '../../components/slideProducts/Product';
import PageTransation from '../../components/PageTransation';
import { CartContext } from '../../components/context/CartContext';

function Favorite() {
    const { favorites } = useContext(CartContext);
    console.log(favorites)

    return (
        <PageTransation>
            <div className="category_products">
                {(
                    <div className="container">
                        <div className="top_slide">
                            <h2>your favorites</h2>

                        </div>
                        <div className="products">
                            {favorites.map((item, index) => (
                                <Product item={item} key={index} />
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </PageTransation>
    )
}

export default Favorite