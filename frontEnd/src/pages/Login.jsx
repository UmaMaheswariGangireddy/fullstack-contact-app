import "./auth.css";

export default function Login() {
  return (
    <div className="auth">
      <div className="form">

        <h2>Welcome Back 👋</h2>
        <p className="subtitle">Login to continue managing your contacts</p>

        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <button>Login</button>

        <p className="bottom-text">
          Don’t have an account? <span>Register</span>
        </p>

      </div>
    </div>
  );
}