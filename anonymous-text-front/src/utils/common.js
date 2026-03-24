'use client';
import axiosInstance from './axiosInstance';

export const getApi = async (endpoint) => {
    console.log("========>",endpoint, axiosInstance.get(endpoint))
    try {
        const response = await axiosInstance.get(endpoint);
        return response.data;
    } catch (error) {
        throw new Error(error.message);
    }
};


export const postApi = async (endpoint, data) => {
   console.log("===nitish=====>",endpoint, data);
    try {
        const response = await axiosInstance.post(endpoint, data);
        return response.data;
    } catch (error) {
        throw new Error(error.message);
    }
};


export const putApi = async (endpoint, data) => {
    try {
        const response = await axiosInstance.put(endpoint, data);
        return response.data;
    } catch (error) {
        throw new Error(error.message);
    }
};
