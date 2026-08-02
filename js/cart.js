import { db, auth } from "./firebase-config.js";

import {

collection,

query,

where,

getDocs,

deleteDoc,

doc

} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
const cartContainer = document.getElementById("cart-items");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {

    cartContainer.innerHTML = "";

    if(cart.length==0){

        cartContainer.innerHTML="<h2>Giỏ hàng trống</h2>";

        return;

    }

    let total=0;

    cart.forEach((item,index)=>{

        total+=item.price*item.quantity;

        cartContainer.innerHTML+=`

        <div class="product-card">

            <img src="${item.image}">

            <div class="product-info">

                <h3>${item.name}</h3>

                <p>${item.price.toLocaleString()} VNĐ</p>

                <button onclick="removeItem(${index})">
                    Xóa
                </button>

            </div>

        </div>

        `;

    });

    cartContainer.innerHTML+=`

    <h2>

    Tổng tiền:
    ${total.toLocaleString()} VNĐ

    </h2>

    `;

}

window.removeItem=function(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    renderCart();

}

renderCart();
const cartContainer=document.getElementById("cart-items");

async function loadCart(){

    const user=auth.currentUser;

    if(!user){

        cartContainer.innerHTML="<h2>Chưa đăng nhập</h2>";

        return;

    }

    const q=query(

        collection(db,"cart"),

        where("uid","==",user.uid)

    );

    const snapshot=await getDocs(q);

    cartContainer.innerHTML="";

    let total=0;

    snapshot.forEach(document=>{

        const item=document.data();

        total+=item.price;

        cartContainer.innerHTML+=`

        <div class="product-card">

            <img src="${item.image}">

            <div class="product-info">

                <h3>${item.name}</h3>

                <p>${item.price.toLocaleString()} VNĐ</p>

                <button onclick="removeItem('${document.id}')">

                    Xóa

                </button>

            </div>

        </div>

        `;

    });

    cartContainer.innerHTML+=`

    <h2>

    Tổng:

    ${total.toLocaleString()} VNĐ

    </h2>

    `;

}

loadCart();