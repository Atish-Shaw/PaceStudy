import {api} from "./api";

export const createSubject = (name, color) =>
    api("/subjects", {
        method: "POST",
        body: JSON.stringify({ name, color }),
    });

export const updateSubject = (id, fields) =>
    api(`/subjects/${id}`, {
        method: "PATCH",
        body: JSON.stringify(fields),
    });

export const getSubjects = ()=> api("/subjects");

export const deleteSubject = (id)=>
    api(`/subjects/${id}`,{
        method:"DELETE"
    });
