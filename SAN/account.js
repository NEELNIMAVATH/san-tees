window.addEventListener('load', () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if(currentUser){
        document.getElementById('username-display').innerText = currentUser.username;
    } else {
        alert("Please login first!");
        window.location.href = "login.html";
    }
});
