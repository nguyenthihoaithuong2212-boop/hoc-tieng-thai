// Dán cấu hình web app của dự án Firebase vào đây (Firebase console → Project settings → Your apps → Config).
// Những giá trị này không phải mật khẩu: chúng luôn hiện công khai trong trang web. Quyền truy cập dữ liệu
// được bảo vệ bằng firestore.rules (mỗi người chỉ đọc và ghi được kết quả của chính mình).
// Để null thì trang chạy ở chế độ thử, không có đăng nhập.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCku4uh2HUISir6mUowPTPwAruLm_mdPFI",
  authDomain: "hoc-tieng-thai-cfe95.firebaseapp.com",
  projectId: "hoc-tieng-thai-cfe95",
  storageBucket: "hoc-tieng-thai-cfe95.firebasestorage.app",
  messagingSenderId: "865710940021",
  appId: "1:865710940021:web:50734feb166a682f517d3c"
};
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
