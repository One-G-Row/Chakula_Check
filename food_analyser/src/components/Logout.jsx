const Logout = ({ setIsAuthenticated }) => {
  const handleLogout = () => {
    // Clear user session (e.g., remove token from localStorage)
    localStorage.removeItem('token'); // Clear token
    localStorage.removeItem('id'); // Clear user ID

    setIsAuthenticated(false); // Update authentication state
    // Redirect to login page or update authentication state
    window.location.href = '/login';
  };

  return (
    <button onClick={handleLogout} className="ml-75 lg:ml-140 lg:mt-[-2rem] rounded-xl bg-emerald-950 px-8 py-4 text-sm font-semibold text-white transition hover:bg-emerald-900">
      Logout
    </button>
  );
};

export default Logout;