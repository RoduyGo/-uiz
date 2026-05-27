const initialQuestions = [
  {
    "id": 1,
    "chapter": 1,
    "question": "Tư tưởng Hồ Chí Minh có vị trí như thế nào trong hệ thống tư tưởng Đảng Cộng sản Việt Nam?",
    "answers": [
      "Là một bộ phận trong hệ thống tư tưởng của Đảng",
      "Là bộ phận quan trọng trong hệ thống tư tưởng của Đảng",
      "Là bộ phận rất quan trọng trong hệ thống tư tưởng của Đảng",
      "Là bộ phận nền tảng, kim chỉ nam cho hành động của Đảng"
    ],
    "correct_answer": "Là bộ phận nền tảng, kim chỉ nam cho hành động của Đảng",
    "correct_index": 3
  },
  {
    "id": 2,
    "chapter": 1,
    "question": "Theo định nghĩa của Đại hội XI, tư tưởng Hồ Chí Minh là:",
    "answers": [
      "Hệ thống các quan điểm về cách mạng thế giới.",
      "Hệ thống quan điểm toàn diện và sâu sắc về cách mạng Việt Nam.",
      "Hệ thống các quan điểm về xây dựng Đảng.",
      "Hệ thống quan điểm về phát triển kinh tế."
    ],
    "correct_answer": "Hệ thống quan điểm toàn diện và sâu sắc về cách mạng Việt Nam.",
    "correct_index": 1
  },
  {
    "id": 3,
    "chapter": 1,
    "question": "Yếu tố nào là cơ sở thế giới quan và phương pháp luận của tư tưởng Hồ Chí Minh?",
    "answers": [
      "Tư tưởng Hồ Chí Minh.",
      "Chủ nghĩa Mác-Lênin.",
      "Chủ nghĩa yêu nước.",
      "Tinh hoa văn hóa nhân loại."
    ],
    "correct_answer": "Chủ nghĩa Mác-Lênin.",
    "correct_index": 1
  },
  {
    "id": 4,
    "chapter": 1,
    "question": "Chọn cụm từ đúng điền vào chỗ trống [….. ]: Theo Hồ Chí Minh: “Muốn cứu nước và […...] không con đường nào khác con đường […... ]”.",
    "answers": [
      "Giải phóng dân tộc; cách mạng vô sản;",
      "Giành độc lập; cách mạng vô sản;",
      "Giải phóng dân tộc; cách mạng tư sản;",
      "Giành độc lập, tự do; cách mạng văn hóa;"
    ],
    "correct_answer": "Giải phóng dân tộc; cách mạng vô sản;",
    "correct_index": 0
  },
  {
    "id": 5,
    "chapter": 1,
    "question": "Mục đích của tư tưởng Hồ Chí Minh là gì?",
    "answers": [
      "Giải phóng dân tộc",
      "Giải phóng các dân tộc thuộc địa",
      "Giải phóng dân tộc, giải phóng giai cấp và giải phóng con người",
      "Giải phóng giai cấp và giải phóng con người"
    ],
    "correct_answer": "Giải phóng dân tộc, giải phóng giai cấp và giải phóng con người",
    "correct_index": 2
  },
  {
    "id": 6,
    "chapter": 1,
    "question": "Năm 1941, Nguyễn Ái Quốc viết một tác phẩm có câu mở đầu: \"Dân ta phải biết sử ta. Cho tường gốc tích nước nhà Việt Nam\". Đó là tác phẩm:",
    "answers": [
      "\"Đừờng kách mệnh\"",
      "\"Lịch sử nước ta\"",
      "\"Bài ca du kích\"",
      "Di chúc"
    ],
    "correct_answer": "\"Lịch sử nước ta\"",
    "correct_index": 1
  },
  {
    "id": 7,
    "chapter": 1,
    "question": "Nội dung nào sau đây thể hiện bản chất khoa học và cách mạng của tư tưởng Hồ Chí Minh?",
    "answers": [
      "Kế thừa các giá trị văn hóa phương Đông.",
      "Vận dụng sáng tạo chủ nghĩa Mác-Lênin vào điều kiện cụ thể ở Việt Nam.",
      "Phát triển lý luận đấu tranh giai cấp.",
      "Xây dựng quân đội nhân dân"
    ],
    "correct_answer": "Vận dụng sáng tạo chủ nghĩa Mác-Lênin vào điều kiện cụ thể ở Việt Nam.",
    "correct_index": 1
  },
  {
    "id": 8,
    "chapter": 1,
    "question": "Giá trị nào sau đây là cơ sở quan trọng nhất tới sự thay đổi về chất trong tư tưởng Hồ Chí Minh?",
    "answers": [
      "Chủ nghĩa Tam Dân.",
      "Chủ nghĩa Mác-Lênin.",
      "Các tôn giáo.",
      "Các học thuyết chính trị phương Tây."
    ],
    "correct_answer": "Chủ nghĩa Mác-Lênin.",
    "correct_index": 1
  },
  {
    "id": 9,
    "chapter": 1,
    "question": "Theo văn kiện của Đảng, yếu tố nào sau đây tạo nên nền tảng tư tưởng của Đảng và cách mạng Việt Nam?",
    "answers": [
      "Tư tưởng Hồ Chí Minh.",
      "Chủ nghĩa Mác-Lênin.",
      "Tư tưởng Hồ Chí Minh và Chủ nghĩa Mác-Lênin.",
      "Các giá trị văn hóa truyền thống."
    ],
    "correct_answer": "Tư tưởng Hồ Chí Minh và Chủ nghĩa Mác-Lênin.",
    "correct_index": 2
  },
  {
    "id": 10,
    "chapter": 1,
    "question": "Hồ Chí Minh viết: “Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do” ở tác phẩm nào?",
    "answers": [
      "Đường cách mạng",
      "Tuyên ngôn độc lập",
      "Bản án chế độ thực dân Pháp",
      "Tuyên ngôn của Đảng cộng sản"
    ],
    "correct_answer": "Tuyên ngôn độc lập",
    "correct_index": 1
  },
  {
    "id": 11,
    "chapter": 1,
    "question": "Trong các truyền thống văn hoá dân tộc hình thành nên tư tưởng Hồ Chí Minh, yếu tố nào giữ vị trí hàng đầu?",
    "answers": [
      "Truyền thống đoàn kết",
      "Chủ nghĩa Mác - Lênin",
      "Chủ nghĩa yêu nước",
      "Truyền thống lao động cần cù, sáng tạo."
    ],
    "correct_answer": "Chủ nghĩa yêu nước",
    "correct_index": 2
  },
  {
    "id": 12,
    "chapter": 1,
    "question": "Hồ Chí Minh đã dùng hình tượng nào dưới đây để chỉ Chủ nghĩa tư bản?",
    "answers": [
      "Con bạch tuộc",
      "Con chim đại bàng",
      "Con đỉa hai vòi",
      "Cả 3 đáp án trên đều sai"
    ],
    "correct_answer": "Con đỉa hai vòi",
    "correct_index": 2
  },
  {
    "id": 13,
    "chapter": 1,
    "question": "Nội dung nào sau đây thuộc cơ sở thực tiễn hình thành nên tư tưởng Hồ Chí Minh?",
    "answers": [
      "Thực tiễn xã hội Việt Nam cuối thế kỷ XIX-đầu thế kỷ XX",
      "Thực tiễn thế giới cuối thế kỷ XX-đầu thế kỷ XXI",
      "Giá trị truyền thống tốt đẹp của dân tộc Việt Nam",
      "Chủ nghĩa Mác Lênin"
    ],
    "correct_answer": "Thực tiễn xã hội Việt Nam cuối thế kỷ XIX-đầu thế kỷ XX",
    "correct_index": 0
  },
  {
    "id": 14,
    "chapter": 1,
    "question": "Ý nghĩa học tập môn Tư tưởng Hồ Chí Minh là gì?",
    "answers": [
      "Góp phần nâng cao năng lực tư duy lý luận",
      "Giáo dục và thực hành đạo đức cách mạng, củng cố niềm tin khoa học gắn liền với trau dồi tình cảm cách mạng, bồi dưỡng lòng yêu nước",
      "Xây dựng, rèn luyện phương pháp và phong cách công tác",
      "Cả 3 đáp án"
    ],
    "correct_answer": "Cả 3 đáp án",
    "correct_index": 3
  },
  {
    "id": 15,
    "chapter": 1,
    "question": "Trong khái niệm Tư tưởng Hồ Chí Minh thể hiện những nội dung nào sau đây?",
    "answers": [
      "Bản chất cách mạng, khoa học của tư tưởng Hồ Chí Minh",
      "Nguồn gốc, cơ sở hình thành tư tưởng Hồ Chí Minh",
      "Ý nghĩa và giá trị của tư tưởng Hồ Chí Minh",
      "Cả 3 đáp án"
    ],
    "correct_answer": "Cả 3 đáp án",
    "correct_index": 3
  },
  {
    "id": 16,
    "chapter": 1,
    "question": "Văn kiện nào sau đây thể hiện những nội dung cơ bản của tư tưởng Hồ Chí Minh về cách mạng Việt Nam ngay từ khi Đảng ra đời?",
    "answers": [
      "Tuyên ngôn Độc lập.",
      "Cương lĩnh chính trị đầu tiên của Đảng.",
      "Luận cương chính trị.",
      "Điều lệ Đảng."
    ],
    "correct_answer": "Cương lĩnh chính trị đầu tiên của Đảng.",
    "correct_index": 1
  },
  {
    "id": 17,
    "chapter": 1,
    "question": "Nội dung nào sau đây không được thể hiện trong khái niệm Tư tưởng Hồ Chí Minh?",
    "answers": [
      "Thời gian hình thành tư tưởng Hồ Chí Minh",
      "Bản chất cách mạng, khoa học của tư tưởng Hồ Chí Minh",
      "Nguồn gốc, cơ sở hình thành tư tưởng Hồ Chí Minh",
      "Ý nghĩa và giá trị của tư tưởng Hồ Chí Minh"
    ],
    "correct_answer": "Thời gian hình thành tư tưởng Hồ Chí Minh",
    "correct_index": 0
  },
  {
    "id": 18,
    "chapter": 1,
    "question": "Đâu không phải là ý nghĩa học tập môn Tư tưởng Hồ Chí Minh?",
    "answers": [
      "Góp phần học tập tốt các môn Lý luận chính trị",
      "Góp phần nâng cao năng lực tư duy lý luận",
      "Giáo dục và thực hành đạo đức cách mạng, củng cố niềm tin khoa học gắn liền với trau dồi tình cảm cách mạng, bồi dưỡng lòng yêu nước",
      "Xây dựng, rèn luyện phương pháp và phong cách công tác"
    ],
    "correct_answer": "Góp phần học tập tốt các môn Lý luận chính trị",
    "correct_index": 0
  },
  {
    "id": 19,
    "chapter": 1,
    "question": "Đại hội nào của Đảng đã nêu rõ: “Đường lối chính trị, nền nếp làm việc và đạo đức cách mạng của Đảng ta hiện nay là đường lối, tác phong và đạo đức Hồ Chủ tịch\"?",
    "answers": [
      "Đại hội I.",
      "Đại hội II.",
      "Đại hội III.",
      "Đại hội IV."
    ],
    "correct_answer": "Đại hội II.",
    "correct_index": 1
  },
  {
    "id": 20,
    "chapter": 1,
    "question": "Tổ chức quốc tế nào đã ra nghị quyết kỷ niệm 100 năm ngày sinh của Chủ tịch Hồ Chí Minh?",
    "answers": [
      "Liên Hợp Quốc (UN).",
      "Tổ chức Y tế Thế giới (WHO).",
      "UNESCO.",
      "Hội Chữ thập đỏ quốc tế."
    ],
    "correct_answer": "UNESCO.",
    "correct_index": 2
  },
  {
    "id": 21,
    "chapter": 1,
    "question": "Theo Hồ Chí Minh, ở đời và làm người thì phải làm gì?",
    "answers": [
      "Yêu nước",
      "Thương dân.",
      "Thương nhân loại bị áp bức",
      "Cả 3 đáp án trên đều đúng."
    ],
    "correct_answer": "Cả 3 đáp án trên đều đúng.",
    "correct_index": 3
  },
  {
    "id": 22,
    "chapter": 1,
    "question": "Phương pháp luận của việc nghiên cứu Tư tưởng Hồ Chí Minh là gì?",
    "answers": [
      "Bảo đảm sự thống nhất nguyên tắc tính Đảng và tính khoa học",
      "Thống nhất lý luận và thực tiễn",
      "Quan điểm lịch sử - cụ thể",
      "Cả 3 đáp án"
    ],
    "correct_answer": "Cả 3 đáp án",
    "correct_index": 3
  },
  {
    "id": 23,
    "chapter": 1,
    "question": "Theo tài liệu, môn học Tư tưởng Hồ Chí Minh thuộc chuyên ngành nào?",
    "answers": [
      "Lịch sử Đảng.",
      "Khoa học chính trị.",
      "Xây dựng Đảng.",
      "Văn hóa học."
    ],
    "correct_answer": "Khoa học chính trị.",
    "correct_index": 1
  },
  {
    "id": 24,
    "chapter": 1,
    "question": "Nhờ tiếp thu yếu tố nào mà Nguyễn Ái Quốc đã từ một nhà yêu nước trở thành một người cộng sản?",
    "answers": [
      "Chủ nghĩa yêu nước",
      "Chủ nghĩa Mác – Lênin",
      "Chủ nghĩa tam dân",
      "Chủ nghĩa hiện sinh"
    ],
    "correct_answer": "Chủ nghĩa Mác – Lênin",
    "correct_index": 1
  },
  {
    "id": 25,
    "chapter": 1,
    "question": "Cuộc vận động “Học tập và làm theo tấm gương đạo đức Hồ Chí Minh” được Đảng ta phát động cho đối tượng nào?",
    "answers": [
      "Toàn thể cán bộ công chức",
      "Cho công nhân, nông dân và trí thức",
      "Trong toàn Đảng và hệ thống chính trị",
      "Toàn thể đảng viên"
    ],
    "correct_answer": "Trong toàn Đảng và hệ thống chính trị",
    "correct_index": 2
  },
  {
    "id": 26,
    "chapter": 1,
    "question": "Chọn cùm từ thích hợp điền vào chỗ trống [……] theo tư tưởng Hồ Chí Minh.  “Muốn người ta giúp cho thì trước hết mình phải [……]”",
    "answers": [
      "Giúp người ta trước",
      "Tự giúp lấy mình đã",
      "Tự cố gắng đứng dậy",
      "Kêu gọi sự giúp đỡ"
    ],
    "correct_answer": "Tự giúp lấy mình đã",
    "correct_index": 1
  },
  {
    "id": 27,
    "chapter": 1,
    "question": "Tư tưởng Hồ Chí Minh được hình thành và phát triển qua mấy giai đoạn?",
    "answers": [
      "3 giai đoạn",
      "4 giai đoạn",
      "5 giai đoạn",
      "6 giai đoạn"
    ],
    "correct_answer": "5 giai đoạn",
    "correct_index": 2
  },
  {
    "id": 28,
    "chapter": 1,
    "question": "Khẳng định của Đảng Cộng sản Việt Nam: “Đường lối chính trị, nề nếp làm việc và đạo đức của Đảng ta hiện nay là đường lối, tác phong và đạo đức cách mạng của Hồ Chủ tịch…Toàn Đảng hãy ra sức học tập đường lối chinh trị, tác phong, đạo đức cách mạng của Hồ Chủ tịch” xuất hiện vào năm nào?",
    "answers": [
      "Năm 1951",
      "Năm 1938",
      "Năm 1941",
      "Năm 1930"
    ],
    "correct_answer": "Năm 1951",
    "correct_index": 0
  },
  {
    "id": 29,
    "chapter": 1,
    "question": "Đâu là con đường phát triển của dân tộc Việt Nam theo tư tưởng Hồ Chí Minh?",
    "answers": [
      "Độc lập dân tộc.",
      "Chủ nghĩa xã hội.",
      "Độc lập dân tộc gắn liền với chủ nghĩa xã hội.",
      "Chủ nghĩa cộng sản"
    ],
    "correct_answer": "Độc lập dân tộc gắn liền với chủ nghĩa xã hội.",
    "correct_index": 2
  },
  {
    "id": 30,
    "chapter": 1,
    "question": "Lực lượng cách mạng theo tư tưởng Hồ Chí Minh là?",
    "answers": [
      "Công nhân.",
      "Nông dân.",
      "Toàn thể nhân dân Việt Nam yêu nước.",
      "Trí thức."
    ],
    "correct_answer": "Toàn thể nhân dân Việt Nam yêu nước.",
    "correct_index": 2
  },
  {
    "id": 31,
    "chapter": 1,
    "question": "Khi nghiên cứu về Cách mạng tư sản Mỹ (1776) và cách mạng tư sản Pháp (1789), Hồ Chí Minh xác định đó là những cuộc cách mạng như thế nào?",
    "answers": [
      "Chưa trọn vẹn",
      "Không thành công",
      "Thắng lợi",
      "Không đến nơi (không triệt để)"
    ],
    "correct_answer": "Không đến nơi (không triệt để)",
    "correct_index": 3
  },
  {
    "id": 32,
    "chapter": 1,
    "question": "Phong trào Đông Du (1906 -1908) do ai lãnh đạo?",
    "answers": [
      "Hồ Chí Minh",
      "Phan Bội Châu",
      "Nguyễn Thái Học",
      "Phan Chu Trinh"
    ],
    "correct_answer": "Phan Bội Châu",
    "correct_index": 1
  },
  {
    "id": 33,
    "chapter": 1,
    "question": "Đối tượng nghiên cứu của môn tư tưởng Hồ Chí Minh?",
    "answers": [
      "Quá trình sản sinh tư tưởng Hồ Chí Minh",
      "Quá trình hiện thực hóa tư tưởng Hồ Chí Minh",
      "Quá trình sản sinh và hiện thực hóa tư tưởng Hồ Chí Minh",
      "Quá trình Đảng Cộng sản vận dụng tư tưởng Hồ Chí Minh"
    ],
    "correct_answer": "Quá trình sản sinh và hiện thực hóa tư tưởng Hồ Chí Minh",
    "correct_index": 2
  },
  {
    "id": 34,
    "chapter": 1,
    "question": "Năm nào Ban Chấp hành Trung ương Đảng tôn vinh Hồ Chí Minh là “Anh hùng dân tộc vĩ đại\"?",
    "answers": [
      "1965",
      "1969",
      "1975",
      "1976"
    ],
    "correct_answer": "1969",
    "correct_index": 1
  },
  {
    "id": 35,
    "chapter": 1,
    "question": "Đại hội VI của Đảng (12-1986) đã đề ra đường lối đổi mới toàn diện ở nước ta, trong đó nhấn mạnh điều gì?",
    "answers": [
      "Phát triển kinh tế thị trường định hướng xã hội chủ nghĩa.",
      "Mở rộng quan hệ đối ngoại.",
      "Đảng ta phải nắm vững bản chất cách mạng và khoa học của chủ nghĩa Mác - Lênin, kế thừa di sản quý báu về tư tưởng và lý luận cách mạng của Chủ tịch Hồ Chí Minh.",
      "Xây dựng Nhà nước pháp quyền xã hội chủ nghĩa."
    ],
    "correct_answer": "Đảng ta phải nắm vững bản chất cách mạng và khoa học của chủ nghĩa Mác - Lênin, kế thừa di sản quý báu về tư tưởng và lý luận cách mạng của Chủ tịch Hồ Chí Minh.",
    "correct_index": 2
  },
  {
    "id": 36,
    "chapter": 1,
    "question": "Đại hội đại biểu toàn quốc lần thứ mấy của Đảng đã nhấn mạnh về việc coi trọng học tập tư tưởng, đạo đức, tác phong của Chủ tịch Hồ Chí Minh trong toàn Đảng?",
    "answers": [
      "Đại hội IV",
      "Đại hội V",
      "Đại hội VI",
      "Đại hội VII"
    ],
    "correct_answer": "Đại hội V",
    "correct_index": 1
  },
  {
    "id": 37,
    "chapter": 1,
    "question": "Tư tưởng Hồ Chí Minh có vị trí như thế nào trong hệ thống tư tưởng Đảng Cộng sản Việt Nam?",
    "answers": [
      "Là một bộ phận trong hệ thống tư tưởng của Đảng",
      "Là bộ phận quan trọng trong hệ thống tư tưởng của Đảng",
      "Là bộ phận rất quan trọng trong hệ thống tư tưởng của Đảng",
      "Là bộ phận nền tảng, kim chỉ nam cho hành động của Đảng"
    ],
    "correct_answer": "Là bộ phận nền tảng, kim chỉ nam cho hành động của Đảng",
    "correct_index": 3
  },
  {
    "id": 38,
    "chapter": 1,
    "question": "Vấn đề nào mà giáo trình tư tưởng Hồ Chí Minh chưa nêu khi nói về ý nghĩa học tập môn học này đối với sinh viên?",
    "answers": [
      "Nâng cao năng lực tư duy lý luận và phương pháp công tác",
      "Bồi dưỡng phẩm chất đạo đức cách mạng và rèn luyện bãn lĩnh chính trị",
      "Nâng cao lòng tự hào dân tộc, tự hào về Bác Hồ kính yêu",
      "Bồi dưỡng tình yêu thiên nhiên, ý thức bảo vệ môi trường."
    ],
    "correct_answer": "Bồi dưỡng tình yêu thiên nhiên, ý thức bảo vệ môi trường.",
    "correct_index": 3
  },
  {
    "id": 39,
    "chapter": 1,
    "question": "Bản chất của tư tưởng Hồ Chí Minh được thể hiện qua yếu tố nào?",
    "answers": [
      "Tính dân tộc và tính đại chúng",
      "Tính khoa học và tính cách mạng",
      "Tính nhân văn và tính xã hội",
      "Tính hiện đại và tính truyền thống"
    ],
    "correct_answer": "Tính khoa học và tính cách mạng",
    "correct_index": 1
  },
  {
    "id": 40,
    "chapter": 1,
    "question": "\"Dù phải đốt cháy cả dãy Trừờng Sơn cũng phải giành cho được độc lập\" câu nói đó của Hồ Chí Minh vào thời gian nào?",
    "answers": [
      "Tháng 5-1941",
      "Tháng 9-1945",
      "Tháng 8-1945",
      "Tháng 12-1946"
    ],
    "correct_answer": "Tháng 8-1945",
    "correct_index": 2
  },
  {
    "id": 41,
    "chapter": 1,
    "question": "Ban Chấp hành Trung ương Đảng tôn vinh Hồ Chí Minh là gì?",
    "answers": [
      "Người cha già của dân tộc.",
      "Người thầy vĩ đại của cách mạng Việt Nam.",
      "Anh hùng dân tộc vĩ đại.",
      "Nhà văn hóa kiệt xuất."
    ],
    "correct_answer": "Anh hùng dân tộc vĩ đại.",
    "correct_index": 2
  },
  {
    "id": 42,
    "chapter": 1,
    "question": "Đại hội đại biểu toàn quốc lần thứ IV của Đảng đánh giá thắng lợi của sự nghiệp chống Mỹ, cứu nước như thế nào?",
    "answers": [
      "Là thắng lợi của đường lối quân sự tài tình.",
      "Luôn gắn liền với tên tuổi của Chủ tịch Hồ Chí Minh.",
      "Là kết quả của sự giúp đỡ quốc tế.",
      "Nhờ vào tinh thần đoàn kết của toàn dân."
    ],
    "correct_answer": "Luôn gắn liền với tên tuổi của Chủ tịch Hồ Chí Minh.",
    "correct_index": 1
  },
  {
    "id": 43,
    "chapter": 1,
    "question": "Văn kiện nào của Đảng thể hiện những nội dung rất cơ bản của tư tưởng Hồ Chí Minh về cách mạng Việt Nam ngay từ khi Đảng ra đời?",
    "answers": [
      "Cương lĩnh chính trị đầu tiên của Đảng.",
      "Luận cương chính trị.",
      "Điều lệ Đảng.",
      "Tuyên ngôn độc lập."
    ],
    "correct_answer": "Cương lĩnh chính trị đầu tiên của Đảng.",
    "correct_index": 0
  },
  {
    "id": 44,
    "chapter": 1,
    "question": "Đại hội VII của Đảng khẳng định điều gì về tư tưởng Hồ Chí Minh?",
    "answers": [
      "Là một bộ phận của chủ nghĩa Mác - Lênin.",
      "Là kết quả của sự vận dụng sáng tạo chủ nghĩa Mác - Lênin.",
      "Là nền tảng tư tưởng của Đảng.",
      "Tất cả các câu trả lời trên."
    ],
    "correct_answer": "Là nền tảng tư tưởng của Đảng.",
    "correct_index": 2
  },
  {
    "id": 45,
    "chapter": 1,
    "question": "Nguyên tắc phương pháp luận nào yêu cầu phải đứng trên lập trường giai cấp công nhân khi nghiên cứu tư tưởng Hồ Chí Minh?",
    "answers": [
      "Thống nhất lý luận và thực tiễn.",
      "Thống nhất tính đảng và tính khoa học.",
      "Quan điểm lịch sử - cụ thể.",
      "Quan điểm toàn diện và hệ thống."
    ],
    "correct_answer": "Thống nhất tính đảng và tính khoa học.",
    "correct_index": 1
  },
  {
    "id": 46,
    "chapter": 1,
    "question": "Hồ Chí Minh coi trọng yếu tố nào trong mối quan hệ với lý luận?",
    "answers": [
      "Thực tiễn.",
      "Kinh nghiệm.",
      "Sách vở.",
      "Trí tưởng tượng"
    ],
    "correct_answer": "Thực tiễn.",
    "correct_index": 0
  },
  {
    "id": 47,
    "chapter": 1,
    "question": "UNESCO đã ra nghị quyết kỷ niệm 100 năm ngày sinh của Chủ tịch Hồ Chí Minh vào năm nào?",
    "answers": [
      "1985",
      "1987",
      "1990",
      "1991"
    ],
    "correct_answer": "1987",
    "correct_index": 1
  },
  {
    "id": 48,
    "chapter": 1,
    "question": "Nghiên cứu, học tập tư tưởng Hồ Chí Minh đòi hỏi điều gì?",
    "answers": [
      "Chỉ biết kế thừa.",
      "Vận dụng một cách máy móc.",
      "Phát triển sáng tạo trong điều kiện lịch sử mới.",
      "Giữ nguyên không thay đổi."
    ],
    "correct_answer": "Phát triển sáng tạo trong điều kiện lịch sử mới.",
    "correct_index": 2
  },
  {
    "id": 49,
    "chapter": 1,
    "question": "Cơ sở giá trị nhất trong quá trình hình thành và phát triển tư vấn Hồ Chí Minh là gì?",
    "answers": [
      "Chủ nghĩa yêu nước.",
      "Chủ nghĩa Mác - Lênin.",
      "Văn hóa phương Đông.",
      "Tinh hoa văn hóa nhân loại."
    ],
    "correct_answer": "Chủ nghĩa Mác - Lênin.",
    "correct_index": 1
  },
  {
    "id": 50,
    "chapter": 1,
    "question": "Tác phẩm “Bản án chế độ thực dân Pháp” của Nguyễn Ái Quốc được xuất bản lần đầu tiên vào năm nào?",
    "answers": [
      "Năm 1921",
      "Năm 1923",
      "Năm 1924",
      "Năm 1925"
    ],
    "correct_answer": "Năm 1925",
    "correct_index": 3
  },
  {
    "id": 51,
    "chapter": 1,
    "question": "Nguyễn Ái Quốc lựa chọn con đường giải phóng dân tộc theo khuynh hướng chính trị vô sản vào thời gian nào?",
    "answers": [
      "1918",
      "1917",
      "1919",
      "1920"
    ],
    "correct_answer": "1920",
    "correct_index": 3
  },
  {
    "id": 52,
    "chapter": 1,
    "question": "Nguyễn Tất Thành lấy tên là Nguyễn Ái Quốc vào thời gian nào?",
    "answers": [
      "Khi Bác lên tàu từ bến Nhà Rồng năm 1911;",
      "Khi Bác tham gia sáng lập Đảng Cộng sản Pháp tại Đại hội Tua tháng 12/1920;",
      "Tại Hội nghị Vécxay (Pháp) ngày 18/6/1919;",
      "Khi Bác sang Liên Xô làm việc ở Ban Phương Đông của Quốc tế Cộng sản tháng 6/1923"
    ],
    "correct_answer": "Tại Hội nghị Vécxay (Pháp) ngày 18/6/1919;",
    "correct_index": 2
  },
  {
    "id": 53,
    "chapter": 1,
    "question": "Nguyễn Ái Quốc từ Liên Xô về Quảng Châu (Trung Quốc) vào thời gian nào?",
    "answers": [
      "12/1924",
      "11/1924",
      "12/1925",
      "10/ 1924"
    ],
    "correct_answer": "11/1924",
    "correct_index": 1
  },
  {
    "id": 54,
    "chapter": 1,
    "question": "Vở kịch Con Rồng tre được Nguyễn Ái Quốc viết nhân dịp vua Khải Định sang Pháp, đó là năm nào?",
    "answers": [
      "Tháng 5/1922",
      "Tháng 5/1925",
      "Tháng 5/1923",
      "Tháng 5/1927"
    ],
    "correct_answer": "Tháng 5/1922",
    "correct_index": 0
  },
  {
    "id": 55,
    "chapter": 1,
    "question": "“Đưa hổ cửa trước, rước beo cửa sau” là câu Nguyễn Ái Quốc nói về chủ trương cứu nước của ai?",
    "answers": [
      "Hoàng Hoa Thám",
      "Nguyễn Thái Học",
      "Phan Bội Châu",
      "Phan Chu Trinh"
    ],
    "correct_answer": "Phan Bội Châu",
    "correct_index": 2
  },
  {
    "id": 56,
    "chapter": 1,
    "question": "“Ỷ Pháp cầu tiến bộ chẳng khác nào xin giặc rủ lòng thương” là câu Nguyễn Ái Quốc nhận xét về chủ trương cứu nước của ai?",
    "answers": [
      "Nguyễn Thái Học",
      "Hoàng Hoa Thám",
      "Phan Bội Châu",
      "Phan Châu Trinh"
    ],
    "correct_answer": "Phan Châu Trinh",
    "correct_index": 3
  },
  {
    "id": 57,
    "chapter": 1,
    "question": "Hồ Chí Minh viết tác phẩm “Đường Kách mệnh” vào năm nào?",
    "answers": [
      "Năm 1926",
      "Năm 1927",
      "Năm 1928",
      "Năm 1929"
    ],
    "correct_answer": "Năm 1927",
    "correct_index": 1
  },
  {
    "id": 58,
    "chapter": 1,
    "question": "\"Luận cương của V. I. Lênin làm cho tôi rất cảm động, phấn khởi, sáng tỏ, tin tưởng biết bao. Tôi vui mừng đến phát khóc lên. Ngồi một mình trong buồng mà tôi nói to lên như đang nói trước quần chúng đông đảo: Hỡi đồng bào bị đọa đầy đau khổ! Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng của chúng ta.\" Nguyễn Ái Quốc nói câu ấy khi đang ở đâu?",
    "answers": [
      "Luân Đôn, Anh",
      "Paris, Pháp",
      "Quảng Châu, Trung Quốc",
      "Mát-xcơ-va, Liên Xô"
    ],
    "correct_answer": "Paris, Pháp",
    "correct_index": 1
  },
  {
    "id": 59,
    "chapter": 1,
    "question": "Câu nói trên được trích từ tác phẩm nào?",
    "answers": [
      "Đời hoạt động của Hồ Chủ tịch",
      "Con đường dẫn tôi đến với chủ nghĩa Lênin",
      "Lênin vĩ đại",
      "Cách mạng Tháng Mười và con đường giải phóng dân tộc"
    ],
    "correct_answer": "Con đường dẫn tôi đến với chủ nghĩa Lênin",
    "correct_index": 1
  },
  {
    "id": 60,
    "chapter": 1,
    "question": "Lý do chính của việc Nguyễn Ái Quốc đến Pháp?",
    "answers": [
      "Để vận động nhân dân Pháp ủng hộ cách mạng Việt Nam",
      "Vì nguồn gốc mọi đau khổ của nhân dân Việt Nam là ở tại “chính quốc”",
      "Để tìm hiểu văn minh Pháp",
      "Để học nghề"
    ],
    "correct_answer": "Để tìm hiểu văn minh Pháp",
    "correct_index": 2
  },
  {
    "id": 61,
    "chapter": 1,
    "question": "Bác Hồ về nước ngày, tháng, năm nào?",
    "answers": [
      "28/1/1941",
      "28/1/1942",
      "12/8/1942",
      "19/12/1941"
    ],
    "correct_answer": "28/1/1941",
    "correct_index": 0
  },
  {
    "id": 62,
    "chapter": 1,
    "question": "Chọn phương án trả lới đúng nhất cho tư tưởng Hồ Chí Minh?",
    "answers": [
      "Tư tưởng Hồ Chí Minh là kết quả của sự vận dụng phát triển sáng tạo chủ nghĩa Mác - Lênin vào điều kiện thực tế của nước ta.",
      "Tư tưởng Hồ Chí Minh là kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác - Lênin vào điều kiện cụ thể của nước ta.",
      "Tư tưởng Hồ Chí Minh là kết quả của sự phát triển sáng tạo chủ nghĩa Mác - Lênin vào điều kiện thực tế của nước ta.",
      "Tư tưởng Hồ Chí Minh là kết quả của sự sáng tạo chủ nghĩa Mác - Lênin vào điều kiện thực tế của nước ta."
    ],
    "correct_answer": "Tư tưởng Hồ Chí Minh là kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác - Lênin vào điều kiện cụ thể của nước ta.",
    "correct_index": 1
  },
  {
    "id": 63,
    "chapter": 1,
    "question": "Trong thời gian ở nước ngoài, Nguyễn Tất Thành đã làm những công việc gì?",
    "answers": [
      "Phụ bếp, cào tuyết",
      "Đốt lò, bán báo",
      "Thợ ảnh, làm bánh",
      "Tất cả các công việc trên."
    ],
    "correct_answer": "Tất cả các công việc trên.",
    "correct_index": 3
  },
  {
    "id": 64,
    "chapter": 1,
    "question": "Hồ Chi Minh viết tác phẩm “Đường Kách mệnh” vào năm nào?",
    "answers": [
      "Năm 1926",
      "Năm 1927",
      "Năm 1928",
      "Năm 1929"
    ],
    "correct_answer": "Năm 1927",
    "correct_index": 1
  },
  {
    "id": 65,
    "chapter": 1,
    "question": "Thuật ngữ “tư tưởng Hồ Chí Minh” được dùng theo nghĩa nào?",
    "answers": [
      "Là tư tưởng của một cá nhân",
      "Là tư tưởng của một giai cấp, một dân tộc",
      "Là tư tưởng của một lãnh tụ",
      "Là tất cả những vấn đề trên"
    ],
    "correct_answer": "Là tư tưởng của một giai cấp, một dân tộc",
    "correct_index": 1
  },
  {
    "id": 66,
    "chapter": 1,
    "question": "Khái niệm tư tưởng Hồ Chí Minh được Đảng ta chính thức sử dụng vào thời gian nào?",
    "answers": [
      "Năm 1930",
      "Năm 1945",
      "Năm 1969",
      "Năm 1991"
    ],
    "correct_answer": "Năm 1991",
    "correct_index": 3
  },
  {
    "id": 67,
    "chapter": 1,
    "question": "Tìm đáp án sai. Khái niệm tư tưởng Hồ Chí Minh mà Đại hội IX (2001) nêu lên bao gồm:",
    "answers": [
      "Bản chất cách mạng và khoa học của tư tưởng Hồ Chí Minh",
      "Nguồn gốc tư tưởng, lý luận của tư tưởnhig Hồ Chí Minh",
      "c. Nội dung tư tưởng Hồ Chí Minh",
      "Kết cấu tư tưởng Hồ Chí Minh"
    ],
    "correct_answer": "Kết cấu tư tưởng Hồ Chí Minh",
    "correct_index": 3
  },
  {
    "id": 68,
    "chapter": 1,
    "question": "Báo Le Paria (Người Cùng Khổ) do Nguyễn Ái Quốc đồng sáng lập, ra số đầu tiên khi nào?",
    "answers": [
      "3 2/1920",
      "1/4/1921",
      "1/4/1922",
      "1/4/1923"
    ],
    "correct_answer": "1/4/1922",
    "correct_index": 2
  },
  {
    "id": 69,
    "chapter": 1,
    "question": "Hồ Chí Minh sáng lập “Hội Việt Nam cách mạng thanh niên” vào thời gian nào?",
    "answers": [
      "Tháng 5/1925",
      "Tháng 5/1927",
      "Tháng 6/1925",
      "Tháng 5/1926"
    ],
    "correct_answer": "Tháng 6/1925",
    "correct_index": 2
  },
  {
    "id": 70,
    "chapter": 1,
    "question": "Nguyễn Tất Thành lên con tàu Amiran Latusơ Tơrơvin để ra đi tìm đường cứu nước tại đâu? Vào thời gian nào?",
    "answers": [
      "6/5/1911 tại Bến cảng Nhà Rồng",
      "2/6/1911 tại Sài Gòn",
      "5/6/1911 tại Bến cảng Nhà Rồng",
      "4/6/1911 tại Bến Nhà Rồng"
    ],
    "correct_answer": "5/6/1911 tại Bến cảng Nhà Rồng",
    "correct_index": 2
  },
  {
    "id": 71,
    "chapter": 1,
    "question": "Theo Hồ Chí Minh, học chủ nghĩa Mác-Lênin là để làm gì?",
    "answers": [
      "Học thuộc các luận điểm lý luận",
      "Để chứng tỏ trình độ lý luận",
      "Để sống với nhau có tình có nghĩa",
      "Cả ba đáp án trên đều sai"
    ],
    "correct_answer": "Để sống với nhau có tình có nghĩa",
    "correct_index": 2
  },
  {
    "id": 72,
    "chapter": 1,
    "question": "Điều mong muốn cuối cùng của Hồ Chí Minh ghi trong Di chúc là gì?",
    "answers": [
      "Xây dựng một nước Việt Nam phồn vinh và cường thịnh",
      "Xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ, giàu mạnh.",
      "Xây dựng một nước Việt Nam dân chủ, công bằng, văn minh",
      "Làm cho mọi người được hạnh phúc"
    ],
    "correct_answer": "Xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ, giàu mạnh.",
    "correct_index": 1
  },
  {
    "id": 73,
    "chapter": 1,
    "question": "Trong những tiền đề hình thành tư tưởng Hồ Chí Minh, tiền đề nào đánh dấu “bước chuyển về chất” trong tư tưởng của Người?",
    "answers": [
      "Tinh hoa văn hóa phương Tây",
      "Tinh hoa văn hóa phương Đông",
      "Chủ nghĩa Tam Dân của Tôn Trung Sơn",
      "Chủ nghĩa Mác – Lênin"
    ],
    "correct_answer": "Chủ nghĩa Mác – Lênin",
    "correct_index": 3
  },
  {
    "id": 74,
    "chapter": 1,
    "question": "Chủ tịch Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng chiến “Thà hy sinh tất cả chứ nhất định không chịu mất nước, không chịu làm nô lệ” vào thời điểm nào?",
    "answers": [
      "Đêm ngày 18/9/1946",
      "Ngày 2 2/1946",
      "Đêm ngày 19/12/1946",
      "Ngày 25/11/1946"
    ],
    "correct_answer": "Đêm ngày 19/12/1946",
    "correct_index": 2
  },
  {
    "id": 75,
    "chapter": 1,
    "question": "Người thầy giáo đầu tiên của Nguyễn Tất Thành là ai?",
    "answers": [
      "Vương Thúc Quí",
      "Nguyễn Sinh Sắc",
      "Trần Tấn",
      "Phan Bội Châu"
    ],
    "correct_answer": "Nguyễn Sinh Sắc",
    "correct_index": 1
  },
  {
    "id": 76,
    "chapter": 1,
    "question": "Nguyễn Tất Thành vào học trường Pháp - Việt Đông Ba năm nào?",
    "answers": [
      "9/1905",
      "9/1906",
      "9/1907",
      "9/1908"
    ],
    "correct_answer": "9/1906",
    "correct_index": 1
  },
  {
    "id": 77,
    "chapter": 1,
    "question": "Nguyễn Tất Thành nói: “Tôi muốn đi ra ngoài xem nước Pháp và các nước khác làm như thế nào, tôi sẽ trở về giúp đồng bào chúng ta”. Câu nói đó vào thời gian nào?",
    "answers": [
      "6/1909",
      "6/1911",
      "7/1910",
      "6/1912"
    ],
    "correct_answer": "6/1911",
    "correct_index": 1
  },
  {
    "id": 78,
    "chapter": 1,
    "question": "Hồ Chí Minh sánh lập “Hội Việt Nam cách mạng thanh niên” vào thời gian nào?",
    "answers": [
      "Tháng 5/1925",
      "Tháng 5 /1927",
      "Tháng 6/ 1925",
      "Tháng 5/1926"
    ],
    "correct_answer": "Tháng 6/ 1925",
    "correct_index": 2
  },
  {
    "id": 79,
    "chapter": 1,
    "question": "Nguyễn Tất Thành học tại trường Quốc học Huế năm học nào?",
    "answers": [
      "Năm học 1905-1906",
      "Năm học 1906-1907",
      "Năm học 1907-1908",
      "Năm học 1911-1912"
    ],
    "correct_answer": "Năm học 1907-1908",
    "correct_index": 2
  },
  {
    "id": 80,
    "chapter": 1,
    "question": "Nguyễn Tất Thành đã tham dự cuộc biểu tình chống thuế của nông dân tỉnh Thừa Thiên vào thời gian nào?",
    "answers": [
      "5/1905",
      "5/1908",
      "5/1906",
      "5/1911"
    ],
    "correct_answer": "5/1908",
    "correct_index": 1
  },
  {
    "id": 81,
    "chapter": 1,
    "question": "Nguyễn Tất Thành dạy học ở trường Dục Thanh thời gian nào?",
    "answers": [
      "9/1908 đến 9/1909",
      "9/1910 đến 2/1911",
      "9/1910 đến 4/1911",
      "9/1910 đến 5/1911"
    ],
    "correct_answer": "9/1910 đến 2/1911",
    "correct_index": 1
  },
  {
    "id": 82,
    "chapter": 1,
    "question": "Nguyễn Tất Thành ở Mỹ thời gian nào?",
    "answers": [
      "1911- 1912",
      "1912-1913",
      "1912-1914",
      "1913-1914"
    ],
    "correct_answer": "1912-1913",
    "correct_index": 1
  },
  {
    "id": 83,
    "chapter": 1,
    "question": "Những tri thức mà Nguyễn Tất Thành có được về nền văn hoá Pháp là do anh đã từng đọc các tác phẩm của ai?",
    "answers": [
      "Vôn te",
      "Rút xô",
      "Mông tex kiơ",
      "Tất cả các đáp án trên đều đúng"
    ],
    "correct_answer": "Tất cả các đáp án trên đều đúng",
    "correct_index": 3
  },
  {
    "id": 84,
    "chapter": 1,
    "question": "Nguyễn Ái Quốc vào Đảng Xã hội Pháp năm nào?",
    "answers": [
      "1917",
      "1918",
      "1919",
      "1920"
    ],
    "correct_answer": "1919",
    "correct_index": 2
  },
  {
    "id": 85,
    "chapter": 1,
    "question": "Báo Le Paria (Người Cùng khổ) do Nguyễn Ái Quốc đồng sáng lập, ra số đầu tiên khi nào?",
    "answers": [
      "3 2/1920",
      "1/4/1921",
      "1/4/1922",
      "1/4/1923"
    ],
    "correct_answer": "1/4/1922",
    "correct_index": 2
  },
  {
    "id": 86,
    "chapter": 1,
    "question": "Nguyễn Tất Thành ở nước Anh thời gian nào?",
    "answers": [
      "1913- 1914",
      "1914-1915",
      "1914-1916",
      "1914-1917"
    ],
    "correct_answer": "1914-1917",
    "correct_index": 3
  },
  {
    "id": 87,
    "chapter": 1,
    "question": "Nguyễn Ái Quốc đọc “ Sơ thảo lần thứ nhất Luận cương về vấn đề dân tộc và vấn đề thuộc địa” của Lênin vào thời gian nào?",
    "answers": [
      "tháng 7/1919",
      "tháng 7/1920",
      "tháng 7/ 1921",
      "tháng 7/ 1917"
    ],
    "correct_answer": "tháng 7/1920",
    "correct_index": 1
  },
  {
    "id": 88,
    "chapter": 1,
    "question": "Trong khoảng thời gian nào, tư tưởng Hồ Chí Minh về cách mạng Việt Nam đã hình thành về cơ bản?",
    "answers": [
      "Thời kỳ từ năm 1911 - 1920",
      "Thời kỳ từ năm 1921 - 1930",
      "Thời kỳ từ năm 1930 - 1945",
      "Thời kỳ từ năm 1945 -1969"
    ],
    "correct_answer": "Thời kỳ từ năm 1921 - 1930",
    "correct_index": 1
  },
  {
    "id": 89,
    "chapter": 1,
    "question": "“Dân tộc ta, nhân dân ta, non sông đất nước ta đã sinh ra Hồ Chủ tịch, người anh hùng dân tộc vĩ đại, và chính Người đã làm rạng rỡ dân tộc ta, nhân dân ta và non sông đất nước ta”. Nhận định trên ở trong văn kiện nào?",
    "answers": [
      "Lời kêu gọi của Ban chấp hành Trung ương Đảng Lao động Việt Nam ngày 3 – 9 - 1969",
      "Điếu văn của Ban chấp hành Trung ương Đảng Lao động Việt Nam 9 – 9 - 1969.",
      "Văn kiện Đại hội Đại biểu toàn quốc lần thứ IV năm 1976",
      "Báo Nhân dân ngày 3 – 2 -1969"
    ],
    "correct_answer": "Điếu văn của Ban chấp hành Trung ương Đảng Lao động Việt Nam 9 – 9 - 1969.",
    "correct_index": 1
  },
  {
    "id": 90,
    "chapter": 1,
    "question": "Điền cụm từ thích hợp vào chỗ trống: Sinh ra và lớn lên trong bối cảnh đất nước đã bị biến thành thuộc địa, nhân dân phải chịu cảnh lầm than, Hồ Chí Minh được chứng kiến các phong trào cứu nước của ông cha. Người nhận thấy con đường của  .....(1).. chẳng khác gì ”đuổi hổ cửu trước, rước beo cửa sau”, con đường của ....(2)  cũng chẳng khác nào ”xin giặc rủ lòng thương”. Con đường của ...(3)... tuy có phần thực tế hơn, nhưng vẫn mang nặng cốt cách phong kiến",
    "answers": [
      "(1)Phan Chu Trinh, (2) Hoàng Hoa Thám, (3) Phan Bội Châu",
      "(1) Phan Bội Châu, (2) Phan Chu Trinh, (3), Hoàng Hoa Thám",
      "(1) Hoàng Hoa Thám, (2 ) Phan Bội Châu,, (3) Phan Chu Trinh.",
      "(1) Phan Bội Châu, (2) Hoàng Hoa Thám, (3) Phan Chu Trinh"
    ],
    "correct_answer": "(1) Phan Bội Châu, (2) Phan Chu Trinh, (3), Hoàng Hoa Thám",
    "correct_index": 1
  },
  {
    "id": 91,
    "chapter": 1,
    "question": "Điền cụm từ thích hợp vào chỗ trống trong câu sau: Người tiếp thu những mặt tích cực của …Đó là triết lý hành động, tư tưởng nhập thế, hành đạo, giúp đời, đó là ước vọng về một xã hội bình trị, hoà mục, hoà đồng, là triết lý nhân sinh; tu thân dưỡng tính; đề cao văn hoá lễ giáo, tạo ra truyền thống hiếu học",
    "answers": [
      "Nho giáo",
      "Thiên Chúa giáo",
      "Khổng Tử",
      "Phật giáo"
    ],
    "correct_answer": "Nho giáo",
    "correct_index": 0
  },
  {
    "id": 92,
    "chapter": 1,
    "question": "Điền cụm từ đúng nhất vào chỗ chấm trong câu sau: Năm 1919, thay mặt những người Việt Nam yêu nước tại Pháp, Nguyễn Ái Quốc gửi Bản yêu sách của nhân dân An Nam tới hội nghị Vécxây, đòi chính phủ Pháp thừa nhận .......",
    "answers": [
      "Quyền tự do, dân chủ của nhân dân Việt Nam",
      "Quyền độc lập dân tộc của dân tộc Việt Nam",
      "Các quyền tự do, dân chủ và bình đẳng của nhân dân Việt Nam",
      "Các quyền tự do, dân chủ và độc lập dân tộc của dân tộc Việt Nam"
    ],
    "correct_answer": "Các quyền tự do, dân chủ và bình đẳng của nhân dân Việt Nam",
    "correct_index": 2
  },
  {
    "id": 93,
    "chapter": 1,
    "question": "Chọn đáp án đúng cho câu hỏi sau: Hồ Chí Minh xác định mục tiêu của cách mạng Việt Nam là “đánh đổ đế quốc chủ nghĩa Pháp và bọn phong kiến”, “ làm cho nước Việt Nam hoàn toàn độc lập”, mục tiêu đó được trình bày trong tác phẩm?",
    "answers": [
      "Mười chính sách của Việt minh",
      "Cương lĩnh chính trị đầu tiên của Đảng",
      "Bản án chế độ thực dân Pháp",
      "Đường Kách Mệnh"
    ],
    "correct_answer": "Cương lĩnh chính trị đầu tiên của Đảng",
    "correct_index": 1
  },
  {
    "id": 94,
    "chapter": 1,
    "question": "Động lực nào sau chi phối mọi suy nghĩ, hành động suốt cuộc đời hoạt động cách mạng của Hồ Chí Minh. Đó cũng chính là cơ sở tư tưởng dẫn dắt Người đến với Chủ Nghĩa Mác – Lênin?",
    "answers": [
      "Tinh thần nhâp thế giúp đời",
      "Đạo lý làm người",
      "Chủ nghĩa yêu nước",
      "Cả ba đáp án trên"
    ],
    "correct_answer": "Chủ nghĩa yêu nước",
    "correct_index": 2
  },
  {
    "id": 95,
    "chapter": 1,
    "question": "Câu nào sau đây đúng?",
    "answers": [
      "Thời kỳ 1911 – 1920 là thời kỳ hình thành cơ bản tư tưởng về cách mạng Việt Nam của Hồ Chí Minh.",
      "Thời kỳ 1921 - 1930 là thời kỳ hình thành cơ bản tư tưởng về cách mạng Việt Nam của Hồ Chí Minh.",
      "Thời kỳ 1931-1945 là thời kỳ hình thành cơ bản tư tưởng về cách mạng Việt Nam của Hồ Chí Minh.",
      "Thời kỳ 1946-1969 là thời kỳ hình thành cơ bản tư tưởng về cách mạng Việt Nam của Hồ Chí Minh."
    ],
    "correct_answer": "Thời kỳ 1921 - 1930 là thời kỳ hình thành cơ bản tư tưởng về cách mạng Việt Nam của Hồ Chí Minh.",
    "correct_index": 1
  },
  {
    "id": 96,
    "chapter": 1,
    "question": "Nguyễn Tất Thành lấy tên là Nguyễn Ái Quốc khi nào và ở đâu?",
    "answers": [
      "Tại Bến cảng Nhà Rồng năm 1911.",
      "Tại Hội nghị Vécxây ở Pháp 1919.",
      "Tại Trung Quốc năm 1927, khi xuất bản cuốn Đường Kách mệnh.",
      "Tại Liên Xô năm 1938, khi học tập và nghiên cứu chủ nghĩa Mác – Lênin."
    ],
    "correct_answer": "Tại Hội nghị Vécxây ở Pháp 1919.",
    "correct_index": 1
  },
  {
    "id": 97,
    "chapter": 1,
    "question": "Với giá trị khoa học và thực tiễn, Đảng ta khẳng định: ”Đảng lấy chủ nghĩa Mác- Lênin và tư tưởng Hồ Chí Minh là nền tảng tư tưởng, kim chỉ nam cho hành động” từ Đại hội nào?",
    "answers": [
      "Đại hội VI (1986)",
      "Đại hội VII (1991)",
      "Đại hội VIII (1996)",
      "Đại hội IX (2001)"
    ],
    "correct_answer": "Đại hội VII (1991)",
    "correct_index": 1
  },
  {
    "id": 98,
    "chapter": 1,
    "question": "Động lực lên đường cứu nước và là “ bộ lọc” để Hồ Chí Minh lựa chọn, tiếp nhận tinh hoa văn hoá nhân loại và con đường cứu nước đúng đắn cho dân tộc Việt Nam là gì?",
    "answers": [
      "Chủ nghĩa yêu nước của người Việt Nam.",
      "Tư tưởng vị tha, từ bi, bác ái, cứu khổ, cứu nạn, thương người như thể thương thân của Phật giáo.",
      "Sự dạy dỗ và dày công rèn luyện, chỉ bảo của cụ phó bảng Nguyễn Sinh Sắc.",
      "Cả ba đáp án trên"
    ],
    "correct_answer": "Chủ nghĩa yêu nước của người Việt Nam.",
    "correct_index": 0
  },
  {
    "id": 99,
    "chapter": 1,
    "question": "Nguyễn Ái Quốc gứi bản “Yêu sách của nhân dân Việt Nam” tới Hội nghị Véc xay vào ngày, tháng, năm nào?",
    "answers": [
      "1917",
      "1918",
      "1919",
      "1920"
    ],
    "correct_answer": "1919",
    "correct_index": 2
  },
  {
    "id": 100,
    "chapter": 1,
    "question": "Nguyễn Ái Quốc tán thành Quốc tế III, tham gia thành lập Đảng Cộng sản Pháp khi nào?",
    "answers": [
      "12/1918",
      "12/1919",
      "12/1920",
      "12/1923"
    ],
    "correct_answer": "12/1920",
    "correct_index": 2
  },
  {
    "id": 101,
    "chapter": 1,
    "question": "Nguyễn Ái Quốc đã thành lập Hội Việt Nam cách mạng thanh niên ở đâu?",
    "answers": [
      "Hương Cảng (Trung Quốc)",
      "Quảng Châu (Trung Quốc)",
      "Thượng Hải (Trung Quốc)",
      "Cao Bằng (Việt Nam)"
    ],
    "correct_answer": "Quảng Châu (Trung Quốc)",
    "correct_index": 1
  },
  {
    "id": 102,
    "chapter": 1,
    "question": "Thay mặt Hội những người Việt Nam yêu nước tại Pháp, Nguyễn Ái Quốc gửi bản “Yêu sách của nhân dân Việt Nam” tới Hội nghị Véc xay. Bản Yêu sách của nhân dân Việt Nam gồm mấy điểm:",
    "answers": [
      "6 điểm",
      "8 điểm",
      "9 điểm",
      "12 điểm"
    ],
    "correct_answer": "8 điểm",
    "correct_index": 1
  },
  {
    "id": 103,
    "chapter": 1,
    "question": "Theo Hồ Chí Minh, ưu điểm lớn nhất của học thuyết Khổng Tử là gì?",
    "answers": [
      "Tinh thần hiếu học",
      "Quản lý xã hội bằng đạo đức",
      "Sự tu dưỡng đạo đức cá nhân",
      "Tinh thần lễ nghĩa"
    ],
    "correct_answer": "Sự tu dưỡng đạo đức cá nhân",
    "correct_index": 2
  },
  {
    "id": 104,
    "chapter": 1,
    "question": "Tư tưởng Hồ Chí minh về con đường cách mạng Việt Nam được hình thành về cơ bản vào năm nào?",
    "answers": [
      "1917",
      "1920",
      "1930",
      "1945"
    ],
    "correct_answer": "1930",
    "correct_index": 2
  },
  {
    "id": 105,
    "chapter": 1,
    "question": "Trong các nguồn gốc hình thành tư tưởng Hồ Chí Minh, nguồn gốc nào quan trọng nhất, quyết định đối với việc hình thành và phát triển tư tưởng Hồ Chí Minh?",
    "answers": [
      "Truyền thống văn hoá của dân tộc Việt Nam.",
      "Tinh hoa văn hoá loài người",
      "Những phẩm chất chủ quan của Hồ Chí Minh",
      "Chủ. nghĩa Mác – Lênin"
    ],
    "correct_answer": "Chủ. nghĩa Mác – Lênin",
    "correct_index": 3
  },
  {
    "id": 106,
    "chapter": 1,
    "question": "Hồ Chí Minh đến với chủ nghĩa Mác – Lênin và trở thành người cộng sản đầu tiên của Việt Nam vào thời gian nào?",
    "answers": [
      "1917",
      "1920",
      "1930",
      "1945"
    ],
    "correct_answer": "1920",
    "correct_index": 1
  },
  {
    "id": 107,
    "chapter": 1,
    "question": "Các bài giảng của Nguyễn Ái Quốc tại các lớp huấn luyện cán bộ tuyên truyền của hội Liên hiệp các dân tộc bị áp bức bóc lột tập hợp lại và xuất bản thành tác phẩm gì?",
    "answers": [
      "Bản án chế độ thực dân Pháp",
      "Con Rồng tre",
      "Lênin và Phương Đông",
      "Đường Cách mệnh"
    ],
    "correct_answer": "Đường Cách mệnh",
    "correct_index": 3
  },
  {
    "id": 108,
    "chapter": 1,
    "question": "Hồ Chí Minh đã tiếp thu những yếu tố nào của Phật giáo?",
    "answers": [
      "Lòng thương người",
      "Tinh thần từ bi, bác ái",
      "Tinh thần cứu khổ cứu nạn",
      "Cả 3 phương án trên đều đúng"
    ],
    "correct_answer": "Cả 3 phương án trên đều đúng",
    "correct_index": 3
  },
  {
    "id": 109,
    "chapter": 1,
    "question": "Theo Hồ Chí Minh, điểm lớn nhất của chủ nghĩa Mác - Lênin là gì?",
    "answers": [
      "Bản chất cách mạng.",
      "Chủ nghĩa nhân đạo chiến đấu.",
      "Bản chất khoa học.",
      "Phương pháp làm việc biện chứng."
    ],
    "correct_answer": "Phương pháp làm việc biện chứng.",
    "correct_index": 3
  },
  {
    "id": 110,
    "chapter": 1,
    "question": "Theo Hồ Chí Minh, ưu điểm lớn nhất của tôn giáo GiêSu là gì?",
    "answers": [
      "Đức hy sinh",
      "Lòng cao thượng",
      "Lòng nhân ái cao cả",
      "Lòng tư bi bác ái"
    ],
    "correct_answer": "Lòng nhân ái cao cả",
    "correct_index": 2
  },
  {
    "id": 111,
    "chapter": 1,
    "question": "Theo Hồ Chí Minh, ưu điểm lớn nhất của chủ nghĩa tam dân của Tôn Trung Sơn, đối với nước ta là:",
    "answers": [
      "Chống phong kiến",
      "Đem lại độc lập, tự do",
      "Đấu tranh vì tự do dân chủ",
      "Phù hợp với điều kiện thực tế nước ta"
    ],
    "correct_answer": "Phù hợp với điều kiện thực tế nước ta",
    "correct_index": 3
  },
  {
    "id": 112,
    "chapter": 1,
    "question": "Tư tưởng Hồ Chí Minh được hình thành từ những nguồn gốc nào?",
    "answers": [
      "Truyền thống văn hoá của dân tộc Việt Nam và tinh hoa văn hoá loài người.",
      "Chủ nghĩa Mác – Lênin",
      "Những phẩm chất chủ quan của Hồ Chí Minh",
      "Cả 3 đáp án trên đều đúng"
    ],
    "correct_answer": "Cả 3 đáp án trên đều đúng",
    "correct_index": 3
  },
  {
    "id": 113,
    "chapter": 1,
    "question": "Trong những tiền đề lý luận hình thành tư tưởng Hồ Chí Minh, tiền đề nào quyết định bản chất cách mạng và khoa học của tư tưởng Hồ Chí Minh?",
    "answers": [
      "Tinh hoa văn hóa dân tộc",
      "Tinh hoa văn hoá loài người",
      "Chủ nghĩa tam dân",
      "Chủ nghĩa Mác – Lênin"
    ],
    "correct_answer": "Chủ nghĩa Mác – Lênin",
    "correct_index": 3
  },
  {
    "id": 114,
    "chapter": 1,
    "question": "Khẳng định của Ban chấp hành Trung ương Đảng Cộng sản Việt Nam: “Dân tộc ta, nhân dân ta, non sông đất nước ta đã sinh ra Hồ Chủ tịch, người anh hùng dân tộc vĩ đại, và chính Người đã làm rạng rỡ dân tộc ta, nhân dân ta và non sông đất nước ta”, được đưa ra vào năm nào?",
    "answers": [
      "Năm 1969",
      "Năm 1960",
      "Năm 1965",
      "Năm 1954"
    ],
    "correct_answer": "Năm 1969",
    "correct_index": 0
  },
  {
    "id": 115,
    "chapter": 1,
    "question": "Khẳng định của Đảng Cộng sản Việt Nam: “Thắng lợi to lớn của sự nghiệp chống Mỹ cứu nước, cũng như những trang sử chói lọi của cách mạng Việt Nam ngót nửa thế kỷ nay mãi mãi gắn liền với tên tuổi của Chủ tịch Hồ Chí Minh, người sáng lập và rèn luyện Đảng ta, người khai sinh nền Cộng hòa dân chủ Việt Nam, người vun trồng khối đại đoàn kết dân tộc và xây dựng lực lượng vũ trang cách mạng, vị lãnh tụ thiên tài của giai cấp công nhân và nhân dân ta, người anh hùng dân tộc vĩ đại, người chiến sĩ lỗi lạc của phong trào cộng sản và công nhân quốc tế”, được đưa ra vào năm nào?",
    "answers": [
      "Đại hội IV (1976)",
      "Đại hội III (1960)",
      "Đại hội V (1982)",
      "Đại hội II (1951)"
    ],
    "correct_answer": "Đại hội IV (1976)",
    "correct_index": 0
  },
  {
    "id": 116,
    "chapter": 1,
    "question": "Nhận định sau của Đảng Cộng sản Việt Nam được thông qua tại Đại hội đại biểu toàn quốc lần thứ mấy: “Đảng phải đặc biệt coi trọng việc tổ chức học tập một cách có hệ thống tư tưởng, đạo đức, tác phong của Chủ tịch Hồ Chí Minh trong toàn Đảng”?",
    "answers": [
      "Đại hội V (1982)",
      "Đại hội III (1960)",
      "Đại hội IV (1976)",
      "Đại hội II (1951)"
    ],
    "correct_answer": "Đại hội V (1982)",
    "correct_index": 0
  },
  {
    "id": 117,
    "chapter": 1,
    "question": "Nhận định sau của Đảng Cộng sản Việt Nam được thông qua tại Đại hội đại biểu toàn quốc lần thứ mấy: “Đảng phải nắm vững bản chất cách mạng và khoa học của Chủ nghĩa Mác-Lênin, di sản quý báu về tư tưởng và lý luận cách mạng của Chủ tịch Hồ Chí Minh”?",
    "answers": [
      "Đại hội VI (1986)",
      "Đại hội V (1982)",
      "Đại hội IV (1976)",
      "Đại hội VII (1991)"
    ],
    "correct_answer": "Đại hội VI (1986)",
    "correct_index": 0
  },
  {
    "id": 118,
    "chapter": 1,
    "question": "Một trong những nội dung cơ bản của Bản Yêu sách gồm 8 điểm mà Nguyễn Ái Quốc gửi đến Hội nghị Véc xay (Pháp) là:",
    "answers": [
      "Đòi quyền tựu trị của dân tộc",
      "Đòi quyền tự do, dân chủ tối thiểu cho nhân dân",
      "Đòi quyền độc lập của dân tộc",
      "Đòi quyền giải phóng dân tộc"
    ],
    "correct_answer": "Đòi quyền tự do, dân chủ tối thiểu cho nhân dân",
    "correct_index": 1
  },
  {
    "id": 119,
    "chapter": 1,
    "question": "Tác phẩm nào sau đây của Nguyễn Ái Quốc đã phân tích sâu sắc bản chất, thủ đoạn của chủ nghĩa thực dân Pháp?",
    "answers": [
      "“Bản án chế độ thực dân Pháp”",
      "“Đường Kách mệnh”",
      "“Nhật ký trong tù”",
      "“Sửa đổi lối làm việc”"
    ],
    "correct_answer": "“Bản án chế độ thực dân Pháp”",
    "correct_index": 0
  },
  {
    "id": 120,
    "chapter": 1,
    "question": "Khoảng thời gian nào đánh dấu thời kỳ hình thành tư tưởng cứu nước, giải phóng dân tộc Việt Nam theo con đường cách mạng vô sản trong quá trình hình thành và phát triển tư tưởng Hồ Chí Minh?",
    "answers": [
      "1911-1920",
      "1920-1930",
      "1930-1941",
      "1941-1969"
    ],
    "correct_answer": "1911-1920",
    "correct_index": 0
  },
  {
    "id": 1001,
    "chapter": 2,
    "question": "Ai là người khai phá tư tưởng độc lập dân tộc gắn liền với CNXH ở Việt Nam?",
    "answers": [
      "V.I Lênin",
      "Đặng Tiểu Bình",
      "Hồ Chí Minh",
      "Phạm Văn Đồng"
    ],
    "correct_answer": "Hồ Chí Minh",
    "correct_index": 2
  },
  {
    "id": 1002,
    "chapter": 2,
    "question": "Quốc hội đầu tiên của nước Việt Nam dân chủ cộng hoà được thành lập vào thời gian nào?",
    "answers": [
      "4/1/1946",
      "1/6/1946",
      "6/1/1946",
      "7/1/1946"
    ],
    "correct_answer": "6/1/1946",
    "correct_index": 2
  },
  {
    "id": 1003,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, để phát huy sức mạnh cá nhân người lao động, cần phải:",
    "answers": [
      "Tác động vào nhu cầu và lợi ích của con người",
      "Tác động vào động lực chính trị - tinh thần của con người",
      "Tác động vào sở thích của cá nhân con người",
      "Tác động vào nguyện vọng và mong muốn của họ"
    ],
    "correct_answer": "Tác động vào nhu cầu và lợi ích của con người",
    "correct_index": 0
  },
  {
    "id": 1004,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, nhiệm vụ lịch sử của thời kỳ quá độ là:",
    "answers": [
      "Xây dựng nền tảng vật chất và kỹ thuật của chủ nghĩa xã hội",
      "Xây dựng nền tảng vật chất và kỹ thuật cho chủ nghĩa xã hội; cải tạo xã hội cũ và xây dựng xã hội mới",
      "Cải tạo nền kinh tế cũ và xây dựng nền kinh tế mới",
      "Đập tan chế độ thực dân và phong kiến"
    ],
    "correct_answer": "Xây dựng nền tảng vật chất và kỹ thuật cho chủ nghĩa xã hội; cải tạo xã hội cũ và xây dựng xã hội mới",
    "correct_index": 1
  },
  {
    "id": 1005,
    "chapter": 2,
    "question": "Bầu cử các đại biểu Quóc hội và Hội đồng Nhân dân các cấp của dân vào các cơ quan quyền lực nhà nước thuộc loại hình dân chủ nào?",
    "answers": [
      "Gián tiếp",
      "Vừa trực tiếp vừa gián tiếp",
      "Trực tiếp",
      "Tự do"
    ],
    "correct_answer": "Trực tiếp",
    "correct_index": 2
  },
  {
    "id": 1006,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, trong thời kỳ quá độ, thành phần kinh tế phải đảm bảo ưu tiên cho nó phát triển là:",
    "answers": [
      "Kinh tế hợp tác xã",
      "Kinh tế quốc doanh",
      "Kinh tế tư bản tư nhân",
      "Kinh tế cá thể - tiểu chủ"
    ],
    "correct_answer": "Kinh tế quốc doanh",
    "correct_index": 1
  },
  {
    "id": 1007,
    "chapter": 2,
    "question": "Hồ Chí Minh đề cập đến chủ nghĩa xã hội nhiều nhất vào thời gian nào?",
    "answers": [
      "1920-1930",
      "1930 – 1945",
      "1945-1954",
      "1954-1969"
    ],
    "correct_answer": "1954-1969",
    "correct_index": 3
  },
  {
    "id": 1008,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, mục tiêu của chủ nghĩa xã hội là:",
    "answers": [
      "Không ngừng cải thiện đời sống nhân dân",
      "Không ngừng cải thiện và nâng cao đời sống của nhân dân lao động",
      "Không ngừng nâng cao đời sống nhân dân",
      "Đảm bảo quyền làm chủ của nhân dân"
    ],
    "correct_answer": "Không ngừng cải thiện và nâng cao đời sống của nhân dân lao động",
    "correct_index": 1
  },
  {
    "id": 1009,
    "chapter": 2,
    "question": "Trong chế độ xã hội chủ nghĩa, theo Hồ Chí Minh: “Chủ nghĩa xã hội là lấy nhà máy, xe, lửa, ngân hàng làm [……]",
    "answers": [
      "Công hữu",
      "Sở hữu chung",
      "Của chung",
      "Tư hữu"
    ],
    "correct_answer": "Của chung",
    "correct_index": 2
  },
  {
    "id": 1010,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, đấu tranh chống chủ nghĩa cá nhân nghĩa là:",
    "answers": [
      "Chỉ bảo vệ lợi ích của tập thể",
      "Bảo vệ lợi ích cá nhân",
      "Loại bỏ lợi ích cá nhân",
      "Không dày xéo lên lợi ích của cá nhân"
    ],
    "correct_answer": "Không dày xéo lên lợi ích của cá nhân",
    "correct_index": 3
  },
  {
    "id": 1011,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, động lực quan trọng nhất của chủ nghĩa xã hội là gì?",
    "answers": [
      "Khoa học – kỹ thuật",
      "Con người",
      "Văn hóa",
      "Sự giúp đỡ của quốc tế"
    ],
    "correct_answer": "Con người",
    "correct_index": 1
  },
  {
    "id": 1012,
    "chapter": 2,
    "question": "Xây dựng nhà nước pháp quyền XHCN của dân, do dân, vì dân ở nước ta hiện nay cần phải làm gì?",
    "answers": [
      "Tăng cường sự lãnh đạo của Đảng",
      "Dân chủ hoá tổ chức và hoạt động của bộ máy Nhà nước.",
      "Xây dựng hệ thống luật pháp hoàn chỉnh và phân lập rõ các quyền lập pháp, hành pháp và tư pháp.",
      "Đưa luật pháp vào cuộc sống."
    ],
    "correct_answer": "Xây dựng hệ thống luật pháp hoàn chỉnh và phân lập rõ các quyền lập pháp, hành pháp và tư pháp.",
    "correct_index": 2
  },
  {
    "id": 1013,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, chế độ chính trị mà chúng ta xây dựng là chế độ:",
    "answers": [
      "Do nhân dân lao động làm chủ",
      "Do nhân dân làm chủ",
      "Do giai cấp công nhân làm chủ",
      "Do giai cấp công nông làm chủ"
    ],
    "correct_answer": null,
    "correct_index": null
  },
  {
    "id": 1014,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, nền kinh tế mà chúng ta xây dựng phải được tạo lập trên cơ sở:",
    "answers": [
      "Nền nông nghiệp hiện đại",
      "Khoa học kỹ thuật phát triển",
      "Nền công nghiệp hiện đại",
      "Chế độ công hữu về tư liệu sản xuất"
    ],
    "correct_answer": "Chế độ công hữu về tư liệu sản xuất",
    "correct_index": 3
  },
  {
    "id": 1015,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, kẻ thù hung ác của chủ nghĩa xã hội là gì?",
    "answers": [
      "Tham ô, lãng phí",
      "Các lực lượng phản động",
      "Chủ nghĩa cá nhân",
      "Thói hư, tật xấu"
    ],
    "correct_answer": "Chủ nghĩa cá nhân",
    "correct_index": 2
  },
  {
    "id": 1016,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, đặc trưng nổi bật của chủ nghĩa xã hội là gì?",
    "answers": [
      "Khoa học – kỹ thuật phát triển",
      "Sở hữu xã hội về tư liệu sản xuất",
      "Cơ cấu công – nông nghiệp hợp lý",
      "Sỡ hữu tư nhân về tư liệu sản xuất"
    ],
    "correct_answer": "Sở hữu xã hội về tư liệu sản xuất",
    "correct_index": 1
  },
  {
    "id": 1017,
    "chapter": 2,
    "question": "Dưới đây là một số luận điểm của Hồ Chí Minh về một nhà nước của dân, do dân, vì dân. Hỏi luận điểm nào trực tiếp thể hiện tư tưởng nhà nước vì dân?",
    "answers": [
      "Nước ta là nước dân chủ",
      "Cách mệnh rồi thì quyền giao cho dân chúng số nhiều, chớ để trong tay một bọn ít người",
      "Hễ chính phủ nào mà có hại cho dân chúng thì dân chúng phải đạp đổ chính phủ ấy đi và gây nên chính phủ khác.",
      "Việc gì có lợi cho dân ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh."
    ],
    "correct_answer": "Việc gì có lợi cho dân ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.",
    "correct_index": 3
  },
  {
    "id": 1018,
    "chapter": 2,
    "question": "Chọn cụm từ điền vào chỗ trống [….. ] đúng với tư tưởng Hồ Chí Minh: Việt Nam đi lên CNXH từ một nước thuộc địa nửa phong kiến […... ]",
    "answers": [
      "Bỏ qua giai đoạn phát triển TBCN",
      "Không kinh qua giai đoạn phát triển TBCN",
      "Bỏ qua TBCN",
      "Xuyên qua CNTB"
    ],
    "correct_answer": "Không kinh qua giai đoạn phát triển TBCN",
    "correct_index": 1
  },
  {
    "id": 1019,
    "chapter": 2,
    "question": "Chọn cụm từ điền vào chỗ trống [….. ] đúng với tư tưởng Hồ Chí Minh: “Nông dân giàu thì nước ta giàu, [….... ] thịnh thì nước ta thịnh”",
    "answers": [
      "Công nghiệp",
      "Nông nghiệp",
      "Thương nghiệp",
      "Nông dân"
    ],
    "correct_answer": "Nông nghiệp",
    "correct_index": 1
  },
  {
    "id": 1020,
    "chapter": 2,
    "question": "Trong thời kỳ quá độ lên chủ nghĩa xã hội, Hồ Chí Minh chủ trương đối xử với giai cấp tư sản dân tộc như thế nào?",
    "answers": [
      "Không xóa bỏ quyền sở hữu về tư liệu sản xuất của họ",
      "Xóa bỏ quyền sở hữu về tư liệu sản xuất của họ",
      "Đưa họ vào kinh tế tập thể",
      "Đánh đổ họ với tư cách là giai cấp bóc lột"
    ],
    "correct_answer": "Không xóa bỏ quyền sở hữu về tư liệu sản xuất của họ",
    "correct_index": 0
  },
  {
    "id": 1021,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, cách làm của chủ nghĩa xã hội là:",
    "answers": [
      "Phải dựa vào sự giúp đỡ của các nước xã hội chủ nghĩa",
      "Nhà nước phải ban phát từ trên xuống",
      "Đem tài dân, sức dân, của dân để làm lợi cho dân",
      "Dựa vào Nhà nước và sự giúp đỡ của các nước khác"
    ],
    "correct_answer": "Đem tài dân, sức dân, của dân để làm lợi cho dân",
    "correct_index": 2
  },
  {
    "id": 1022,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, nhà nước ta mang bản chất của:",
    "answers": [
      "Nhân dân lao động",
      "Giai cấp công nhân",
      "Gai cấp công – nông",
      "Giai cấp nông dân"
    ],
    "correct_answer": "Giai cấp công nhân",
    "correct_index": 1
  },
  {
    "id": 1023,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, con đường đi lên chủ nghĩa xã hội trong nông nghiệp bao gồm những bước:",
    "answers": [
      "Cải cách ruộng đất",
      "Xã hội hóa nông thôn",
      "Xây dựng hợp tác xã cấp thấp và cấp cao",
      "Cả ba đáp án trên đều đúng"
    ],
    "correct_answer": "Cả ba đáp án trên đều đúng",
    "correct_index": 3
  },
  {
    "id": 1024,
    "chapter": 2,
    "question": "Để đảm bảo thực hiện thắng lợi CNXH ở Việt Nam trong thời kỳ quá độ, theo Hồ Chí Minh phải:",
    "answers": [
      "Tăng cường sự lãnh đạo của Đảng, vai trò quản lý của Nhà nước",
      "Phát huy tính tích cực, chủ động của các tổ chức chính trị - xã hội",
      "Xây dựng đội ngũ cán bộ đủ sức, đủ tài",
      "Tất cả các phương án đều đúng"
    ],
    "correct_answer": "Tất cả các phương án đều đúng",
    "correct_index": 3
  },
  {
    "id": 1025,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, chủ nghĩa cộng sản dễ thích ứng ở đâu?",
    "answers": [
      "Các nước Châu Âu",
      "Các nước Tư bản phát triển",
      "Các nước Châu Á, Phương Đông",
      "Các nước kém phát triển"
    ],
    "correct_answer": "Các nước Châu Á, Phương Đông",
    "correct_index": 2
  },
  {
    "id": 1026,
    "chapter": 2,
    "question": "Luận điểm nào sau đây là sai? Theo tư tưởng Hồ Chí Minh, Đảng lãnh đạo Nhà nước bằng:",
    "answers": [
      "Đường lối, chủ trương, chính sách",
      "Qua các tổ chức đảng và đảng viên của mình trong bộ máy Nhà nước",
      "Hiến pháp và pháp luật",
      "Công tác kiểm tra"
    ],
    "correct_answer": "Hiến pháp và pháp luật",
    "correct_index": 2
  },
  {
    "id": 1027,
    "chapter": 2,
    "question": "Luận điểm nào sau đây là sai? Theo tư tưởng Hồ Chí Minh, trong thời kỳ quá độ còn tồn tại các hình thức sở hữu:",
    "answers": [
      "Sỡ hữu nhà nước",
      "Sở hữu công cộng",
      "Sở hữu của người lao động và của nhà tư bản",
      "Sỡ hữu tập thế"
    ],
    "correct_answer": "Sở hữu của người lao động và của nhà tư bản",
    "correct_index": 2
  },
  {
    "id": 1028,
    "chapter": 2,
    "question": "Chọn cụm từ điền vào chỗ trống [……] đúng với tư tưởng Hồ Chí Minh: “Việc gì có lợi cho [……], ta phải hết sức làm “Việc gì có hại cho [……], ta phải hết sức tránh…”",
    "answers": [
      "Nhà nước",
      "Dân",
      "Đảng",
      "Đảng và Nhà nước"
    ],
    "correct_answer": "Dân",
    "correct_index": 1
  },
  {
    "id": 1029,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, trong thời kỳ quá độ còn tồn tại hình thức:",
    "answers": [
      "Sỡ hữu của nhà nước",
      "Sỡ hữu của người lao động riêng lẻ và sỡ hữu của nhà tư bản",
      "Sỡ hữu của hợp tác xã",
      "Sỡ hữu công hữu"
    ],
    "correct_answer": "Sỡ hữu của hợp tác xã",
    "correct_index": 2
  },
  {
    "id": 1030,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, muốn xây dựng chủ nghĩa xã hội, trước hết cần có cái gì?",
    "answers": [
      "Con người năng động, sáng tạo",
      "Có cơ sở vật chất",
      "Con người xã hội chủ nghĩa",
      "Có Đảng lãnh đạo"
    ],
    "correct_answer": "Con người xã hội chủ nghĩa",
    "correct_index": 2
  },
  {
    "id": 1031,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, nguyên tắc phân phối chủ yếu trong chủ nghĩa xã hội là gì?",
    "answers": [
      "Làm theo năng lực, hưởng theo nhu cầu",
      "Làm theo nhu cầu, hưởng theo lợi ích",
      "Làm theo năng lực, hưởng theo lao động",
      "Phân phối bình quân cho tất cả mọi người"
    ],
    "correct_answer": "Làm theo năng lực, hưởng theo lao động",
    "correct_index": 2
  },
  {
    "id": 1032,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, vai trò lãnh đạo của Đảng đối với Nhà nước được quy định bởi:",
    "answers": [
      "Pháp luật",
      "Điều lệ Đảng",
      "Hiến pháp",
      "Chính sách"
    ],
    "correct_answer": "Hiến pháp",
    "correct_index": 2
  },
  {
    "id": 1033,
    "chapter": 2,
    "question": "Chon phương án trả lời sai:",
    "answers": [
      "Theo Hồ Chí Minh, để xác định bước đi và tìm cách làm cho chủ nghĩa xã hội phù hợp với Việt Nam cần phải:",
      "Có thể tham khảo, học tập kinh nghiệm của các nước anh em",
      "Có những cán bộ xuất chúng",
      "Xuất phát từ điều kiện thực tế, đặc điểm dân tộc, nhu cầu và khả năng thực tế của nhân dân.",
      "Quán triệt các nguyên lý cư bản của chủ nghĩa Mác -Lênin",
      "Mục khác:"
    ],
    "correct_answer": "Có những cán bộ xuất chúng",
    "correct_index": 2
  },
  {
    "id": 1034,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, đặc trưng nổi bật về chính trị của chủ nghĩa xã hội là gì?",
    "answers": [
      "Đảng Cộng sản lãnh đạo",
      "Mọi người được hưởng các quyền tự do dân chủ",
      "Thực hiện một nền dân chủ triệt để",
      "Mọi lợi ích đều từ nhân dân"
    ],
    "correct_answer": "Thực hiện một nền dân chủ triệt để",
    "correct_index": 2
  },
  {
    "id": 1035,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, nội dung nào được coi là nhiệm vụ trung tâm của thời kỳ quá độ lên chủ nghĩa xã hội:",
    "answers": [
      "Phát triển kinh tế",
      "Phát triển kinh tế và văn hóa",
      "Công nghiệp hóa",
      "Xây dựng thành công chủ nghĩa xã hội"
    ],
    "correct_answer": "Công nghiệp hóa",
    "correct_index": 2
  },
  {
    "id": 1036,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, quá độ lên Chủ nghĩa xã hội ở Việt Nam là kiểu quá độ:",
    "answers": [
      "Trực tiếp",
      "Gián tiếp",
      "Vừa trực tiếp vừa gián tiếp",
      "Đặc biệt"
    ],
    "correct_answer": "Gián tiếp",
    "correct_index": 1
  },
  {
    "id": 1037,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, trong mối quan hệ giữa hai nhiệm vụ cải tạo xã hội cũ và xây dựng xã hội mới thì:",
    "answers": [
      "Cải tạo xã hội cũ là nhiệm vụ trung tâm, chủ chốt",
      "Cải tạo xã hội cũ trước, xây xựng xã hội mới sau",
      "Xây dựng xã hội mới là trọng tâm, cốt yếu, chủ chốt, lâu dài",
      "Cải tạo xã hội cũ và xây dựng xã hội mới đều là nhiệm vụ trọng tâm"
    ],
    "correct_answer": "Xây dựng xã hội mới là trọng tâm, cốt yếu, chủ chốt, lâu dài",
    "correct_index": 2
  },
  {
    "id": 1038,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, yếu tố nào là hạt nhân trong hệ động lực của chủ nghĩa xã hội?",
    "answers": [
      "Sự quản lý của nhà nước",
      "Kinh tế",
      "Sự lãnh đạo đúng đắn của Đảng",
      "Con người"
    ],
    "correct_answer": "Sự lãnh đạo đúng đắn của Đảng",
    "correct_index": 2
  },
  {
    "id": 1039,
    "chapter": 2,
    "question": "Đường lối công nghiệp hoá xã hội chủ nghĩa, hiện đại hoá ở nước ta được đề ra ở Đại hội nào của Đảng?",
    "answers": [
      "Đại hội III(1960)",
      "Đại hội V(1982)",
      "Đại hội IV(1976)",
      "Đại hội VI(1986)"
    ],
    "correct_answer": "Đại hội III(1960)",
    "correct_index": 0
  },
  {
    "id": 1040,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, tại sao cần thực hiện chế độ làm khoán dưới chủ nghĩa xã hội?",
    "answers": [
      "Khuyến khích được lợi ích của người lao động",
      "Có lợi cho nhà nước",
      "Kết hợp được lợi ích của người lao động, lợi ích của tập thể và nhà nước",
      "Khuyến khích được lợi ích của tập thể và xã hội"
    ],
    "correct_answer": "Kết hợp được lợi ích của người lao động, lợi ích của tập thể và nhà nước",
    "correct_index": 2
  },
  {
    "id": 1041,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, trong thời kỳ quá độ lên chủ nghĩa xã hội ở nước ta còn tồn tại mấy thành phần kinh tế?",
    "answers": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correct_answer": "5",
    "correct_index": 2
  },
  {
    "id": 1042,
    "chapter": 2,
    "question": "Muốn phát huy động lực của chủ nghĩa xã hội, theo Hồ Chí Minh cần phải chống",
    "answers": [
      "Chia rẽ, bè phái, mất đoàn kết, vô kỷ luật",
      "Chủ nghĩa cá nhân; tham ô, lãng phí, quan liêu; chia rẽ, bè phái, vô kỷ luật",
      "Tham ô, lãng phí, quan liêu",
      "Chủ nghĩa cá nhân"
    ],
    "correct_answer": "Chủ nghĩa cá nhân; tham ô, lãng phí, quan liêu; chia rẽ, bè phái, vô kỷ luật",
    "correct_index": 1
  },
  {
    "id": 1043,
    "chapter": 2,
    "question": "Tìm luận điểm không đúng với tư tưởng Hồ Chí Minh:",
    "answers": [
      "Công nghiệp hóa là con đường tất yếu phải đi của chúng ta",
      "Công nghiệp hóa phải bắt đầu từ xây dựng và phát triển công nghiệp nặng",
      "Công nghiệp hóa phải trên cơ sở xây dựng, phát triển một nền nông nghiệp toàn diện",
      "Công nghiệp hóa phải trên cơ sở pt công nghiệp nhẹ, tiểu thủ công nghiệp"
    ],
    "correct_answer": "Công nghiệp hóa phải bắt đầu từ xây dựng và phát triển công nghiệp nặng",
    "correct_index": 1
  },
  {
    "id": 1044,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, biện pháp nào quan trọng nhất trong xây dựng chủ nghĩa xã hội?",
    "answers": [
      "Tranh thủ tối đa sự giúp đỡ, viện trợ quốc tế",
      "Kết hợp xây dựng và bảo vệ đất nước",
      "Huy động các nguồn lực sẵn có trong dân",
      "Kết hợp cải tạo xã hội cũ và xây dựng xã hội mới"
    ],
    "correct_answer": "Kết hợp cải tạo xã hội cũ và xây dựng xã hội mới",
    "correct_index": 3
  },
  {
    "id": 1045,
    "chapter": 2,
    "question": "Xu thế phát triển của chủ đạo của thế giới hiện nay là:",
    "answers": [
      "Đối đầu giữa các quốc gia và dân tộc",
      "Đụng độ giữa các nền văn minh và các nền văn hóa",
      "Hòa bình, hợp tác và phát triển.",
      "Xung đột dân tộc và tôn giáo"
    ],
    "correct_answer": "Hòa bình, hợp tác và phát triển.",
    "correct_index": 2
  },
  {
    "id": 1046,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, về bước đi trong thời kỳ quá độ, chúng ta phải:",
    "answers": [
      "Không cần trải qua bước nào",
      "Làm thật mau và rầm rộ",
      "Trải qua nhiều bước",
      "Cả 3 đáp án trên đều đúng"
    ],
    "correct_answer": "Trải qua nhiều bước",
    "correct_index": 2
  },
  {
    "id": 1047,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, về bước đi trong thời kỳ quá độ, chúng ta phải:",
    "answers": [
      "Theo bước đi của các nước xã hội chủ nghĩa",
      "Căn cứ vào đặc điểm lịch sử cụ thể của nước ta từ đó có bước đi phù hợp",
      "Căn cứ vào đặc điểm lịch sử cụ thể của nước ta từ có có bước đi phù hợp, đi bước nào vững chắc bước ấy",
      "Theo bước đi và cách làm của Liên Xô"
    ],
    "correct_answer": "Căn cứ vào đặc điểm lịch sử cụ thể của nước ta từ có có bước đi phù hợp, đi bước nào vững chắc bước ấy",
    "correct_index": 2
  },
  {
    "id": 1048,
    "chapter": 2,
    "question": "Căn cứ vào thực tiến xây dựng chủ nghĩa xã hội ở Việt Nam, theo Hồ Chí Minh, độ dài của thời kỳ quá độ lên chủ nghĩa xã hội ở nước ta là:",
    "answers": [
      "15 năm",
      "b. 20 năm",
      "100 năm",
      "Lâu dài"
    ],
    "correct_answer": "Lâu dài",
    "correct_index": 3
  },
  {
    "id": 1049,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh có mấy loại hình đi lên chủ nghĩa xã hội?",
    "answers": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct_answer": "2",
    "correct_index": 1
  },
  {
    "id": 1050,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, nhiệm vụ lịch sử của thời kỳ quá độ lên chủ nghĩa xã hội ở nước ta là:",
    "answers": [
      "Xây dựng nền tảng vật chất và kỷ thuật của chủ nghĩa xã hội",
      "Cải tạo nền kinh tế cũ và xây dựng nền kinh tế mới ( sai vì: Cải tạo XH cũ XD XH mới)",
      "Không có phương án nào đúng",
      "Không có phương án nào sai"
    ],
    "correct_answer": "Xây dựng nền tảng vật chất và kỷ thuật của chủ nghĩa xã hội",
    "correct_index": 0
  },
  {
    "id": 1051,
    "chapter": 2,
    "question": "Đảng cộng sản Việt Nam ra đời ngày tháng năm nào, tại đâu?",
    "answers": [
      "Ngày 3/2/1929 tại Tân Trào.",
      "Ngày 3/2/1930 tại Quảng Châu- Trung Quốc",
      "Ngày 3/2/1930 tại Hương Cảng- Trung Quốc",
      "Ngày 3/2/1930 tại Pắc Pó"
    ],
    "correct_answer": "Ngày 3/2/1930 tại Hương Cảng- Trung Quốc",
    "correct_index": 2
  },
  {
    "id": 1052,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, Đảng Cộng sản Việt Nam là Đảng của:",
    "answers": [
      "Giai cấp công nhân",
      "Giai cấp công nhân, nhân dân lao động và của dân tộc Việt Nam",
      "Giai cấp nông dân",
      "Nhân dân lao động"
    ],
    "correct_answer": "Giai cấp công nhân, nhân dân lao động và của dân tộc Việt Nam",
    "correct_index": 1
  },
  {
    "id": 1053,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, mục tiêu, lý tưởng của Đảng Cộng sản Việt Nam là:",
    "answers": [
      "Vì lợi ích của giai cấp công nhân",
      "Phụng sự tổ quốc, phục vụ nhân dân",
      "Xây dựng một nước Việt Nam giàu mạnh",
      "Đảng ta không có mục đích , lý tưởng nào"
    ],
    "correct_answer": "Phụng sự tổ quốc, phục vụ nhân dân",
    "correct_index": 1
  },
  {
    "id": 1054,
    "chapter": 2,
    "question": "Vì sao giai cấp nông dân không thể lãnh đạo được cuộc cách mạng XHCN?",
    "answers": [
      "Họ đông nhưng không mạnh.",
      "Họ không có chính đảng.",
      "Họ không đại diện cho PTSX tiên tiến",
      "Họ không có hệ tư tưởng độc lập và không đại diện cho PTSX tiên tiến"
    ],
    "correct_answer": "Họ không có hệ tư tưởng độc lập và không đại diện cho PTSX tiên tiến",
    "correct_index": 3
  },
  {
    "id": 1055,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, vai trò lãnh đạo của giai cấp công nhân trong cách mạng Việt Nam do yếu tố nào quyết định?",
    "answers": [
      "Do ý muốn của Đảng cộng sản",
      "Do đặc tính cuả giai cấp công nhân",
      "Do ý muốn của giai cấp công nhân",
      "Do số lượng giai cấp công nhân"
    ],
    "correct_answer": "Do đặc tính cuả giai cấp công nhân",
    "correct_index": 1
  },
  {
    "id": 1056,
    "chapter": 2,
    "question": "Đảng ta có tên gọi Đảng Lao động Việt Nam từ khi nào?",
    "answers": [
      "1941",
      "1945",
      "1951",
      "1955"
    ],
    "correct_answer": "1951",
    "correct_index": 2
  },
  {
    "id": 1057,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, một trong những nguyên tắc tổ chức và sinh hoạt Đảng cơ bản đó là:",
    "answers": [
      "Thiểu số phục tùng đa số d",
      "Biểu quyết hoặc bỏ phiếu kín",
      "Tập trung dân chủ",
      "Cấp dưới phục tùng cấp trên"
    ],
    "correct_answer": "Tập trung dân chủ",
    "correct_index": 2
  },
  {
    "id": 1058,
    "chapter": 2,
    "question": "Bản chất giai cấp công nhân của Đảng Cộng sản Việt Nam thể hiện ở:",
    "answers": [
      "Mục tiêu của Đảng",
      "Số lượng đảng viên trong Đảng",
      "Trình độ đảng viên trong Đảng",
      "Nền tảng lý luận, mục tiêu, nguyên tắc tổ chức của Đảng"
    ],
    "correct_answer": "Nền tảng lý luận, mục tiêu, nguyên tắc tổ chức của Đảng",
    "correct_index": 3
  },
  {
    "id": 1059,
    "chapter": 2,
    "question": "Chọn câu trả lời sai theo tư tưởng Hồ Chí Minh về nguyên tắc xây dựng Đảng Cộng sản Việt Nam?",
    "answers": [
      "Tập trung dân chủ",
      "Tự phê bình và phê bình",
      "Thiểu số phục tùng đa số",
      "Đoàn kết thống nhất trong Đảng"
    ],
    "correct_answer": "Thiểu số phục tùng đa số",
    "correct_index": 2
  },
  {
    "id": 1060,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, Đảng Cộng sản Việt Nam vừa là người lãnh đạo, vừa là người đầy tớ trung thành của nhân dân, Đảng phải chăm lo mối quan hệ giữa Đảng với nhân dân là nhằm",
    "answers": [
      "Xác định vị thế cầm quyền của Đảng",
      "Xác định năng lực cầm quyền của Đảng",
      "Xác định phương thức cầm quyền của Đảng",
      "Tất cả các phương án đều đúng"
    ],
    "correct_answer": "Tất cả các phương án đều đúng",
    "correct_index": 3
  },
  {
    "id": 1061,
    "chapter": 2,
    "question": "Nguyên tắc xây dựng Đảng kiểu mới theo tư tưởng Hồ Chí Minh là:",
    "answers": [
      "Tập trung dân chủ; Tập thể lãnh đạo cá nhân phụ trách;",
      "Đoàn kết thống nhất trong Đảng",
      "Tự phê bình và phê bình",
      "Tất cả các nguyên tắc đều đúng"
    ],
    "correct_answer": "Tất cả các nguyên tắc đều đúng",
    "correct_index": 3
  },
  {
    "id": 1062,
    "chapter": 2,
    "question": "Luận điểm: “Đảng muốn vững thì phải có chủ nghĩa làm côt, trong Đảng ai cũng phải hiểu, ai cũng phải theo chủ nghĩa ấy. Đảng mà không có chủ nghĩa như người không có trí khôn, tàu không có bản chỉ nam”, được trích từ tác phẩm nào của Hồ Chí Minh?",
    "answers": [
      "Tuyên ngôn độc lập",
      "Điều lệ vắn tắt",
      "Đường Cách mệnh",
      "Thường thức Chính trị"
    ],
    "correct_answer": "Đường Cách mệnh",
    "correct_index": 2
  },
  {
    "id": 1063,
    "chapter": 2,
    "question": "Đảng Cộng sản Việt Nam trở thành Đảng cầm quyền năm nào?",
    "answers": [
      "1930",
      "1945",
      "1951",
      "1975"
    ],
    "correct_answer": "1945",
    "correct_index": 1
  },
  {
    "id": 1064,
    "chapter": 2,
    "question": "\"Trứớc hết phải có Đảng cách mệnh để trong thì vận động và tổ chức dân chúng, người thì liên lạc với dân tộc bị áp bức và vô sản giai cấp mọi nơi.\" Câu nói đó được Nguyễn Ái Quốc viết trong tác phẩm nào?",
    "answers": [
      "Sửa đổi lối làm việc",
      "Đây “công lý” của thực dân Pháp ở Đông Dương",
      "Đường cách mệnh",
      "V. I. Lênin và Phương Đông"
    ],
    "correct_answer": "Đường cách mệnh",
    "correct_index": 2
  },
  {
    "id": 1065,
    "chapter": 2,
    "question": "Luận điểm: “Phải giữ gìn Đảng ta thật trong sạch, phải xứng đáng là người lãnh đạo, là người đầy tớ thật trung thành của nhân dân” được trích từ tác phẩm nào của Hồ Chí Minh?",
    "answers": [
      "Sửa đổi lối làm việc",
      "Di chúc",
      "Đường Cách mệnh",
      "Thường thức Chính trị"
    ],
    "correct_answer": "Di chúc",
    "correct_index": 1
  },
  {
    "id": 1066,
    "chapter": 2,
    "question": "Quan điểm: “Đảng là đạo đức, là văn minh” được Hồ Chí Minh trình bày trong tác phẩm nào?",
    "answers": [
      "Bác cáo Chính trị tại Đại hội đại biểu toàn quốc lần thứ II của Đảng",
      "Bài nói chuyện tại lễ kỷ niệm 30 năm thành lập Đảng",
      "Sách lược vắn tắt",
      "Đường Cách mệnh"
    ],
    "correct_answer": "Bài nói chuyện tại lễ kỷ niệm 30 năm thành lập Đảng",
    "correct_index": 1
  },
  {
    "id": 1067,
    "chapter": 2,
    "question": "Điểm đặc sắc nhất trong tư tưởng Hồ Chí Minh về nhà nước pháp quyền là gì?",
    "answers": [
      "Coi trọng pháp luật trong quản lý xã hội",
      "Đề cao đạo đức trong quản lý xã hội",
      "Đảm bảo tính nghiêm minh và hiệu lực của công việc",
      "Kết hợp nhuần nhuyễn cả pháp luật và đạo đức trong quản lý xã hội"
    ],
    "correct_answer": "Kết hợp nhuần nhuyễn cả pháp luật và đạo đức trong quản lý xã hội",
    "correct_index": 3
  },
  {
    "id": 1068,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, trong quan hệ với quần chúng, Đảng phải",
    "answers": [
      "Luôn nghe theo quần chúng",
      "Luôn lắng nghe và thực hiện theo yêu cầu của quần chúng",
      "Thực hiện theo yêu cầu của quần chúng",
      "Không được theo đuôi quần chúng"
    ],
    "correct_answer": "Không được theo đuôi quần chúng",
    "correct_index": 3
  },
  {
    "id": 1069,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, nguy cơ lớn nhất của một đảng cầm quyền là:",
    "answers": [
      "Diến biến hòa bình",
      "Sai lầm về đường lối và sự suy thoái đạo đức của cán bộ, đảng viên.",
      "Chệch hướng",
      "Tụt hậu"
    ],
    "correct_answer": "Sai lầm về đường lối và sự suy thoái đạo đức của cán bộ, đảng viên.",
    "correct_index": 1
  },
  {
    "id": 1070,
    "chapter": 2,
    "question": "Chọn cụm từ điền vào chỗ trống [….. ]: Trong Di chúc, Hồ Chí Minh đã xác định: “Đảng ta là một đảng cầm quyền. Mỗi đảng viên phải thực sự thấm nhuần [……]”.",
    "answers": [
      "Mục tiêu của Đảng",
      "Đường lối của Đảng",
      "Nền tảng tư tưởng của Đảng",
      "Đạo đức cách mạng"
    ],
    "correct_answer": "Đạo đức cách mạng",
    "correct_index": 3
  },
  {
    "id": 1071,
    "chapter": 2,
    "question": "Một nhà nước pháp quyền có hiệu lực pháp lý mạnh mẽ theo Hồ Chí Minh phải là:",
    "answers": [
      "Một nhà nước không có tiêu cực, không có đặc quyền, đặc lợi",
      "Một nhà nước hợp hiến",
      "Một nhà nước thống nhất, có chủ quyền quốc gia",
      "Một nhà nước của dân, do dân, vì dân"
    ],
    "correct_answer": "Một nhà nước hợp hiến",
    "correct_index": 1
  },
  {
    "id": 1072,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, luận điểm Đảng Cộng sản Việt Nam là sản phẩm của sự kết hợp giữa chủ nghĩa MácLênin với phong trào công nhân và phong trào yêu nước là:",
    "answers": [
      "Xác định nhiệm vụ của Đảng",
      "Xác định bản chất của Đảng",
      "Xác định năng lực của Đảng",
      "Xác định nguồn gốc ra đời của Đảng"
    ],
    "correct_answer": "Xác định nguồn gốc ra đời của Đảng",
    "correct_index": 3
  },
  {
    "id": 1073,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, luận điểm Đảng Cộng sản Việt Nam là nhân tố quyết định hàng đầu để đưa cách mạng Việt Nam đi đến thắng lợi là:",
    "answers": [
      "Xác định vị thế cầm quyền của Đảng",
      "Xác định bản chất của Đảng",
      "Xác định vai trò lãnh đạo của Đảng",
      "Xác định nhiệm vụ của Đảng"
    ],
    "correct_answer": "Xác định vai trò lãnh đạo của Đảng",
    "correct_index": 2
  },
  {
    "id": 1074,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, Đảng Cộng sản Việt Nam phải lấy chủ nghĩa Mác – Lênin ”làm cốt”, nghĩa là:",
    "answers": [
      "Đảng Cộng sản Việt Nam phải lấy chủ nghĩa Mác – Lênin làm nền tảng tư tưởng",
      "Đảng Cộng sản Việt Nam phải lấy chủ nghĩa Mác – Lênin làm chủ trương, đường lối",
      "Đảng Cộng sản Việt Nam phải lấy chủ nghĩa Mác – Lênin làm học thuyết của Đảng",
      "Đảng Cộng sản Việt Nam phải căn cứ hoàn toàn vào chủ nghĩa Mác – Lênin để lãnh đạo cách mạng"
    ],
    "correct_answer": "Đảng Cộng sản Việt Nam phải lấy chủ nghĩa Mác – Lênin làm nền tảng tư tưởng",
    "correct_index": 0
  },
  {
    "id": 1075,
    "chapter": 2,
    "question": "Điền vào chỗ trống [……] đúng theo tư tưởng Hồ Chí Minh: ”Làm cách mệnh rồi thì quyền trao cho […….] chớ để trong tay một bọn ít người”",
    "answers": [
      "Giai cấp công nhân",
      "Giai cấp nông dân",
      "Dân chúng số nhiều",
      "Giai cấp tư sản dân tộc"
    ],
    "correct_answer": "Dân chúng số nhiều",
    "correct_index": 2
  },
  {
    "id": 1076,
    "chapter": 2,
    "question": "\"Công nông là gốc cách mệnh, còn học trò, nhà buôn nhỏ, địa chủ nhỏ, ... là bầu bạn cách mệnh của công nông\". Nguyễn Ái Quốc viết câu đó trong tác phẩm nào?",
    "answers": [
      "Bản án chế độ thực dân Pháp",
      "Nông dân Trung Quốc",
      "V. I. Lênin và Phương Đông",
      "Đường cách mệnh"
    ],
    "correct_answer": "Đường cách mệnh",
    "correct_index": 3
  },
  {
    "id": 1077,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, mục đích, lý tưởng của Đảng cầm quyền là:",
    "answers": [
      "Xây dựng một nước Việt Nam giàu mạnh",
      "Vì lợi ích của Tổ quốc, của nhân dân",
      "Xây dựng thành công chủ nghĩa xã hội",
      "Không tham ô, tham những"
    ],
    "correct_answer": "Vì lợi ích của Tổ quốc, của nhân dân",
    "correct_index": 1
  },
  {
    "id": 1078,
    "chapter": 2,
    "question": "Chọn phương án trả lời đúng theo tư tưởng Hồ Chí Minh:",
    "answers": [
      "Pháp luật đúng là pháp luật thể hiện và bảo vệ được lợi ích của dân.",
      "Pháp luật đúng là pháp luật bảo vệ lợi ích của giai cấp cầm quyền",
      "Pháp luật đúng là pháp luật duy trì sự cầm quyền của Dảng",
      "Pháp luật đúng là công cụ thống trị của thế lực cầm quyền"
    ],
    "correct_answer": "Pháp luật đúng là pháp luật thể hiện và bảo vệ được lợi ích của dân.",
    "correct_index": 0
  },
  {
    "id": 1079,
    "chapter": 2,
    "question": "Chọn cụm từ đúng điền vào chỗ trống [….. ]. Trong xây dựng Đảng, Hồ Chí Minh xác định: “Mục đích phê bình cốt để [……], giúp nhau tiến bộ”.",
    "answers": [
      "Sửa chữa sai lầm",
      "Giúp nhau sữa chữa",
      "Chỉ ra sai lầm",
      "Giúp nhau cải tạo"
    ],
    "correct_answer": "Giúp nhau sữa chữa",
    "correct_index": 1
  },
  {
    "id": 1080,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh: “Đảng có vững, [……] mới thành công, cũng như người cầm lái có vững thì [……]”.",
    "answers": [
      "Cách mệnh; thuyền chạy;",
      "Cách mạng; thuyền mới chạy;",
      "Cách mạng; thuyền chạy",
      "Cách mệnh; thuyền mới chạy"
    ],
    "correct_answer": "Cách mệnh; thuyền mới chạy",
    "correct_index": 3
  },
  {
    "id": 1081,
    "chapter": 2,
    "question": "Ai là Tổng Bí thư đầu tiên của Đảng Cộng sản Việt Nam?",
    "answers": [
      "Hồ Chí Minh",
      "Trần Văn Cung",
      "Trần Phú",
      "Lê Hồng Phong"
    ],
    "correct_answer": "Trần Phú",
    "correct_index": 2
  },
  {
    "id": 1082,
    "chapter": 2,
    "question": "Hiến pháp đầu tiên của nước ta do Hồ Chí Minh soạn thảo được thông qua vào thời gian nào?",
    "answers": [
      "1945",
      "1946",
      "1950",
      "1954"
    ],
    "correct_answer": "1946",
    "correct_index": 1
  },
  {
    "id": 1083,
    "chapter": 2,
    "question": "Luận điểm sau đây là của ai? “Đảng là trí tuệ, lương tâm, danh dự của dân tộc và thời đại”",
    "answers": [
      "Các Mác",
      "Ăng ghen",
      "Lênin",
      "Hồ Chí Minh"
    ],
    "correct_answer": "Hồ Chí Minh",
    "correct_index": 3
  },
  {
    "id": 1084,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, Đảng phải thường xuyên tự đổi mới, tự chỉnh đốn về mặt:",
    "answers": [
      "Chính trị.",
      "Tư tưởng",
      "Tổ chức",
      "Cả chính trị, tư tưởng và tổ chức"
    ],
    "correct_answer": "Cả chính trị, tư tưởng và tổ chức",
    "correct_index": 3
  },
  {
    "id": 1085,
    "chapter": 2,
    "question": "Nhà nước của dân theo tư tưởng Hồ Chí Minh nghĩa là:",
    "answers": [
      "Chăm lo mọi mặt đời sống của nhân dân",
      "Mọi quyền lực trong nhà nước và trong xã hội đều thuộc về nhân dân",
      "Mọi công việc của nhà nước do dân quyết định",
      "Đại biểu của nhà nước do dân bầu ra"
    ],
    "correct_answer": "Mọi quyền lực trong nhà nước và trong xã hội đều thuộc về nhân dân",
    "correct_index": 1
  },
  {
    "id": 1086,
    "chapter": 2,
    "question": "Tư tưởng đại đoàn kết dân tộc của Hồ Chí Minh được hình thành trên dựa trên cơ sở nào:",
    "answers": [
      "Từ truyền thống đoàn kết nhân ái, tinh thần gắn kết cộng đồng dân tộc Việt Nam",
      "Từ quan điểm của chủ nghĩa Mác –Lênin về vai trò của quần chúng nhân dân",
      "Từ thực tiễn thành công và thất bại của phong trào cách mạng Việt Nam và thế giới",
      "Tất cả các phương án đều đúng"
    ],
    "correct_answer": "Tất cả các phương án đều đúng",
    "correct_index": 3
  },
  {
    "id": 1087,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, Mặt trận Dân tộc thống nhất là:",
    "answers": [
      "Tổ chức của giai cấp nông dân",
      "Tổ chức của các tầng lớp nhân dân",
      "Tổ chức của giai cấp công nhân",
      "Tổ chức của công nhân và nông dân"
    ],
    "correct_answer": "Tổ chức của các tầng lớp nhân dân",
    "correct_index": 1
  },
  {
    "id": 1088,
    "chapter": 2,
    "question": "Trong tư tưởng Hồ Chí Minh, đại đoàn kết dân tộc là:",
    "answers": [
      "Là nhiệm vụ hàng đầu của cách mạng",
      "Là nhiệm vụ quan trọng nhất của cách mạng",
      "Là mục tiêu, nhiệm vụ hàng đầu của cách mạng, của dân tộc",
      "Là mục tiêu của cách mạng"
    ],
    "correct_answer": "Là mục tiêu, nhiệm vụ hàng đầu của cách mạng, của dân tộc",
    "correct_index": 2
  },
  {
    "id": 1089,
    "chapter": 2,
    "question": "Trong tư tưởng Hồ Chí Minh, nền tảng của khối đại đoàn kết dân tộc là:",
    "answers": [
      "Liên minh công – nông",
      "Liên minh công – nông và các lực lượng khác",
      "Liên minh công – nông – lao động trí óc",
      "Liên minh công – nông và các tầng lớp khác"
    ],
    "correct_answer": "Liên minh công – nông – lao động trí óc",
    "correct_index": 2
  },
  {
    "id": 1090,
    "chapter": 2,
    "question": "Sức mạnh dân tộc trong tư tưởng Hồ Chí Minh, bao gồm:",
    "answers": [
      "Chủ nghĩa yêu nước",
      "Tinh thần đoàn kết, ý thức đấu tranh cho độc lập dân tộc",
      "Văn hóa truyền thống Việt Nam",
      "Tất cả các phương án đếu đúng"
    ],
    "correct_answer": "Tất cả các phương án đếu đúng",
    "correct_index": 3
  },
  {
    "id": 1091,
    "chapter": 2,
    "question": "Sức mạnh đoàn kết quốc tế trong tư tưởng Hồ Chí Minh, bao gồm:",
    "answers": [
      "Sức mạnh liên minh chiến đấu giữa lao động ở các nước thuộc địa và lao động thuộc địa với vô sản chính quốc",
      "Sức mạnh của giai cấp vô sản, cách mạng vô sản và Đảng Cộng sản",
      "Sức mạnh của ba dòng phái cách mạng và tiến bộ khoa học công nghệ",
      "Tất cả các phương án đếu đúng"
    ],
    "correct_answer": "Tất cả các phương án đếu đúng",
    "correct_index": 3
  },
  {
    "id": 1092,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, Mặt trận Dân tộc thống nhất phải dựa trên cơ sở:",
    "answers": [
      "Đảm bảo lợi lích tối cao của dân tộc, quyền lợi cơ bản của các tầng lớp nhân dân",
      "Đảm bảo quyền lợi cơ bản của công – nông",
      "Đảm bảo lợi ích của nhân dân lao động",
      "Đảm bảo lợi ích tối cao của giai cấp công nhân"
    ],
    "correct_answer": "Đảm bảo lợi lích tối cao của dân tộc, quyền lợi cơ bản của các tầng lớp nhân dân",
    "correct_index": 0
  },
  {
    "id": 1093,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, đoàn kết quốc tế có vai trò như thế nào đối với thắng lợi của cách mạng:",
    "answers": [
      "Là vấn đề có ý nghĩa chiến lược quyết định sự thắng lợi",
      "Quan trọng",
      "Quyết đinh",
      "Vừa quan trọng vừa quyết định"
    ],
    "correct_answer": "Quan trọng",
    "correct_index": 1
  },
  {
    "id": 1094,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, trong Mặt trận Dân tộc thống nhất, Đảng Cộng sản là:",
    "answers": [
      "Vừa là thành viên, vừa là lực lượng lãnh đạo Mặt trận Dân tộc thống nhất.",
      "Lực lượng lãnh đạo Mặt trận Dân tộc thống nhất",
      "Thành viên của Mặt trận Dân tộc thống nhất",
      "Đại biểu của giai cấp công nhân trong Mặt trận Dân tộc thống nhất."
    ],
    "correct_answer": null,
    "correct_index": null
  },
  {
    "id": 1095,
    "chapter": 2,
    "question": "Chọn cụm từ điền vào chỗ trống [……] đúng với tư tưởng Hồ Chí Minh:",
    "answers": [
      "“Chính sách ngoại giao của Chính phủ thì chỉ có một điều tức là thân thiện với [……] trên thế giới để giữ gìn hòa bình”",
      "Các nước xã hội chủ nghĩa",
      "Tất cả các nước dân chủ",
      "Các nước lớn",
      "Mọi nước"
    ],
    "correct_answer": "Tất cả các nước dân chủ",
    "correct_index": 2
  },
  {
    "id": 1096,
    "chapter": 2,
    "question": "Tên khối đoàn kết dân tộc do Hội nghị Trung ương Đảng lần thứ 6 (11/1939) xác định là mặt trận nào?",
    "answers": [
      "Mặt trận dân tộc giải phóng",
      "Mặt trận dân chủ Đông Dương",
      "Mặt trận dân tộc thống nhất phản đế Đông Dương (thay cho mặt trận dân chủ Đông Dương)",
      "Mặt trận Việt Minh"
    ],
    "correct_answer": "Mặt trận dân tộc thống nhất phản đế Đông Dương (thay cho mặt trận dân chủ Đông Dương)",
    "correct_index": 2
  },
  {
    "id": 1097,
    "chapter": 2,
    "question": "Chọn cụm từ điền vào chỗ trống [……] theo tư tưởng Hồ Chí Minh:",
    "answers": [
      "“Cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn [……]”",
      "Tài sản của mình",
      "Tính mạng của mình",
      "Nhân cách của mình",
      "Con ngươi của mắt mình"
    ],
    "correct_answer": "Con ngươi của mắt mình",
    "correct_index": 4
  },
  {
    "id": 1098,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, một trong những nhân tố đóng vai trò quyết định thắng lợi của cách mạng là:",
    "answers": [
      "Đoàn kết quốc tế",
      "Đoàn kết dân tộc",
      "Đoàn kết dân tộc kết hợp với đoàn kết quốc tế",
      "Sự giúp đỡ của các nước xã hội chủ nghĩa"
    ],
    "correct_answer": "Đoàn kết dân tộc",
    "correct_index": 1
  },
  {
    "id": 1099,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, một trong những nguyên tắc đoàn kết quốc tế là:",
    "answers": [
      "Không dùng vũ lực và đe doạ dùng vũ lực",
      "Đoàn kết trên cơ sở thống nhất mục tiêu và lợi ích, có lý, có tình.",
      "Các bên cùng có lợi",
      "Có đi, có lại"
    ],
    "correct_answer": "Đoàn kết trên cơ sở thống nhất mục tiêu và lợi ích, có lý, có tình.",
    "correct_index": 1
  },
  {
    "id": 1100,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, yếu tố nào được xác định là mục tiêu, nhiệm vụ hàng đầu của Đảng, của dân tộc?",
    "answers": [
      "Đoàn kết dân tộc kết hợp với đoàn kết quốc tế",
      "Đoàn kết quốc tế",
      "Giải phóng dân tộc",
      "Đại đoàn kết dân tộc"
    ],
    "correct_answer": "Đại đoàn kết dân tộc",
    "correct_index": 3
  },
  {
    "id": 1101,
    "chapter": 2,
    "question": "Chọn câu trả lời đúng với tư tưởng Hồ Chí Minh?",
    "answers": [
      "Đại đoàn kết dân tộc là vấn đề sách lược",
      "Đại đoàn kết dân tộc là thủ đoạn chính trị",
      "Đại đoàn kết dân tộc là vấn đề chiến lược",
      "Đại đoàn kết dân tộc là vấn đề cấp bách"
    ],
    "correct_answer": "Đại đoàn kết dân tộc là vấn đề chiến lược",
    "correct_index": 2
  },
  {
    "id": 1102,
    "chapter": 2,
    "question": "Chủ trương trong quan hệ quốc tế của Việt Nam hiện nay là:",
    "answers": [
      "Việt Nam sẵn sàng là bạn của các nước trong cộng đồng quốc tế.",
      "Việt Nam muốn là bạn, là đối tác của các nước trong cộng đồng quốc tế.",
      "Việt Nam sẵn sàng là bạn, là đối tác tin cậy của các nước trong cộng đồng quốc tế.",
      "Việt Nam sẵn sàng là bạn tin cậy của các nước trong cộng đồng quốc tế."
    ],
    "correct_answer": "Việt Nam sẵn sàng là bạn, là đối tác tin cậy của các nước trong cộng đồng quốc tế.",
    "correct_index": 2
  },
  {
    "id": 1103,
    "chapter": 2,
    "question": "Mặt trận Việt Nam độc lập đồng minh (Việt Minh) được thành lập vào thời gian nào?",
    "answers": [
      "19/5/1940",
      "19/5/1941",
      "19/5/1942",
      "19/5 /1945"
    ],
    "correct_answer": "19/5/1941",
    "correct_index": 1
  },
  {
    "id": 1104,
    "chapter": 2,
    "question": "Mặt trận Liên -Việt được thành lập vào thời gian nào?",
    "answers": [
      "1941",
      "1945",
      "1951",
      "1960"
    ],
    "correct_answer": "1951",
    "correct_index": 2
  },
  {
    "id": 1105,
    "chapter": 2,
    "question": "Mặt trận Tổ Quốc Việt Nam được thành lập vào thời gian nào?",
    "answers": [
      "1941",
      "1945",
      "1951",
      "1955,1976"
    ],
    "correct_answer": "1955,1976",
    "correct_index": 3
  },
  {
    "id": 1106,
    "chapter": 2,
    "question": "Chọn cụm từ điền vào chỗ trống [……] để hoàn chỉnh câu thơ của Hồ Chí Minh: “Rằng đây bốn bể một nhà [………] đều là anh em”",
    "answers": [
      ". Lao động thế giới",
      "Bốn phương vô sản",
      "Đông tây nam bắc",
      "Vàng đen trắng đỏ"
    ],
    "correct_answer": "Vàng đen trắng đỏ",
    "correct_index": 3
  },
  {
    "id": 1107,
    "chapter": 2,
    "question": "Trong kháng chiến Chống Mỹ, Hồ Chí Minh đã thành công trong việc xây dựng loại mặt trận nào?",
    "answers": [
      "Mặt trận đại đoàn kết dân tộc",
      "Mặt trận đoàn kết ba nước Đông Dương",
      "Mặt trận nhân dân tiến bộ thế giới đoàn kết với Việt Nam",
      "Cả 3 đáp án trên đều đúng"
    ],
    "correct_answer": "Cả 3 đáp án trên đều đúng",
    "correct_index": 3
  },
  {
    "id": 1108,
    "chapter": 2,
    "question": "Chọn phương án trả lời đúng theo tư tưởng Hồ Chí Minh về nguyên tắc ngoại giao:",
    "answers": [
      "Phải cứng rắn về nguyên tắc",
      "Vừa cứng rắn về nguyên tắc, vừa mềm dẻo về sách lược",
      "Phải mềm dẻo về sách lược",
      "\"\"Dĩ bất biến, ứng vạn biến”"
    ],
    "correct_answer": "Vừa cứng rắn về nguyên tắc, vừa mềm dẻo về sách lược",
    "correct_index": 1
  },
  {
    "id": 1109,
    "chapter": 2,
    "question": "Luận điểm “Đoàn kết, đoàn kết, đại đoàn kết; Thành công, thành công, đại thành công” của Hồ Chí Minh được trích từ tác phẩm:",
    "answers": [
      "Bài nói chuyện tại lớp bồi dưỡng cán bộ về công tác mặt trận",
      "Bài nói chuyện tại Hội nghị mở rộng Ủy ban Mặt trận Tổ quốc Việt Nam",
      "Bài nói chuyện tại Đại hội đại biểu Mặt trận Tổ Quốc Việt Nam lần thứ II",
      "Tuyên ngôn độc lập"
    ],
    "correct_answer": "Bài nói chuyện tại lớp bồi dưỡng cán bộ về công tác mặt trận",
    "correct_index": 0
  },
  {
    "id": 1110,
    "chapter": 2,
    "question": "Luận điểm ”Lao động tất cả các nước đoàn kết lại” là của  ai?",
    "answers": [
      "C Mác",
      "Ăng ghen",
      "Lênin",
      "Hồ Chí Minh"
    ],
    "correct_answer": "Hồ Chí Minh",
    "correct_index": 3
  },
  {
    "id": 1111,
    "chapter": 2,
    "question": "Tư tưởng đạo đức của Hồ Chí Minh bắt nguồn từ:",
    "answers": [
      "Truyền thống đạo đức của dân tộc Việt Nam",
      "Kế thừa tư tưởng đạo đức phương đông và tinh hoa văn hóa nhân loại",
      "Tư tưởng đạo đức và những tấm gương đạo đức của Mác, Ănghen, Lênin",
      "Tất cả các phương án đều đúng"
    ],
    "correct_answer": "Tất cả các phương án đều đúng",
    "correct_index": 3
  },
  {
    "id": 1112,
    "chapter": 2,
    "question": "Luận điểm nào sau đây sai? Theo Hồ Chí Minh, học để làm gì?",
    "answers": [
      "Làm cán bộ",
      "Làm người",
      "Làm lãnh đạo",
      "Làm việc"
    ],
    "correct_answer": "Làm lãnh đạo",
    "correct_index": 2
  },
  {
    "id": 1113,
    "chapter": 2,
    "question": "Phẩm chất đạo đức cơ bản của con người Việt Nam trong thời đại mới theo tư tưởng Hồ Chí Minh là:",
    "answers": [
      "Trung với nước, hiếu với dân. Yêu thương con người",
      "Cần, kiệm, liêm, chính, chí công vô tư",
      "Có tinh thần quốc tế trong sáng",
      "Cả 3 đáp án trên đều đúng"
    ],
    "correct_answer": "Cả 3 đáp án trên đều đúng",
    "correct_index": 3
  },
  {
    "id": 1114,
    "chapter": 2,
    "question": "Hãy lựa chọn câu trả lời đúng nhất theo tư tưởng Hồ Chí Minh:",
    "answers": [
      "Vì lợi ích mười năm trồng người, vì lợi ích trăm năm trồng cây",
      "Vì lợi ích mười năm trồng cây, vì lợi ích trăm năm trồng người",
      "Vì lợi ích mười năm, trồng cây; vì lợi ích trăm năm, trồng người.",
      "Vì lợi ích mười năm thì phải trồng cây; vì lợi ích trăm năm thì phải trồng"
    ],
    "correct_answer": "Vì lợi ích mười năm thì phải trồng cây; vì lợi ích trăm năm thì phải trồng",
    "correct_index": 3
  },
  {
    "id": 1115,
    "chapter": 2,
    "question": "Con người theo quan niệm của Hồ Chí Minh là:",
    "answers": [
      "Vốn quý nhất, nhân tố quan trọng của cách mạng",
      "Vốn quý nhất, nhân tố quyết định thành công của cách mạng",
      "Vốn quý của cách mạng",
      "Động lực của cách mạng"
    ],
    "correct_answer": "Vốn quý nhất, nhân tố quyết định thành công của cách mạng",
    "correct_index": 1
  },
  {
    "id": 1116,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh: “[….] là gốc của người cách mạng”.",
    "answers": [
      "Tài năng",
      "Bản lĩnh chính trị",
      "Đạo đức",
      "Phẩm chất chính trị"
    ],
    "correct_answer": "Đạo đức",
    "correct_index": 2
  },
  {
    "id": 1117,
    "chapter": 2,
    "question": "Hồ Chí Minh đề cập đến đạo đức trong những quan hệ nào sau đây?",
    "answers": [
      "Đối với mình",
      "Đối với người",
      "Đối với việc",
      "Cả 3 đáp án trên đều đúng"
    ],
    "correct_answer": "Cả 3 đáp án trên đều đúng",
    "correct_index": 3
  },
  {
    "id": 1118,
    "chapter": 2,
    "question": "Tác phẩm đầu tiên của Hồ Chí Minh đề cập đến đạo đức cách mạng là:",
    "answers": [
      "Tuyên ngôn độc lập",
      "Đường Cách mệnh",
      "Điều lệ vắn tắt",
      "Bản án chế độ thực dân Pháp"
    ],
    "correct_answer": "Đường Cách mệnh",
    "correct_index": 1
  },
  {
    "id": 1119,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, để phát huy động lực con người, cần phải:",
    "answers": [
      "Phát huy sức mạnh của cả cộng đồng dân tộc và sức mạnh của cá nhân người lao động",
      "Phát huy sức mạnh đoàn kết của cả cộng đồng dân tộc",
      "Phát huy sức mạnh của cá nhân con người",
      "Kêu gọi toàn dân"
    ],
    "correct_answer": "Phát huy sức mạnh của cả cộng đồng dân tộc và sức mạnh của cá nhân người lao động",
    "correct_index": 0
  },
  {
    "id": 1120,
    "chapter": 2,
    "question": "Chọn cụm từ điền vào chỗ trống [……] đúng với tư tưởng Hồ Chí Minh: “Người cách mạng phải có […….], không có [……] thì dù tài giỏi mấy cũng không lãnh đạo được nhân dân”",
    "answers": [
      "Tài năng và đạo đức",
      "Đạo đức các mạng",
      "Bản lĩnh Chính trị",
      "Uy tín"
    ],
    "correct_answer": "Đạo đức các mạng",
    "correct_index": 1
  },
  {
    "id": 1121,
    "chapter": 2,
    "question": "Chọn cụm từ điền vào chỗ trống [……] đúng với tư tưởng Hồ Chí Minh:“Văn hóa [……] cho quốc dân đi”",
    "answers": [
      "Dẫn đường",
      "Mở đường",
      "Chỉ đường",
      "Soi đường"
    ],
    "correct_answer": "Soi đường",
    "correct_index": 3
  },
  {
    "id": 1122,
    "chapter": 2,
    "question": "Theo Hồ Chí Minh, ở đời và làm người thì phải làm gì?",
    "answers": [
      ". Yêu nước",
      "Thương nhân loại bị áp bức",
      "Thương dân.",
      "Cả 3 đáp án trên đúng"
    ],
    "correct_answer": "Cả 3 đáp án trên đúng",
    "correct_index": 3
  },
  {
    "id": 1123,
    "chapter": 2,
    "question": "Trong Di chúc, Hồ Chí Minh xác định công việc đầu tiên là công việc gì",
    "answers": [
      "Tiếp tục phát triển kinh tế",
      "Ra sức phát triển văn hóa",
      "Công việc đối với con người",
      "Phát triển khoa học – kỹ thuật"
    ],
    "correct_answer": "Công việc đối với con người",
    "correct_index": 2
  },
  {
    "id": 1124,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, mọi việc thành công hay thất bại là do:",
    "answers": [
      "Đường lối lãnh đạo",
      "Cán bộ tốt hay kém",
      "Cán bộ lãnh đạo",
      "Phương pháp lãnh đạo"
    ],
    "correct_answer": "Cán bộ tốt hay kém",
    "correct_index": 1
  },
  {
    "id": 1125,
    "chapter": 2,
    "question": "Theo tư tưởng Hồ Chí Minh, muốn thức tỉnh một dân tộc, trước hết phải thức tỉnh bộ phận dân cư nào?",
    "answers": [
      "Trí thức",
      "Thanh niên",
      "Thiếu niên, nhi đồng",
      "Công nhân và nông dân"
    ],
    "correct_answer": "Thanh niên",
    "correct_index": 1
  }
];