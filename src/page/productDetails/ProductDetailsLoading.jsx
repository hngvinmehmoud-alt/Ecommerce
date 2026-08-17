import React from "react";
import './productDetails.css'

function ProductDetailsLoading(){
    return(
        <div className="loading_item">
              <div className='item_details'>
                        <div className="container">
                            <div className="img_item skeltion"> </div>
                            <div className="details_item"> 
                                <h5 className="Loading-textDetailsItem skeltion"></h5>
                                <h5 className="Loading-textDetailsItem skeltion"></h5>
                                <h5 className="Loading-textDetailsItem skeltion"></h5>
                                <h5 className="Loading-textDetailsItem skeltion"></h5>
                                <h5 className="Loading-textDetailsItem skeltion"></h5>
                                <h5 className="Loading-textDetailsItem skeltion"></h5>
                            </div>
                        </div>
                        
              </div>
        </div>
    )
}

export default ProductDetailsLoading;