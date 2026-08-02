import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";


// ==========================
// HIỂN THỊ NGƯỜI DÙNG
// ==========================

const guestMenu = document.getElementById("guest-menu");

const userMenu = document.getElementById("user-menu");

const userAvatar = document.getElementById("user-avatar");

const userName = document.getElementById("user-name");

const logoutBtn = document.getElementById("logout-btn");


onAuthStateChanged(auth,(user)=>{

    if(user){

        guestMenu.style.display="none";

        userMenu.style.display="flex";

        userName.innerHTML=user.displayName || user.email;

        userAvatar.src=user.photoURL || "https://via.placeholder.com/40";

    }else{

        guestMenu.style.display="flex";

        userMenu.style.display="none";

    }

});


// ==========================
// ĐĂNG XUẤT
// ==========================

if(logoutBtn){

logoutBtn.onclick=async()=>{

    await signOut(auth);

    alert("Đăng xuất thành công");

    location.reload();

}

}