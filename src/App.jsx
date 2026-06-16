import { useState } from "react";
import "./App.css";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
    <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 814 1000" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.4-150.3-109.6C27.1 810 0 711.8 0 616.8 0 450.4 108.9 361.9 215.8 361.9c65.4 0 120.5 43.4 162.9 43.4 41.7 0 103.7-46.7 175.5-46.7 28.1 0 130.3 2.6 203.3 89.4zm-47.4-188.6c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
  </svg>
);

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      console.log("Login:", { usuario, senha });
      setLoading(false);
    }, 1200);
  };

  const handleGoogleLogin = () => {
    console.log("Login com Google iniciado");
  };

  const handleAppleLogin = () => {
    console.log("Login com Apple iniciado");
  };

  const handleForgotPassword = () => {
    console.log("Recuperação de senha solicitada para:", usuario);
  };

  return (
    <div className="lp-root">
      <div className="lp-bg-glow" aria-hidden="true" />

      <main className="lp-card">
        <header className="lp-header">
          <div className="lp-monogram" aria-label="SW">SW</div>
          <p className="lp-subtitle">Entre na sua conta</p>
        </header>

        <div className="lp-social-row">
          <button
            type="button"
            className="lp-social-btn"
            onClick={handleGoogleLogin}
            aria-label="Entrar com Google"
          >
            <GoogleIcon />
            <span>Google</span>
          </button>
          <button
            type="button"
            className="lp-social-btn"
            onClick={handleAppleLogin}
            aria-label="Entrar com Apple"
          >
            <AppleIcon />
            <span>Apple</span>
          </button>
        </div>

        <div className="lp-divider" aria-hidden="true">
          <span>ou continue com e-mail</span>
        </div>

        <form className="lp-form" onSubmit={handleLogin} noValidate>
          <div className="lp-field">
            <label htmlFor="usuario" className="lp-label">Usuário</label>
            <input
              id="usuario"
              type="text"
              className="lp-input"
              placeholder="seu@email.com"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="lp-field">
            <label htmlFor="senha" className="lp-label">Senha</label>
            <div className="lp-input-wrap">
              <input
                id="senha"
                type={mostrarSenha ? "text" : "password"}
                className="lp-input lp-input--senha"
                placeholder="••••••••"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="lp-eye-btn"
                onClick={() => setMostrarSenha((v) => !v)}
                aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
              >
                {mostrarSenha ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                )}
              </button>
            </div>
            <div className="lp-forgot-row">
              <button
                type="button"
                className="lp-forgot-link"
                onClick={handleForgotPassword}
              >
                Esqueci a senha?
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`lp-btn-primary${loading ? " lp-btn-primary--loading" : ""}`}
            disabled={loading}
          >
            {loading ? (
              <span className="lp-spinner" aria-hidden="true" />
            ) : null}
            {loading ? "Entrando…" : "Entrar"}
          </button>
        </form>

        <p className="lp-footer-text">
          Não tem uma conta?{" "}
          <button type="button" className="lp-link">Criar conta</button>
        </p>
      </main>
    </div>
  );
}
