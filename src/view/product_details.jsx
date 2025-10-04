import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AxiosInstance from "../Axiosconfig";


const Productsbycat = () => {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    const { category } = useParams();
    const getProducts = async () => {
        try {
            const productdata = await AxiosInstance.get(`/product/bycat/${category}`);
            setProducts(productdata.data.products);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    let cat;

    switch (category) {
        case "honey":
            cat = "Premium Honey";
            break;
        case "greenchilli":
            cat;
        case "onion":
            cat = "Organic Onions";
            break;
        case "coconut":
            cat = "Natural Coconuts";
            break;
        case "chilli":
            cat = "Red Chilli";
            break;
        case "cardamom":
            cat = "Finest Cardamom";
            break;
        default:
            cat = "Unknown Category";
            break;
    }

    console.log(category);


    return (
        <div className="min-h-screen bg-gradient-to-r from-red-50 to-yellow-50 p-8">
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-4xl font-bold text-red-700">
                    {cat} Varieties
                </h1>
                <button
                    onClick={() => navigate("/")}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow transition"
                >
                    ← Back
                </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
                    >
                        {/* Image */}
                        <img
                            src={product.imageUrl?.[0]}
                            alt={product.name}
                            className="rounded-t-2xl h-52 w-full object-cover"
                        />

                        {/* Content */}
                        <div className="p-5">
                            <h2 className="text-xl font-bold text-gray-800 mb-2">
                                {product.name}
                            </h2>
                            <div className="text-sm text-gray-700 space-y-1">
                                {Object.entries(product.details).map(([key, value]) => (
                                    <p key={key}>
                                        <span className="font-semibold">{key}:</span> {value}
                                    </p>
                                ))}
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
};

export default Productsbycat;