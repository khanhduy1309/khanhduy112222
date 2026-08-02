// js/store.js
import { auth, db } from './firebase-config.js';
import { collection, getDocs, addDoc, deleteDoc, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const publicProductList = document.getElementById('public-product-list');
const cartList = document.getElementById('cart-list');
const cartMessage = document.getElementById('cart-message');
const cartTotalDiv = document.getElementById('cart-total');
const totalPriceSpan = document.getElementById('total-price');

// 1. Lấy danh sách sản phẩm cho trang san-pham.html
if (publicProductList) {
    const loadProducts = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, 'products'));
            publicProductList.innerHTML = '';
            if (querySnapshot.empty) {
                publicProductList.innerHTML = '<p>Hiện chưa có sản phẩm nào.</p>';
                return;
            }
            querySnapshot.forEach((doc) => {
                const product = doc.data();
                const prodId = doc.id;
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p class="price">${product.price.toLocaleString('vi-VN')} VNĐ</p>
                        <button class="btn btn-primary btn-full add-to-cart-btn" 
                            data-id="${prodId}" data-name="${product.name}" data-price="${product.price}">
                            Thêm vào giỏ
                        </button>
                    </div>
                `;
                publicProductList.appendChild(card);
            });

            // Lắng nghe sự kiện thêm vào giỏ hàng
            document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    const user = auth.currentUser;
                    if (!user) {
                        alert("Vui lòng đăng nhập để mua hàng!");
                        window.location.href = "dang-nhap.html";
                        return;
                    }
                    const productData = {
                        productId: e.target.getAttribute('data-id'),
                        name: e.target.getAttribute('data-name'),
                        price: Number(e.target.getAttribute('data-price')),
                        quantity: 1
                    };
                    try {
                        await addDoc(collection(db, 'carts', user.uid, 'items'), productData);
                        alert("Đã thêm vào giỏ hàng!");
                    } catch (error) {
                        console.error("Lỗi:", error);
                    }
                });
            });
        } catch (error) {
            console.error("Lỗi tải sản phẩm: ", error);
        }
    };
    loadProducts();
}

// 2. Hiển thị Giỏ Hàng cho trang gio-hang.html
if (cartList) {
    auth.onAuthStateChanged(user => {
        if (user) {
            cartMessage.style.display = 'none';
            // Dùng onSnapshot để lắng nghe thay đổi giỏ hàng realtime
            onSnapshot(collection(db, 'carts', user.uid, 'items'), (snapshot) => {
                cartList.innerHTML = '';
                let total = 0;
                if (snapshot.empty) {
                    cartMessage.style.display = 'block';
                    cartMessage.innerText = "Giỏ hàng của bạn đang trống.";
                    cartTotalDiv.style.display = 'none';
                    return;
                }
                
                cartTotalDiv.style.display = 'block';
                snapshot.forEach((documentSnapshot) => {
                    const item = documentSnapshot.data();
                    const itemId = documentSnapshot.id;
                    total += item.price * item.quantity;
                    
                    const li = document.createElement('li');
                    li.style.cssText = "display: flex; justify-content: space-between; padding: 10px; border-bottom: 1px solid #eee;";
                    li.innerHTML = `
                        <span><strong>${item.name}</strong> (x${item.quantity})</span>
                        <span>
                            ${(item.price * item.quantity).toLocaleString('vi-VN')} VNĐ
                            <button class="btn btn-outline remove-cart-btn" data-id="${itemId}" style="padding: 5px 10px; margin-left: 10px; color: red; border-color: red;">Xóa</button>
                        </span>
                    `;
                    cartList.appendChild(li);
                });
                totalPriceSpan.innerText = total.toLocaleString('vi-VN');

                // Lắng nghe sự kiện Xóa khỏi giỏ hàng
                document.querySelectorAll('.remove-cart-btn').forEach(btn => {
                    btn.addEventListener('click', async (e) => {
                        const idToDelete = e.target.getAttribute('data-id');
                        await deleteDoc(doc(db, 'carts', user.uid, 'items', idToDelete));
                    });
                });
            });
        } else {
            cartMessage.innerText = "Vui lòng đăng nhập để xem giỏ hàng.";
            cartTotalDiv.style.display = 'none';
        }
    });
}