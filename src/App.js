import "./App.css";
import TodoList from "./comp/TodoList";
import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { TodoContext } from "./contexts/TodoContext";
import { TostContext, TostProvider } from "./contexts/ToastContext";
// 94 
import TodosProvider from "./contexts/TodoContext";

// import { v4 as uuidv4 } from "uuid";
// import { useState } from "react";
// import MySnackBar from "./comp/MySnackBar";



const theme = createTheme({
  typography: {
    fontFamily: [
      "Alex"
    ]
  },

  palette: {
    primary: {
      main: "#004d40",
    },
  },

});

// const initialTodos = [
//   {
//     id: uuidv4(),
//     title: "graat book",
//     details: "hdfhfhfghjghjghjkhfjkghjghjfjf",
//     isCompleted: false,
//   },
//   {
//     id: uuidv4(),
//     title: "graat book",
//     details: "hdfhfhfghjghjghjkhfjkghjghjfjf",
//     isCompleted: false,
//   },
//   {
//     id: uuidv4(),
//     title: "graat book",
//     details: "hdfhfhfghjghjghjkhfjkghjghjfjf",
//     isCompleted: false,
//   },
// ];


function App() {
  // const [todos, setTodos] = useState(initialTodos);
  

  

  return (
    <ThemeProvider theme={theme}>
      <TodosProvider>
        <TostProvider>
          <div
        className="App"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#191b1f",
          height: "100vh",
          direction: "rtl",
        }}
      >
        
        {/* <TodoContext.Provider value={{todos, setTodos}}> */}
        {/* 75  78*/}
        <TodoList />
        {/* </TodoContext.Provider> */}
          </div>
        </TostProvider>
      </TodosProvider>
    </ThemeProvider>
  );
}

export default App;
