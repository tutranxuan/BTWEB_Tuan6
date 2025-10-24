
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');


const addProductBtn = document.getElementById('addProductBtn');
const addProductForm = document.getElementById('addProductForm');

const allProducts = document.querySelectorAll('#sach article');

/* XỬ LÝ SỰ KIỆN TÌM KIẾM SẢN PHẨM */

// Hàm xử lý logic tìm kiếm
const handleSearch = () => {
    // Lấy giá trị tìm kiếm và chuyển về chữ thường để so sánh không phân biệt hoa/thường
    const searchTerm = searchInput.value.toLowerCase().trim();

    // Duyệt qua tất cả các sản phẩm
    allProducts.forEach(product => {
        const productNameElement = product.querySelector('h3');

        // Kiểm tra xem đã lấy được tên sản phẩm chưa
        if (!productNameElement) {
            console.warn("Không tìm thấy <h3> trong một article sản phẩm.");
            return; // Bỏ qua sản phẩm này
        }
        
        const productName = productNameElement.textContent.toLowerCase();
        
        //Kiểm tra tên sản phẩm có chứa từ khóa tìm kiếm hay không
        if (productName.includes(searchTerm)) {
            // Nếu CÓ, hiển thị sản phẩm đó
            // Dùng style.display = "block"
            product.style.display = 'block'; 
        } else {
            // Nếu KHÔNG, ẩn sản phẩm đó đi
            // Dùng style.display = "none"
            product.style.display = 'none';
        }
    });
};

// 8. Gắn sự kiện 'click' vào nút tìm kiếm
searchBtn.addEventListener('click', handleSearch);

// Gắn sự kiện 'keyup' (hoặc 'input') cho ô tìm kiếm để lọc ngay khi gõ
searchInput.addEventListener('input', handleSearch);



/* XỬ LÝ SỰ KIỆN "THÊM SẢN PHẨM"  */

//  Gắn sự kiện click cho nút "Thêm sản phẩm"
addProductBtn.addEventListener('click', () => {
    // Ngăn chặn hành động mặc định của nút (nếu nó là type="button" thì không cần)
    // Nếu nút nằm trong form, dùng e.preventDefault()

    // Sử dụng classList.toggle("hidden") để ẩn/hiện form
    addProductForm.classList.toggle('hidden');
    
    // Đổi chữ trên nút để người dùng biết form đang ở trạng thái nào
    if (addProductForm.classList.contains('hidden')) {
        addProductBtn.textContent = '➕ Thêm sản phẩm';
    } else {
        addProductBtn.textContent = '❌ Đóng form thêm';
    }

    // (Tùy chọn) Focus vào trường nhập liệu đầu tiên khi form hiện ra
    if (!addProductForm.classList.contains('hidden')) {
        document.getElementById('newProductName').focus();
    }
});


// (Tùy chọn) Xử lý sự kiện submit form thêm sản phẩm
addProductForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Ngăn chặn form submit và tải lại trang
    alert("Chức năng thêm sản phẩm đã được kích hoạt. Dữ liệu đã được lấy nhưng chưa lưu vào DOM.");
    
    // Sau khi thêm thành công, ẩn form đi
    addProductForm.classList.add('hidden');
    addProductBtn.textContent = '➕ Thêm sản phẩm';
    addProductForm.reset(); // Xóa dữ liệu đã nhập
});

