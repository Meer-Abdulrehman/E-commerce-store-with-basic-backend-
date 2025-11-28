import { useLocation, useNavigate, useParams } from "react-router-dom";
import { AiFillStar } from "react-icons/ai";
import { products, getProductById } from "../data/products";
import { useAuth } from "../context/AuthContext";
import httpClient from "../services/httpClient";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { state } = useLocation();
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = state?.product || getProductById(productId);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <p className="text-xl font-semibold mb-6">
          Product not found or has been removed.
        </p>
        <button
          type="button"
          onClick={() => navigate("/products")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-16 px-4 grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full max-h-[500px] object-contain"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <div>
          <p className="text-sm text-gray-500 uppercase tracking-wide">
            Official Store
          </p>
          <h1 className="text-3xl font-bold mt-1">{product.name}</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center text-yellow-400 text-xl">
            <AiFillStar />
            <span className="ml-1 text-gray-800 text-base">
              {product.rating}
            </span>
          </div>
          <span className="text-gray-500 text-sm">
            {product.reviews} Ratings
          </span>
          <span className="text-green-600 text-sm">{product.stock}</span>
        </div>

        <div className="bg-orange-50 rounded-xl p-5">
          <p className="text-4xl font-bold text-orange-500">{product.price}</p>
          <p className="text-sm text-gray-500 mt-1">
            Inclusive of VAT · {product.shipping}
          </p>
        </div>

        <p className="text-gray-700 leading-relaxed">{product.description}</p>

        <div>
          <p className="font-semibold mb-2">Highlights</p>
          <ul className="list-disc ml-5 text-gray-600 space-y-1">
            {product.highlights?.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            onClick={async () => {
              try {
                // If product has an associated sellerId, record sale
                if (!product.sellerId) {
                  toast.info("This product isn't linked to a seller.");
                  return;
                }

                const token = JSON.parse(localStorage.getItem("token")) || null;

                await httpClient(`/users/${product.sellerId}/sale`, {
                  method: "POST",
                  body: { productId: product.id, quantity: 1 },
                  token,
                });

                toast.success("Purchase recorded. Seller sales updated.");
              } catch (err) {
                toast.error(err.message || "Purchase failed");
              }
            }}
            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Buy Now
          </button>
          <button
            type="button"
            onClick={() => {
              try {
                addToCart(product, 1);
                toast.success("Added to cart");
              } catch (err) {
                toast.error("Could not add to cart");
              }
            }}
            className="flex-1 border border-blue-500 text-blue-500 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Add to Cart
          </button>
        </div>

        <div className="border-t pt-4 text-sm text-gray-500">
          <p>Shipped by MyStore Logistics · Easy 7-day return policy</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
