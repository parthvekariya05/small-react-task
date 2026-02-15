import React, { useEffect, useState } from "react";

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [count, setCount] = useState(0);
    const [serch, setSearch] = useState("");
    const [detail, setDetail] = useState(null);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
        .then(res=>res.json())
        .then(res=>setProducts(res))
    }, [])
    
    function addToCart() {
        setCount(count + 1);
    }    
    const filterproduct = products.filter((product) => {
        return product.title.toLowerCase().includes(serch.toLowerCase());
    });

    return (
        <div className="row">
                <h2>Product</h2>
                <input type="text" 
                className="col-3 " 
                placeholder="Search product" 
                onChange={(e) => setSearch(e.target.value)} />
                <p>card count : {count}</p>



                {filterproduct.map((product) => (
                    <div key={product.id} className="col-4 border border-2">
                        <img src={product.image} alt="product image" width="100px" height="100px" />
                        <p>{product.title}</p>
                        <h6>{product.price}</h6>                      
                        <p>{product.category}</p>
                        <button className="btn btn-secondary" onClick={()=>setDetail(product)}>detail</button>
                        <button className="btn btn-primary ms-5" onClick={addToCart}>Add to Cart</button>
                    </div>
                ))}

                {detail && (
                    <div className="col-12 border border-2 mt-3">
                        <h3>Product detail</h3>
                        <p>{detail.description}</p>
                        <p>{detail.rating.rate}</p>
                    </div>
                )}
            
        </div>
    )
}   

export default ProductList;