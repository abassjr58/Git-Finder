
import React, { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchUser = async (e) => {
    e.preventDefault();

    if (!username.trim()) return;

    setLoading(true);
    setError("");
    setUser(null);
    setRepos([]);

    try {
      const response = await fetch(
        `https://api.github.com/users/${username.trim()}`
      );

      if (!response.ok) {
        throw new Error("Developer not found!");
      }

      const userData = await response.json();
      setUser(userData);

      const repoResponse = await fetch(
        `https://api.github.com/users/${username.trim()}/repos?sort=updated&per_page=100`
      );

      if (!repoResponse.ok) {
        throw new Error("Unable to load repositories.");
      }

      const repoData = await repoResponse.json();
      setRepos(repoData);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const languages = {};

  repos.forEach((repo) => {
    if (repo.language) {
      languages[repo.language] =
        (languages[repo.language] || 0) + 1;
    }
  });

  return (
    <div className="app">

      <nav className="navbar">
        <h2>⌘ GitHub Explorer</h2>
        <span>Developer Search</span>
      </nav>

      <section className="hero">
        <h1>Discover GitHub Developers</h1>

        <p>
          Find developers, explore their projects
          and discover their coding skills.
        </p>

        <form onSubmit={searchUser} className="search-box">
          <input
            type="text"
            placeholder="Enter GitHub username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <button type="submit">
            Search
          </button>
        </form>
      </section>

      {loading && <h3 className="message">Searching...</h3>}

      {error && <h3 className="error">{error}</h3>}

      {user && (
        <main className="results">

          <div className="profile">

            <img
              src={user.avatar_url}
              alt={user.login}
            />

            <div className="profile-info">
              <h2>{user.name || user.login}</h2>

              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
              >
                @{user.login}
              </a>

              <p>{user.bio || "No bio available."}</p>

              <p>📍 {user.location || "Location unavailable"}</p>

              <a
                className="github-link"
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
              >
                View GitHub Profile ↗
              </a>
            </div>

          </div>

          <div className="stats">

            <div className="stat-card">
              <h2>{user.public_repos}</h2>
              <p>Repositories</p>
            </div>

            <div className="stat-card">
              <h2>{user.followers}</h2>
              <p>Followers</p>
            </div>

            <div className="stat-card">
              <h2>{user.following}</h2>
              <p>Following</p>
            </div>

          </div>

          <section className="languages">
            <h2>Programming Languages</h2>

            <div className="language-list">
              {Object.entries(languages).map(([name, count]) => (
                <span key={name}>
                  {name} ({count})
                </span>
              ))}

              {Object.keys(languages).length === 0 &&
                <p>No language information available.</p>
              }
            </div>
          </section>

          <section className="repositories">
            <h2>Public Repositories</h2>

            <div className="repo-grid">

              {repos.map((repo) => (
                <div className="repo-card" key={repo.id}>

                  <h3>{repo.name}</h3>

                  <p>
                    {repo.description || "No description available."}
                  </p>

                  <div className="repo-details">
                    <span>
                      ● {repo.language || "Not specified"}
                    </span>

                    <span>⭐ {repo.stargazers_count}</span>
                  </div>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Repository ↗
                  </a>

                </div>
              ))}

            </div>
          </section>

        </main>
      )}

      <footer>
        <p>GitHub Explorer © 2026 | Built with React</p>
       <p> Built by Abass Abdulateef</p>
      </footer>

    </div>
  );
}

export default App;
