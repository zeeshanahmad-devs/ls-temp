import { Navigate, Outlet, useLocation } from 'react-router-dom';

const PrivateRoutes = (props) => {

  let auth = { 'token': props.role }
  const location = useLocation();

  return (
    auth.token === 'saqib.tariq@gmail.com' ? <Outlet /> : <Navigate to='/login' state={{ from: location }} replace />
  )
}

export default PrivateRoutes;