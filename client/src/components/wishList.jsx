import { useWishlist } from "../context/WishlistContext";

const WishlistSidebar = ({ open, setOpen }) => {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <div
      className={`fixed top-0 right-0 w-80 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-2xl font-bold">Wishlist</h2>
        <button
          onClick={() => setOpen(false)}
          className="text-red-500 font-bold text-lg"
        >
          ✕
        </button>
      </div>

      {/* Wishlist Items */}
      <ul className="overflow-y-auto h-[calc(100%-64px)]">
        {wishlist.length === 0 ? (
          <li className="p-4 text-gray-500">No items in wishlist.</li>
        ) : (
          wishlist.map((item) => (
            <li
              key={item.id}
              className="flex items-center p-4 border-b space-x-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-orange-500 font-bold">{item.price}</p>
              </div>
              <button
                onClick={() => removeFromWishlist(item.id)}
                className="text-red-500 font-bold"
              >
                Remove
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default WishlistSidebar;

