import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ScanHistory from './ScanHistory';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([])
  const [userId, setUserId] = useState(0)
  const [userEmail, setUserEmail] = useState('')
  const [userPassword, setUserPassword] = useState('')
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:3000"

  //clear id from local storage on component mount to ensure fresh login session
//     useEffect(() => {
//     localStorage.clear()
// }, [])

    //fetch users from database from Signupto compare with login credentials
   const fetchLogin = async () => {  
    const response = await fetch(`${API_URL}/signup`) 

    if(!response.ok){
        throw new Error(`HTTP SERVER ERROR, ${response.status}`)
    }

    const responseData = await response.json()

    setUsers(responseData.data)
  
  }

  
  useEffect(() => {
    fetchLogin()
  }, [])



  useEffect(() => {
  users.map(user => {
    setUserEmail(user.email)
    setUserPassword(user.password)

    // if(user.email === email){
    //  localStorage.setItem('id', user._id)
    // }
  })
    }, [users])


    
  const validateForm = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    // if(userEmail !== email || userPassword !== password){
    //     newErrors.credentials = 'Invalid email or password'
    // }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submit triggered");
    console.log("validateForm result:", validateForm())

    if (!validateForm()) return;
      setLoading(true);

      try{
        const response = await fetch(`${API_URL}/login`, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({ email, password })
        });

        const responseData = await response.json();
        console.log("Login response from server: ", responseData)
         

    if (!response.ok) {
      setErrors({ credentials: responseData.message || 'Invalid email or password' });
      return;
    }

        console.log("Token saved:", responseData.token)
        localStorage.setItem('token', responseData.token);
        localStorage.setItem('id', responseData.id);
        window.location.href = '/analyze'

        //return responseData

        //alert(`Login attempt with ${email}`);
        // setLoading(false);
        // setEmail('');
        // setPassword('');
      }catch(error){
        console.error("Login error: ", error)
      } finally{
        setLoading(false);
      }
  };

    console.log(users.includes(email))
    console.log(users)
    console.log(email, password)
    
    console.log("Form Data:", email, password);
    console.log("User Credentials:", userEmail, userPassword);
    console.log(email === userEmail && password === userPassword)


  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-emerald-50 px-4">
      
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-semibold text-emerald-950">Chakula Check</h1>
          <p className="mt-2 text-sm text-slate-600">Analyze the organic quality of your food</p>
        </div>

        {/* Login Card */}
        <div className="rounded-[32px] border border-slate-300/30 bg-white p-8 shadow-[0_18px_35px_rgba(6,27,14,0.08)]">
          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Welcome Back
          </span>

          <h2 className="mt-6 text-2xl font-semibold text-slate-950">Sign in to your account</h2>
          <p className="mt-2 text-sm text-slate-600">Enter your credentials to access your food analysis dashboard.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-950">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`mt-2 w-full rounded-[20px] border px-4 py-3 text-sm outline-none transition ${
                  errors.email
                    ? 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                    : 'border-slate-300/50 bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100'
                }`}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-slate-950">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`mt-2 w-full rounded-[20px] border px-4 py-3 text-sm outline-none transition ${
                  errors.password
                    ? 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                    : 'border-slate-300/50 bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100'
                }`}
              />
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-emerald-950" />
                <span className="text-sm text-slate-600">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            {email === userEmail && password === userPassword ? 
            //<Link to="/analyze">
             <button
              type="submit"
              disabled={loading}
              className="mt-8 w-full rounded-full bg-emerald-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
           // </Link>
            : 
             <button
              type="submit"
              disabled={loading}
              className="mt-8 w-full rounded-full bg-emerald-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
        } 
           {errors.credentials && <p className="mt-4 text-center text-sm text-red-600">{errors.credentials}</p>}
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 border-t border-slate-200"></div>
            <span className="text-xs text-slate-500">or</span>
            <div className="flex-1 border-t border-slate-200"></div>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-slate-600">
            Don't have an account?{' '}
            <Link to="/" className="font-semibold text-emerald-700 hover:text-emerald-800">
              Create one here
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-500">
          By signing in, you agree to our{' '}
          <Link to="/terms" className="text-emerald-700 hover:text-emerald-800">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link to="/privacy" className="text-emerald-700 hover:text-emerald-800">
            Privacy Policy
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
