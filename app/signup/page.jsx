'use client'
import  Link  from 'next/link'
import { useState } from 'react';
//import { toast } from 'react-toastify'
export default function Signup() {
    const [credentials, setCredentials] = useState({ username: '', email: '', password: '', confirmPassword: '' });
    const handleSubmit = async (e) => {
        e.preventDefault();

    };

    return (
        <section className=' h-screen sm:h-[calc(100vh-8rem)] rounded-xl shadow-md shadow-gray-300  flex items-center justify-center flex-col place-content-center flex-wrap'>
            <form className="bg-white  text-gray-500 max-w-[350px]   mx-auto md:p-6 p-4 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10">
                <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">Create Account </h2>
                <input id="username" value={credentials.username} onChange={(e) => { setCredentials({ ...credentials, username: e.target.value }) }} className="w-full border my-3 border-gray-500/30 outline-none rounded-full py-2.5 px-4" type="text" placeholder="Username" required />
                <input id="email" value={credentials.email} onChange={(e) => { setCredentials({ ...credentials, email: e.target.value }) }} className="w-full border my-3 border-gray-500/30 outline-none rounded-full py-2.5 px-4" type="email" placeholder="Email" required />
                <input id="password" value={credentials.password} onChange={(e) => { setCredentials({ ...credentials, password: e.target.value }) }} className="w-full border my-2 border-gray-500/30 outline-none rounded-full py-2.5 px-4" type="password" placeholder="Password" required />
                <input id="confirmPassword" value={credentials.confirmPassword} onChange={(e) => { setCredentials({ ...credentials, confirmPassword: e.target.value }) }} className="w-full border my-2 border-gray-500/30 outline-none rounded-full py-2.5 px-4" type="password" placeholder="Repeat Password" required />

                <button type="submit" onClick={handleSubmit} className="w-full my-3 cursor-pointer bg-indigo-500 hover:bg-indigo-700/90 active:scale-95 transition py-2.5 rounded-full text-white">Log in</button>
                <p className="text-center mt-4">Have an account? <Link href="/login" className="text-blue-500 ">Login Now</Link></p>
            </form>
        </section>
    );
};