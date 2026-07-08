import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/style.css";
import { ToastContainer, toast } from "react-toastify";
import { useState } from "react";
import Swal from "sweetalert2";
export default function Todo() {
  const [todoList, setTodoList] = useState([]);
  const [name, setName] = useState("");
  const [filter, setFilter] = useState('all');
  const handleChange = (e) => {
    setName(e.target.value);
  };
  const handleAdd = (e) => {
    e.preventDefault();
    setTodoList([
      ...todoList,
      {
        id: todoList.length + 1,
        name: name,
        complete: false,
      },
    ]);
    setName("");
    toast.success("Add todo thành công", {
      autoClose: 500,
    });
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAdd(e);
    }
  };
  const handleCompleted = (id, status) => {
    setTodoList(
      todoList.map((todo) => {
        if (todo.id === id) todo.complete = status;
        return todo;
      }),
    );
    toast.success("Update todo susscess", { autoClose: 500 });
  };
  const handleRemove = (id) => {
    Swal.fire({
      title: "Bạn có chắc muốn xoá công việc này không",
      text: "Không thể hoàn tác!",
      icon: "warning",
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        setTodoList(todoList.filter((todo) => todo.id != id));
        toast.success("xoá công việc thành công", { autoClose: 500 });
      }
    });
  };
  const handleFilter = (type) => {
    setFilter(type);
  }
  const handleDeleteAll = () => {
    Swal.fire({
      title: "Bạn có chắc muốn xoá công việc này không",
      text: "Không thể hoàn tác!",
      icon: "warning",
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        setTodoList([]);
        toast.success("xoá công việc thành công", {
          autoClose: 500,
        });
      }
    });
  };

  return (
    <div className="todos">
      <div className="w-50 mx-auto">
        <h1 className="text-center mb-3">Todo App</h1>
        <div className="filters d-flex justify-content-between mb-3">
          <span className={filter === 'all' ? "active" : ""} onClick={() => handleFilter('all')}>ALL</span>
          <span className={filter === 'active' ? "active" : ""} onClick={() => handleFilter('active')}>Active</span>
          <span className={filter === 'completed' ? "active" : ""} onClick={() => handleFilter('completed')}>Completed</span>
        </div>
        <form action="" onSubmit={handleAdd} onKeyDown={handleKeyDown}>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Please fill..."
              onChange={handleChange}
              value={name}
            />
            <button className="btn btn-success">Add</button>
          </div>
        </form>
        <div className="todo-list">
          {todoList.length ? (
            todoList.map((item) => (
              <div
                className="todo-item d-flex justify-content-between my-3"
                key={item.id}
              >
                <input
                  type="checkbox"
                  onChange={(e) => handleCompleted(item.id, e.target.checked)}
                />
                <span className={item.complete ? "completed" : ""}>
                  {item.name}{" "}
                </span>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleRemove(item.id)}
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p>Chưa có công việc</p>
          )}
          <button
            className="btn btn-danger d-block mx-auto"
            onClick={handleDeleteAll}
          >
            Detele All
          </button>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}
