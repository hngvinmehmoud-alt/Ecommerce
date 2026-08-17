import React, { useEffect, useState } from 'react';
import { data, useParams } from 'react-router-dom';
import SlideProduct from '../../components/slideProducts/SlideProduct';
import './productDetails.css'
import { BiGame } from 'react-icons/bi';
import ProductDetailsLoading from './ProductDetailsLoading';
import SlideLoading from '../../components/slideProducts/SlideLoading';
import ProductImages from './ProductImages';
import ProductInfo from './ProductInfo';
import PageTransation from '../../components/PageTransation';

function productsDetails() {

    const { id } = useParams();

    const [Product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [related, setRelated] = useState([]);
    const [loadingrelated, setloadingrelated] = useState(true);


    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/products/${id}`)
                const data = await res.json()
                setProduct(data)
                setLoading(false)
            } catch (error) {
                console.log(error)
            }
        }
        fetchProduct()
    }, [id])

    useEffect(() => {
        if (!Product) return
        fetch(`https://dummyjson.com/products/category/${Product.category}`)
            .then(res => res.json())
            .then((data) => { setRelated(data.products) })
            .catch((error) => console.error(error))
            .finally(() => { setloadingrelated(false) })
            ;
    }, [Product?.category])


    // if(loading) return <ProductDetailsLoading/>
    // if(!Product) return <p>product not found</p>

    return (

        <PageTransation key={id} >
            <div>
                {loading ? (<ProductDetailsLoading />) : (
                    <div className='item_details'>
                        <div className="container">

                            <ProductImages Product={Product} />
                            <ProductInfo Product={Product} />
                        </div>

                    </div>

                )}

                {loadingrelated ? (
                    <SlideLoading />
                ) : (
                    <SlideProduct key={Product.category} data={related} title={Product.category} />
                )}

            </div>

        </PageTransation>



    )
}

export default productsDetails;

//
//
// {`btn ${isInCart ? 'in_cart' : ""} `}