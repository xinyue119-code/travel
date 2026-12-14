// 旅行手帐 设置：和衣帽间共用同一个 Firebase 项目、同一组账号
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyC79kynXY6JbaLIaDzdXq9HWsiLbXm35cU",
  authDomain: "dongyang303-f377d.firebaseapp.com",
  projectId: "dongyang303-f377d",
  storageBucket: "dongyang303-f377d.firebasestorage.app",
  messagingSenderId: "508776532029",
  appId: "1:508776532029:web:f8ad2f1e4736f7802f4254"
};
// 能看能改的两个人。name 是对方手机上看到的名字（自己看自己永远是「我」）。
// id 会存进账目里，定了就不要改；名字随时可以改。
window.MEMBERS = [
  { id: "xy", email: "yangxinyue119@gmail.com", name: "小刺猬" },
  { id: "mz", email: "zhangluxin08@gmail.com", name: "咪崽" }
];
