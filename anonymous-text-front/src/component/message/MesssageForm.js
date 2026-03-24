import React, {useEffect, useState} from 'react';
import { RiSendPlane2Line } from 'react-icons/ri';
import {useParams} from "react-router-dom";
import {postApi} from "../../utility/common";
import {MESSAGE, SIGNUP} from "../../utility/api";
import * as lockr from "lockr";
import {TOKEN, USER_DATA} from "../../utility/dataKey";

const MessageForm = () => {
    const {share_id} = useParams();

    // State to hold the input field value
    const [inputValue, setInputValue] = useState('');

    // Function to handle input change
    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };

    // Function to handle form submission
    const handleSubmit = async (event) => {
        event.preventDefault();
        let reqData={
            user_id:share_id,
            message:inputValue,
        }
        try {
            const response = await postApi(MESSAGE,reqData);

            // Handle successful registration
            alert('Message send successfully!');
        } catch (error) {
            // Handle registration error
            alert(error.message);
        }

        // Handle form submission logic here, e.g., sending data to backend
        console.log('Form submitted with value:',share_id, inputValue);
        // Clear input field after submission
        setInputValue('');
    };

    return (
        <div className="max-w-md mx-auto mt-8">
            <form onSubmit={handleSubmit} className="bg-yellow-500 shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <p className="text-center text-base lg:text-xl font-semibold" id="custom_page_ins" style={{ color: '#5D0992' }}>
                    Message <span className="text-black">Nitish sharma</span> Secretly 😉 <span className="text-black">Nitish sharma</span> will never know who messaged them.😅… It is Fun Try it.
                </p>
                <div className="mb-4 mt-4">
                    <textarea
                        type="text-area"
                        rows={4}
                        value={inputValue}
                        onChange={handleInputChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Write your secret message here"
                    />
                </div>
                <div className="flex items-center justify-between">
                    <button type="submit" className="bg-[#4f46e6] hover:bg-[#4f46e6] text-white font-bold py-2 px-4 rounded-r flex items-center">
                        <RiSendPlane2Line className="mr-2" />
                        Send
                    </button>
                </div>
            </form>
        </div>
    );
};

export default MessageForm;
