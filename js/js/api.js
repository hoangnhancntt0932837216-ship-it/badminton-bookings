const API_URL = "https://script.google.com/macros/s/AKfycbym7tKRZNh7EhRKdMJ1gPJJTsYvKWgQRRkThVikcolaa0iPatDTW32KlJM5vnFvcZtH/exec";

async function apiPost(data){
  const res = await fetch(API_URL,{
    method:"POST",
    body: JSON.stringify(data)
  });
  return res.json();
}

async function apiGet(action){
  const res = await fetch(API_URL + "?action=" + action);
  return res.json();
}