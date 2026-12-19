import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom";
import { addResponse } from "../redux/formSlice";

const RespondForm = () => {
    const [answer, setAnswer]=useState({});
    const dispatch=useDispatch();
    const navigate= useNavigate();

    const handleSubmit=(e)=>{
        e.preventDefault();

        const missingQuestions=form.questions.filter((item)=> item.required && !answer[item.id]?.trim());

        if(missingQuestions.length>0){
            alert("Please answer all required questions.");
            return;
        }
        dispatch(addResponse({
            formId:form.id,
            submission:{
                id:Date.now(),
                answers:answer,
                submittedAt:new Date().toISOString()
            }
        }))
        navigate(`/forms/${form.id}/success`);
    };

    const {formId}=useParams();
    const form= useSelector((state)=> 
    state.forms.forms.find((item)=>item.id===Number(formId)));

    if(!form) return <p>Form not found!</p>

    if(!form.published) return <p>This form is not published yet.</p>

  return (
    <div>
        <div className="border-b border-brand pb-5 mb-6">
            <h1 className="text-2xl font-bold text-text-primary">{form.title}</h1>

            <p className="text-brand">{form.description}</p>

            <p className="text-brand">Questions: {form.questions.length}</p>
        </div>

        <div className="flex flex-col gap-6">
        {form.questions.map((item, index) => (
            <div key={item.id} className="border border-brand rounded-lg p-4 bg-background">
            <h3 className="font-semibold text-text-primary mb-3">
                {index + 1}. {item.title}
                {item.required && (
                <span className="text-brand ml-1">*</span>
                )}
            </h3>

            {item.type === "Short answer" && (
                <input
                type="text"
                placeholder="Your answer"
                className="w-full border border-brand rounded-lg p-3 bg-brand-light text-text-primary placeholder:text-brand/60 focus:outline-none"
                onChange={(e)=>setAnswer((prev)=>({
                    ...prev,
                    [item.id]:e.target.value
                }))}
                />
            )}

            {item.type === "Paragraph" && (
                <textarea
                placeholder="Your answer"
                rows={4}
                className="w-full border border-brand rounded-lg p-3 bg-brand-light text-text-primary placeholder:text-brand/60 focus:outline-none"
                onChange={(e)=>setAnswer((prev)=>({
                    ...prev,
                    [item.id]:e.target.value
                }))}
                />
            )}

            {item.type === "Multiple Choice" && (
                <div className="flex flex-col gap-3">
                {(item.options || []).map((option, index) => (
                    <label key={index} className="flex items-center gap-2 text-text-primary">
                    <input
                        type="radio"
                        name={`question-${item.id}`}
                        value={option}
                        onChange={(e)=>setAnswer((prev)=>({
                            ...prev,
                            [item.id]:e.target.value
                        }))}
                        className="accent-[#86198f]"
                    />{option}
                    </label>
                ))}
                </div>
            )}
            </div>
        ))}
        </div>

        <button onClick={handleSubmit} className="bg-brand rounded-lg p-2 text-white">Submit your response</button>
    </div>
  )
}

export default RespondForm
