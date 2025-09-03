import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import "./App.css";
import musicFile from "./music.mp3";
// Importando imagens locais
import foto1 from "./1.png";
import foto2 from "./2.png";
import foto3 from "./3.png";
import foto4 from "./4.png";
import foto5 from "./IMG_7283.PNG";
import foto6 from "./a.png";
import foto7 from "./b.png";
import foto8 from "./c.png";

// Conteúdo (frases e imagens locais)
const slides = [
  { type: "text", content: "Pronta ? Essa foto mostra o quão leve eu me sinto ao falar contigo ✨" },
  { type: "image", content: foto1 },
  { type: "text", content: "Essa daqui é uma razão pela qual tenho surtos de sorrisos durante o dia 💕" },
  { type: "image", content: foto2 },
  { type: "text", content: "Sei que você sorriu e eu também, próxima imagem contém spoiler 💕" },
  { type: "image", content: foto3 },
  { type: "text", content: "Haha, Obrigado por se fazer presente até mesmo toda torta na cozinha de seu primo" },
  { type: "image", content: foto4 },
  { type: "text", content: "Abre teu olho, tem um rapaz que gosta muito de você" },
  { type: "image", content: foto5 },
  { type: "text", content: "Tem uma pessoa que está com muita saudades de você" },
  { type: "image", content: foto6 },
  { type: "text", content: "Olha" },
  { type: "image", content: foto7 },
  { type: "text", content: "Tenho algo pra te falar" },
  { type: "text", content: "Te Amo" },
  { type: "image", content: foto8 },
];

function App() {
  const [index, setIndex] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    const audio = new Audio(musicFile);
    audio.loop = true; // música em loop
    audio.volume = 0.5; // volume (0.0 a 1.0)
    audio.play().catch((err) => console.log("Autoplay não permitido:", err));

    return () => {
      audio.pause();
    };
  }, []);

  // Corações subindo
  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [...prev, { id: Date.now(), left: Math.random() * 100 }]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setHearts(prev => prev.slice(1));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Contagem regressiva
  useEffect(() => {
    let countdownInterval;
    if (index === slides.length - 1) {
      const targetDate = new Date("2025-11-28T00:00:00"); // 28 de novembro
      countdownInterval = setInterval(() => {
        const now = new Date();
        const diff = targetDate - now;
        if (diff <= 0) {
          setCountdown("🎉 Hoje é o dia! ❤️");
          clearInterval(countdownInterval);
        } else {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
          const minutes = Math.floor((diff / (1000 * 60)) % 60);
          const seconds = Math.floor((diff / 1000) % 60);
          setCountdown(`${days}d ${hours}h ${minutes}m ${seconds}s`);
        }
      }, 1000);
    }
    return () => clearInterval(countdownInterval);
  }, [index]);

  const handleLogin = () => {
    if (username.toLowerCase() === "gabi") {
      setMessage("Hmm... quase certo, mas não é bem isso 😏 Tente 'alencar'");
    } else if (username.toLowerCase() === "alencar") {
      setMessage("😂 Boa! Mas ainda não é... acho que deve ser 'amordaminhavida'");
    } else if (username.toLowerCase() === "amordaminhavida") {
      setMessage("😍 Agora sim! Bem-vinda, meu amor ❤️");

      // toca a música após login
      const audio = new Audio(musicFile);
      audio.loop = true;
      audio.volume = 0.5;
      audio.play().catch((err) => console.log("Erro ao tocar música:", err));

      setTimeout(() => setLoggedIn(true), 1500);
    } else {
      setMessage("🤔 Hmm... tente 'gabi'...");
    }
  };


  const nextSlide = () => {
    if (index < slides.length - 1) {
      setIndex(prev => prev + 1);
    }
  };

  if (!loggedIn) {
    return (
      <div className="App">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -300 }}
            transition={{ duration: 4 }}
            className="heart"
            style={{ left: `${heart.left}%` }}
          >
            <Heart fill="red" size={30} />
          </motion.div>
        ))}

        <div className="content">
          <h1 className="text">Login Super Secreto 💌</h1>
          <input
            type="text"
            placeholder="Digite seu nome..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="input"
          />
          <button onClick={handleLogin} className="next-button">
            Entrar 🚀
          </button>
          {message && <p className="text">{message}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -300 }}
          transition={{ duration: 4 }}
          className="heart"
          style={{ left: `${heart.left}%` }}
        >
          <Heart fill="red" size={30} />
        </motion.div>
      ))}

      <div className="content">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6 }}
            className="slide"
          >
            {slides[index].type === "text" ? (
              <p className="text">{slides[index].content}</p>
            ) : (
              <img
                src={slides[index].content}
                alt="Moment"
                className="image"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {index < slides.length - 1 ? (
          <button onClick={nextSlide} className="next-button">
            Próximo 💖
          </button>
        ) : (
          <div className="countdown">
            <p className="text">Contando as horas pra te ver</p>
            <div className="flip-clock">
              {countdown.split(" ").map((segment, idx) => (
                <div key={idx} className="flip-card">
                  <div className="flip-card-inner">
                    <div className="flip-card-front">{segment}</div>
                    <div className="flip-card-back">{segment}</div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default App;
