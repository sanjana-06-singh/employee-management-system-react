import { useState } from "react";
import "./App.css";

const App = () => {
  const [employee, setEmployee] = useState("");
  const [department, setDepartment] = useState("");
  const [list, setList] = useState([]);
  const [search, setSearch] = useState("");
  const [edit, setEdit] = useState(null);

  const handleSubmit = () => {
    if (employee.trim() === "" || department.trim() === "") return;

    if (edit === null) {
      setList([
        ...list,
        {
          employee,
          department,
        },
      ]);
    } else {
      const updatedList = list.map((item, index) => {
        if (index === edit) {
          return {
            employee,
            department,
          };
        }

        return item;
      });

      setList(updatedList);
      setEdit(null);
    }

    setEmployee("");
    setDepartment("");
  };

  const handleDelete = (index) => {
    const newArray = list.filter((item, i) => i !== index);
    setList(newArray);
  };

  return (
    <div className="container">
      {" "}
      <h1>Employee Management System</h1>
      <div className="form">
        <input
          type="text"
          value={employee}
          placeholder="Enter Employee Name"
          onChange={(e) => setEmployee(e.target.value)}
        />

        <input
          type="text"
          value={department}
          placeholder="Enter Department"
          onChange={(e) => setDepartment(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {edit === null ? "Add Employee" : "Save Changes"}
        </button>

        <input
          type="text"
          value={search}
          placeholder="Search Employee"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="employee-list">
        {list
          .filter(
            (item) =>
              item.employee.toLowerCase().includes(search.toLowerCase()) ||
              item.department.toLowerCase().includes(search.toLowerCase()),
          )
          .map((item, index) => (
            <div className="card" key={index}>
              <div>
                <h3>{item.employee}</h3>
                <p>{item.department}</p>
              </div>

              <div className="buttons">
                <button
                  className="edit"
                  onClick={() => {
                    setEmployee(item.employee);
                    setDepartment(item.department);
                    setEdit(index);
                  }}
                >
                  Edit
                </button>

                <button className="delete" onClick={() => handleDelete(index)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
      </div>
      <h2>Total Employees: {list.length}</h2>
    </div>
  );
};

export default App;
