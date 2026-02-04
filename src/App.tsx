import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function BabyShowerInvite() {
  const fireConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  const strawberries = Array.from({ length: 15 });

  return (
    <div className="relative min-h-screen overflow-hidden bg-pink-100">
      {/* 🍓 Background Pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#ff4d6d 2px, transparent 2px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* 🍓 Falling Strawberries */}
      {strawberries.map((_, i) => (
        <motion.div
          key={i}
          initial={{
            y: -100,
            x: Math.random() * window.innerWidth,
          }}
          animate={{
            y: "110vh",
          }}
          transition={{
            duration: 8 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
          className="fixed text-2xl pointer-events-none"
        >
          🍓
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center p-6">
        <div className="max-w-3xl w-full space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-red-600">
              🍓 Sweet as Can Be 🍰
            </h1>
            <h2 className="text-2xl font-semibold text-pink-700">
              A Strawberry Shortcake Baby Shower
            </h2>
          </div>

          {/* Intro */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <p className="text-3xl mb-3">🍓🎂🍓</p>
            <p className="text-lg">
              A little berry is on the way!
              <br />
              Join us in celebrating{" "}
              <span className="font-semibold">Engrid & Ryan</span>
              <br />
              as we welcome their sweet bundle of joy.
            </p>
          </div>

          {/* Details */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center space-y-2">
            <h3 className="text-2xl font-semibold text-pink-700">
              Shower Details
            </h3>

            <p>
              <b>Date:</b> 02-21-26
            </p>
            <p>
              <b>Time:</b> 12-6 (<span className="text-pink-700">1-4</span>)
            </p>
            <span><b className="text-pink-700">NOTE:</b> Though the event is scheduled for 6hr timeframe. We will be in the final stretch of the preganancy and we may end early if there is too much discomfort. The highlighted time is the only guranteed mommy time.</span>
            <p>
              <b>Location:</b> 2408 Seven Mile E, Detroit, MI 48234
            </p>
            <p>
              <b>Theme:</b> Strawberry Shortcake 🍓
            </p>
          </div>

          {/* RSVP */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center space-y-4">
            <h3 className="text-2xl font-semibold text-pink-700">RSVP Below</h3>

            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSd5bcpMRqPXAEtTg8mhAzFndD_ijzDaW7MlGIRrkRqsTNTNcA/viewform?embedded=true"
              className="w-full h-500 md:h-425 rounded-xl border"
              title="Baby Shower RSVP"
            />

            <button
              onClick={fireConfetti}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full font-semibold transition"
            >
              I Submitted My RSVP 🎉
            </button>
          </div>

          {/* Registry */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center space-y-4">
            <h3 className="text-2xl font-semibold text-pink-700">Registry</h3>

            <a
              href="https://my.babylist.com/ryan-hernandez-french"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-semibold transition"
            >
              View Registry 🎁
            </a>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center space-y-4">
            <h3 className="text-2xl font-semibold text-pink-700">Monetary Gifts</h3>

            <p>
              <span className="font-semibold">Cash App:</span> $Detlien
            </p>
            <p>
              <span className="font-semibold">Apple Pay & Zelle:</span>{" "}
              (313)488-7461
            </p>
          </div>

          <div className="text-center text-sm text-gray-600">
            Made with love and strawberries 🍓
          </div>
        </div>
      </div>
    </div>
  );
}
