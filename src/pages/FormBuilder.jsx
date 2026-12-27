import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { addQuestion, deleteQuestion, editQuestion, reorderQuestions, publishForm, unpublishForm } from '../redux/formSlice';
import { useState } from 'react';
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import SortableQuestion from "../components/SortableQuestion";
import FormPreview from '../components/FormPreview';
import BackToDashboard from "../components/BackToDashboard";

const FormBuilder = () => {
  const[isrequired,setIsRequired]=useState(false);
  const[question,setQuestion]=useState("");
  const[type,setType]=useState("");
  const [editingQuestionId, setEditingQuestionId]=useState(null);
  const[options,setOptions]=useState([]);
  const[optionInput,setOptionInput]=useState("");
  const [isPreviewOpen, setIsPreviewOpen]=useState(false);
  const [copied, setCopied]=useState(false);

  const dispatch=useDispatch();

  const handleDelete = (questionId) => {
    dispatch(deleteQuestion({
      formId,
      questionId,
    }));
  };

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(!question.trim() || !type.trim()) return;

    const data={
      formId:formId,
      question:{
        id:Date.now(),
        title:question,
        type:type,
        required:isrequired,
        options:type==="Multiple Choice"?options:[]
      }
    }
    
    if(editingQuestionId!==null){
      dispatch(editQuestion({
        formId,
        questionId:editingQuestionId,
        title:question,
        type,
        required:isrequired,
        options:type==="Multiple Choice"?options:[]
      }));
    }else{
      dispatch(addQuestion(data));
      setIsRequired(false);
      setQuestion("");
      setType("");
    }

    setQuestion("");
    setType("");
    setIsRequired(false);
    setEditingQuestionId(null);
    setOptionInput("");
    setOptions([]);
  }

  const handleEdit=(item)=>{
    setEditingQuestionId(item.id);
    setQuestion(item.title);
    setType(item.type);
    setIsRequired(item.required);
    setOptions(item.options || []);
  }

  const handleAddOptions=()=>{
    if(optionInput.trim()===""){ 
      return
    }else{
      setOptions([...options,optionInput.trim()]);
    }
    setOptionInput("");
  }

  const handleRemoveOption=(option)=>{
    setOptions(options.filter((item)=>item!==option))
  }

  const handlePublish=()=>{
    if(form.questions.length===0){
      alert("Add atleast one question before publishing.");
      return;
    }
    dispatch(publishForm({formId:form.id}))
  }

  const handleCopyLink=async()=>{
    try{
      await navigator.clipboard.writeText(formLink);
      setCopied(true);
    }catch{
      alert("Unable to copy link. Please copy it manually.")
    }
  }
  
  const handleUnpublish=()=>{
    dispatch(unpublishForm({formId:form.id}));
    setCopied(false);
  }

  const {formId}=useParams();

  const form=useSelector((state)=>
  state.forms.forms.find((item)=>item.id===Number(formId)));

  if(!form) return <h1>Form not found</h1>;

  const formLink=`${window.location.origin}/forms/${form.id}/fill`;
  // gets ur websites base URL

  const handleDragEnd=({active, over})=>{
    if(!over || active.id===over.id) return;

    const oldIndex=form.questions.findIndex((item)=> item.id===active.id);

    const newIndex=form.questions.findIndex((item)=>
    item.id===over.id);

    const updatedQuestions=arrayMove(
      form.questions,
      oldIndex, 
      newIndex
    );

    dispatch(reorderQuestions({
      formId,
      questions:updatedQuestions
    }));
  };

  return (
    <div className="min-h-screen bg-background text-text-primary px-4 py-8 md:px-8">
      <div className='mb-6'><BackToDashboard/> </div>
    <div className='max-w-4xl mx-auto'>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-sm text-brand font-medium mb-1">Forms / Builder</p>

          <h1 className="text-3xl font-bold text-text-primary">{form.title}</h1>

          <p className="text-text-primary mt-2">{form.description}</p>
        </div>

        <button
          type="button"
          onClick={() => setIsPreviewOpen(true)}
          className="bg-brand text-fuchsia-100 px-5 py-2.5 rounded-lg hover:bg-fuchsia-900 transition font-medium"
        >Preview</button>

        {form.published ?
        (<button
          type="button"
          onClick={handleUnpublish}
          className="bg-brand text-fuchsia-100 px-5 py-2.5 rounded-lg hover:bg-fuchsia-900 transition font-medium"
        >Unpublish</button>
        ):
        (<button
          type="button"
          onClick={handlePublish}
          className="bg-brand text-fuchsia-100 px-5 py-2.5 rounded-lg hover:bg-fuchsia-900 transition font-medium"
        >Publish</button>
        )}
      </div>

        {form.published && (
          <div className="bg-brand-light border border-brand rounded-lg p-4">
            <p className="text-text-primary font-semibold mb-2">
              Share your form using:
            </p>

            <input
              type="text"
              readOnly
              value={formLink}
              className="w-full bg-background rounded-lg p-2 text-text-primary mb-2"
            />

            <button
              type="button"
              onClick={handleCopyLink}
              className="bg-brand text-fuchsia-100 px-4 py-2 rounded-lg hover:bg-fuchsia-900"
            >
              {copied ? "Copied!" : "Copy Link"}
            </button>
          </div>
        )}

      {isPreviewOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4'>
          <FormPreview form={form} onClose={()=>setIsPreviewOpen(false)} />
        </div>
      )}

      <div className="mt-8 flex flex-col gap-5">
        <div className="bg-surface border border-brand rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-text-primary">
                Questions
              </h2>
              <p className="text-sm text-brand mt-1">
                Add and organize your form questions
              </p>
            </div>

            <span className="bg-brand-light text-brand px-4 py-2 rounded-lg text-sm font-semibold">
              {form.questions.length} Questions
            </span>
        </div>

        <div className="bg-surface border border-brand rounded-xl overflow-hidden divide-y divide-brand">
          <DndContext
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={form.questions.map((item) => item.id)}
                strategy={verticalListSortingStrategy}
              >
                {form.questions.length > 0 ? (
                  form.questions.map((item, index) => (
                    <SortableQuestion
                      key={item.id}
                      item={item}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))
                ) : (
                  <div className="bg-surface border-2 border-dashed border-brand rounded-xl p-10 text-center">
                    <h3 className="text-lg font-semibold text-text-primary">No questions yet</h3>

                    <p className="text-brand text-sm mt-2">Start by adding your first question below.</p>
                  </div>
                )}
              </SortableContext>
          </DndContext>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-surface border border-brand rounded-xl p-6 flex flex-col gap-5 shadow-sm"
        >
          <div>
            <h3 className="text-xl font-bold text-text-primary">
              {editingQuestionId !== null ? "Edit Question" : "Add a Question"}
            </h3>
            <p className="text-brand text-sm mt-1">
              Create a question for your form
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quest" className="font-semibold text-text-primary">
              Question title
            </label>
            <input
              type="text"
              placeholder="Enter your question"
              id="quest"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full border border-brand rounded-lg p-3 bg-background text-text-primary placeholder:text-brand/60 focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="font-semibold text-text-primary">Select question type</label>

            {["Short answer", "Paragraph", "Multiple Choice"].map((item) => (
              <label key={item} className="flex items-center gap-3 text-text-primary cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value={item}
                  checked={type === item}
                  onChange={(e) => setType(e.target.value)}
                  className="accent-[#86198f]"
                />{item}</label>
            ))}
          </div>

          {type === "Multiple Choice" && (
            <div className="flex flex-col gap-3">
              <label className="font-semibold text-text-primary">Answer options</label>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={optionInput}
                  placeholder="Enter an option"
                  onChange={(e) => setOptionInput(e.target.value)}
                  className="flex-1 min-w-0 border border-brand rounded-lg p-3 bg-background text-text-primary placeholder:text-brand/60 focus:outline-none focus:ring-2 focus:ring-brand"
                />

                <button
                  type="button"
                  onClick={handleAddOptions}
                  className="bg-brand text-fuchsia-100 px-4 rounded-lg hover:bg-fuchsia-900"
                >Add</button>
              </div>

              {options.map((option, index) => (
                <div key={index} className="flex justify-between items-center bg-brand-light p-3 rounded-lg">
                  <p className="text-text-primary">{option}</p>
                  <button
                    type="button"
                    onClick={() => handleRemoveOption(option)}
                    className="text-brand font-medium hover:text-fuchsia-900"
                  >Remove</button>
                </div>
              ))}
            </div>
          )}

          <label className="flex items-center gap-3 text-text-primary cursor-pointer">
            <input
              type="checkbox"
              checked={isrequired}
              onChange={(e) => setIsRequired(e.target.checked)}
              className="accent-[#86198f] w-4 h-4"
            />Required question</label>

          <button
            type="submit"
            className="bg-brand text-fuchsia-100 px-5 py-3 rounded-lg font-semibold hover:bg-fuchsia-900 transition"
          >
            {editingQuestionId !== null ? "Update Question" : "Add Question"}
          </button>
        </form>

      </div>
    </div>
    </div>
  );
}

export default FormBuilder
