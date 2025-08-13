import { useState } from "react";

const AddUser = () => {

  const [form, setForm] = useState({
    name: "",
    role: "",
    location: ""
  });
 

 const handleChange = (e) => {
     e.preventDefault();
    setForm({
      ...form, 
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const response = await fetch("http://localhost:5000/add-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    
    });
    const data = await response.json();
    alert(data.message + " with ID: " + data.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add User</h1>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name"
          placeholder="Name" 
          value={form.name} 
          onChange={handleChange} 
          required 
        />
        <br /><br />
        <input 
          type="text" 
          name="role"
          placeholder="Role" 
          value={form.role} 
          onChange={handleChange} 
          required 
        />
        <br /><br />
        <input 
          type="text" 
          name="location"
          placeholder="Location" 
          value={form.location} 
          onChange={handleChange} 
          required 
        />
        <br /><br />
        <button type="submit">Add User</button>
      </form>
    </div>
  );
}


export default AddUser