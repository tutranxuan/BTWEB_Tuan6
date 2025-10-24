// =================================================================
// CHUẨN BỊ - Dữ liệu Mẫu (Dùng để khởi tạo LocalStorage lần đầu)
// =================================================================

const INITIAL_PRODUCTS = [
    { 
        name: "Lập Trình Web Cơ Bản", 
        price: 125000, 
        desc: "Cuốn sách cung cấp kiến thức nền tảng vững chắc về HTML5, CSS3 và JavaScript. Lý tưởng cho người mới bắt đầu.", 
        imageURL:"https://sf-static.upanhlaylink.com/img/image_2025102415632d5eae56a847d35e94ffb5de6bc5.jpg"
    },
    { 
        name: "Trí Tuệ Nhân Tạo Ứng Dụng", 
        price: 180000, 
        desc: "Khám phá các thuật toán Machine Learning từ cơ bản đến nâng cao và các case study ứng dụng thực tế." ,
        imageURL:"https://sf-static.upanhlaylink.com/img/image_2025102493683b321ffbef2e7b42e21ead7475c5.jpg"
    },
    { 
        name: "Tuyển Tập Văn Học Cổ Điển", 
        price: 99000, 
        desc: "Tuyển tập những tác phẩm kinh điển vượt thời gian, là báu vật không thể thiếu trong tủ sách của mọi người." ,
        imageURL:"https://sf-static.upanhlaylink.com/img/image_202510240fa86a3007695cddc1d7680560fd3194.jpg"
    }
];

// =================================================================
// Lấy các phần tử DOM (Đã sửa ID để khớp với HTML/CSS cuối cùng)
// =================================================================

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const allProductsContainer = document.getElementById('product-list');
let productItems; // Sẽ được cập nhật sau khi render

const addProductBtn = document.getElementById('addProductBtn');
const addProductForm = document.getElementById('addProductForm');
const cancelBtn = document.getElementById('cancelBtn');

// DOM mới cho Lọc giá
const sortPriceAscBtn = document.getElementById('sortPriceAscBtn');
const sortPriceDescBtn = document.getElementById('sortPriceDescBtn');

const newNameInput = document.getElementById('newProductName');
const newPriceInput = document.getElementById('newProductPrice');
const newDescInput = document.getElementById('newProductDesc');
const errorMsg = document.getElementById('errorMsg'); 

let products = []; // Mảng chứa dữ liệu sản phẩm, được tải từ LocalStorage


// =================================================================
// HÀM CHUNG: RENDER, LOAD VÀ SAVE DỮ LIỆU
// =================================================================

/**
 * Hàm lưu mảng products vào LocalStorage
 */
const saveProducts = () => {
    localStorage.setItem('products', JSON.stringify(products));
};

/**
 * Hàm tạo HTML cho một sản phẩm và thêm vào DOM
 * @param {object} product - Đối tượng sản phẩm
 */
const createProductHTML = (product) => {
    const newItem = document.createElement('article');
    const imageSource = product.imageURL 
        ? product.imageURL 
        : `https://sf-static.upanhlaylink.com/img/image_202510241e96347aa8431bdc03489285bc0344f4.jpg`;

    newItem.innerHTML = `
        <h3>${product.name}</h3>
        <div class="image-container">
            <img src="${imageSource}" alt="${product.name}">
        </div>
        <p>Mô tả ngắn: ${product.desc}</p>
        <p>Giá: <span style="font-weight: bold;">${product.price.toLocaleString('vi-VN')}</span> VNĐ</p>
    `;
    allProductsContainer.prepend(newItem);
};

/**
 * Hàm xóa và render lại toàn bộ danh sách sản phẩm từ mảng products
 */
const renderProducts = () => {
    // Xóa nội dung cũ trong container
    allProductsContainer.innerHTML = ''; 
    
    // Render sản phẩm từ mảng dữ liệu
    products.forEach(product => {
        createProductHTML(product);
    });
    
    // Cập nhật NodeList cho tìm kiếm
    productItems = document.querySelectorAll('#product-list article');
};

/**
 * Tải dữ liệu từ LocalStorage hoặc khởi tạo dữ liệu mẫu
 */
const loadProducts = () => {
    const storedProducts = localStorage.getItem('products');
    
    if (storedProducts) {
        // Nếu có dữ liệu, parse JSON
        products = JSON.parse(storedProducts);
    } else {
        // Nếu chưa có, khởi tạo với dữ liệu mẫu và lưu lại lần đầu
        products = INITIAL_PRODUCTS;
        saveProducts();
    }
    
    // Hiển thị sản phẩm ra giao diện
    renderProducts();
};

// =================================================================
// HÀM CHUNG: LOGIC KHÁC
// =================================================================

// Hàm đóng form
const closeAddForm = () => {
    addProductForm.classList.add('hidden');
    addProductForm.reset();
    addProductBtn.textContent = '➕ Thêm sản phẩm';
    errorMsg.textContent = ''; 
};

// XỬ LÝ TÌM KIẾM 
const handleSearch = () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    productItems = document.querySelectorAll('#product-list article'); 

    productItems.forEach(product => {
        const productNameElement = product.querySelector('h3');
        if (!productNameElement) return; 
        
        const productName = productNameElement.textContent.toLowerCase();
        
        if (productName.includes(searchTerm)) {
            product.style.display = 'block'; 
        } else {
            product.style.display = 'none';
        }
    });
};

// XỬ LÝ LỌC VÀ SẮP XẾP
/**
 * Hàm sắp xếp sản phẩm theo giá
 * @param {string} order - 'asc' (tăng dần) hoặc 'desc' (giảm dần)
 */
const sortProductsByPrice = (order) => {
    // Sắp xếp mảng products
    products.sort((a, b) => {
        if (order === 'asc') {
            return a.price - b.price; // Tăng dần: a < b thì a đứng trước
        } else {
            return b.price - a.price; // Giảm dần: b < a thì b đứng trước
        }
    });

    // Render lại giao diện sau khi sắp xếp
    renderProducts();
    // Đảm bảo kết quả lọc (nếu có) vẫn được áp dụng
    handleSearch(); 
};


// =================================================================
// XỬ LÝ SỰ KIỆN VÀ KHỞI TẠO
// =================================================================

// Tải dữ liệu khi trang web được load
window.addEventListener('load', loadProducts); 

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('input', handleSearch); 

// Gắn sự kiện cho các nút Lọc nâng cao
sortPriceAscBtn.addEventListener('click', () => {
    sortProductsByPrice('asc');
});

sortPriceDescBtn.addEventListener('click', () => {
    sortProductsByPrice('desc');
});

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
    event.preventDefault(); 
    
    const name = newNameInput.value.trim();
    const priceStr = newPriceInput.value.trim();
    const desc = newDescInput.value.trim();

    // Validation (Kiểm tra rỗng)
    if (name === '' || priceStr === '' || desc === '') {
        return; 
    }
    
    const price = parseFloat(priceStr);
    
    // Validation (Kiểm tra số và > 0)
    if (isNaN(price) || price <= 0) {
        return;
    }

    // 1. Tạo đối tượng sản phẩm mới
    const newProduct = {
        name: name,
        price: price,
        desc: desc,
        imageURL: null
    };
    
    // 2. Thêm vào mảng dữ liệu (đầu danh sách)
    products.unshift(newProduct);

    // 3. Lưu mảng mới vào LocalStorage
    saveProducts();

    // 4. Render lại giao diện
    renderProducts();
    
    // 5. Đóng form
    closeAddForm(); 

    // 6. Gọi lại tìm kiếm để sản phẩm mới hiện ra nếu đang có lọc
    handleSearch(); 
});