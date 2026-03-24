'use client'
import {postApi} from "@/utils/common";
import {USER_LOGIN} from "@/utils/api";
import * as lockr from "lockr";
import {IS_LOGGED_IN, TOKEN, USER_DATA} from "@/utils/dataKey";
import {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {isAuthenticated} from "@/middleware/auth";

const Login = () => {
    const router = useRouter();
    useEffect(() => {
        if (isAuthenticated()) {
            router.push('/');
        }
    }, []);

    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });

    const handleSubmit = async (event) => {
        event.preventDefault();
        let reqData={
            ...formData
        }
        try {
            const response = await postApi(USER_LOGIN,reqData);
            lockr.set(TOKEN,response?.token)
            lockr.set(USER_DATA,response?.user)
            lockr.set(IS_LOGGED_IN, true)
            // history.push('/secret-message')
            // Handle successful registration
            alert('User logged in successfully!');
        }catch (e) {

        }

        setFormData({
            username: '',
            password: ''
        });
    };

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };
    return (<>
            <div className="max-w-md mx-auto mt-8">
                <div className="bg-yellow-500 p-8 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold mb-4">Login</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="username" className="block font-medium mb-1">Username:</label>
                            <input value={formData.username} onChange={handleChange} type="text" id="username"
                                   name="username" required
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"/>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="block font-medium mb-1">PIN:</label>
                            <input value={formData.password} onChange={handleChange} type="password" id="password" name="password"
                                   required
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"/>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">Don't have an account? <a href="/signup"
                                                                                       className="text-blue-500 hover:underline">Create
                            a new Anonymous Message account</a></p>
                        <button type="submit"
                                className="bg-[#4f46e6] hover:bg-[#4f46e6] text-white font-bold py-2 px-4 rounded-r flex items-center">Login
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Login;
