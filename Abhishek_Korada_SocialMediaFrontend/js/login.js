function login(){
 let u=document.getElementById('u').value,p=document.getElementById('p').value;
 if(u&&p) location.href='home.html'; else alert('Enter username and password');
}