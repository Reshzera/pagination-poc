import { useEffect, useState } from "react";
import { fetchPosts, type Post } from "./api";
import Pagination from "./components/Pagination";
import PostList from "./components/PostList";
import "./App.css";

const PAGE_SIZE = 8;

function App() {
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState<Post[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetchPosts(page, PAGE_SIZE);

      setPosts(response.items);
      setTotal(response.total);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setError("Nao foi possivel carregar os dados.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [page]);

  return (
    <main className="app">
      <header className="app__header">
        <h1>Paginacao</h1>
        <p>POC simples consumindo JSONPlaceholder.</p>
      </header>

      <section className="panel">
        <div className="panel__header">
          <div>
            <h2>Posts</h2>
            <p>
              Pagina {page} de {totalPages}
            </p>
          </div>
          <span className="panel__meta">{total} itens</span>
        </div>

        {!loading && !error && <PostList posts={posts} />}

        <Pagination
          currentPage={page}
          totalPages={totalPages}
          loading={loading}
          onPageChange={setPage}
        />
      </section>
    </main>
  );
}

export default App;
