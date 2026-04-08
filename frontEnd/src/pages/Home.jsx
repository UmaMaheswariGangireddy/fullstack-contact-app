
export default function Home() {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero" >
        <div className="hero-content">
          <h1>
            Contact App
          </h1>
          <p>
            ContactApp helps you organize, manage, and access your contacts
            effortlessly. Designed for speed, simplicity to work with contacts.
          </p>

          <div className="hero-buttons">
            <button className="primary">Get Started</button>
          </div>
        </div>
      </section>

      {/* ABOUT APP */}
      <section className="about-app">
        <h2>What is ContactApp?</h2>
        <p>
          ContactApp is a modern web application that allows users to store,
          update, and manage their contacts in a simple and efficient way.
          Whether personal or professional, keep everything organized in one place.
        </p>
      </section>

      {/* FEATURES */}
      <section className="features">

        <h2>Key Features</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>📇 Contact Management</h3>
            <p>Add, edit and delete contacts easily.</p>
          </div>

          <div className="feature-card">
            <h3>⚡ Fast Performance</h3>
            <p>Optimized for quick access and smooth usage.</p>
          </div>

          <div className="feature-card">
            <h3>🔒 Secure</h3>
            <p>Your data is safe with modern security practices.</p>
          </div>

          <div className="feature-card">
            <h3>📱 Responsive</h3>
            <p>Works perfectly on mobile and desktop.</p>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps">

        <h2>How It Works</h2>

        <div className="step-grid">
          <div className="step-card">1️⃣ Register Account</div>
          <div className="step-card">2️⃣ Add Contacts</div>
          <div className="step-card">3️⃣ Manage Easily</div>
        </div>

      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Start Managing Your Contacts Today</h2>
        <button>Join Now</button>
      </section>

    </div>
  );
}