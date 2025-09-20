
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

type Flashcard = {
  front: string;
  back: string;
};

//  Flashcards Data for 6 Categories
const flashcardsData: Record<string, Flashcard[]> = {
  English: [
    { front: "Synonym", back: "A word having the same meaning as another word" },
    { front: "Antonym", back: "A word having the opposite meaning" },
    { front: "Metaphor", back: "A figure of speech comparing two unlike things" },
  ],
  Math: [
    { front: "2 + 2", back: "4" },
    { front: "Area of a rectangle", back: "Length × Width" },
    { front: "Pythagoras Theorem", back: "a² + b² = c²" },
  ],
  Science: [
    { front: "H2O", back: "Chemical formula for water" },
    { front: "Photosynthesis", back: "Process by which plants make food" },
    { front: "Gravity", back: "Force that pulls objects toward Earth" },
  ],
  Geography: [
    { front: "Continent", back: "Large landmasses on Earth (e.g., Asia, Africa)" },
    { front: "Equator", back: "Imaginary line dividing Earth into N & S hemispheres" },
    { front: "Desert", back: "Dry land area with little rainfall (e.g., Sahara)" },
  ],
  Computer: [
    { front: "CPU", back: "Central Processing Unit – brain of the computer" },
    { front: "RAM", back: "Temporary memory used by programs" },
    { front: "HTML", back: "Markup language for creating web pages" },
  ],
  History: [
    { front: "World War II", back: "1939–1945 major global conflict" },
    { front: "Mughal Empire", back: "Empire in India from 1526–1857" },
    { front: "Industrial Revolution", back: "18th-century shift to machines & factories" },
  ],
};

export default function Flashcards() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const flashcards = category ? flashcardsData[category] : [];
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!category)
    return <p className="text-center mt-10 text-red-500">Category not found</p>;

  const hasAccess = currentUser?.purchasedCategories.includes(category);
  if (!hasAccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <p className="text-red-600 text-lg font-semibold">
          ❌ You don't have access to {category} flashcards.
        </p>
        <button
          onClick={() => navigate("/categories")}
          className="mt-4 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg"
        >
          Go Back to Categories
        </button>
      </div>
    );
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? flashcards.length - 1 : prev - 1
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-50 p-6">
      {/*  CSS for hover flip */}
      <style>
        {`
          .perspective { perspective: 1000px; }
          .preserve-3d { transform-style: preserve-3d; transition: transform 0.6s; }
          .backface-hidden { backface-visibility: hidden; }
          .card-hover:hover .inner-card { transform: rotateY(180deg); }
        `}
      </style>

      <h1 className="text-3xl font-bold mb-6">{category} Flashcards</h1>

      {/*  Hover Flip Flashcard */}
      <div className="perspective w-80 h-48 card-hover">
        <div className="inner-card relative w-full h-full preserve-3d">
          {/* FRONT */}
          <div className="absolute w-full h-full flex items-center justify-center bg-blue-700 text-white shadow-xl rounded-xl backface-hidden">
            <p className="text-xl font-semibold px-4">
              {flashcards[currentIndex].front}
            </p>
          </div>

          {/* BACK */}
          <div className="absolute w-full h-full flex items-center justify-center bg-red-500 text-white shadow-xl rounded-xl rotate-y-180 backface-hidden">
            <p className="text-lg font-medium px-4">
              {flashcards[currentIndex].back}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={handlePrev}
          className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-lg"
        >
          ⬅ Prev
        </button>
        <button
          onClick={handleNext}
          className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-lg"
        >
          Next ➡
        </button>
      </div>

      <p className="mt-4 text-gray-500 text-sm">
        Card {currentIndex + 1} of {flashcards.length}
      </p>

      <button
        onClick={() => navigate("/categories")}
        className="mt-6 text-red-500 hover:underline"
      >
        ⬅ Back to Categories
      </button>
    </div>
  );
}

