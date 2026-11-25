import { useState } from "react"
import FormCard from "./components/FormCard"

const App = () => {
  const initialForms = [
  {
    id: 1,
    title: "Customer Feedback",
    description: "Collect customer opinions.",
    questions: 8,
    responses: 24
  },
  {
    id: 2,
    title: "Product Launch",
    description: "Join us for the FormBuilder 2026 launch.",
    questions: 5,
    responses: 18
  },
  {
    id: 3,
    title: "Event Registration",
    description: "Reserve your seat.",
    questions: 6,
    responses: 32
  }
  ]

  const[isModalOpen,setIsModalOpen]=useState(false);
  const[forms,setForms]=useState(initialForms);
  const[formTitle,setFormTitle]=useState("");
  const[formDescription,setDescription]=useState("");
  const[editingFormId,setEditingFormId]=useState(null);

  const handleCreateForm=()=>{
    if(!formTitle.trim()) return;
    const newForm={
      id:Date.now(),
      title:formTitle,
      description:formDescription,
      questions:0,
      responses:0
    };
    setForms((prevForms)=>[...prevForms,newForm]);
    setFormTitle("");
    setDescription("");
    setIsModalOpen(false);
  }

  return (
    <div className="flex min-h-screen">
      <div className="bg-fuchsia-950 text-fuchsia-100 p-10 flex flex-col gap-7 w-64">
        <p>Form builder</p>
        <p>My forms</p>
        <p>FAQ & Contact</p>
        <p>My Profile</p>
      </div>

      <div className="bg-fuchsia-50 text-fuchsia-900 flex-1 p-10 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Welcome to form builder!</h1>
            <p className="font-extralight">Manage and organize your forms</p>
          </div>

          <button className="bg-fuchsia-800 text-fuchsia-100 p-2 rounded-lg hover:bg-fuchsia-900" onClick={()=>setIsModalOpen(true)}>Create New Form</button>
        </div>

        <p>My forms</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {forms.map((form)=>(
              <FormCard 
              key={form.id} 
              form={form}
              onEdit={()=>{
                setEditingFormId(form.id);
                setFormTitle(form.title);
                setDescription(form.description);
                setIsModalOpen(true);
              }} />))}
        </div>

        {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96 flex flex-col gap-3">
            <h2 className="text-xl font-bold mb-4">Create New Form</h2>

            <input
              type="text"
              placeholder="Enter form title"
              className="w-full border p-2 rounded-lg"
              value={formTitle}
              onChange={(e)=>setFormTitle(e.target.value)}
            />

            <textarea
              placeholder="Enter description"
              value={formDescription}
              onChange={(e)=>setDescription(e.target.value)}
              className="w-full border p-2 rounded-lg"
            />

            <div className="flex justify-end gap-3 mt-5">
              <button onClick={() =>{ 
                setIsModalOpen(false)
                setFormTitle("")
                setDescription("")
              }}>Cancel</button>

              <button className="bg-fuchsia-800 text-white px-4 py-2 rounded-lg" onClick={handleCreateForm}>Create</button>
            </div>
          </div>
        </div>
  )}

      </div>
    </div>
  )
}

export default App
