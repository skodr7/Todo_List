import * as React from "react";
import Container from "@mui/material/Container";

// import Box from "@mui/material/Box";
// import CardActions from "@mui/material/CardActions";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import Divider from "@mui/material/Divider";

// import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
// import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
// import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
// import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";
// import Input from "@mui/material/Input";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/GridLegacy";
import TextField from "@mui/material/TextField";

  //  DELETE DIALOG
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";



  // comp
import Todo from "./Todo";
// import todosReducer from '../reducers/todosReducer';

  // others
// import { v4 as uuidv4 } from "uuid";
// import { type } from "@testing-library/user-event/dist/type";
// import TodosProvider from "../contexts/TodoContext";
import { useState, useEffect, useMemo } from "react";
import { useTodos, useTodosDispatch  } from "../contexts/TodoContext";
import { useToast } from "../contexts/ToastContext";


export default function TodoList() {
  console.log("re render.........");
  // const { todos2, setTodos } = useContext(TodoContext); 

  // const [todos, dispatch] = useReducer(todosReducer,[]);

  const todos = useTodos();
  const dispatch  = useTodosDispatch();

  // const { todos, todosDispatch } = useContext(TodosProvider);

  const { showHideToast } = useToast();


  const [titleIn, setTitleIn] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [dialogTodo, setDialogTodo] = useState([]);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);



  // filteration arrays useMemo = 86
  const completedTodos = useMemo(() => {
    return todos.filter((t) => {
      console.log("isCompleted yes.........");
      return t.isCompleted;
    });
  }, [todos]);

  const notCompletedTodos = useMemo(() => {
    return todos.filter((t) => {
      console.log("not isCompleted no.........");
      return !t.isCompleted;
    });
  }, [todos]);


  let todosToBeRendered = todos;

  if (displayedTodosType == "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType == "non-completed") {
    todosToBeRendered = notCompletedTodos;
  } else {
    todosToBeRendered = todos;
  }

  
  // 80
  useEffect(() => {
    // console.log("useEffecttttttttttt");
    // const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    // setTodos(storageTodos);
    dispatch({ type: "get" });
  }, []);

  function changeDisplayedType(e) {
    setDisplayedTodosType(e.target.value);
  }

  function handleAddClick() {
    // const newTodo = {
    //   id: uuidv4(),
    //   title: titleIn,
    //   details: "",
    //   isCompleted: false,
    // };

    // const updatedTodos = [...todos, newTodo];
    // setTodos(updatedTodos);
    // localStorage.setItem("todos", JSON.stringify(updatedTodos));
    dispatch({ type: "add", payload: { newTitle: titleIn } });
    setTitleIn("");
    showHideToast("تمت الاضافة بنجاح ");
  }


  //handeler

  function openDeleteDialog(todo) {
    setDialogTodo(todo);
    setShowDeleteDialog(true);
  }


  function handleDeleteClos() {
    setShowDeleteDialog(false);
  }

  function handleDeleteConfirm() {
    // const updatedTodos = todos.filter((t) => {
    //   return t.id != dialogTodo.id;
    // });
    // setTodos(updatedTodos);
    // localStorage.setItem("todos", JSON.stringify(updatedTodos));
    dispatch({ type: "deleted", payload:  dialogTodo  });
    setShowDeleteDialog(false);
    showHideToast("تم الحذف بنجاح ");
  }

  function openUpdateDialog(todo) {
    setDialogTodo(todo);
    setShowUpdateDialog(true);
  }

  function handleUpdateClos() {
    setShowUpdateDialog(false);
  }

  function handleUpdateConfirm() {
    // const updatedTodos = todos.map((t) => {
    //   if (t.id == dialogTodo.id) {
    //     return { ...t, title: dialogTodo.title, details: dialogTodo.details };
    //   } else {
    //     return t;
    //   }
    // });
    // setTodos(updatedTodos);
    // localStorage.setItem("todos", JSON.stringify(updatedTodos));
    dispatch({ type: "update", payload: dialogTodo });
    setShowUpdateDialog(false);
    showHideToast("تم التحديث بنجاح ");
  }


  const todosjsx = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} showDelete={openDeleteDialog} showUpdate={openUpdateDialog} />;
  });

  return (
    <>
      {/* DELETE DIALOG  */}
      <Dialog
              style={{ direction: "rtl" }}
              onClose={handleDeleteClos}
              open={showDeleteDialog}
              aria-labelledby="alert-dialog-title"
              aria-describedby="alert-dialog-description"
            >
              <DialogTitle id="alert-dialog-title">
                {"هل انت متأكد من حذف المهمة؟"}
              </DialogTitle>
              <DialogContent>
                <DialogContentText id="alert-dialog-description">
                  لا يمكنك التراجع بعد اتمامه
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Button onClick={handleDeleteClos}>اغلاق</Button>
                <Button autoFocus onClick={handleDeleteConfirm}>
                  نعم, قم بالحذف
                </Button>
              </DialogActions>
      </Dialog>
      {/* DELETE DIALOG  */}

      {/* UPDATE DIALOG  */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handleUpdateClos}
        open={showUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"تعديل مهمة"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="عنوان المهمة"
            type="email"
            fullWidth
            variant="standard"
            value={dialogTodo.title}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, title: e.target.value });
            }}
          />

          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="التفاصيل"
            type="email"
            fullWidth
            variant="standard"
            value={dialogTodo.details}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClos}>اغلاق</Button>
          <Button autoFocus onClick={handleUpdateConfirm}>
            تأكيد
          </Button>
        </DialogActions>
      </Dialog>
      {/* UPDATE DIALOG  */}

      
      <Container maxWidth="sm">
      <Card
        sx={{ minWidth: 275 }}
        style={{
          maxHeight: "80vh",
          overflow: "scroll",
        }}
      >
        <CardContent>
          <Typography
            variant="h2"
            component="div"
            style={{ fontWeight: "bold" }}
          >
            مهامي
          </Typography>
          <Divider />

          {/* FILTER BUTTONS  */}
          <ToggleButtonGroup
            style={{ direction: "ltr", marginTop: "30px" }}
            value={displayedTodosType}
            exclusive
            onChange={changeDisplayedType}
            aria-label="text alignment"
            color="primary"
          >
            <ToggleButton value="non-completed">غير منجز</ToggleButton>
            <ToggleButton value="completed">منجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          {/* FILTER BUTTONS  */}

          {/* ALL TODOS  */}
          {todosjsx}
          {/* ALL TODOS  */}

          <Grid container spacing={2} style={{ marginTop: "20px" }}>
            <Grid
              xs={8}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <TextField
                id="outlined-basic"
                label="اضافة مهمه"
                variant="outlined"
                style={{ width: "100%" }}
                value={titleIn}
                onChange={(e) => {
                  setTitleIn(e.target.value);
                }}
              />
            </Grid>

            <Grid
              xs={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <Button
                style={{ width: "90%", height: "100%" }}
                variant="contained"
                onClick={() => {
                  handleAddClick();
                }}
                disabled={titleIn.length == 0}
              >
                اضافة
              </Button>
            </Grid>
          </Grid>
        </CardContent>

      </Card>
      </Container>
    </>
  );
}
