import {api} from "./api";

export const createSubject = (name)=>
    api("/subjects", {
        method:"POST",
        body: JSON.stringify({name}),
    });


export const renameSubject = (id,name)=>
    api(`/subjects/${id}`,{
        method:"PATCH",
        body:JSON.stringify({name}),
    });

export const getSubjects = ()=> api("/subjects");

export const deleteSubject = (id)=>
    api(`/subjects/${id}`,{
        method:"DELETE"
    });
