import "./MyForm.css";

export default function MyFormUncontrolled() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
  };
  return (
    <form onSubmit={handleSubmit} className="myForm">
      <div>
        <label htmlFor="user-name">user-name</label>
        <input type="text" name="userName" id="user-name" required></input>
      </div>
      <div>
        <label htmlFor="user-email">user-email</label>
        <input type="text" name="userEmail" id="user-email"></input>
      </div>
      <div>
        <label htmlFor="user-password">user-password</label>
        <input type="text" name="userPassword" id="user-password"></input>
      </div>
      <button type="submit">submit</button>
    </form>
  );
}
