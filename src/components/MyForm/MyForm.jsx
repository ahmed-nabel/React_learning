import "./MyForm.css";
import { useState } from "react";

const initialFormData = {
  userName: "",
  userEmail: "",
  userPassword: "",
};

export default function MyForm() {
  const [myFormData, setMyFormData] = useState(initialFormData);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setMyFormData((myFormData) => ({ ...myFormData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(myFormData);
    setMyFormData(initialFormData);
  };
  return (
    <form onSubmit={handleSubmit} className="myForm">
      <div>
        <label htmlFor="user-name">user-name</label>
        <input
          type="text"
          name="userName"
          id="user-name"
          onChange={handleFormChange}
          value={myFormData.userName}
          required
        ></input>
      </div>
      <div>
        <label htmlFor="user-email">user-email</label>
        <input
          type="text"
          name="userEmail"
          id="user-email"
          onChange={handleFormChange}
          value={myFormData.userEmail}
        ></input>
      </div>
      <div>
        <label htmlFor="user-password">user-password</label>
        <input
          type="text"
          name="userPassword"
          id="user-password"
          onChange={handleFormChange}
          value={myFormData.userPassword}
        ></input>
      </div>
      <button type="submit">submit</button>
    </form>
  );
}
