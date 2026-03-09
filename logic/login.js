document.getElementById('Login-btn').addEventListener('click', function(){
    const userName = document.getElementById('UserName');
    const user = userName.value ;
    console.log(user);

    const userPass = document.getElementById('UserPass');
    const password = userPass.value;
    console.log(password);

    document.getElementById('UserName').value = '';
    document.getElementById('UserPass').value = '';

    if(user == 'admin' && password =='admin123'){
        window.location.assign('home.html');
    }
    else{
        alert('Login Failed');
        return;
    }
    
});