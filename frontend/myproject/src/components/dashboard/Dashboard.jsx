export default function Dashboard({ onLogout }) {
  const token = localStorage.getItem("access_token");
  if (!token) return <p>Não autorizado</p>;

  return (
    <div>
      <h1 style={{ color: "black" }}>Bem-vindo ao Dashboard 🚀</h1>
      <button onClick={onLogout}>Sair</button>
    </div>
  );
}
