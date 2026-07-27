import {createSlice} from '@reduxjs/toolkit'


const toDoList = createSlice({
    name:"todo",
    initialState : {todo:[]},
    reducers: {
    addedItems : (s,action)=>{
     //s.todo.push(action.payload);
     s.todo.push({ text: action.payload, completed: false });
    },
    deleteItems : (state,action)=>{
        state.todo = state.todo.filter((val,index)=> index !== action.payload
        )
    },
    updateItems : (state,action)=>{
        state.todo[action.payload.index].text=action.payload.newtext
    },
    toggleComplete: (state, action) => {
            state.todo[action.payload].completed = !state.todo[action.payload].completed;
        }
}
})

export const {addedItems,deleteItems,updateItems,toggleComplete} = toDoList.actions
export default toDoList.reducer