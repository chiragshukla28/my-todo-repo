import { useState } from 'react'
import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { addTask, editTask, deleteTask,movetoprogress ,movetocompleted,movetotodo,movetoprogressfromcompleted} from './redux/slices/taskslice.js'

function App() {
  const [text, setText] = useState(false)
  const [typingText, setTypingText] = useState('')
  const [editingTask, setEditingTask] = useState(false)
  const [index, setIndex] = useState(null)
  const dispatch = useDispatch()
  const taskList = useSelector((state) => state.counter.taskList)
  const progressList = useSelector((state) => state.counter.progressList)
  const completedList = useSelector((state) => state.counter.completedList)
  const edit = (index,task) => {
  setEditingTask(true)
  setIndex(index)

  const newTask=task 
  setTypingText(newTask)
}
const handleSubmit = () => {
  if (editingTask) {
    dispatch(editTask({ index, newTask: typingText }))
    setTypingText('')
    setEditingTask(false)
    setIndex(null)
  } else {
    dispatch(addTask(typingText))
    setTypingText('')
    setEditingTask(false)
  }
}

const handleDelete = (taskIndex) => {
  dispatch(deleteTask(taskIndex))
}
const inProgress = (index, progressTask) => {
  // Remove the task from the "To Do" list
  console.log('progress>>',progressTask);
  dispatch(movetoprogress({index,progressTask}));
}
return (
    <div className="app-shell">
      <div className="app-card">
        <div className="app-header">
          <h1>To-Do List</h1>
          <p>Stay organized and keep track of your tasks.</p>
        </div>

        <button className="primary-button" onClick={() => setText(true)}>
          Add your tasks here!
        </button>

        {text ? (
          <div className="composer">
            <input
              className="task-input"
              placeholder="Enter your task..."
              value={typingText}
              onChange={(e) => setTypingText(e.target.value)}
            />
            <button
              className="submit-button"
              onClick={() => {
                handleSubmit(typingText)
              }}
              disabled={typingText.trim() === '' || typingText.length < 0}
            >
              Submit
            </button>
          </div>
        ) : null}

        <div className="sections-grid">
          <div className="task-section">
            <div className="section-title">
              <h2>To Do</h2>
              <p>Tasks waiting to start.</p>
            </div>
            <div className="task-list">
              {taskList.length ? (
                taskList.map((task, index) => (
                  <div key={index} className="task-card">
                    <span className="task-text">{task}</span>
                    <div className="task-actions">
                      <button className="section-button edit-button" type="button" onClick={() => edit(index, task)}>
                        Edit
                      </button>
                      <button className="section-button move-button" type="button" onClick={() => inProgress(index, task)}>
                       In Progress
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">No tasks yet.</div>
              )}
            </div>
          </div>

          <div className="task-section">
            <div className="section-title">
              <h2>In Progress</h2>
              <p>Tasks currently being worked on.</p>
            </div>
            <div className="task-list">
              <div className="task-card">
                {progressList.length ? (
                  progressList.map((progressTask, index) => (
                    <div key={index} className="task-card">
                      <span className="task-text">{progressTask}</span>
                      <div className="task-actions">
                  <button className="section-button secondary-button" type="button" onClick={()=>dispatch(movetotodo({progressTask,index}))}>
                    Back to To Do
                  </button>
                  <button className="section-button move-button" type="button" onClick={()=>dispatch(movetocompleted({index,progressTask}))}>
                    Completed
                  </button>
                </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">No tasks in progress.</div>
                )} 
                
              </div>
            </div>
          </div>

          <div className="task-section">
            <div className="section-title">
              <h2>Completed</h2>
              <p>Finished tasks ready for review.</p>
            </div>
            <div className="task-list">
              <div className="task-card">
               {completedList.length ? ( completedList?.map((completedTask,index) =>
                (
                  <div key={index}>
                  <span className="task-text">{completedTask}</span>
                <div className="task-actions">
                  <button className="section-button secondary-button" type="button" onClick={()=>dispatch(movetoprogressfromcompleted({index,completedTask}))}>
                 In Progress
                  </button>
                  <button className="section-button delete-button" type="button" onClick={()=>handleDelete({index})}>
                    Delete
                  </button>
                </div>
                </div>
                ))): (
                  <div className="empty-state">No Completed Task.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
