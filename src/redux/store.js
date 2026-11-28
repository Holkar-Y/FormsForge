import { configureStore } from "@reduxjs/toolkit";
import formReducer from './formSlice'

export const store=configureStore({
    reducer:{
        forms: formReducer
    }
})

store.subscribe(()=>{
    const forms=store.getState().forms.forms;
    localStorage.setItem("forms",JSON.stringify(forms))
});