import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const RoleGuard = ({ roles, children }) => {
  const { user } = useContext(AuthContext);

  if (!user || !roles.includes(user.role)) {
    return null;
  }

  return children;
};

export default RoleGuard;