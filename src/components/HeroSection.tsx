
import GirlImg from "../assets/girl.jpg"; // import image

export default function HeroSection() {
  return (
    <section className="flex items-center justify-center min-h-screen bg-darkpink-50 px-4">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md text-center">
        {/* Illustration */}
        <img
          src={GirlImg} // use imported image
          alt="Flashcards illustration"
          className="mx-auto mb-6 w-60 h-60 object-contain"
        />

        {/* Title */}
        <h1 className="text-2xl font-extrabold text-green-800 mb-2">
          Welcome to Flashcards
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 mb-6">
          Learn faster with smart categories
        </p>

        {/* CTA Button */}
        <button
          type="button"
          className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2 rounded-full shadow-md transition"
        >
          Get Started
        </button>
      </div>
    </section>
  );
}




