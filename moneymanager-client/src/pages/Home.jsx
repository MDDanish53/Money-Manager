import Dashboard from "../components/Dashboard";
import { useUser } from "../hooks/useUser";

const Home = () => {
  useUser();
  return (
    <div>
      <Dashboard activeMenu="Dashboard">
        This is home component
      </Dashboard>
    </div>
  )
}

export default Home;