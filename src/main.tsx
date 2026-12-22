import { createRoot } from 'react-dom/client'
import App from './App'
import { TodoProvider } from './context/todo/TodoContext.jsx'

createRoot(document.getElementById('root')!).render(
  <TodoProvider>
    <App />
  </TodoProvider>,
)
