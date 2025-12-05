var typed = new Typed('.auto-type', {
    // Danh sách các chữ sẽ thay đổi
    strings: [
        "Web Designer", 
        "Developer Front end", 
        "Graphic Designer"
    ],
    typeSpeed: 100,  // Tốc độ gõ (càng nhỏ càng nhanh)
    backSpeed: 50,   // Tốc độ xóa (càng nhỏ càng nhanh)
    backDelay: 1000, // Chờ 1 giây trước khi xóa
    loop: true       // Lặp lại vô tận
});
/* --- 2. Xử lý chuyển Tab (About - Skills - Experience) --- */
function openTab(evt, tabName) {
    var i, tabContent, tabLinks;

    // A. Ẩn tất cả nội dung tab
    tabContent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabContent.length; i++) {
        tabContent[i].style.display = "none"; // Ẩn thường
        // Dòng dưới này để đảm bảo ẩn sạch sẽ nếu lỡ có style inline
        tabContent[i].style.setProperty("display", "none", "important"); 
    }

    // B. Xóa class "active" ở tất cả các nút
    tabLinks = document.getElementsByClassName("sec2-btn");
    for (i = 0; i < tabLinks.length; i++) {
        tabLinks[i].className = tabLinks[i].className.replace(" active", "");
    }

    // C. Hiển thị tab hiện tại (Dùng lệnh 'important' để đè CSS)
    var targetTab = document.getElementById(tabName);
    if (targetTab) {
        // Đây là chìa khóa: Ép buộc hiển thị bằng quyền ưu tiên cao nhất
        targetTab.style.setProperty("display", "block", "important");
    }

    // D. Highlight nút vừa bấm
    if (evt) {
        evt.currentTarget.className += " active";
    }
}

/* --- 3. Mặc định kích hoạt tab About khi vào trang --- */
document.addEventListener("DOMContentLoaded", function() {
    // Tự động bấm vào nút About khi web tải xong
    var defaultTab = document.getElementById("about");
    if(defaultTab) {
        defaultTab.style.setProperty("display", "block", "important");
    }
});

// Button graphic design và lập trình web
function openProdTab(evt, tabName) {
    // 1. Tìm section Production để không ảnh hưởng đến phần ở trên
    var productionSection = document.getElementById("production");
    
    // 2. Ẩn tất cả nội dung (Web & Graphic)
    var tabcontent = productionSection.getElementsByClassName("tab-content");
    for (var i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // 3. Xóa trạng thái active của nút cũ
    var tablinks = productionSection.getElementsByClassName("sec2-btn");
    for (var i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // 4. Hiện nội dung tab mới và làm sáng nút vừa bấm
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";
}