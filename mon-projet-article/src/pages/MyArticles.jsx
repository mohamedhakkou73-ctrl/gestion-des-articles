import { useEffect, useState } from 'react';
import { articleService } from '../services/articleService';

const pageStyle = {
  maxWidth: '960px',
  margin: '0 auto',
  padding: '2rem',
};

const sectionStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '20px',
  boxShadow: '0 20px 45px rgba(15, 23, 42, 0.08)',
  padding: '1.5rem',
  marginBottom: '1.5rem',
};

const inputStyle = {
  width: '100%',
  padding: '0.85rem 1rem',
  borderRadius: '12px',
  border: '1px solid #d4d4d8',
  fontSize: '1rem',
  boxSizing: 'border-box',
};

const buttonStyle = {
  border: 'none',
  borderRadius: '999px',
  cursor: 'pointer',
  fontWeight: 'bold',
  padding: '0.85rem 1.4rem',
};

const MyArticles = () => {
  const [articles, setArticles] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const response = await articleService.getAll();
      setArticles(Array.isArray(response.data) ? response.data : []);
      setError('');
    } catch {
      setError('Impossible de se connecter au serveur NestJS sur http://localhost:3000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const addArticle = async (event) => {
    event.preventDefault();
    setError('');

    if (title.trim().length < 3) {
      setError('Le titre doit faire au moins 3 caracteres.');
      return;
    }

    if (content.trim().length < 10) {
      setError('Le contenu est trop court (minimum 10 caracteres).');
      return;
    }

    try {
      await articleService.create({
        title: title.trim(),
        description: content.trim(),
      });
      setTitle('');
      setContent('');
      await fetchArticles();
    } catch {
      setError("Erreur lors de la creation de l'article sur le serveur.");
    }
  };

  const deleteArticle = async (id) => {
    if (!window.confirm('Supprimer cet article definitivement ?')) {
      return;
    }

    try {
      await articleService.delete(id);
      await fetchArticles();
    } catch {
      setError('Erreur lors de la suppression.');
    }
  };

  const clearAll = async () => {
    if (!window.confirm('Voulez-vous vraiment vider tout le serveur ?')) {
      return;
    }

    try {
      await articleService.deleteAll();
      setArticles([]);
      setError('');
    } catch {
      setError('Erreur lors du nettoyage.');
    }
  };

  return (
    <div style={pageStyle}>
      <section style={sectionStyle}>
        <h1 style={{ marginTop: 0, fontSize: '2.25rem', color: '#111827' }}>Mes articles</h1>
        <p style={{ color: '#52525b', marginBottom: 0 }}>
          Creez un article et retrouvez la liste synchronisee avec votre API NestJS.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={{ marginTop: 0 }}>Nouvel article</h2>
        <form onSubmit={addArticle} style={{ display: 'grid', gap: '1rem' }}>
          <input
            type="text"
            placeholder="Titre de l'article"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            style={inputStyle}
          />
          <textarea
            placeholder="Contenu ou description"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={6}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="submit"
              style={{ ...buttonStyle, backgroundColor: '#2563eb', color: '#ffffff' }}
            >
              Ajouter
            </button>
            <button
              type="button"
              onClick={clearAll}
              style={{ ...buttonStyle, backgroundColor: '#e5e7eb', color: '#111827' }}
            >
              Vider le serveur
            </button>
          </div>
        </form>
        {error && (
          <p style={{ color: '#dc2626', marginBottom: 0, marginTop: '1rem' }}>{error}</p>
        )}
      </section>

      <section style={sectionStyle}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <h2 style={{ margin: 0 }}>Liste des articles</h2>
          <button
            type="button"
            onClick={fetchArticles}
            style={{ ...buttonStyle, backgroundColor: '#111827', color: '#ffffff' }}
          >
            Rafraichir
          </button>
        </div>

        {loading ? (
          <p style={{ color: '#52525b', marginBottom: 0 }}>Chargement...</p>
        ) : articles.length === 0 ? (
          <p style={{ color: '#52525b', marginBottom: 0 }}>
            Aucun article pour le moment.
          </p>
        ) : (
          <div style={{ display: 'grid', gap: '1rem', marginTop: '1.25rem' }}>
            {articles.map((article) => (
              <article
                key={article.id}
                style={{
                  border: '1px solid #e4e4e7',
                  borderRadius: '16px',
                  padding: '1rem 1.25rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <h3 style={{ marginTop: 0, marginBottom: '0.5rem' }}>{article.title}</h3>
                    <p style={{ margin: 0, color: '#52525b' }}>
                      {article.description || 'Pas de description disponible.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteArticle(article.id)}
                    style={{ ...buttonStyle, backgroundColor: '#fee2e2', color: '#b91c1c' }}
                  >
                    Supprimer
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default MyArticles;