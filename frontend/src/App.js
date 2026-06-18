import { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showCars, setShowCars] = useState(false);

  const handleEmailNext = () => {
    if (email === '') {
      setMessage('Please enter your email address');
      return;
    }
    setMessage('');
    setShowPassword(true);
  };

  const handleLogin = async () => {
    if (password === '') {
      setMessage('Please enter your password');
      return;
    }

    try {
      const response = await fetch('http://35.175.109.10:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, password: password })
      });

      const data = await response.json();
      setMessage(data.message);

      if (response.ok) {
        setIsAuthenticated(true);
      }
    } catch (error) {
      setMessage('Backend connection failed');
      console.log(error);
    }
  };

  if (isAuthenticated) {
    return (
      <div className="car-page">
        <header>
          <h1>Gupio Cars</h1>
          <p>Explore premium cars with modern design and performance</p>
        </header>

        <section className="hero">
          <h2>Find Your Dream Car</h2>
          <p>Discover stylish, powerful and comfortable cars for your journey.</p>

          <button onClick={() => setShowCars(true)}>
            Explore Cars
          </button>
        </section>

        {showCars && (
          <section className="cards">
            <div className="card">
              <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7" alt="Sports Car" />
              <h3>Sports Car</h3>
              <p>High speed, stylish design and powerful engine.</p>
              <p>Price: ₹25 Lakhs</p>
            </div>

            <div className="card">
              <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70" alt="Luxury Car" />
              <h3>Luxury Car</h3>
              <p>Premium comfort with advanced features.</p>
              <p>Price: ₹45 Lakhs</p>
            </div>

            <div className="card">
              <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7" alt="Electric Car" />
              <h3>Electric Car</h3>
              <p>Eco-friendly, modern and cost-saving vehicle.</p>
              <p>Price: ₹18 Lakhs</p>
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Email Authentication</h1>
      <p>Please enter your email and password to access the car website</p>

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {!showPassword && (
        <button onClick={handleEmailNext}>Password</button>
      )}

      {showPassword && (
        <>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>
        </>
      )}

      <p>{message}</p>
    </div>
  );
}

export default App;