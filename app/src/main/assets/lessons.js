// ===== DỮ LIỆU BÀI HỌC =====
// Thêm câu mới: copy 1 dòng { en, pron, vi } rồi sửa. Nhớ dấu phẩy giữa các dòng.
// en = tiếng Anh | pron = cách đọc bồi | vi = nghĩa tiếng Việt
const LESSONS = [
  { title: "Chào hỏi", icon: "👋", desc: "Những câu đầu tiên mỗi ngày", phrases: [
    { en: "Hello.", pron: "hê-lô", vi: "Xin chào." },
    { en: "Good morning.", pron: "gút mo-ning", vi: "Chào buổi sáng." },
    { en: "Good afternoon.", pron: "gút áp-tơ-nun", vi: "Chào buổi chiều." },
    { en: "How are you?", pron: "hao a diu", vi: "Bạn khỏe không?" },
    { en: "I'm fine, thank you. And you?", pron: "am phai, thenk diu. en diu", vi: "Tôi khỏe, cảm ơn. Còn bạn?" },
    { en: "Nice to meet you.", pron: "nai tu mít diu", vi: "Rất vui được gặp bạn." },
    { en: "See you tomorrow.", pron: "xi diu tu-mo-rô", vi: "Hẹn gặp ngày mai." },
    { en: "Have a nice day.", pron: "hép ơ nai đây", vi: "Chúc một ngày tốt lành." }
  ]},
  { title: "Cảm ơn & xin lỗi", icon: "🙏", desc: "Lịch sự trong mọi tình huống", phrases: [
    { en: "Thank you very much.", pron: "thenk diu ve-ri mắt", vi: "Cảm ơn bạn nhiều." },
    { en: "You're welcome.", pron: "do uyn-căm", vi: "Không có gì." },
    { en: "Sorry.", pron: "xo-ri", vi: "Xin lỗi." },
    { en: "Excuse me.", pron: "ích-xkiu-z mi", vi: "Xin lỗi (để hỏi/đi qua)." },
    { en: "No problem.", pron: "nô prô-blừm", vi: "Không sao." },
    { en: "Please.", pron: "pliz", vi: "Làm ơn." },
    { en: "I'm sorry I'm late.", pron: "am xo-ri am lết", vi: "Xin lỗi tôi đến trễ." },
    { en: "It's okay.", pron: "ịts ô-kê", vi: "Không sao đâu." }
  ]},
  { title: "Giới thiệu bản thân", icon: "🙋", desc: "Nói về tên, công việc, quê quán", phrases: [
    { en: "My name is Nam.", pron: "mai neim iz Nam", vi: "Tên tôi là Nam." },
    { en: "I'm from Vietnam.", pron: "am phrâm Việt-nam", vi: "Tôi đến từ Việt Nam." },
    { en: "I work at Delfi.", pron: "ai uợk át Đen-phi", vi: "Tôi làm ở Delfi." },
    { en: "I'm a technical engineer.", pron: "am ơ téc-ni-cồ en-giơ-nia", vi: "Tôi là kỹ sư kỹ thuật." },
    { en: "I work with barcode systems.", pron: "ai uợk uýt ba-cốt xit-tơmz", vi: "Tôi làm về hệ thống mã vạch." },
    { en: "I'm learning English.", pron: "am lơ-ning ing-lish", vi: "Tôi đang học tiếng Anh." },
    { en: "My English is not good yet.", pron: "mai ing-lish iz nót gút iết", vi: "Tiếng Anh của tôi chưa tốt." },
    { en: "Please speak slowly.", pron: "pliz xpích xlô-li", vi: "Làm ơn nói chậm thôi." }
  ]},
  { title: "Khi không hiểu", icon: "🤔", desc: "Cứu cánh khi nghe không kịp", phrases: [
    { en: "Sorry, I don't understand.", pron: "xo-ri, ai đôn an-đơ-xtend", vi: "Xin lỗi, tôi không hiểu." },
    { en: "Can you repeat that, please?", pron: "khen diu ri-pít đát, pliz", vi: "Bạn nhắc lại được không?" },
    { en: "Could you speak more slowly?", pron: "cút diu xpích mo xlô-li", vi: "Bạn nói chậm hơn được không?" },
    { en: "What does this mean?", pron: "quát đấz đít mín", vi: "Cái này nghĩa là gì?" },
    { en: "How do you say this in English?", pron: "hao đu diu xê đít in ing-lish", vi: "Cái này tiếng Anh nói sao?" },
    { en: "Can you write it down?", pron: "khen diu rai ít đao", vi: "Bạn viết ra giúp tôi được không?" },
    { en: "Let me check.", pron: "lét mi chếch", vi: "Để tôi kiểm tra." },
    { en: "I'll find out and tell you.", pron: "ai-ồ phai-nđ aot en ten diu", vi: "Tôi sẽ tìm hiểu rồi báo bạn." }
  ]},
  { title: "Số, giờ & ngày", icon: "🔢", desc: "Hỏi giờ, hẹn ngày, nói số", phrases: [
    { en: "What time is it?", pron: "quát taim iz ít", vi: "Mấy giờ rồi?" },
    { en: "It's nine o'clock.", pron: "ịts nain ơ-clóc", vi: "Chín giờ." },
    { en: "What time is the meeting?", pron: "quát taim iz đờ mí-ting", vi: "Mấy giờ họp?" },
    { en: "Today is Monday.", pron: "tu-đây iz măn-đây", vi: "Hôm nay là thứ Hai." },
    { en: "Tomorrow", pron: "tu-mo-rô", vi: "Ngày mai" },
    { en: "How much is it?", pron: "hao mắch iz ít", vi: "Cái này bao nhiêu tiền?" },
    { en: "It's one hundred dollars.", pron: "ịts quăn hăn-chờd đo-lờz", vi: "Một trăm đô la." },
    { en: "Can you write the number?", pron: "khen diu rai đờ năm-bơ", vi: "Bạn viết số ra được không?" }
  ]},
  { title: "Ăn uống", icon: "🍜", desc: "Gọi món, ăn trưa với khách", phrases: [
    { en: "Let's have lunch.", pron: "lét-s hép lănch", vi: "Mình đi ăn trưa nhé." },
    { en: "I'm hungry.", pron: "am hăng-gri", vi: "Tôi đói." },
    { en: "I'd like some water, please.", pron: "aid lai xăm quo-tơ, pliz", vi: "Cho tôi xin ít nước." },
    { en: "I'd like a coffee.", pron: "aid lai ơ có-phi", vi: "Cho tôi một cà phê." },
    { en: "What do you recommend?", pron: "quát đu diu rê-cơ-men", vi: "Bạn gợi ý món nào?" },
    { en: "This is delicious.", pron: "đít iz đi-li-sờs", vi: "Món này ngon quá." },
    { en: "The bill, please.", pron: "đờ bil, pliz", vi: "Tính tiền giúp tôi." },
    { en: "I'll pay.", pron: "ai-ồ pê", vi: "Tôi trả tiền." }
  ]},
  { title: "Hỏi đường & đi lại", icon: "🧭", desc: "Ở sân bay, taxi, khách sạn", phrases: [
    { en: "Where is the restroom?", pron: "que iz đờ rét-rum", vi: "Nhà vệ sinh ở đâu?" },
    { en: "How do I get to the hotel?", pron: "hao đu ai get tu đờ hô-teo", vi: "Đi đến khách sạn thế nào?" },
    { en: "Turn left.", pron: "tơn left", vi: "Rẽ trái." },
    { en: "Turn right.", pron: "tơn rai", vi: "Rẽ phải." },
    { en: "Go straight.", pron: "gô xtrết", vi: "Đi thẳng." },
    { en: "Is it far from here?", pron: "iz ít pha phrâm hia", vi: "Chỗ đó có xa không?" },
    { en: "I'll pick you up at the hotel.", pron: "ai-ồ pích diu ắp át đờ hô-teo", vi: "Tôi sẽ đón bạn ở khách sạn." },
    { en: "Welcome to Vietnam.", pron: "oen-căm tu Việt-nam", vi: "Chào mừng đến Việt Nam." }
  ]},
  { title: "Trò chuyện xã giao", icon: "💬", desc: "Làm quen với khách nước ngoài", phrases: [
    { en: "Is this your first time in Vietnam?", pron: "iz đít do phớt taim in Việt-nam", vi: "Đây là lần đầu bạn đến Việt Nam?" },
    { en: "How was your flight?", pron: "hao uơz do phlai", vi: "Chuyến bay của bạn thế nào?" },
    { en: "How long are you staying?", pron: "hao long a diu xtê-ing", vi: "Bạn ở lại bao lâu?" },
    { en: "Where are you from?", pron: "que a diu phrâm", vi: "Bạn đến từ đâu?" },
    { en: "Do you like Vietnamese food?", pron: "đu diu lai Việt-na-mít phud", vi: "Bạn có thích đồ ăn Việt không?" },
    { en: "The weather is hot today.", pron: "đờ quê-thơ iz hót tu-đây", vi: "Hôm nay trời nóng." },
    { en: "Have a safe trip.", pron: "hép ơ xêph chip", vi: "Chúc bạn thượng lộ bình an." },
    { en: "Let's keep in touch.", pron: "lét-s kíp in tắch", vi: "Giữ liên lạc nhé." }
  ]},
  { title: "Tiếp khách ở công ty", icon: "🏢", desc: "Đón khách tại Delfi", phrases: [
    { en: "Welcome to Delfi.", pron: "oen-căm tu Đen-phi", vi: "Chào mừng đến Delfi." },
    { en: "Please come in.", pron: "pliz kăm in", vi: "Mời vào." },
    { en: "Please have a seat.", pron: "pliz hép ơ xít", vi: "Mời ngồi." },
    { en: "Would you like some tea or coffee?", pron: "út diu lai xăm ti o có-phi", vi: "Bạn dùng trà hay cà phê?" },
    { en: "Let me introduce my colleague.", pron: "lét mi in-trơ-điu-x mai cô-lích", vi: "Để tôi giới thiệu đồng nghiệp." },
    { en: "I'll show you the factory.", pron: "ai-ồ shô diu đờ phếch-tơ-ri", vi: "Tôi sẽ dẫn bạn tham quan nhà máy." },
    { en: "Please follow me.", pron: "pliz pho-lô mi", vi: "Mời đi theo tôi." },
    { en: "This is my business card.", pron: "đít iz mai biz-nịs cát", vi: "Đây là danh thiếp của tôi." }
  ]},
  { title: "Mã vạch: từ vựng", icon: "📦", desc: "Từ cơ bản ngành barcode", phrases: [
    { en: "barcode", pron: "ba-cốt", vi: "mã vạch" },
    { en: "QR code", pron: "kiu a cốt", vi: "mã QR" },
    { en: "label", pron: "lê-bồ", vi: "nhãn" },
    { en: "barcode scanner", pron: "ba-cốt xcán-nơ", vi: "máy quét mã vạch" },
    { en: "barcode printer", pron: "ba-cốt prin-tơ", vi: "máy in mã vạch" },
    { en: "ribbon", pron: "rí-bần", vi: "mực ruy-băng (ribbon)" },
    { en: "software", pron: "xóp-quê", vi: "phần mềm" },
    { en: "warehouse", pron: "què-hao-x", vi: "nhà kho" }
  ]},
  { title: "Mã vạch: câu giao tiếp", icon: "🖨️", desc: "Nói chuyện kỹ thuật với khách", phrases: [
    { en: "What kind of label do you use?", pron: "quát cai-nđ ợp lê-bồ đu diu iu-z", vi: "Bạn dùng loại nhãn nào?" },
    { en: "What is the label size?", pron: "quát iz đờ lê-bồ xai-z", vi: "Kích thước nhãn là bao nhiêu?" },
    { en: "Which printer are you using?", pron: "uých prin-tơ a diu iu-zing", vi: "Bạn đang dùng máy in nào?" },
    { en: "The scanner cannot read the barcode.", pron: "đờ xcán-nơ khe-nót rít đờ ba-cốt", vi: "Máy quét không đọc được mã vạch." },
    { en: "The print quality is low.", pron: "đờ prin chu-ó-li-ti iz lô", vi: "Chất lượng in thấp." },
    { en: "It needs cleaning.", pron: "ít nít-z klí-ning", vi: "Cần vệ sinh." },
    { en: "We will test it today.", pron: "uy uyl tét ít tu-đây", vi: "Hôm nay chúng tôi sẽ thử nghiệm." },
    { en: "It works now.", pron: "ít uợk-s nao", vi: "Bây giờ đã chạy được." }
  ]},
  { title: "Xử lý sự cố", icon: "🛠️", desc: "Khách báo lỗi, bạn hỏi và hướng dẫn", phrases: [
    { en: "What is the problem?", pron: "quát iz đờ prô-blừm", vi: "Vấn đề là gì?" },
    { en: "When did it start?", pron: "quen đit ít xtát", vi: "Nó bắt đầu từ khi nào?" },
    { en: "Is there any error message?", pron: "iz đe e-ni e-rơ me-xịch", vi: "Có thông báo lỗi nào không?" },
    { en: "Can you send me a photo?", pron: "khen diu xen mi ơ phô-tô", vi: "Bạn gửi tôi ảnh được không?" },
    { en: "Please turn it off and on.", pron: "pliz tơn ít óp en on", vi: "Vui lòng tắt rồi bật lại." },
    { en: "Please check the cable.", pron: "pliz chếch đờ kê-bồ", vi: "Vui lòng kiểm tra dây cáp." },
    { en: "I will fix it for you.", pron: "ai uyl phích-x ít pho diu", vi: "Tôi sẽ sửa giúp bạn." },
    { en: "We can send a technician.", pron: "uy khen xen ơ téc-ni-sần", vi: "Chúng tôi có thể cử kỹ thuật viên." }
  ]},
  { title: "Họp, email & điện thoại", icon: "📞", desc: "Công việc hằng ngày", phrases: [
    { en: "Let's start the meeting.", pron: "lét-s xtát đờ mí-ting", vi: "Bắt đầu cuộc họp nào." },
    { en: "I have a question.", pron: "ai hép ơ quét-sần", vi: "Tôi có một câu hỏi." },
    { en: "I agree with you.", pron: "ai ơ-gri uýt diu", vi: "Tôi đồng ý với bạn." },
    { en: "I will send you an email.", pron: "ai uyl xen diu en i-meo", vi: "Tôi sẽ gửi email cho bạn." },
    { en: "Thank you for your email.", pron: "thenk diu pho do i-meo", vi: "Cảm ơn email của bạn." },
    { en: "This is Nam speaking.", pron: "đít iz Nam xpí-king", vi: "Nam đang nghe máy." },
    { en: "I'll call you back.", pron: "ai-ồ côn diu bách", vi: "Tôi sẽ gọi lại cho bạn." },
    { en: "The deadline is Friday.", pron: "đờ đét-lai iz phrai-đây", vi: "Hạn chót là thứ Sáu." }
  ]}
];
