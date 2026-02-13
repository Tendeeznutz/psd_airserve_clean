import {Link, useLocation, useNavigate} from 'react-router-dom';

function Navbar() {
    const location = useLocation();
    const hideOnRoutesCust = [
        '/customer/home',
        '/customer/scheduleAppointment',
        '/customer/profile',
        '/customer/appointmentDetail',
        '/customer/ReportIssues',
        '/customer/mailbox',
    ];
    const hideOnRoutesTech = [
        '/technician/home',
        '/technician/profile',
        '/technician/appointmentDetail',
        '/technician/mailbox',
    ];
    const navigate = useNavigate();

    if (localStorage.getItem('customers_id')) {
        if (!hideOnRoutesCust.includes(location.pathname)) return null;
    } else if (localStorage.getItem('technicians_phone')) {
        if (!hideOnRoutesTech.includes(location.pathname)) return null;
    } else {
        return null;
    }

    const logout = () => {
        try {
            if (localStorage.getItem('customers_id')) {
                localStorage.removeItem('customers_id');
                localStorage.removeItem('customers_name');
            } else if (localStorage.getItem('technicians_phone')) {
                localStorage.removeItem('technicians_phone');
                localStorage.removeItem('technicians_id');
                localStorage.removeItem('technicians_name');
            }
            navigate('/login');
        } catch (err) {
            console.error(err.message);
        }
    };

    return (
        <header className="header">
            {localStorage.getItem('customers_id') ? (
                <nav className="bg-gray-800 text-white p-4 mb-4 rounded">
                    <ul className="flex space-x-8 justify-center">
                        <li><Link to="/customer/home" className="hover:text-blue-300">Home</Link></li>
                        <li><Link to="/customer/scheduleAppointment" className="hover:text-blue-300">Add Appointment</Link></li>
                        <li><Link to="/customer/profile" className="hover:text-blue-300">Profile</Link></li>
                        <li><button onClick={logout} className="hover:text-blue-300">Logout</button></li>
                    </ul>
                </nav>
            ) : (
                <nav className="bg-gray-800 text-white p-4 mb-4 rounded">
                    <ul className="flex space-x-8 justify-center">
                        <li><Link to="/technician/home" className="hover:text-blue-300">Home</Link></li>
                        <li><Link to="/technician/profile" className="hover:text-blue-300">Profile</Link></li>
                        <li><button onClick={logout} className="hover:text-blue-300">Logout</button></li>
                    </ul>
                </nav>
            )}
        </header>
    );
}

export default Navbar;
