import { useState } from "react";
import axios from "axios";
import "./LoginPage.css";

export default function LoginPage({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:8000/api/v1/auth/login/", {
        username,
        password
      });
      const { access, refresh } = response.data;
      localStorage.setItem("access_token", access);
      localStorage.setItem("refresh_token", refresh);
      setLoading(false);
      onLoginSuccess();
    } catch {
      setLoading(false);
      setError("Usuário ou senha inválidos");
    }
  };

  return (
    <div className="auth-container">
      <div className="welcome-section">
        <div className="welcome-icon">📊</div>
        <h1 className="welcome-title">Bem-vindo ao<br />StockControl</h1>
        <p className="welcome-subtitle">
          A solução completa para gestão inteligente do seu estoque
        </p>
      </div>

      <div className="form-section">
        <div className="form-header">
          <h2>Entrar no Sistema</h2>
        </div>
        <form className="auth-form" onSubmit={handleLogin}>
          {error && <div className="alert-error">{error}</div>}
          <div className="form-group">
            <label className="form-label" htmlFor="username">Usuário</label>
            <input
              type="text"
              id="username"
              className="form-input"
              placeholder="Digite seu usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="password">Senha</label>
            <input
              type="password"
              id="password"
              className="form-input"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
