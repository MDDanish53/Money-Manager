import Dashboard from "../components/Dashboard"
import { useUser } from "../hooks/useUser";

const Filter = () => {
  useUser();
  return (
    <Dashboard activeMenu="Filter">This is filter component</Dashboard>
  )
}

export default Filter;