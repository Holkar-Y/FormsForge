import { useState } from "react"
import FormCard from "./components/FormCard"
import { useDispatch, useSelector } from "react-redux";
import {addForm, deleteForm, updateForm} from './redux/formSlice';
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const[isModalOpen,setIsModalOpen]=useState(false);
  const[formTitle,setFormTitle]=useState("");
  const[formDescription,setDescription]=useState("");
  const[editingFormId,setEditingFormId]=useState(null);

  const navigate=useNavigate();
  const dispatch= useDispatch();
  const forms = useSelector((state)=>state.forms.forms);

  const handleCreateForm=()=>{
    if(!formTitle.trim()) return;
    const newForm={
      id:Date.now(),
      title:formTitle,
      description:formDescription,
      questions:[]
    };
    dispatch(addForm(newForm));
    setFormTitle("");
    setDescription("");
    setIsModalOpen(false);
  }

  const handleUpdateForm=()=>{
    if(!formTitle.trim()) return;

    dispatch(updateForm({
      id:editingFormId,
      title:formTitle,
      description:formDescription
    }));
    setEditingFormId(null);
    setFormTitle("");
    setDescription("");
    setIsModalOpen(false);
  }
  const handleDeleteForm=(id)=>{
    const confirmDelete=window.confirm("Are you sure you want to delete this form?");
    if(!confirmDelete) return;
    dispatch(deleteForm(id));
  };

  return (
    <div className="min-h-screen bg-background text-text-primary">
    <div className="max-w-7xl mx-auto px-4 py-8 md:px-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">
            Welcome to FormForge!
          </h1>

          <p className="text-brand mt-2">
            Manage and organize your forms in one place.
          </p>
        </div>

        <button
          className="bg-brand text-fuchsia-100 px-5 py-3 rounded-lg hover:bg-fuchsia-900 transition font-medium"
          onClick={() => {
            setIsModalOpen(true);
            setEditingFormId(null);
            setDescription("");
            setFormTitle("");
          }}
        >
          + Create New Form
        </button>
      </div>

        <h2 className="text-xl font-bold text-text-primary">My Forms</h2>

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
              }} 
              onResponse={()=>navigate(`/forms/${form.id}/responses`)}
              onDelete={()=>handleDeleteForm(form.id)}
              onBuild={()=>navigate(`/forms/${form.id}/builder`)}
              onAnalytics={()=>navigate(`/forms/${form.id}/analytics`)}
              />))}
        </div>

        {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-surface p-6 rounded-xl w-96 flex flex-col gap-3">
            <h2 className="text-xl font-bold mb-4">{editingFormId?"Edit Form":"Create New Form"}</h2>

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
                setIsModalOpen(false);
                setEditingFormId(null);
                setFormTitle("");
                setDescription("");
              }}>Cancel</button>

              <button className="bg-brand text-surface px-4 py-2 rounded-lg" onClick={editingFormId? handleUpdateForm:handleCreateForm}>{editingFormId?"Save Changes":"Create"}</button>
            </div>
          </div>
        </div>
        )}
      </div>
      </div>
    </div>
  )
}

export default Dashboard
