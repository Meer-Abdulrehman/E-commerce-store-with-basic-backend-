import { useNavigate } from "react-router-dom";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { products } from "../data/products";
import { useWishlist } from "../context/WishlistContext";

const AllProducts = () => {
  const navigate = useNavigate();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist(); // ✅ use context

  const toggleWishlist = (product) => {
    if (wishlist.find((item) => item.id === product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleCardClick = (product) => {
    navigate(`/products/${product.id}`, { state: { product } });
  };

  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <h2 className="text-3xl font-bold mb-12 text-center">All Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => handleCardClick(product)}
            role="button"
            tabIndex={0}
            className="relative bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 hover:shadow-2xl transition duration-300 cursor-pointer"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product);
              }}
              className="absolute top-3 right-3 z-10 text-2xl text-white bg-black/30 p-1 rounded-full hover:bg-black/40"
              aria-label={
                wishlist.find((p) => p.id === product.id)
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
            >
              {wishlist.find((item) => item.id === product.id) ? (
                <AiFillHeart className="text-red-400" />
              ) : (
                <AiOutlineHeart className="text-white" />
              )}
            </button>

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <p className="text-orange-600 font-bold text-lg">
                {product.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
