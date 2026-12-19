import { createSlice } from "@reduxjs/toolkit";

const defaultForms=[
    {
        id:1,
        title:"Customer Feedback",
        description:"Collect customer opinions.",
        questions:[],
        published:false,
        submissions:[]
    },
    {
        id: 2,
        title: "Product Launch",
        description: "Join us for the FormBuilder 2026 launch.",
        questions: [],
        published:false,
        submissions:[]
    },
    {
        id: 3,
        title: "Event Registration",
        description: "Reserve your seat.",
        questions: [],
        published:false,
        submissions:[]
    }
]
const getInitialState=()=>{
    try{
        const savedForms=localStorage.getItem("forms");
        return {
            forms: savedForms
                ? JSON.parse(savedForms).map((form) => ({
                    ...form,
                    submissions: form.submissions || []
                }))
                : defaultForms
        };
    }catch{
        return{ forms:defaultForms};
    }
}
const initialState=getInitialState();
const formSlice=createSlice({
    name:"forms",
    initialState,
    reducers:{
        addForm:(state,action)=>{
            state.forms.push(action.payload);
        },
        updateForm:(state,action)=>{
            const updatedForm=action.payload;
            state.forms=state.forms.map((form)=>
                form.id === updatedForm.id
                    ?{...form, ...updatedForm}
                    :form
            );
        },
        deleteForm:(state,action)=>{
            state.forms=state.forms.filter((form)=>
                form.id !== action.payload
            );
        },
        addQuestion:(state,action)=>{
            const targetForms=state.forms.find((form)=>form.id===Number(action.payload.formId));

            if(targetForms) {targetForms.questions.push(action.payload.question)};
        },
        deleteQuestion:(state,action)=>{
            const targetForms=state.forms.find((form)=>form.id===Number(action.payload.formId));

            if(targetForms){
                targetForms.questions=targetForms.questions.filter((item)=>item.id !== action.payload.questionId)
            }
        },
        editQuestion:(state,action)=>{
            const targetForms=state.forms.find((form)=>form.id===Number(action.payload.formId));

            if(targetForms){
                const targetQuestion=targetForms.questions.find((question)=>question.id===Number(action.payload.questionId))

                if(targetQuestion){
                    targetQuestion.title=action.payload.title;
                    targetQuestion.type=action.payload.type;
                    targetQuestion.required=action.payload.required;
                    targetQuestion.options=action.payload.options;
                }
            }
        },
        reorderQuestions:(state, action)=>{
            const targetForm= state.forms.find((form)=> form.id===Number(action.payload.formId));
            if(targetForm){
                targetForm.questions=action.payload.questions;
            }
        },
        publishForm:(state,action)=>{
            const targetForm= state.forms.find((form)=> form.id===Number(action.payload.formId));
            if(targetForm){
                targetForm.published=true;
            }
        },
        unpublishForm:(state,action)=>{
            const targetForm= state.forms.find((form)=> form.id===Number(action.payload.formId));
            if(targetForm){
                targetForm.published=false;
            }
        },
        addResponse:(state,action)=>{
            const targetForm= state.forms.find((form)=> form.id===Number(action.payload.formId));
            if(targetForm){
                targetForm.submissions.push(action.payload.submission);
            }

        }
    }
});

export default formSlice.reducer;
export const { addForm, updateForm, deleteForm, addQuestion, deleteQuestion, editQuestion, reorderQuestions,publishForm, unpublishForm, addResponse } = formSlice.actions;