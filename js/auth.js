// js/auth.js
import { auth } from './firebase-config.js';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import {
    GoogleAuthProvider,
    signInWithPopup,
    signOut
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
// Lấy các form từ HTML (nếu chúng tồn tại trên trang)
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const provider = new GoogleAuthProvider();
// Logic Đăng ký
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            alert("Đăng ký thành công! Đang chuyển hướng về trang chủ...");
            window.location.href = "index.html"; // Chuyển về trang chủ
        } catch (error) {
            alert("Lỗi đăng ký: " + error.message);
        }
    });
}

// Logic Đăng nhập
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try {
            await signInWithEmailAndPassword(auth, email, password);
            alert("Đăng nhập thành công!");
            window.location.href = "index.html";
        } catch (error) {
            alert("Sai tài khoản hoặc mật khẩu!");
        }
    });
}
const googleBtn = document.getElementById("google-login");

if (googleBtn) {

    googleBtn.onclick = async () => {

        try{

            await signInWithPopup(auth,provider);

            alert("Đăng nhập Google thành công");

            location.href="index.html";

        }catch(err){

            console.log(err);

        }

    }

}