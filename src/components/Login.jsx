import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});

  const handeSubmit = (e) => {
    e.preventDefault();
    const {name, email} = form;
    console.log(name, email);
    const errs = {};
    if(!name){
      errs.name = "tên bắt buộc phải nhập";
    }
    if(!email){
      errs.email = "email bắt buộc phải nhập";
    }
    setErrors(errs);
    if(!Object.keys(errs).length === 2){
      setForm({name: "", email: ""});
    }
  };
  const handelChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }
  
  return (
    <div className="w-50 mx-auto">
      <h1 className="text-center">Đăng nhập</h1>
      <form action="" method="post" onSubmit={handeSubmit}>
        <div className="mb-3">
          <label>Tên: </label>
          <input
            type="text"
            className="form-control"
            name="name"
            placeholder="Tên..."
            onChange={handelChange}
            value={form.name}
          />
          {errors.name && <div className="text-danger">{errors.name}</div>}
        </div>
        <div className="mb-3">
          <label>Email: </label>
          <input
            type="text"
            className="form-control"
            name="email"
            placeholder="Name..."
            onChange={handelChange}
            value={form.email}
          />
          {errors.email && <div className="text-danger">{errors.email}</div>}
        </div>
        <div className="d-grid">
          <button className="btn btn-primary">Đăng nhập</button>
        </div>
      </form>
    </div>
  );
}
