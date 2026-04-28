import "./App.css";

function App() {
  // Boolean Props Example
  let isLoggedIn = false;
  let isAdmin = false;
  let hasError = false;

  // Data Array
  const data = [
    {
      userId: 1,
      id: 1,
      title:
        "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body:
        "quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas totam nostrum rerum est autem sunt rem eveniet architecto",
    },
    {
      userId: 1,
      id: 2,
      title: "qui est esse",
      body:
        "est rerum tempore vitae sequi sint nihil reprehenderit dolor beatae ea dolores neque fugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis",
    },
    {
      userId: 1,
      id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body:
        "et iusto sed quo iure voluptatem occaecati omnis eligendi aut ad voluptatem doloribus vel accusantium quis pariatur molestiae porro eius odio",
    },
    {
      userId: 1,
      id: 4,
      title: "eum et est occaecati",
      body:
        "ullam et saepe reiciendis voluptatem adipisci sit amet autem assumenda provident rerum culpa quis hic commodi nesciunt",
    },
    {
      userId: 1,
      id: 5,
      title: "nesciunt quas odio",
      body:
        "repudiandae veniam quaerat sunt sed alias aut fugiat sit autem sed est voluptatem omnis possimus esse",
    },
  ];

  // Conditional UI Logic
  const renderStatus = () => {
    if (hasError) {
      return <h2 className="error">Error State</h2>;
    }

    if (isLoggedIn && isAdmin) {
      return <h2 className="admin">Welcome Admin 👑</h2>;
    }

    if (isLoggedIn) {
      return <h2 className="welcome">Welcome 🙌</h2>;
    }

    return <h2 className="login">Please Login 🔐</h2>;
  };

  return (
    <div className="app">
      {/* UI States */}
      <div className="status-box">{renderStatus()}</div>

      {/* Rendering Array Data */}
      <h1>Posts Data</h1>

      <div className="card-container">
        {data.map((item) => (
          <div key={item.id} className="card">
            <h3>Post #{item.id}</h3>
            <h4>{item.title}</h4>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
