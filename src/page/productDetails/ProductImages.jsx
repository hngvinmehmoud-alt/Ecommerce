import React from 'react'

function ProductImages({Product}) {
  return (
     <div className="img_item">
                        <div  className="bg_img">
                            <img id='bg' src={Product.images[0]} />
    
                        </div>
                        <div className="sm_img">
                             {Product.images.map((img,index)=>(
                                <img  key={index} src={img} onClick={()=>{document.getElementById('bg').src= img}} />
                             ))
    
                             }
    
                        </div>
            
                    </div>
  )
}

export default ProductImages