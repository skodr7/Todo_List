import { createContext, useReducer, useContext } from "react";
import todosReducer from "../reducers/todosReducer";

export const TodoContext = createContext([]);
export const DispatchContext = createContext(null);

const TodosProvider = ({children}) => {
  const [todos, dispatch] = useReducer(todosReducer, []);
  return (
    // 96
    <TodoContext.Provider value={todos}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </TodoContext.Provider>
  );
};

export const useTodos = () =>{
  return useContext(TodoContext);
};

// 96
export const useTodosDispatch = () =>{
  return useContext(DispatchContext);
};


export default TodosProvider;
