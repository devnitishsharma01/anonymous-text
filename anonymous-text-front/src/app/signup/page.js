'use client'
import React, {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {isAuthenticated} from "@/middleware/auth";
import {postApi} from "@/utils/common";
import {SIGNUP} from "@/utils/api";
import * as lockr from "lockr";
import {IS_LOGGED_IN, TOKEN, USER_DATA} from "@/utils/dataKey";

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
            router.push('/shared')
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
    return (
        <div className=" flex justify-center items-center py-1 ">
            <div className="max-w grid grid-cols-2 gap-8 items-center bg-[#fde047]-200">
                <div>
                    <img src={"./logo.png"}/>
                </div>
                <div className={"p-8 bg-gray-100 ite"}>

                    <h1 className="text-3xl font-bold  mb-4">Signup</h1>
                    <p className="text-gray-700 mb-4">
                        Create your anonymous account using a username and a link to send and receive messages securely.
                    </p>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block font-medium mb-1">Username:</label>
                            <input type="text" id="name"
                                   value={formData.name} onChange={handleChange}
                                   name="name" required
                                   className="w-full  py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"/>
                        </div>

                        <button type="submit"
                                className="bg-[#4f46e6] hover:bg-[#4f46e6] text-white font-bold py-2 px-4 rounded-r flex items-center">Create
                            Link
                        </button>
                        <p className="text-sm text-gray-600">Already have an account? <a href="/login"
                                                                                         className="text-blue-500 hover:underline">Login
                            here</a></p>
                    </form>
                </div>
            </div>


        </div>
    )
}

export default Signup;
