/* ===== CHỈNH SỬA THÔNG TIN Ở ĐÂY / EDIT YOUR INFO HERE ===== */
window.SITE = {
  name: { vi: "Cơ sở sản xuất trà Nam Phúc", en: "Nam Phuc Tea Manufacturing Facility" },
  // Để trống ("") thì trang hiển thị "Đang cập nhật". Leave empty to show "To be updated".
  contact: {
    address: { vi: "Làng HLang Ngol, xã Ia Pia, tỉnh Gia Lai", en: "Hamlet HLang Ngol, Ia Pia Commune, Gia Lai Province" },
    phone: "0386 596 926",      // ví dụ: "0901 234 567"
    zalo: "0386 596 926",       // ví dụ: "0901 234 567"
    email: "Tranamphuc85@gmail.com",      // ví dụ: "lienhe@namphuc.vn"
    hours: { vi: "Mở của: 8-17h", en: "Open: 8-17h" },
    facebook: "https://www.facebook.com/tranamphuc"    // ví dụ: "https://facebook.com/..."
  }
};

window.CATEGORIES = [
  { id: "tea",    vi: "Trà",                en: "Teas" },
  { id: "powder", vi: "Bột và viên ngậm",   en: "Powders and lozenges" },
  { id: "spice",  vi: "Gia vị và cà phê",   en: "Spices and coffee" }
];

/* Ảnh thật: đặt file images/products/<id>.jpg — trang sẽ tự dùng thay cho ảnh minh họa .svg */
window.PRODUCTS = [
  { id: "an-nhien-mang-cau", cat: "tea",
    name: { vi: "Trà An Nhiên Mãng Cầu", en: "An Nhien Soursop Tea" },
    ing:  { vi: "100% thịt trái mãng cầu xiêm xanh già nguyên chất, sấy khô.", en: "100% pure flesh of mature green soursop, dried." },
    points: {
      vi: ["Giữ vị hậu ngọt thanh, hương thơm dịu tự nhiên.", "Dễ pha, dễ uống; bảo quản được lâu hơn quả tươi.", "Từ trái mãng cầu giàu vitamin C, B1, B2 và chất chống oxy hóa tự nhiên.", "Thức uống thanh mát, thích hợp thưởng thức mỗi ngày."],
      en: ["Retains a mild, sweet aftertaste and a delicate natural aroma.", "Easy to prepare; keeps longer than fresh fruit.", "Made from soursop, which contains vitamins C, B1, B2 and natural antioxidants.", "A refreshing tea to enjoy every day."] } },
  { id: "dau-den-xanh-long", cat: "tea",
    name: { vi: "Trà Đậu Đen Xanh Lòng", en: "Green-Kernel Black Bean Tea" },
    ing:  { vi: "100% đậu đen xanh lòng nguyên chất.", en: "100% pure green-kernel black beans." },
    points: {
      vi: ["Thức uống thanh mát, giải khát, thích hợp những ngày nắng nóng.", "Vỏ đen và hạt đậu giàu anthocyanin, flavonoid, vitamin và khoáng chất.", "Cung cấp chất xơ và các vi khoáng như kali, magie, sắt, folate, vitamin nhóm B."],
      en: ["A refreshing, thirst-quenching tea for hot days.", "The black skin and the bean are rich in anthocyanins, flavonoids, vitamins and minerals.", "Provides fiber and trace minerals such as potassium, magnesium, iron, folate and B vitamins."] } },
  { id: "bot-chuoi-xanh", cat: "powder",
    name: { vi: "Bột Tinh Hoa Chuối Xanh", en: "Green Banana Essence Powder" },
    ing:  { vi: "Làm từ trái chuối sứ xanh già, trồng thuần tự nhiên trong vườn.", en: "Made from mature green Sứ bananas, grown naturally in our own orchards." },
    points: {
      vi: ["Tự nhiên chứa tinh bột kháng và chất xơ.", "Chứa kali và chất chống oxy hóa tự nhiên.", "Phù hợp để bổ sung vào chế độ ăn uống lành mạnh."],
      en: ["Naturally contains resistant starch and dietary fiber.", "Contains potassium and natural antioxidants.", "A natural addition to a balanced diet."] } },
  { id: "vien-ngam-gung", cat: "powder",
    name: { vi: "Viên Ngậm Gừng Núi", en: "Mountain Ginger Lozenges" },
    ing:  { vi: "Gừng sẻ núi Chư Gó, đường phèn, mật ong, chanh muối, muối.", en: "Wild mountain ginger from Chu Go, rock sugar, honey, salted lemon, salt." },
    points: {
      vi: ["Hòa quyện vị cay ấm của gừng, vị ngọt của mật ong, đường phèn và vị chua mặn của chanh muối.", "Hương vị ấm áp, thường được thưởng thức khi thời tiết se lạnh hoặc thay đổi."],
      en: ["A blend of warming ginger, sweet honey and rock sugar, and tangy salted lemon.", "A warming flavor, traditionally enjoyed in cool or changing weather."] },
    usage: { vi: "Ngậm trực tiếp hoặc hòa vào ly nước ấm để uống.", en: "Dissolve slowly in the mouth, or dissolve in a glass of warm water and drink." } },
  { id: "tieu-rang", cat: "spice",
    name: { vi: "Tiêu Rang Chín Cây", en: "Tree-Ripened Roasted Pepper" },
    ing:  { vi: "Tiêu trồng thuần tự nhiên, chọn lọc trái chín cây, rang thơm.", en: "Naturally grown pepper, hand-selected at full tree-ripened maturity and aromatically roasted." },
    points: {
      vi: ["Hương thơm đậm, vị cay đặc trưng."],
      en: ["A rich aroma and the distinctive pungency of pepper."] },
    usage: { vi: "Dùng làm gia vị nêm nếm, chế biến món ăn.", en: "A seasoning for cooking and flavoring dishes." } },
  { id: "ca-phe-hat", cat: "spice",
    name: { vi: "Cà Phê Hạt Nhân Chín 100%", en: "100% Ripe-Bean Roasted Coffee" },
    ing:  { vi: "100% cà phê nhân chín tuyển chọn, nguyên chất.", en: "100% pure, carefully selected ripe coffee beans." },
    points: {
      vi: ["Dạng hạt rang nguyên chất.", "Nguyên liệu từ trái chín đạt độ đường và hương vị tối ưu.", "Thức uống giúp tăng sự tỉnh táo."],
      en: ["Roasted whole beans.", "Made from ripe cherries at optimal sugar content and flavor.", "A beverage that helps boost alertness."] } },
  { id: "ca-phe-bot", cat: "spice",
    name: { vi: "Cà Phê Bột Nhân Chín 100%", en: "100% Ripe-Bean Ground Coffee" },
    ing:  { vi: "100% cà phê nhân chín tuyển chọn, nguyên chất.", en: "100% pure, carefully selected ripe coffee beans." },
    points: {
      vi: ["Dạng bột, phù hợp pha phin.", "Nguyên liệu từ trái chín đạt độ đường và hương vị tối ưu.", "Thức uống giúp tăng sự tỉnh táo."],
      en: ["Ground coffee, suited to Vietnamese phin brewing.", "Made from ripe cherries at optimal sugar content and flavor.", "A beverage that helps boost alertness."] } }
];
