let loginbtn = document.getElementsById("loginbtn");
let userid = document.getElementById("userid");
let userkey = document.getElementById("userkey");

loginbtn.onclick = () => {
    if(userid.value === 'sam01'){
        window.location.href="Home.html"
    }
    else{
        userkey.innerText = '';
    }

}