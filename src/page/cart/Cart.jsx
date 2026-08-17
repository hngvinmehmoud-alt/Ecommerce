import React, { useContext } from "react";
import { CartContext } from "../../components/context/CartContext";
import { FaTrashAlt } from "react-icons/fa";
import './cart.css'
import PageTransation from "../../components/PageTransation";

function Cart() {

    const { cartItem, increaseQuantity, decreaseQuantity, deleteFromCart } = useContext(CartContext);
    const total = cartItem.reduce((acc, item) => acc + item.price * item.quantity, 0)
    // console.log(cartItem)
    return (
        <PageTransation>
            <div className="checkout">
                <div className="ordersummary">
                    <h1>order summary</h1>
                    <div className="item">
                        {cartItem.length === 0 ? (<p>your cart is empty</p>) :
                            cartItem.map((item, index) => (
                                <div className="item_cart" key={index}>
                                    <div className="img_name">
                                        <img src={item.images[0]} />
                                        <div className="content">
                                            <h4>{item.title}</h4>
                                            <p className="price">{item.price}$</p>
                                            <div className="quantity_controll">
                                                <button onClick={() => { decreaseQuantity(item.id) }}>-</button>
                                                <span className="quantity">{item.quantity}</span>
                                                <button onClick={() => { increaseQuantity(item.id) }} >+</button>
                                            </div>

                                        </div>
                                    </div>
                                    <button onClick={() => { deleteFromCart(item.id) }} className="delete_item"><FaTrashAlt /></button>
                                </div>
                            ))
                        }

                    </div>
                    <div className="btn_summary">
                        <div className="shop_table">
                            <p>total:</p>
                            <span className="total_checkout">{total.toFixed(2)}$</span>
                        </div>
                        <div className="btn_div">
                            <button className="submit"> place order</button>

                        </div>
                    </div>
                </div>
            </div>

        </PageTransation>




    )
}

export default Cart;