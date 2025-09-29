import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Copyright, Bug, Users, ChartColumn, Zap, CircleCheckBig, Shield } from 'lucide-react';

const Navbar = () => {
    const navi = useNavigate();

    const getbtn = () => {
        return 'opacity-50 transition ease-in-out delay-100';
    }

    return (
        <div>
            <nav className='fixed  top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 flex flex-wrap items-center justify-between py-1'>
                <div className='flex items-center'>
                    <img src='src/images/logo2.png' alt="" className='h-18 mt-2 ml-5' />
                    <div className='flex flex-col items-center leading-none space-y-1'>
                        <h1 className='text-2xl font-logo m-0 p-0  font-semibold'>Track Now</h1>
                        <p className='text-sm italic m-0 p-0 -mt-1'>Track Fast, Resolve Faster</p>
                    </div>
                </div>
                <div>
                    <div className='flex items-center space-x-10 mr-30'>
                        <button onClick={() => navi('/login')} className='cursor-pointer font-semibold h-10 px-5 py-1 rounded-xl hover:bg-gray-300
                        active:scale-95 transition-all duration-100 ease-in-out
                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                            '>
                                Sign In</button>
                        <button className='cursor-pointer bg-gradient-to-b from-blue-500 to-blue-700 h-10 py-1 px-5 text-white rounded-xl shadow-2xl shadow-black
                            active:scale-95 transition-all duration-100 ease-in-out
                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                            ' onClick={() => navi('/register')}>
                                Get Started
                        </button>
                    </div>
                </div>
            </nav>
            <section className='relative z-10 pt-30 flex justify-center py-10 bg-blue-50'>
                <div className='items-center'>
                    <div className='text-center'>
                        <h1 className='text-6xl pt-20 text-black font-bold'>Streamline Your Team's</h1>
                        <h1 className='text-6xl text-blue-700 font-bold'>Ticket Management</h1>
                        <p className='pt-8 px-[23%] text-xl text-gray-600'>
                            Empower your QA team to report bugs efficiently while giving developers and DevOps the tools they need to resolve issues faster than ever.
                        </p>
                        <div className='flex justify-center items-center space-x-10 my-10'>
                            <button onClick={() => navi('/register')} className='flex items-center gap-3 cursor-pointer bg-gradient-to-b from-blue-500 to-blue-700 h-10 py-1 px-5 text-white rounded-xl shadow-2xl shadow-black
                                hover:gap-5
                                active:scale-95 transition-all duration-100 ease-in-out
                                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                                '>
                                    <span className='relative z-10'>Start Your Free Trail</span>
                                    <ArrowRight className='text-white' />
                                    
                            </button>
                            <button className='cursor-pointer bg-white border-2 border-gray-300 font-semibold h-10 px-5 py-1 rounded-xl hover:bg-gray-300
                                active:scale-95 transition-all duration-100 ease-in-out
                                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                                '>
                                    View Demo
                            </button>
                        </div>
                        <h1 className='text-4xl pt-40 text-black font-bold'>Everything Your Team Needs</h1>
                        <p className='pt-8 px-[23%] text-lg text-gray-600 pb-16'>
                            From bug tracking to team collaboration, we've got you covered with powerful features designed for modern development teams.
                        </p>
                    </div>
                    <div className="px-25 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6 rounded-lg">
                        <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
                            <div className='w-12 h-12 rounded-xl flex justify-center items-center bg-blue-200 mb-5'>
                                <Bug color="#0c6cb6" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Smart Bug Tracking</h3>
                            <p className="text-sm text-gray-600">
                                Comprehensive bug reporting with severity levels, attachments, and automated assignment to the right team members.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
                            <div className='w-12 h-12 rounded-xl flex justify-center items-center bg-green-200 mb-5'>
                                <Users color="#087d25" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Team Management</h3>
                            <p className="text-sm text-gray-600">
                                Organize your QA, development, and DevOps teams with role-based access and clear responsibility assignments.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
                            <div className='w-12 h-12 rounded-xl flex justify-center items-center bg-orange-200 mb-5'>
                                <ChartColumn color="#7d4c08" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Analytics & Reports</h3>
                            <p className="text-sm text-gray-600">
                                Track resolution times, team performance, and identify bottlenecks with comprehensive analytics dashboards.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
                            <div className='w-12 h-12 rounded-xl flex justify-center items-center bg-blue-200 mb-5'>
                                <Zap color="#0c39a1" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Kanban & List Views</h3>
                            <p className="text-sm text-gray-600">
                                Visualize your workflow with flexible Kanban boards or traditional list views to match your team’s preferences.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
                            <div className='w-12 h-12 rounded-xl flex justify-center items-center bg-green-200 mb-5'>
                                <CircleCheckBig color="#087d25" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Real-time Collaboration</h3>
                            <p className="text-sm text-gray-600">
                                Comment threads, file attachments, and activity timelines keep everyone in sync throughout the resolution process.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
                            <div className='w-12 h-12 rounded-xl flex justify-center items-center bg-red-200 mb-5'>
                                <Shield color="#771308" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Enterprise Security</h3>
                            <p className="text-sm text-gray-600">
                                Role-based permissions, audit logs, and enterprise-grade security to keep your sensitive data protected.
                            </p>
                        </div>
                    </div>
                    <div className="mt-36 mb-16 mx-20 bg-gradient-to-r from-blue-500 to-blue-300 text-white py-12 px-48 md:px-16 rounded-xl shadow-lg">
                        <div className="max-w-2xl mx-auto text-center space-y-4">
                            <h2 className="text-3xl md:text-4xl font-bold">Ready to Transform Your Workflow?</h2>
                            <p className="text-lg">
                                Join thousands of teams already using <span className="font-semibold">TrackNow</span> to streamline their bug tracking and improve collaboration.
                            </p>
                            <button className="group inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-full hover:bg-blue-100 transition">
                                <span>Start Your Free Trial</span>
                                <ArrowRight
                                    className="transform transition-transform group-hover:translate-x-1"
                                    size={20}
                                />
                            </button>
                        </div>
                    </div>
                    
                </div>
            </section>
            <footer className='border-t bg-gray-100 border-gray-300 flex items-center justify-between py-5'>
                <div className='flex ml-5 items-center'>
                    <img src="src/images/logo2.png" alt="" className='h-10 mt-2 ml-5' />
                    <div className='flex flex-col items-center leading-none space-y-1'>
                        <h1 className='text-lg font-logo m-0 p-0  font-semibold'>Track Now</h1>
                        <p className='text-[10px] italic m-0 p-0 -mt-1'>Track Fast, Resolve Faster</p>
                    </div>
                </div>
                <div className='flex space-x-0.5'>
                    <span><Copyright /></span> 
                    <p className='text-md pr-10 text-gray-500'>TrackNow. Built for modern development teams.</p>
                </div>
            </footer>
        </div>
    );
}

export default Navbar;
