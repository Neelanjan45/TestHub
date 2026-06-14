const loginForm = document.querySelector("#login_form");

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
        studentId: document.querySelector("#student_id").value,
        password: document.querySelector("#password").value
    };
    
    console.log(formData);

    const response = await fetch(
        'https://script.google.com/macros/s/AKfycbywPU6TYmlykgVejqaErpd7VHf8RBalG7p0UEp_158w-vSx3I7Ha6K4NTDArZyr2sOAFQ/exec',
        {
            method: "POST",
            // headers: {
            //     "Content-Type": "application/json"
            // },
            body: JSON.stringify(formData)
        }
    );

    const userData = await response.json();

    console.log(userData);

    if (userData.success){
        localStorage.setItem("user", JSON.stringify(userData));
        window.location.href = "dashboard.html";
    }else{
        alert(userData.message)
    }
})
