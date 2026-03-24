'use client'
import React, {useEffect, useState} from 'react';
import html2canvas from 'html2canvas';
import {getApi, postApi} from "@/utils/common";
import {MESSAGE, UPDATE_MESSAGE} from "@/utils/api";
import {ClipboardIcon, TrashIcon} from "@heroicons/react/16/solid";
import moment from "moment";

const MessageList = () => {
    const [loading, setLoading] = useState(false);
    const [messageData, setMessageData] = useState([]);

    useEffect(() => {
        getMessage().then(r => r)
    }, [])
    const getMessage = async () => {
        try {
            const response = await getApi(MESSAGE);
            setMessageData(response?.result)
        } catch (e) {

        }
    }


    const deleteMessage = async (id) => {
        try {
            const endpoint = UPDATE_MESSAGE.replace(':ID', id);
            const response = await postApi(endpoint, {is_active: false});
            await getMessage()
            console.log("getMessage", response)
        } catch (e) {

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

    return (<>
            <div className="flex flex-col items-center w-lg justify-center space-y-4">
                <p className="text-lg">Messages:</p>
                {messageData.map(card => (
                    <div key={card.id} className="bg-white p-4 rounded-lg shadow-md ">
                        <div className="flex space-x-4 " style={{alignItems:'baseline'}}>
                            {/* Use icons directly for interactivity */}
                            <p className="text-gray-500 text-sm " style={{margin:0}}> {moment(card.createdAt).format('lll') }</p>
                            <span
                                // onClick={() => handleCopy(card.id)}
                                className="text-blue-500 hover:text-blue-600 cursor-pointer transition">
                            <ClipboardIcon className="h-5 w-5"/>
                        </span>
                            <span
                                // onClick={() => handleDelete(card.id)}
                                className="text-red-500 hover:text-red-600 cursor-pointer transition">
                            <TrashIcon className="h-5 w-5"/>
                        </span>
                        </div>
                        <div>
                            <p className="font-semibold">{card.message}</p>

                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default MessageList;
