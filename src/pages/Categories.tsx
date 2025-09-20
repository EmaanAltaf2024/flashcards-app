import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


const categories = [
  {
    name: "English",
    image:
      "https://img.freepik.com/free-vector/hand-drawn-english-school-background_23-2149496629.jpg",
    bg: "bg-pink-100",
  },
  {
    name: "Math",
    image:
      "https://cdn.vectorstock.com/i/750p/54/94/math-formula-border-background-vector-48965494.avif",
    bg: "bg-yellow-100",
  },
  {
    name: "Science",
    image:
      "https://www.eurokidsindia.com/blog/wp-content/uploads/2024/02/science-exhibitions-870x570.jpg",
    bg: "bg-green-100",
  },
  {
    name: "Geography",
    image:
      "https://thumbs.dreamstime.com/b/set-geography-symbols-equipments-web-banners-vintage-outline-sketch-web-banners-doodle-style-education-concept-back-to-136641038.jpg",
    bg: "bg-blue-100",
  },
  {
    name: "Computer",
    image:
      "https://cantabpublisher.com/wp-content/uploads/2024/02/Computer-5-jpg.webp",
    bg: "bg-purple-100",
  },
  {
    name: "History",
    image:
      "https://st2.depositphotos.com/3658617/6154/v/950/depositphotos_61548035-stock-illustration-history-icon.jpg",
    bg: "bg-orange-100",
  },
];

const Categories = () => {
  const { currentUser, requests, sendCategoryRequest } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">📚 Categories</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {categories.map((cat) => {
          const isUnlocked = currentUser?.purchasedCategories.includes(cat.name);
          const request = requests.find(
            (r) => r.userEmail === currentUser?.email && r.category === cat.name
          );
          const isPending = request?.status === "pending";

          return (
            <div
              key={cat.name}
              onClick={() => isUnlocked && navigate(`/flashcards/${cat.name}`)}
              className={`rounded-2xl p-6 text-center shadow-lg transition transform hover:scale-105 ${cat.bg}`}
            >
              {/*  Image */}
              <div className="w-full h-40 flex items-center justify-center mb-4">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className={`object-cover rounded-lg shadow-md ${
                    cat.name === "History" ? "w-40 h-40" : "w-32 h-32"
                  }`}
                />
              </div>

              {/*  Category Name */}
              <h2 className="text-xl font-semibold">{cat.name}</h2>

              {isUnlocked ? (
                <p className="text-green-600 mt-2 font-medium">✅ Unlocked</p>
              ) : isPending ? (
                <p className="text-yellow-600 mt-2 font-medium">⏳ Request Sent</p>
              ) : (
                <>
                  <p className="text-red-500 mt-2 font-medium">🔒 Locked</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      sendCategoryRequest(cat.name);
                    }}
                    className="mt-3 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-md"
                  >
                    Send Request to Admin
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
