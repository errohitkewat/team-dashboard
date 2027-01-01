
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return <div className="grid min-h-dvh place-items-center px-5 py-8">
        <Outlet />
    </div>
}

export default AuthLayout