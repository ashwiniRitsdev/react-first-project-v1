import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
 
export const fetchTodoByNumber = createAsyncThunk(
    'todo/fetchTodoByNumber',
    async (number) => {
        try {
            const response = await axios.get(`https://jsonplaceholder.typicode.com/todos/${number}`)
            return response.data
        } catch (error) {
            console.log(error)
        }
    }
)
 