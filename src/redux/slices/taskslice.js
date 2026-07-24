import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  taskList:[],
  progressList:[],
  completedList:[]
};

export const taskSlice= createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state,action) => {
      // Redux Toolkit uses Immer under the hood, allowing you to write "mutating" logic safely
      console.log('payload in slice>>>',action.payload);
  
      state.taskList.push(action.payload);
    },
    editTask: (state, action) => {
      const { index, newTask } = action.payload;
      console.log('slice >>', newTask, index, 'state value>>', state.taskList[index]);
      state.taskList[index] = newTask;
    },
    deleteTask: (state, action) => {
      console.log('delete console',action.payload);
      const {index} = action.payload;
      // if (typeof index === 'number' && index >= 0 && index < state.taskList.length) {
        state.completedList.splice(index, 1);
      // }
    },
    movetoprogress: (state, action) => {
      console.log('action>',action.payload);
      const { index, progressTask } = action.payload;
      console.log('slice >>', progressTask, index, 'state value>>', state.taskList[index],'action payload>>', action.payload);
      state.progressList.push(progressTask);
      state.taskList.splice(index, 1);
      
    },
    movetocompleted:(state,action)=>{
      console.log('action for completed>>',action.payload);
      const {index,progressTask}=action.payload
      state.completedList.push(progressTask);
      state.progressList.splice(progressTask,1);
    },
    movetotodo:(state,action)=>{
      console.log('action for completed>>',action.payload);
      const {progressTask,index}=action.payload
      console.log('pro>>',progressTask);
      state.taskList.push(progressTask);
      state.progressList.splice(progressTask,1);
    },
    movetoprogressfromcompleted: (state, action) => {
      console.log('action>',action.payload);
      const { index, completedTask } = action.payload;
      console.log('slice >>', completedTask, index, 'state value>>', state.taskList[index],'action payload>>', action.payload);
      state.progressList.push(completedTask);
      state.completedList.splice(index, 1);
      
    }
    
  },
});

// Export the generated action creators for use in components
export const { addTask, editTask, deleteTask, movetoprogress , movetocompleted,movetotodo,movetoprogressfromcompleted} = taskSlice.actions;

// Export the reducer function to hook it into the global store
export default taskSlice.reducer;
