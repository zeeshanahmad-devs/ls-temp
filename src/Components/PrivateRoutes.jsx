import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../Hooks/useAuth";

const PrivateRoutes = (props) => {
  // let auth = { 'token': props.role }
  // auth.token === 'saqib.tariq@gmail.com' ? <Outlet /> : <Navigate to='/login' state={{ from: location }} replace />

  let { auth } = useAuth();
  const location = useLocation();

  return props.token ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};

export default PrivateRoutes;
