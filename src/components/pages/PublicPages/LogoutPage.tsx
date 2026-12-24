

import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const LogoutPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // End the backend session (PHP session + JWT cookie) as well
        fetch(`${import.meta.env.VITE_BASE_URL}/api/logout.php`, {
            method: 'POST',
            credentials: 'include',
        }).catch((err) => console.error('Logout request failed:', err));

        localStorage.removeItem('user');
        localStorage.removeItem('token');

        const params = new URLSearchParams(location.search);
        const redirectTo = params.get('redirect') || '/';

        navigate(redirectTo);
    }, [navigate, location]);

    return null;
};

export default LogoutPage;
