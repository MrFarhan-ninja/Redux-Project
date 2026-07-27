import { configureStore } from "@reduxjs/toolkit";
import countBuilder  from '../features/counter/counterSlice';
import toDoListter from '../features/todo/todoslice'
export const myStore= configureStore({
    reducer :{
        counter : countBuilder,
        todo : toDoListter,
    }
})
