"use client"
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession, signIn, signOut } from "next-auth/react"
import { fetchuser, updateProfile } from '@/actions/useractions'
import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from 'react-toastify'

const Dashboard = () => {
    const { data: session, update, status } = useSession()
    const router = useRouter()
    const [form, setform] = useState({})

    useEffect(() => {
        if (status === "loading") return;
        if (!session) {
            router.push("/login");
            return;
        }
        getData();
    }, [session, status]);

    const getData = async () => {
        let u = await fetchuser(session.user.name)
        setform(u)
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        let a = await updateProfile(e, session.user.name)
        toast('🦄 Profile updated successfully!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />

            <div className='container mx-auto py-5 px-4'>
                <h1 className='text-center text-2xl md:text-3xl font-bold my-5'>Welcome To Dashboard</h1>

                <form action={handleSubmit} className="max-w-2xl mx-auto w-full">

                    <div className='my-2'>
                        <label htmlFor="name" className='text-white block mb-2 text-sm font-medium'>Name</label>
                        <input value={form.name ? form.name : ""} onChange={handleChange} type="text" id="name" name="name" className='text-white block w-full p-2 border border-gray-600 rounded-lg bg-gray-700 text-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-500 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500' />
                    </div>

                    <div className='my-2'>
                        <label htmlFor="email" className='text-white block mb-2 text-sm font-medium'>Email</label>
                        <input value={form.email ? form.email : ""} onChange={handleChange} type="email" id="email" name="email" className='text-white block w-full p-2 border border-gray-600 rounded-lg bg-gray-700 text-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-500 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500' />
                    </div>

                    <div className='my-2'>
                        <label htmlFor="username" className='text-white block mb-2 text-sm font-medium'>Username</label>
                        <input value={form.username ? form.username : ""} onChange={handleChange} type="text" id="username" name="username" className='text-white block w-full p-2 border border-gray-600 rounded-lg bg-gray-700 text-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-500 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500' />
                    </div>

                    <div className='my-2'>
                        <label htmlFor="profilepic" className='text-white block mb-2 text-sm font-medium'>Profile Picture</label>
                        <input value={form.profilepic ? form.profilepic : ""} onChange={handleChange} type="text" id="profilepic" name="profilepic" className='text-white block w-full p-2 border border-gray-600 rounded-lg bg-gray-700 text-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-500 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500' />
                    </div>

                    <div className='my-2'>
                        <label htmlFor="coverpic" className='text-white block mb-2 text-sm font-medium'>Cover Picture</label>
                        <input value={form.coverpic ? form.coverpic : ""} onChange={handleChange} type="text" id="coverpic" name="coverpic" className='text-white block w-full p-2 border border-gray-600 rounded-lg bg-gray-700 text-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-500 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500' />
                    </div>

                    <div className='my-2'>
                        <label htmlFor="razorpayid" className='text-white block mb-2 text-sm font-medium'>Razorpay ID</label>
                        <input value={form.razorpayid ? form.razorpayid : ""} onChange={handleChange} type="text" id="razorpayid" name="razorpayid" className='text-white block w-full p-2 border border-gray-600 rounded-lg bg-gray-700 text-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-500 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500' />
                    </div>

                    <div className='my-2'>
                        <label htmlFor="razorpaysecret" className='text-white block mb-2 text-sm font-medium'>Razorpay Secret</label>
                        <input value={form.razorpaysecret ? form.razorpaysecret : ""} onChange={handleChange} type="text" id="razorpaysecret" name="razorpaysecret" className='text-white block w-full p-2 border border-gray-600 rounded-lg bg-gray-700 text-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-500 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500' />
                    </div>

                    <div className='my-2'>
                        <button type="submit" className="w-full rounded-lg text-white bg-gradient-to-br from-purple-900 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium text-sm px-4 py-2.5 text-center leading-5 mt-7">
                            Save
                        </button>
                    </div>

                </form>
            </div>
        </>
    )
}

export default Dashboard