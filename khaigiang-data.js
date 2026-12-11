/* Dữ liệu buổi khai giảng kỳ tháng 12/2026 – tháng 7/2027.
   Môn học theo từng thứ lấy theo ankipan.net (Lớp → Phân công); giáo viên, trợ giảng lấy theo
   file "Phân bổ đội ngũ giáo viên" (cập nhật 11/12/2026). Sửa ở đây là web và trình chiếu tự cập nhật. */
window.KG = {
  term: "Kỳ tháng 12/2026 – tháng 7/2027",
  exam: "kỳ thi JLPT tháng 7/2027",
  fbGroup: "https://www.facebook.com/groups/dayconghien",
  coordinators: [
    {name:"Minh Dokkai", role:"Điều phối chung"},
    {name:"Ngọc Tâm", role:"Phó điều phối chung"},
    {name:"Hà Như Quỳnh", role:"Trợ lý phó điều phối chung"}
  ],
  values: ["Nhiệt tình","Tôn trọng giáo viên","Chăm chỉ","Tích cực","Ham học hỏi"],
  rules: [
    "Học viên chỉ được nghỉ tối đa 5 buổi trong toàn khóa, hoặc nghỉ 1 lần 3 buổi liên tiếp. Nếu vi phạm sẽ tự động bị rời khỏi lớp học, cả trên nhóm Messenger và trên web ankipan.",
    "Khóa học không ghi hình lại. Học viên cần tham gia đầy đủ các buổi học; nếu lỡ nghỉ, hãy liên hệ trợ giảng để chủ động xem lại bài."
  ],
  tools: [
    {name:"ankipan.net", url:"https://ankipan.net", desc:"Từ điển điện tử tra cứu tiếng Nhật và là không gian lớp học: đăng ký lớp, theo dõi lịch học, nội dung từng buổi."},
    {name:"superhonki.com", url:"https://www.superhonki.com", desc:"Các gói học và ôn kiến thức: từ vựng, Kanji, ngữ pháp, đề thi JLPT các năm, trò chơi ôn tập."},
    {name:"Nhóm Facebook Cống hiến", url:"https://www.facebook.com/groups/dayconghien", desc:"Nơi giáo viên và toàn thể học viên đăng câu hỏi, thảo luận và hỗ trợ lẫn nhau trong suốt khóa học."}
  ],
  funds: [
    {name:"Quỹ “Vì người nghèo” (Ủy ban Trung ương MTTQ Việt Nam)", for:"Hỗ trợ hộ nghèo, hộ cận nghèo; xóa nhà tạm, nhà dột nát; sinh kế", acc:"Agribank: 1303 9997 89999 · MB Bank: 2025", owner:"Quỹ “Vì người nghèo” Trung ương – UB TW MTTQ Việt Nam"},
    {name:"Hội Chữ thập đỏ Việt Nam", for:"Cứu trợ khẩn cấp thiên tai; hỗ trợ nạn nhân da cam; người già neo đơn; bệnh nhân nghèo", acc:"MB Bank: 2022", owner:"Trung ương Hội Chữ thập đỏ Việt Nam"},
    {name:"Quỹ Hỗ trợ bệnh nhân ung thư “Ngày mai tươi sáng”", for:"Hỗ trợ chi phí điều trị cho bệnh nhân ung thư nghèo, ưu tiên trẻ em", acc:"Agribank – CN Hà Nội 2: 1505 2013 09390", owner:"Quỹ Hỗ trợ bệnh nhân ung thư – Ngày mai tươi sáng"},
    {name:"Quỹ Bảo trợ Trẻ em Việt Nam (NFVC)", for:"Trẻ em có hoàn cảnh đặc biệt, mồ côi, khuyết tật, bệnh hiểm nghèo", acc:"Vietcombank – Sở Giao dịch: 0010 0000 00355", owner:"Quỹ Bảo trợ trẻ em Việt Nam"},
    {name:"Chương trình Tiếp sức đến trường (Báo Tuổi Trẻ)", for:"Học bổng cho tân sinh viên nghèo hiếu học", acc:"VietinBank – CN 3, TP.HCM: 113.000.006.100", owner:"Báo Tuổi Trẻ"},
    {name:"Quỹ Nạn nhân chất độc da cam/Dioxin Việt Nam (VAVA)", for:"Chăm sóc sức khỏe, phục hồi chức năng, sinh kế, nhà ở cho nạn nhân da cam/dioxin", acc:"MB Bank: 1961", owner:"Quỹ Nạn nhân chất độc da cam/dioxin Việt Nam"},
    {name:"Quỹ Tấm lòng Việt (Đài Truyền hình Việt Nam – VTV)", for:"Hỗ trợ tiền, quà cho người nghèo, hộ khó khăn, học sinh nghèo, nạn nhân thiên tai", acc:"VietinBank – CN Đống Đa, Hà Nội: 1200 0005 8888", owner:"Quỹ Tấm lòng Việt – Đài Truyền hình Việt Nam"}
  ],
  slots: {
    "5": {vn:"5:30 – 7:00", jp:"7:30 – 9:00", ca:"Sáng sớm"},
    "7": {vn:"7:30 – 9:00", jp:"9:30 – 11:00", ca:"Sáng"},
    "4": {vn:"17:30 – 19:00", jp:"19:30 – 21:00", ca:"Chiều"},
    "6": {vn:"19:30 – 21:00", jp:"21:30 – 23:00", ca:"Tối"}
  },
  levels: [
    {code:"N5", name:"HARU", kanji:"春", color:"var(--bamboo)", start:"Thứ Sáu, 11/12/2026", days:["Thứ Hai","Thứ Tư","Thứ Sáu"],
     goal:"Xây nền tảng từ con số 0: bảng chữ cái, Kanji cơ bản, ngữ pháp và từ vựng sơ cấp, đủ để thi đỗ JLPT N5 và giao tiếp những tình huống đơn giản.",
     books:[["Ngữ pháp","Minna no Nihongo Sơ cấp I (bài 1–25) + bài giảng PowerPoint"],["Kanji","Kanji Master N5 + PowerPoint"],["Từ vựng","Web Super Goi + bài kiểm tra"],["Đọc hiểu, Nghe hiểu","Tài liệu sưu tầm theo từng bài"],["Luyện đề","Đề thi thật các năm + bộ giáo trình luyện đề toàn tập"]],
     plan:[["25","bài học trong giáo trình"],["75","buổi học chính (3 buổi/bài)"],["~7","tháng đồng hành cùng nhau"]],
     planNote:"Mỗi tuần học một bài trong 3 buổi: Kanji và Từ vựng, Ngữ pháp, Đọc hiểu và Nghe hiểu. Ngoài các buổi chính, lớp có thêm buổi luyện đề để làm quen cấu trúc và áp lực thời gian của kỳ thi thật.",
     exam:{parts:[["Từ vựng – Chữ Hán","20 phút","Cách đọc, cách viết Kanji và nghĩa của từ."],["Ngữ pháp – Đọc hiểu","40 phút","Cấu trúc câu, ngữ pháp và đọc hiểu đoạn văn ngắn."],["Nghe hiểu","30 phút","Nghe hội thoại và thông báo trong tình huống thường ngày."]],
           total:"Tổng thời gian khoảng 90 phút · Thang điểm 180", pass:"Đạt khi tổng điểm từ 80/180, đồng thời phần Kiến thức ngôn ngữ – Đọc hiểu từ 38/120 và phần Nghe hiểu từ 19/60."}},
    {code:"N4", name:"NATSU", kanji:"夏", color:"var(--indigo)", start:"Thứ Tư, 09/12/2026", days:["Thứ Hai","Thứ Tư","Thứ Sáu"],
     goal:"Hoàn thiện ngữ pháp sơ cấp, mở rộng vốn từ và Kanji, phản xạ giao tiếp tốt hơn và tự tin chinh phục JLPT N4.",
     books:[["Ngữ pháp","Minna no Nihongo Sơ cấp II (bài 26–50) + bài giảng PowerPoint"],["Kanji","Kanji Master N4 + PowerPoint"],["Từ vựng","Web Super Goi + bài kiểm tra"],["Đọc hiểu, Nghe hiểu","Tài liệu sưu tầm theo từng bài"],["Luyện đề","Đề thi thật các năm + bộ giáo trình luyện đề toàn tập"]],
     plan:[["25","bài học trong giáo trình"],["75","buổi học chính (3 buổi/bài)"],["~7","tháng đồng hành cùng nhau"]],
     planNote:"Mỗi bài khóa được học trong 3 buổi liên tiếp, giúp nắm chắc ngữ pháp, từ vựng và có đủ thời gian luyện tập trước khi sang bài mới. Lớp có thêm các buổi luyện đề và đồng hành đến sát ngày thi.",
     exam:{parts:[["Từ vựng – Chữ Hán","25 phút","Cách đọc, cách viết Kanji và nghĩa của từ."],["Ngữ pháp – Đọc hiểu","55 phút","Cấu trúc câu, ngữ pháp và đọc hiểu đoạn văn."],["Nghe hiểu","35 phút","Nghe hội thoại, thông báo trong tình huống thực tế."]],
           total:"Tổng thời gian khoảng 115 phút · Thang điểm 180", pass:"Đạt khi tổng điểm từ 90/180, đồng thời phần Kiến thức ngôn ngữ – Đọc hiểu từ 38/120 và phần Nghe hiểu từ 19/60."}},
    {code:"N3", name:"AKI", kanji:"秋", color:"var(--gold)", start:"Thứ Năm, 17/12/2026", days:["Thứ Ba","Thứ Năm","Thứ Bảy"],
     goal:"Bước sang trình độ trung cấp: đọc hiểu văn bản dài hơn, nghe hiểu hội thoại tự nhiên, giao tiếp linh hoạt và đỗ JLPT N3.",
     books:[["Từ vựng","Mimikara Oboeru N3 + Web Super Goi"],["Kanji","Kanji Master N3 + PowerPoint"],["Ngữ pháp","Try! N3 / Shinkanzen + Web Super Bunpou"],["Đọc hiểu, Nghe hiểu","Shinkanzen N3"],["Luyện đề","Đề thi thật các năm + bộ giáo trình luyện đề toàn tập"]],
     plan:[["3","buổi mỗi tuần"],["~90","buổi học trong khóa"],["~7","tháng đồng hành cùng nhau"]],
     planNote:"Mỗi tuần 3 buổi: Từ vựng và Kaiwa (giao tiếp), Kanji và Ngữ pháp, Đọc hiểu và Nghe hiểu. Giai đoạn cuối khóa tập trung luyện đề sát cấu trúc đề thi thật.",
     exam:{parts:[["Từ vựng – Chữ Hán","30 phút","Cách đọc, cách viết Kanji, nghĩa và cách dùng từ."],["Ngữ pháp – Đọc hiểu","70 phút","Ngữ pháp trung cấp và đọc hiểu văn bản dài."],["Nghe hiểu","40 phút","Nghe hội thoại, bài nói tự nhiên ở tốc độ gần thực tế."]],
           total:"Tổng thời gian khoảng 140 phút · Thang điểm 180", pass:"Đạt khi tổng điểm từ 95/180, đồng thời mỗi phần (Kiến thức ngôn ngữ, Đọc hiểu, Nghe hiểu) từ 19/60."}},
    {code:"N2", name:"FUYU", kanji:"冬", color:"var(--maroon-700)", start:"Thứ Bảy, 19/12/2026", days:["Thứ Ba","Thứ Năm","Thứ Bảy"],
     goal:"Nâng tiếng Nhật lên trung – cao cấp: đọc báo, văn bản công việc, nghe hiểu nội dung dài và đỗ JLPT N2.",
     books:[["Kanji","Kanji Master N2 + PowerPoint"],["Từ vựng","Mimikara Oboeru N2 + Web Super Goi"],["Ngữ pháp","Giáo trình nội bộ + Web Super Bunpou"],["Đọc hiểu","Shinkanzen Dokkai N2"],["Nghe hiểu","Shinkanzen Choukai N2"],["Luyện đề","Đề thi thật các năm + bộ giáo trình luyện đề toàn tập"]],
     plan:[["3","buổi mỗi tuần"],["~90","buổi học trong khóa"],["~7","tháng đồng hành cùng nhau"]],
     planNote:"Mỗi tuần 3 buổi: Từ vựng và Nghe hiểu, Kanji và Ngữ pháp, Đọc hiểu (phân công cụ thể theo từng lớp bên dưới). Giai đoạn cuối khóa tập trung luyện đề sát cấu trúc đề thi thật.",
     exam:{parts:[["Từ vựng – Ngữ pháp – Đọc hiểu","105 phút","Kanji, từ vựng, ngữ pháp và đọc hiểu văn bản dài, văn bản thông tin."],["Nghe hiểu","50 phút","Nghe hiểu ý chính, chi tiết và tổng hợp thông tin."]],
           total:"Tổng thời gian khoảng 155 phút · Thang điểm 180", pass:"Đạt khi tổng điểm từ 90/180, đồng thời mỗi phần (Kiến thức ngôn ngữ, Đọc hiểu, Nghe hiểu) từ 19/60."}}
  ],
  /* d: 3 buổi trong tuần theo thứ tự ngày học; s: nội dung; gv: giáo viên; tg: trợ giảng */
  classes: [
    {lv:"N5", name:"N5 HARU 5", slot:"5", head:"Hồng Trang", d:[
      {s:"Từ vựng, Chữ Hán", gv:"Hạnh Sang", tg:"Văn Trung Hiếu"},
      {s:"Ngữ pháp", gv:"Niềm", tg:"Dương Thanh Trâm"},
      {s:"Đọc hiểu, Nghe hiểu", gv:"Kim Ngân", tg:"Nguyễn Thị Ngọc"}]},
    {lv:"N5", name:"N5 HARU 7", slot:"7", head:"Hồng Trang", d:[
      {s:"Từ vựng, Chữ Hán", gv:"Tú Trinh", tg:"Tuyết Vi"},
      {s:"Ngữ pháp", gv:"Vạn Trúc", tg:"Duyên Phạm"},
      {s:"Đọc hiểu, Nghe hiểu", gv:"Phương Thảo", tg:"Nguyễn Thị Thu Huyền"}]},
    {lv:"N5", name:"N5 HARU 4", slot:"4", head:"Lê Trang", d:[
      {s:"Từ vựng", gv:"Loan Xoăn", tg:"Bảo Anh"},
      {s:"Ngữ pháp", gv:"Lệ Cúc", tg:"Đỗ Xuân Tốt"},
      {s:"Đọc hiểu", gv:"Nguyễn Hồng Phượng", tg:"Khưu Gia Lập"}]},
    {lv:"N5", name:"N5 HARU 6", slot:"6", head:"Lê Trang", d:[
      {s:"Chữ Hán, Từ vựng", gv:"Thu Huyền", tg:"Thu Huyền Trần"},
      {s:"Đọc hiểu, Nghe hiểu", gv:"Lê Hoa", tg:"May"},
      {s:"Ngữ pháp", gv:"Cao Tuấn", tg:"Bùi Hằng"}]},
    {lv:"N4", name:"N4 NATSU 5", slot:"5", head:"Ngọc Tâm", d:[
      {s:"Chữ Hán, Từ vựng", gv:"Nguyễn Tiêu Nhất Duy", tg:"Thùy Dung"},
      {s:"Đọc hiểu, Nghe hiểu", gv:"Vương Hạnh", tg:"Tạ Thùy Linh"},
      {s:"Ngữ pháp", gv:"Ưng Thu Nguyệt", tg:"Thuý Nga"}]},
    {lv:"N4", name:"N4 NATSU 7", slot:"7", head:"Ngọc Tâm", d:[
      {s:"Ngữ pháp", gv:"Minh Ngọc", tg:"Tuyết Vi"},
      {s:"Từ vựng, Chữ Hán", gv:"Hạnh Sang", tg:"Chu Dung"},
      {s:"Đọc hiểu, Nghe hiểu", gv:"Ngô Thủy", tg:"Chu Dung"}]},
    {lv:"N4", name:"N4 NATSU 4", slot:"4", head:"Thùy Dung", d:[
      {s:"Đọc hiểu, Nghe hiểu", gv:"Bảo Minh", tg:"Hà Hạnh, Dương Trúc"},
      {s:"Ngữ pháp", gv:"Nụ", tg:"Dương Trúc"},
      {s:"Chữ Hán, Từ vựng", gv:"Bảo Minh", tg:"Ngô Thị Anh"}]},
    {lv:"N4", name:"N4 NATSU 6", slot:"6", head:"Thùy Dung", d:[
      {s:"Đọc hiểu, Nghe hiểu", gv:"Lê Hoa", tg:"Nguyễn Hiền"},
      {s:"Ngữ pháp", gv:"Trâm", tg:"Ngân Nhí"},
      {s:"Từ vựng, Chữ Hán", gv:"Chu Dung", tg:"Trang Quách"}]},
    {lv:"N3", name:"N3 AKI 5", slot:"5", head:"Hoài Linh", d:[
      {s:"Từ vựng", gv:"Như Quỳnh", tg:"Ngọc Hoàn"},
      {s:"Đọc hiểu, Nghe hiểu", gv:"Thu Hường", tg:"Mỹ Hạnh"},
      {s:"Chữ Hán, Ngữ pháp", gv:"Trần Gấm", tg:"Mỹ Hạnh"}]},
    {lv:"N3", name:"N3 AKI 7", slot:"7", head:"Hoài Linh", d:[
      {s:"Từ vựng", gv:"Thảo Thảo", tg:"Phương Thảo"},
      {s:"Chữ Hán, Ngữ pháp", gv:"Phúc Hiển", tg:"Bé Hoan"},
      {s:"Đọc hiểu, Nghe hiểu", gv:"Hoài Linh", tg:"Xuân Nguyệt"}]},
    {lv:"N3", name:"N3 AKI 4", slot:"4", head:"Hoàng Quỳnh", d:[
      {s:"Chữ Hán, Ngữ pháp", gv:"Phạm Giang", tg:"Bé Hoan"},
      {s:"Đọc hiểu, Nghe hiểu", gv:"Anh Đào", tg:"Bùi Thị Hằng"},
      {s:"Từ vựng", gv:"Nguyệt Nguyễn", tg:"Yến Yến"}]},
    {lv:"N3", name:"N3 AKI 6", slot:"6", head:"Hoàng Quỳnh", d:[
      {s:"Từ vựng", gv:"Đỗ Đức Duy", tg:"Ngân Nhí, Dương Hà"},
      {s:"Đọc hiểu, Nghe hiểu", gv:"Đỗ Thị Thúy", tg:"Dương Hà"},
      {s:"Chữ Hán, Ngữ pháp", gv:"Ưng Thu Nguyệt", tg:"MT Tiên"}]},
    {lv:"N2", name:"N2 FUYU 5", slot:"5", head:"Nguyễn Liên", d:[
      {s:"Đọc hiểu", gv:"Kiều Anh", tg:"Mỹ Trang"},
      {s:"Chữ Hán, Ngữ pháp", gv:"Nguyễn Dương", tg:"Ngọc Hoàn, Hồng Nhung"},
      {s:"Từ vựng, Nghe hiểu", gv:"Kim Phụng", tg:"Thái"}]},
    {lv:"N2", name:"N2 FUYU 7", slot:"7", head:"Nguyễn Liên", d:[
      {s:"Đọc hiểu", gv:"Trần Gấm", tg:"Tú Trinh"},
      {s:"Chữ Hán, Ngữ pháp", gv:"Nguyễn Liên", tg:"Lê Ngọc, Nguyễn Dương"},
      {s:"Từ vựng, Nghe hiểu", gv:"Kiều Anh", tg:"Nguyễn Dương"}]},
    {lv:"N2", name:"N2 FUYU 4.2", slot:"4", head:"Lê Hoa", d:[
      {s:"Ngữ pháp, Đọc hiểu", gv:"Thu Hằng", tg:"Nguyễn Hiền"},
      {s:"Chữ Hán", gv:"Nam Nguyễn", tg:"Nguyễn Hiền"},
      {s:"Từ vựng, Nghe hiểu", gv:"Kim Phụng", tg:"Phạm Giang"}]},
    {lv:"N2", name:"N2 FUYU 6", slot:"6", head:"Lê Hoa", d:[
      {s:"Chữ Hán, Ngữ pháp", gv:"Phương Chi (từ tháng 2/2027: cô Anh Đào)", tg:"Anh Đào"},
      {s:"Đọc hiểu", gv:"Thu Hằng", tg:"Kim Dung"},
      {s:"Từ vựng, Nghe hiểu", gv:"Thu Hằng", tg:"Minh Ngọc"}]}
  ]
};
