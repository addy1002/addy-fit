import React, { useState, useEffect } from "react";

export default function AddyFit() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [members, setMembers] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let count = 0;
    const counter = setInterval(() => {
      count += 250;
      if (count >= 10000) {
        count = 10000;
        clearInterval(counter);
      }
      setMembers(count);
    }, 30);
  }, []);

  const calculateBMI = () => {
    if (!weight || !height) return;
    const h = height / 100;
    const result = (weight / (h * h)).toFixed(1);
    setBmi(result);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Inter', sans-serif;
        }

        html, body {
          width: 100%;
          overflow-x: hidden;
          background: #0b0b0f;
        }

        .container {
          width: 100%;
          min-height: 100vh;
          color: white;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 60px;
          position: fixed;
          width: 100%;
          background: rgba(15,15,20,0.6);
          backdrop-filter: blur(10px);
          z-index: 100;
        }

        .logo {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .nav-links a {
          margin-left: 25px;
          text-decoration: none;
          color: #aaa;
          font-size: 14px;
          transition: 0.3s;
        }

        .nav-links a:hover {
          color: white;
        }

        .hero {
          width: 100vw;
          height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 0 8%;
          overflow: hidden;
        }

        .hero-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          object-fit: cover;
          transition: opacity 1.5s ease-in-out;
          filter: brightness(0.35);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 700px;
        }

        .hero h1 {
          font-size: 64px;
          font-weight: 800;
          line-height: 1.1;
        }

        .gradient-text {
          background: linear-gradient(90deg,#00f5a0,#00d9f5,#a100ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero p {
          margin: 20px 0 30px;
          color: #ccc;
          font-size: 18px;
        }

        .btn-primary {
          background: linear-gradient(90deg,#00f5a0,#00d9f5);
          border: none;
          padding: 14px 36px;
          border-radius: 50px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0,255,200,0.3);
        }

        .stats {
          display: flex;
          gap: 60px;
          margin-top: 40px;
        }

        .stat h2 {
          font-size: 32px;
        }

        .section {
          padding: 120px 60px;
          text-align: center;
        }

        .glass-card {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 40px;
          border-radius: 20px;
          transition: 0.3s;
        }

        .glass-card:hover {
          transform: translateY(-8px);
          background: rgba(255,255,255,0.08);
        }

        .card-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
          gap: 30px;
          margin-top: 60px;
        }

        .bmi-box {
          max-width: 450px;
          margin: 0 auto;
        }

        .bmi-box input {
          width: 100%;
          padding: 14px;
          margin-bottom: 15px;
          border-radius: 12px;
          border: none;
          background: rgba(255,255,255,0.08);
          color: white;
        }

        .footer {
          padding: 40px;
          text-align: center;
          color: #666;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        @media(max-width: 768px) {
          .hero h1 {
            font-size: 36px;
          }
          .stats {
            flex-direction: column;
            gap: 20px;
          }
        }
      `}</style>

      <div className="container">
        <nav className="navbar">
          <div className="logo">ADDY FIT</div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#bmi">BMI</a>
          </div>
        </nav>

        <section className="hero">
          {images.map((img, index) => (
            <img
              key={index}
              src={`${img}?auto=format&fit=crop&w=1600&q=80`}
              className="hero-image"
              style={{ opacity: currentImage === index ? 1 : 0 }}
              alt="fitness"
            />
          ))}

          <div className="hero-content">
            <h1>
              Train Smarter. <span className="gradient-text">Look Stronger.</span>
            </h1>
            <p>India's fastest growing digital fitness platform.</p>
            <button className="btn-primary">Join Now</button>

            <div className="stats">
              <div className="stat">
                <h2>{members}+</h2>
                <p>Active Members</p>
              </div>
              <div className="stat">
                <h2>250+</h2>
                <p>Workout Plans</p>
              </div>
              <div className="stat">
                <h2>4.9★</h2>
                <p>User Rating</p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <h2>Premium Features</h2>
          <div className="card-grid">
            <div className="glass-card">
              <h3>AI Workout Plans</h3>
              <p>Personalized routines based on your goals and performance.</p>
            </div>
            <div className="glass-card">
              <h3>Real-Time Progress</h3>
              <p>Track strength, weight, and transformations effortlessly.</p>
            </div>
            <div className="glass-card">
              <h3>Nutrition Guidance</h3>
              <p>Smart calorie and macro tracking built-in.</p>
            </div>
          </div>
        </section>

        <section id="bmi" className="section">
          <h2>Check Your BMI</h2>
          <div className="glass-card bmi-box">
            <input
              type="number"
              placeholder="Weight (kg)"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
            <input
              type="number"
              placeholder="Height (cm)"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
            <button className="btn-primary" onClick={calculateBMI}>
              Calculate BMI
            </button>
            {bmi && <h3 style={{ marginTop: "20px" }}>Your BMI: {bmi}</h3>}
          </div>
        </section>

        <footer className="footer">
          © {new Date().getFullYear()} Addy Fit — Built like a funded startup 🚀
        </footer>
      </div>
    </>
  );
}
