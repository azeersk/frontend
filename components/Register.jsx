import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Mail, UserRoundPen, Building, Lock } from 'lucide-react';
import axios from 'axios';


function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/register', { username, password });
      setMessage(response.data);
      setTimeout(() => navigate('/'), 2000); 
    } catch (error) {
      setMessage('Registration failed: ' + error.response.data);
    }
  };

    return (
        <>
            <div>
                <Link to='/' className='flex items-center cursor-pointer space-x-5 text-gray-400 mt-10 mx-[35%] hover:text-black'>
                    <ArrowLeft />
                    Back to Home
                </Link>
            </div>
            <div className="max-w-md my-10 mx-auto p-6 bg-white border-2 border-gray-200 rounded-lg shadow-md">
                <div className="flex justify-center">
                    <div className="w-40 h-40 flex items-center justify-center text-white font-bold">
                        <img src='src/images/logo2.png' alt=""/>
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-center mb-2">Create your account</h2>
                <p className="text-sm text-gray-600 text-center mb-6">
                    Join thousands of teams using <span className="font-semibold">TrackNow</span> to streamline their workflow.
                </p>

                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <div className='relative'>
                            <input type="text" placeholder="Enter your full name" className="w-full px-4 py-2 pl-10 border border-gray-500 rounded-md text-sm" />
                            <UserRoundPen className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none' />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <div className='relative'>
                            <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-4 py-2 pl-10 border border-gray-500 rounded-md text-sm" />
                            <Mail className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none' />
                        </div>                    
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Company</label>
                        <div className='relative'>
                            <input type="text" placeholder="Enter your company name" className="w-full px-4 py-2 pl-10 border border-gray-500 rounded-md text-sm" />
                            <Building className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none' />
                        </div>                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Your Role</label>
                        <select className="w-full px-4 py-2 border border-gray-500 rounded-md text-sm">
                            <option>Select your role</option>
                            <option>Developer</option>
                            <option>QA Engineer</option>
                            <option>DevOps</option>
                            <option>Manager</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <div className='relative'>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" className="w-full px-4 py-2 pl-10 border border-gray-500 rounded-md text-sm" required />
                            <Lock className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none' />
                        </div>                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Confirm Password</label>
                        <div className='relative'>
                            <input type="text" placeholder="Confirm your password" className="w-full px-4 py-2 pl-10 border border-gray-500 rounded-md text-sm" />
                            <Lock className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none' />
                        </div>                    </div>

                    <div className="flex items-start gap-2 text-sm">
                        <input type="checkbox" className="mt-1" />
                        <label>
                            I agree to the <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>.
                        </label>
                    </div>

                    <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">
                        Create Account
                    </button>
                    
                    <hr class="my-6 border-t-2 border-gray-300 mx-auto" />

                    <div className='flex justify-center'>
                        <p className='text-gray-500 text-sm'>Already have an account? 
                            <span>
                                <Link className='text-blue-500 font-semibold' to="/login" >Sign In</Link>
                            </span>
                        </p>
                    </div>
                </form>
                <p>{message}</p>
            </div>
        </>
    );
}

export default Register;
