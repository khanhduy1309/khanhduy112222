import { db } from "./firebase-config.js";

import {
    collection,
    addDoc,
    getDocs
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

import { auth, db } from "./firebase-config.js";

const productList = document.getElementById("product-list");

async function loadProducts() {

    productList.innerHTML = "";

    try {

        const snapshot = await getDocs(collection(db, "products"));

        if (snapshot.empty) {
            productList.innerHTML = "<h2>Chưa có sản phẩm</h2>";
            return;
        }

        snapshot.forEach((doc) => {

            const p = doc.data();

            productList.innerHTML += `
            <div class="product-card">

                <img src="${p.image}" alt="${p.name}">

                <div class="product-info">

                    <h3>${p.name}</h3>

                    <p class="price">
                        ${p.price.toLocaleString("vi-VN")} VNĐ
                    </p>

                    <button class="btn btn-primary add-cart"
                        data-id="${doc.id}"
                        data-name="${p.name}"
                        data-price="${p.price}"
                        data-image="${p.image}">
                        Thêm vào giỏ
                    </button>

                </div>

            </div>
            `;
        });

        addCartEvent();

    } catch (err) {

        console.log(err);

        productList.innerHTML = "<h2>Lỗi tải sản phẩm</h2>";

    }

}

loadProducts();

function addCartEvent() {

    const buttons = document.querySelectorAll(".add-cart");

    buttons.forEach(btn => {

        btn.onclick = () => {

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            cart.push({

                id: btn.dataset.id,

                name: btn.dataset.name,

                price: Number(btn.dataset.price),

                image: btn.dataset.image,

                quantity: 1

            });

            localStorage.setItem("cart", JSON.stringify(cart));

            alert("Đã thêm vào giỏ");

        }

    });

}
document.querySelectorAll(".add-cart").forEach(btn => {

    btn.onclick = async () => {

        const user = auth.currentUser;

        if (!user) {

            alert("Bạn cần đăng nhập");

            location.href = "dang-nhap.html";

            return;

        }

        await addDoc(collection(db, "cart"), {

            uid: user.uid,

            productId: btn.dataset.id,

            name: btn.dataset.name,

            image: btn.dataset.image,

            price: Number(btn.dataset.price),

            quantity: 1

        });

        alert("Đã thêm vào giỏ");

    }

});