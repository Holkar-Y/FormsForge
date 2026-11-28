import { createSlice } from "@reduxjs/toolkit";

const defaultForms=[
    {
        id:1,
        title:"Customer Feedback",
        description:"Collect customer opinions.",
        questions:[],
        responses:24
    },
    {
        id: 2,
        title: "Product Launch",
        description: "Join us for the FormBuilder 2026 launch.",
        questions: [],
        responses: 18
    },
    {
        id: 3,
        title: "Event Registration",
        description: "Reserve your seat.",
        questions: [],
        responses: 32
    }
]
const getInitialState=()=>{
    try{
        const savedForms=localStorage.getItem("forms");
        return{ forms: savedForms? JSON.parse(savedForms): defaultForms};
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
        }
    }
});

export default formSlice.reducer;
export const { addForm, updateForm, deleteForm, addQuestion } = formSlice.actions;