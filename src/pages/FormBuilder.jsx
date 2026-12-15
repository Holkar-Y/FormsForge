import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { addQuestion, deleteQuestion, editQuestion, reorderQuestions } from '../redux/formSlice';
import { useState } from 'react';
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import SortableQuestion from "../components/SortableQuestion";

const FormBuilder = () => {
  const[isrequired,setIsRequired]=useState(false);
  const[question,setQuestion]=useState("");
  const[type,setType]=useState("");
  const [editingQuestionId, setEditingQuestionId]=useState(null);
  const[options,setOptions]=useState([]);
  const[optionInput,setOptionInput]=useState("");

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
      console.log("Question submitted!",data);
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

  const {formId}=useParams();

  const form=useSelector((state)=>
  state.forms.forms.find((item)=>item.id===Number(formId)));

  if(!form) return <h1>Form not found</h1>;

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
    <div className="min-h-screen bg-background p-10 text-text-primary">
      <h1 className="text-3xl font-bold">{form.title}</h1>
      <p>{form.description}</p>

      <div className="mt-8 flex flex-col gap-5">
        <h2 className="text-xl font-semibold">
          Question Builder
        </h2>
        <p>Start adding questions to your form!</p>

        <DndContext 
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={form.questions.map((item) => item.id)}
            strategy={verticalListSortingStrategy}
          >
            {form.questions.map((item) => (
              <SortableQuestion
                key={item.id}
                item={item}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </SortableContext>
        </DndContext>

        <form onSubmit={handleSubmit}>
          <label htmlFor="quest">Enter a question title:</label>
          <input type="text" placeholder='Enter the question' id='quest' value={question} onChange={(e)=>setQuestion(e.target.value)}/>

          <label htmlFor="type">Select a question type:</label>

          <label htmlFor="short-answer">Short answer</label>
          <input type="radio" name='type' value="Short answer" id='short-answer' checked={type==="Short answer"} onChange={(e)=>setType(e.target.value)}/>

          <label htmlFor="paragraph">Paragraph</label>
          <input type="radio" name='type' value="Paragraph" id='paragraph' checked={type==="Paragraph"} onChange={(e)=>setType(e.target.value)}/>

          <label htmlFor="multiple-choice">Multiple Choice</label>
          <input type="radio" name='type' value="Multiple Choice" id='multiple-choice' checked={type==="Multiple Choice"} onChange={(e)=>setType(e.target.value)}/>

          {type=="Multiple Choice"
          && <div>
            <input type="text" value={optionInput} placeholder='Enter an option' onChange={(e)=>setOptionInput(e.target.value)}/>

            <button type='button' onClick={()=>handleAddOptions()}>Add Option</button>

            {options.map((option,index)=>(
              <div key={index} className='flex gap-5'>
                <p>{option}</p>
                <button type='button' onClick={()=>handleRemoveOption(option)}>Remove option</button>
              </div>
            ))}
          </div>}

          <label htmlFor='req'>Mark the question required or not:</label>
          <input type="checkbox" name='req' id='req' checked={isrequired} onChange={(e)=>setIsRequired(e.target.checked)}/>

          <button type='submit'>{editingQuestionId !== null? "Update Question": "Add Question"}</button>
        </form>
      </div>
    </div>
  );
}

export default FormBuilder
