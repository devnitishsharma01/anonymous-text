import React, {useEffect, useState} from 'react';
import html2canvas from 'html2canvas';
import {getApi, postApi} from "../../utility/common";
import {MESSAGE, UPDATE_MESSAGE} from "../../utility/api"; // Import html2canvas library

const MessageList = () => {
    const [loading,setLoading]=useState(false);
    const [messageData,setMessageData]=useState([]);

    useEffect(()=>{
        getMessage().then(r => r)
    },[])
    const getMessage=async ()=>{
        try{
            const response = await getApi(MESSAGE);
            setMessageData(response?.result)
        }catch (e) {

        }
    }


    const deleteMessage = async (id) => {
        try{
            const endpoint = UPDATE_MESSAGE.replace(':ID', id);
            const response = await postApi(endpoint,{is_active:false});
            await getMessage()
            console.log("getMessage", response)
        }catch (e) {

        }

    };

    const snapMessage = (id) => {
        const messageDiv = document.getElementById(`message-${id}`);
        if (messageDiv) {
            const buttons = messageDiv.querySelectorAll('button');
            buttons.forEach(button => button.style.display = 'none'); // Hide buttons
            html2canvas(messageDiv).then(canvas => {
                buttons.forEach(button => button.style.display = 'block'); // Show buttons back
                const imgData = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.download = `message_${id}.png`;
                link.href = imgData;
                link.click();
            });
        }
    };

    return (
        <div className="flex flex-col items-center w-lg justify-center space-y-4">
            <p className="text-lg">Messages:</p>
            {messageData.map(message => (
                <div key={message._id} id={`message-${message._id}`} className="bg-yellow-200 p-4 shadow-md rounded-md w-96">
                    <p className="text-lg">{message.message}</p>
                    <div className="flex justify-end items-center mt-2"> {/* Moved buttons to the right */}
                        <button className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                                onClick={() => deleteMessage(message._id)}>Delete</button>
                        {!message.snapped && (
                            <button className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 ml-2"
                                    onClick={() => snapMessage(message._id)}>Snap</button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MessageList;
