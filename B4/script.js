// =================================================================
// Lấy các phần tử DOM
// =================================================================

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const allProductsContainer = document.getElementById('product-list');
let productItems = document.querySelectorAll('#product-list article');

const addProductBtn = document.getElementById('addProductBtn');
const addProductForm = document.getElementById('addProductForm');
const cancelBtn = document.getElementById('cancelBtn');

const newNameInput = document.getElementById('newProductName');
const newPriceInput = document.getElementById('newProductPrice');
const newDescInput = document.getElementById('newProductDesc');
const errorMsg = document.getElementById('errorMsg'); 


// =================================================================
// HÀM CHUNG
// =================================================================

// Hàm đóng form và reset trạng thái
const closeAddForm = () => {
    addProductForm.classList.add('hidden');
    addProductForm.reset();
    addProductBtn.textContent = '➕ Thêm sản phẩm';
    errorMsg.textContent = ''; 
};

// =================================================================
// XỬ LÝ TÌM KIẾM
// =================================================================

const handleSearch = () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    // Cập nhật lại danh sách sản phẩm sau mỗi lần tìm kiếm
    productItems = document.querySelectorAll('#product-list article'); 

    productItems.forEach(product => {
        const productName = product.querySelector('h3').textContent.toLowerCase();
        
        if (productName.includes(searchTerm)) {
            product.style.display = 'block'; 
        } else {
            product.style.display = 'none';
        }
    });
};

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('input', handleSearch); 


// =================================================================
// XỬ LÝ FORM THÊM SẢN PHẨM
// =================================================================

// Gắn sự kiện click cho nút "Thêm sản phẩm" (Toggle hiển thị Form)
addProductBtn.addEventListener('click', () => {
    addProductForm.classList.toggle('hidden');
    
    if (addProductForm.classList.contains('hidden')) {
        closeAddForm(); 
    } else {
        addProductBtn.textContent = '❌ Đóng form thêm';
        newNameInput.focus();
    }
});

// Gắn sự kiện click cho nút "Hủy"
cancelBtn.addEventListener('click', closeAddForm);


// Bắt sự kiện submit form
addProductForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Ngăn chặn reload trang
    
    const name = newNameInput.value.trim();
    const priceStr = newPriceInput.value.trim();
    const desc = newDescInput.value.trim();

    // 1. Validation (Kiểm tra rỗng) - Dừng im lặng nếu thất bại
    if (name === '' || priceStr === '' || desc === '') {
        return; 
    }
    
    const price = parseFloat(priceStr);
    
    // 2. Validation (Kiểm tra số và > 0) - Dừng im lặng nếu thất bại
    if (isNaN(price) || price <= 0) {
        return;
    }

    errorMsg.textContent = ""; 
    
    // 3. TẠO PHẦN TỬ SẢN PHẨM MỚI
    const newItem = document.createElement('article');
    // Quan trọng: Sử dụng giá trị đã kiểm tra từ input
    newItem.innerHTML = `
        <h3>${name}</h3>
        <div class="image-container">
            <img src="https://sf-static.upanhlaylink.com/img/image_202510241e96347aa8431bdc03489285bc0344f4.jpg" alt="${name}">
        </div>
        <p>${desc}</p>
        <p>Giá: <span style="font-weight: bold;">${price.toLocaleString('vi-VN')}</span> VNĐ</p>
    `;

    // 4. CHÈN VÀO DOM (prepend để thêm vào đầu danh sách)
    // Nếu allProductsContainer là null, code sẽ dừng lại ở đây (xem lại ID)
    allProductsContainer.prepend(newItem);
    
    // 5. Đóng form và Reset
    closeAddForm(); 

    // 6. Cập nhật tìm kiếm
    handleSearch(); 
});