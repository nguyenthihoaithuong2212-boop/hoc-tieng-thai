// Dán cấu hình web app của dự án Firebase vào đây (Firebase console → Project settings → Your apps → Config).
// Những giá trị này không phải mật khẩu: chúng luôn hiện công khai trong trang web. Quyền truy cập dữ liệu
// được bảo vệ bằng firestore.rules (mỗi người chỉ đọc và ghi được kết quả của chính mình).
// Để null thì trang chạy ở chế độ thử, không có đăng nhập.
window.FIREBASE_CONFIG = null;
/* Ví dụ:
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "ten-du-an.firebaseapp.com",
  projectId: "ten-du-an",
  storageBucket: "ten-du-an.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef"
};
*/
