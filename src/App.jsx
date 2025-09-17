import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Input, Modal } from "antd";
const App = () => {
  let api = "http://localhost:3000/users";
  let [users, setUsers] = useState([]);
  let[addModal,setAddModal]=useState(false)
  let[editModal,setEditModal]=useState(false)
  let[inpName,setInpName]=useState("")
  let[inpAge,setInpAge]=useState("")
  let[inpEditName,setInpEditName]=useState("")
  let[inpEditAge,setInpEditAge]=useState("")
  let[idx,setIdx]=useState(null)
  async function get() {
    try {
      let { data } = await axios.get(api);
      console.log("Data");
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }
  async function deleteUser(id) {
    try {
      await axios.delete(`${api}/${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }

  async function addNewUser() {
    let newUser={
      name:inpName,
      age:inpAge
    }
    try {
      await axios.post(api,newUser)
      get()
      setAddModal(false)
    } catch (error) {
      console.error(error)
    }
  }
  async function EditUser() {
    let UpdateUser={
      name:inpEditName,
      age:inpEditAge
    }
    try {
      await axios.put(`${api}/${idx}`,UpdateUser)
      get()
      setEditModal(false)
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    get();
  }, []);
  function cancelAddModal() {
    setAddModal(false)
  }
  return (
    <div>
      <Button type="primary" onClick={()=>setAddModal(true)}>
       Add new user
      </Button>
      <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={addModal}
        onOk={addNewUser}
        onCancel={cancelAddModal}
      >
         <Input value={inpName} onChange={(e)=>setInpName(e.target.value)} placeholder="Name..." /> 
         <Input style={{marginTop:"20px"}} value={inpAge} onChange={(e)=>setInpAge(e.target.value)} placeholder="Age..." />
      </Modal>
      <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={editModal}
        onOk={EditUser}
        onCancel={()=>setEditModal(false)}

      >
         <Input value={inpEditName} onChange={(e)=>setInpEditName(e.target.value)} placeholder="Name..." /> 
         <Input style={{marginTop:"20px"}} value={inpEditAge} onChange={(e)=>setInpEditAge(e.target.value)} placeholder="Age..." />
      </Modal>
      {users.map((e) => {
        return (
          <div key={e.id}>
            <h1>{e.name}</h1>
            <h1>{e.age}</h1>
            <button className="border" onClick={() => deleteUser(e.id)}>
              Delete user
            </button>
            <button className="border" onClick={()=>{
              setEditModal(true)
              setInpEditName(e.name)
              setInpEditAge(e.age)
              setIdx(e.id)
            }}>Edit User</button>
          </div>
        );
      })}
    </div>
  );
};

export default App;
