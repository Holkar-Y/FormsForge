import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { addQuestion } from '../redux/formSlice';
import { useState } from 'react';

const FormBuilder = () => {
  const[isrequired,setIsRequired]=useState(false);
  const[question,setQuestion]=useState("");
  const[type,setType]=useState("");

  const dispatch=useDispatch();

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(!question.trim() || !type.trim()) return;

    const data={
      formId:formId,
      question:{
        id:Date.now(),
        title:question,
        type:type,
        required:isrequired
      }
    }
    dispatch(addQuestion(data));
    console.log("Question submitted!",data);
    setIsRequired(false);
    setQuestion("");
    setType("");
  }
  const {formId}=useParams();

  const form=useSelector((state)=>
  state.forms.forms.find((item)=>item.id===Number(formId)));

  if(!form) return <h1>Form not found</h1>;

  return (
    <div className="min-h-screen bg-background p-10 text-text-primary">
      <h1 className="text-3xl font-bold">{form.title}</h1>
      <p>{form.description}</p>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">
          Question Builder
        </h2>
        <p>Start adding questions to your form!</p>

        {form.questions.map((item)=>(
          <div key={item.id}>
            <h2>{item.title}<span>{item.required===true?"*":""}</span></h2>
            <p>{item.type}</p>
          </div>
        ))}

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

          <label htmlFor='req'>Mark the question required or not:</label>
          <input type="checkbox" name='req' id='req' checked={isrequired} onChange={(e)=>setIsRequired(e.target.checked)}/>

          <button type='submit'>Add Question</button>
        </form>
      </div>
    </div>
  );
}

export default FormBuilder
