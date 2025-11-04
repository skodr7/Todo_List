import { v4 as uuidv4 } from "uuid";

export default function reducer(currTodos, action) {
  switch (action.type) {
    case "add": {
      const newTodo = {
        id: uuidv4(),
        title: action.payload.newTitle,
        details: "",
        isCompleted: false,
      };

      const updatedTodos = [...currTodos, newTodo];
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    case "deleted": {
      const updatedTodos = currTodos.filter((t) => {
        return t.id != action.payload.id;
      });
      
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }

    case "update": {
      const updatedTodos = currTodos.map((t) => {
      if (t.id == action.payload.id) {
        return { ...t, title: action.payload.title, details: action.payload.details };
      } else {
        return t;
      }
    });
    
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    return updatedTodos;
    }

    case "get": {
      const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
      return storageTodos;
    }

    // 96
    case "togg": {
      const updatedTodos = currTodos.map((t) => {
      if (t.id == action.payload.id) {
        const updatedTodos = {
          ...t, isCompleted: !t.isCompleted,
        };
        return updatedTodos;
      }
      return t;
    });
    
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    return updatedTodos;
    }

    default: {
      throw Error("Unknown Action " + action.type);
    }
  }
  // return [];
}
