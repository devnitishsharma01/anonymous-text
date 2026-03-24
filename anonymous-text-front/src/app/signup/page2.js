'use client'
import React, {useEffect, useState} from 'react';
import {postApi} from "@/utils/common";
import {SIGNUP} from "@/utils/api";
import {IS_LOGGED_IN, TOKEN, USER_DATA} from "@/utils/dataKey";
import * as lockr from 'lockr';
import {useRouter} from "next/navigation";
import {isAuthenticated} from "@/middleware/auth";


const Signup = () => {
    const router = useRouter();
    useEffect(() => {
        if (isAuthenticated()) {
            router.push('/');
        }
    }, []);


    const [formData, setFormData] = useState({
        name: '',
    });

    const handleSubmit = async (event) => {
        event.preventDefault();
        let reqData={
            ...formData
        }
        try {
            const response = await postApi(SIGNUP,reqData);
            lockr.set(TOKEN,response?.token)
            lockr.set(USER_DATA,response?.user)
            lockr.set(IS_LOGGED_IN, true)
            // history.push('/shared')
            alert('User signed up successfully!');
        } catch (error) {
            alert(error.message);
        }

        setFormData({
            name: '',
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
                    <h2 className="text-2xl font-bold mb-4">Signup</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block font-medium mb-1">Username:</label>
                            <input value={formData.name} onChange={handleChange} type="text" id="name"
                                   name="name" required
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"/>
                        </div>

                        <button type="submit"
                                className="bg-[#4f46e6] hover:bg-[#4f46e6] text-white font-bold py-2 px-4 rounded-r flex items-center">Create Link
                        </button>
                        <p className="text-sm text-gray-600">Already have an account? <a href="/login"
                                                                                         className="text-blue-500 hover:underline">Login
                            here</a></p>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Signup;
