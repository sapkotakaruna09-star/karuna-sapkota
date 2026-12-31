function App() {
  return (
    <div>
      <style>{`
        html { scroll-behavior: smooth; }
        nav { display: flex; justify-content: center; gap: 30px; padding: 20px; }
        nav a { color: inherit; text-decoration: none; font-weight: bold; }
        section { padding: 80px 20px; text-align: center; }
        .btn { display: inline-block; margin-top: 20px; padding: 12px 28px;
          background: #7c3aed; color: white; border-radius: 8px; text-decoration: none; }
      `}</style>

      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <section id="home">
        <h1>Hi, I'm Karuna Sapkota</h1>
        <p>Frontend React Developer</p>
        <a className="btn" href="#contact">Contact Me</a>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <p>I am learning React and building websites.</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Email: your-email@example.com</p>
      </section>
    </div>
  );
}

export default App;