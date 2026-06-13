const loginForm = document.querySelector("#login_form");

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const studentId = document.querySelector("#student_id").value;
    const password = document.querySelector("#password").value;
    
    console.log(studentId, password);
})