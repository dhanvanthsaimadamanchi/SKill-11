import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Link to="/local">Local Users</Link> <br/>
      <Link to="/users">Users API</Link> <br/>
      <Link to="/posts">Fake Products</Link>
    </div>
  );
}

export default Dashboard;