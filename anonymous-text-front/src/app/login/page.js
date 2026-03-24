'use client'
import React, {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {isAuthenticated} from "@/middleware/auth";
import {postApi} from "@/utils/common";
import {USER_LOGIN} from "@/utils/api";
import * as lockr from "lockr";
import {IS_LOGGED_IN, TOKEN, USER_DATA} from "@/utils/dataKey";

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
       console.log("handleSubmit---",event)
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

    return (
        <div className=" flex justify-center items-center py-1 ">
            <div className="max-w grid grid-cols-2 gap-8 items-center bg-[#fde047]-200">
                <div>
                    <img src={"./logo.png"}/>
                </div>
                <div className={"p-8 bg-gray-100"}>

                    <h1 className="text-3xl font-bold  mb-4">Login</h1>
                    <p className="text-gray-700 mb-4">
                        Access your anonymous account using your username and PIN to send and receive messages securely.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="username" className="block font-medium mb-1">Username:</label>
                            <input type="text" id="username"
                                   value={formData.username} onChange={handleChange}
                                   name="username" required
                                   className="w-full  py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"/>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="block font-medium mb-1">PIN:</label>
                            <input type="password" id="password"
                                   name="password"
                                   value={formData.password} onChange={handleChange}
                                   required
                                   className="w-full py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"/>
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

        </div>
    )

}
export default Login;