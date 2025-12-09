import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Página não encontrada</h2>
      <Link to="/">
        <button>Voltar para Home</button>
      </Link>
    </div>
  );
}

export default NotFound;
