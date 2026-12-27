// Lấy danh sách tài khoản từ localStorage
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Lưu danh sách tài khoản
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Xử lý đăng ký
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        const users = getUsers();

        // Kiểm tra mật khẩu
        if (password.length < 6) {
            showMessage(message, "Mật khẩu phải có ít nhất 6 ký tự!", "error");
            return;
        }

        // Kiểm tra xác nhận mật khẩu
        if (password !== confirmPassword) {
            showMessage(message, "Mật khẩu xác nhận không khớp!", "error");
            return;
        }

        // Kiểm tra email đã tồn tại
        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            showMessage(message, "Email đã được đăng ký!", "error");
            return;
        }

        // Tạo tài khoản mới
        const newUser = {
            fullname: fullname,
            email: email,
            password: password
        };

        users.push(newUser);

        // Lưu vào localStorage
        saveUsers(users);

        showMessage(message, "Đăng ký thành công!", "success");

        registerForm.reset();

        // Chuyển sang trang đăng nhập
        setTimeout(() => {
            window.location.href = "../login/login.html";
        }, 1500);
    });
}

// Xử lý đăng nhập
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const users = getUsers();

        // Tìm tài khoản
        const user = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (user) {
            showMessage(message, "Đăng nhập thành công!", "success");

            // Lưu thông tin người đang đăng nhập
            localStorage.setItem("currentUser", JSON.stringify({
                fullname: user.fullname,
                email: user.email
            }));

            setTimeout(() => {
                alert("Xin chào " + user.fullname + "!");
                // Có thể chuyển đến trang chủ tại đây
                window.location.href = "../home/home.html";
            }, 500);

        } else {
            showMessage(message, "Email hoặc mật khẩu không chính xác!", "error");
        }
    });
}

// Hàm hiển thị thông báo
function showMessage(element, content, type) {
    element.textContent = content;
    element.className = "message " + type;
}
