// js/admin.js
import { db } from './firebase-config.js';
import { collection, addDoc, getDocs, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const addProductForm = document.getElementById('add-product-form');
const adminProductList = document.getElementById('admin-product-list');

// 1. Thêm sản phẩm vào Firestore
addProductForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('prod-name').value;
    const price = document.getElementById('prod-price').value;
    const image = document.getElementById('prod-image').value;

    try {
        await addDoc(collection(db, 'products'), {
            name: name,
            price: Number(price),
            image: image,
            createdAt: new Date()
        });
        alert('Đã thêm sản phẩm thành công!');
        addProductForm.reset();
        loadProducts(); // Tải lại danh sách
    } catch (error) {
        console.error("Lỗi thêm sản phẩm: ", error);
        alert('Lỗi: ' + error.message);
    }
});

// 2. Lấy danh sách sản phẩm và hiển thị nút Xóa
async function loadProducts() {
    adminProductList.innerHTML = ''; // Xóa dữ liệu cũ
    try {
        const querySnapshot = await getDocs(collection(db, 'products'));
        if (querySnapshot.empty) {
            adminProductList.innerHTML = '<p>Chưa có sản phẩm nào.</p>';
            return;
        }

        querySnapshot.forEach((document) => {
            const product = document.data();
            const prodId = document.id;

            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price.toLocaleString('vi-VN')} VNĐ</p>
                    <button class="btn btn-outline btn-full delete-btn" data-id="${prodId}">Xóa Sản Phẩm</button>
                </div>
            `;
            adminProductList.appendChild(card);
        });

        // Gắn sự kiện Xóa cho các nút vừa tạo
        const deleteBtns = document.querySelectorAll('.delete-btn');
        deleteBtns.forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const idToDelete = e.target.getAttribute('data-id');
                if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
                    await deleteDoc(doc(db, 'products', idToDelete));
                    alert('Đã xóa thành công!');
                    loadProducts(); // Tải lại danh sách
                }
            });
        });

    } catch (error) {
        console.error("Lỗi lấy dữ liệu: ", error);
    }
}

// Chạy hàm lấy dữ liệu khi load trang
loadProducts();