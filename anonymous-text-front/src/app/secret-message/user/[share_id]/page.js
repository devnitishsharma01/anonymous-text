'use client'
import React, {useState} from 'react';
import {RiSendPlane2Line} from 'react-icons/ri';
import {postApi} from "@/utils/common";
import {MESSAGE} from "@/utils/api";

const MessageForm = ({params}) => {
    const {share_id} = params;

    const [inputValue, setInputValue] = useState('');

    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        let reqData = {
            user_id: share_id,
            message: inputValue,
        }
        try {
            const response = await postApi(MESSAGE, reqData);
            alert('Message send successfully!');
        } catch (error) {
            alert(error.message);
        }

        setInputValue('');
    };

    return (<>
            <div className="max-w-md mx-auto mt-8">
                <form onSubmit={handleSubmit} className="bg-yellow-500 shadow-md rounded px-8 pt-6 pb-8 mb-4">
                    <p className="text-center text-base lg:text-xl font-semibold" id="custom_page_ins"
                       style={{color: '#5D0992'}}>
                        Message <span className="text-black">Nitish sharma</span> Secretly 😉 <span
                        className="text-black">Nitish sharma</span> will never know who messaged them.😅… It is Fun Try
                        it.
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
                        <button type="submit"
                                className="bg-[#4f46e6] hover:bg-[#4f46e6] text-white font-bold py-2 px-4 rounded-r flex items-center">
                            <RiSendPlane2Line className="mr-2"/>
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default MessageForm;
