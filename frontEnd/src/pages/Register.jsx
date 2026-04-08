import "./auth.css";

export default function Register() {
  return (
    <div className="auth">
      <div className="form">

        <h2>Create Account 🚀</h2>
        <p className="subtitle">Join us and start managing contacts</p>

        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <button>Register</button>

        <p className="bottom-text">
          Already have an account? <span>Login</span>
        </p>

      </div>
    </div>
  );
}