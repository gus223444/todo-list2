import { useState, type KeyboardEvent } from 'react'
import './TodoItem.css'
import type { Todo } from '../type'
import { useTodoStore } from '../context/todo/TodoContext'

type TodoItemProps = Todo

const TodoItem = ({ id, isDone, content, number }: TodoItemProps) => {
    const { updateTodo, deleteTodo, toggleTodo } = useTodoStore()

    const [isEdit, setIsEdit] = useState(false)
    const [editContent, setEditContent] = useState(content)
    const [editNumber, setEditNumber] = useState('')

    const onChangeCheck = () => toggleTodo(id)

    const onClickUpdate = () => {
        if (isEdit) {
            if (!editContent.trim()) return

            updateTodo(id, {
                content: editContent,
                number: Number(editNumber)
            })
        }
        setIsEdit(!isEdit)
    }

    const onClickDeleteButton = () => {
        deleteTodo(id)
    }
    const onKeyupEnter = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            onClickUpdate()
        }
    }

    return (
        <div className={`TodoItem ${isDone ? " isDone" : ""}`}>
            <input type="checkbox" checked={isDone} onChange={onChangeCheck} />

            {isEdit ? (
                <>
                    <input
                        type="text"
                        className='content'
                        onKeyUp={onKeyupEnter}
                        onChange={(e) => setEditContent(e.target.value)}
                        value={editContent} />
                    <input
                        type="number"
                        className='date'
                        value={editNumber}
                        onChange={(e) => setEditNumber(e.target.value)}
                    />

                </>

            ) : (
                <>
                    <div className="content">{content}</div>
                    <div className="date">{Number(number)}개</div>
                </>
            )}


            <div className="btn-wrap">

                <button className="updateBtn" onClick={onClickUpdate}>
                    {isEdit ? '저장' : '수정'}
                </button>
                <button className="deleteBtn" onClick={onClickDeleteButton}>삭제</button>
            </div>

        </div>
    )
}

export default TodoItem