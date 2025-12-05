import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Getproducts = () => {

    // react hooks
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState("");
    const [error, setError] = useState("");
    
    // create an instance of useNavigate
    const navigate = useNavigate();

    // image path
    const image_url = "https://Lewis44.pythonanywhere.com/static/images/"

    const getproducts = async () => {

        setLoading("Attempting to fetch the available products, please wait..................");



        try {
            const response = await axios.get('https://lewis44.pythonanywhere.com/api/getproduct')

            setLoading("");
            setProducts(response.data)


        } catch (error) {
            setLoading("");
            setError(error.message);


        }

    };

    useEffect(()=>{
        getproducts()
    },[])

    // console.log('products', products)
    return (

        <section className="row mt-4 container-fluid">

            <nav className="m-4">
                <Link to='/addproduct' className="btn btn-dark text-warning mx-2">Upload Product</Link>
                <Link to='/signin' className="btn btn-dark text-warning mx-2">Sign In</Link> 
                <Link to='/signup' className="btn btn-dark text-warning mx-2">Sign Up</Link> 

            </nav>



            <h5 className="text-warning">{loading}</h5>
            <h5 className="text-danger">{error}</h5>

            <h2>Available Products in stock</h2>
            {/* map to loop over products and render them */}
            {products.map((product) => (
                <div className="col-md-3 mb-4">
                    <div className="card shadow p-3">
                        {/* image */}
                        <img 
                        src={image_url + product.product_photo} 
                        alt={product.product_photo} 
                        className="product_img"/>

                        {/* card body */}
                        <div className="card-body">
                            <h3 className="text-muted">{product.product_name}</h3>
                            <h5 className="text-warning">{product.product_description.slice(0,)}</h5>
                            <h5>Kshs.{product.product_cost}</h5>

                            {/* Button */}
                            <button className="btn btn-success w-100"
                            onClick={()=> navigate('/makepayment', {state:{product}})}>Purchase Now</button>
                        </div>
                    </div>
                </div>
            ))}
        </section>
    )
}

export default Getproducts;
