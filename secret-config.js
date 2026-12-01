/**
 * ==============================================================================
 * CẤU HÌNH KHÔNG GIAN BÍ MẬT 07/11/2026 — CỰC QUANG & ĐOM ĐÓM (SECRET-CONFIG.JS)
 * Dành riêng cho: Vũ Hoàng Mai ("Người anh chờ")
 * Đã tích hợp: 2 Video Highlight (ghép nhạc riêng), 9 Ảnh Kỷ Niệm Thật & Playlist 3 bài nhạc nền
 * ==============================================================================
 */

const SECRET_CONFIG = {
  recipientName: "Vũ Hoàng Mai",
  shortName: "Hoàng Mai",
  milestoneDateDisplay: "07 / 11 / 2026",
  milestoneDateISO: "2026-11-07T00:00:00+07:00",

  // 1. Màn hình phong thư sáp đỏ 3D mở đầu
  envelope: {
    eyebrow: "Không Gian Bí Mật • 07.11.2026",
    toLabel: "Gửi Vũ Hoàng Mai — Người Anh Chờ",
    sealHint: "Chạm vào dấu sáp để mở bức tâm thư ✨",
    subNote: "Mở nhỏ loa một chút để nghe giai điệu dành riêng cho em nhé..."
  },

  // 2. Hero & Đồng hồ đếm thời gian bên nhau từ 07/11/2026
  hero: {
    badge: "✦ Dưới Bầu Trời Cực Quang ✦",
    title: "Chúc Mừng Người Anh Chờ",
    recipientHighlight: "Vũ Hoàng Mai",
    subtitle: "Kỷ niệm ngày 07/11/2026 — ngày anh lấy hết can đảm nói lời yêu và nhận lại cái gật đầu đẹp nhất tuổi trẻ."
  },

  counter: {
    heading: "Kể Từ Khoảnh Khắc Em Gật Đầu Đồng Ý",
    sublinePast: "Mỗi giây trôi qua từ ngày 07/11/2026 đều trở nên rực rỡ hơn vì có em bên cạnh.",
    sublineToday: "Hôm nay chính là ngày 07/11/2026 — ngày câu chuyện của anh và em chính thức bắt đầu!",
    sublineFuture: "Đếm ngược từng giây đến cột mốc 07/11/2026 của chúng ta."
  },

  // 3. Tâm thư gửi Vũ Hoàng Mai
  letter: {
    badge: "💌 Tâm Thư Gửi Em",
    heading: "Những Điều Anh Muốn Nói Với Hoàng Mai",
    salutation: "Gửi Mai — người con gái anh đã chờ rất lâu,",
    paragraphs: [
      "Nếu có ai hỏi anh khoảnh khắc nào khiến thế giới bỗng chốc dịu dàng và sáng bừng lên như dải cực quang giữa đêm tối, câu trả lời của anh chắc chắn là ngày 07/11/2026 — ngày anh nói lời thương em và em đã mỉm cười gật đầu đồng ý.",
      "Trước khi dám mở lời, anh đã giữ tình cảm này thật cẩn thận trong lòng. Anh thích cách em luôn chân thành, thích ánh mắt rạng rỡ khi em cười, và thích cả những lúc em cố gắng hết mình cho ước mơ của riêng em.",
      "Cảm ơn em vì đã xuất hiện, đã cho anh cơ hội được bước vào thế giới của em, được gọi em là người thương, và được đồng hành cùng em qua những ngày nắng đẹp lẫn những chiều mỏi mệt.",
      "Anh không dám hứa những điều quá xa vời, nhưng anh hứa sẽ luôn kiên nhẫn lắng nghe em, trân trọng từng cảm xúc nhỏ bé của em, và luôn ở ngay phía sau mỗi khi em cần một điểm tựa bình yên nhất."
    ],
    closing: "Thương em thật nhiều,",
    signature: "Người luôn chờ và thương em ✦"
  },

  // 4. Màn 3: Ký ức riêng (2 Video Highlight + 9 Ảnh Lật 3D)
  photosSection: {
    badge: "🎞️ Ký Ức Của Riêng Hai Đứa",
    heading: "Thước Phim & Tấm Ảnh Của Chúng Ta",
    hint: "Chọn xem Video Highlight (nhạc nền tự dừng) hoặc lật 9 tấm ảnh để đọc lời nhắn mặt sau"
  },

  videos: [
    {
      id: "confession",
      tabLabel: "1. Tỏ Tình 07/11 💌",
      title: "Khoảnh Khắc Tỏ Tình Dưới Ánh Đèn Vàng",
      subtitle: "Highlight 07/11/2026 • Nhạc: Lỡ Thương Nhau (Bò Sữa Bay OST)",
      src: "video/secret/confession-highlight.mp4",
      poster: "images/secret/photo-01.jpg"
    },
    {
      id: "snowman",
      tabLabel: "2. Snowman ❄️",
      title: "Khoảnh Khắc Dịu Dàng Bên Em",
      subtitle: "Nhạc: Snowman — Sia",
      src: "video/secret/snowman-moment.mp4",
      poster: "images/secret/photo-05.jpg"
    }
  ],

  photos: [
    {
      url: "images/secret/photo-01.jpg",
      caption: "Khoảnh Khắc Cầm Tay Dưới Ánh Đèn Vàng",
      date: "07/11/2026",
      backTitle: "Giữa ánh đèn và lá thu rơi",
      backMessage: "Khoảnh khắc em đưa tay ra chạm vào tay anh đêm hôm ấy đẹp như một thước phim anh sẽ cất giữ mãi trong tim."
    },
    {
      url: "images/secret/photo-02.jpg",
      caption: "Cái Ôm Đầu Tiên Sau Cái Gật Đầu",
      date: "07/11/2026",
      backTitle: "Cái ôm ấm nhất",
      backMessage: "Khoảnh khắc ôm em vào lòng sau khi em đồng ý, anh biết mình không còn phải chờ đợi một mình nữa rồi."
    },
    {
      url: "images/secret/photo-03.jpg",
      caption: "Bình Yên Trong Vòng Tay Em",
      date: "07/11/2026",
      backTitle: "Chốn bình yên của anh",
      backMessage: "Chỉ cần ôm em thật chặt như thế này, mọi mỏi mệt ngoài kia đều dừng lại ở phía sau."
    },
    {
      url: "images/secret/photo-04.jpg",
      caption: "Bàn Tay Đan Chặt",
      date: "",
      backTitle: "Đan tay đi cùng nhau",
      backMessage: "Bàn tay nhỏ xíu nằm gọn trong tay anh — mong rằng từ hôm nay về sau, mình sẽ luôn nắm chặt tay nhau đi qua thật nhiều mùa nữa."
    },
    {
      url: "images/secret/photo-05.jpg",
      caption: "Đêm Trước Ngày Đặc Biệt (1)",
      date: "",
      backTitle: "Chiếc mũ áo phao dễ thương",
      backMessage: "Nhìn em trùm mũ áo phao cười xinh thế này, ngay từ tối hôm trước anh đã biết mình thương em nhiều đến mức nào rồi."
    },
    {
      url: "images/secret/photo-06.jpg",
      caption: "Đêm Trước Ngày Đặc Biệt (2)",
      date: "",
      backTitle: "Nụ cười tiếp thêm can đảm",
      backMessage: "Nụ cười rạng rỡ dưới ánh đèn đêm này chính là lý do khiến anh có đủ can đảm để tỏ tình với em vào ngày hôm sau."
    },
    {
      url: "images/secret/photo-07.jpg",
      caption: "Hai Đứa Mình Dễ Thương Quá Nè",
      date: "",
      backTitle: "Mãi vui vẻ thế này nhé",
      backMessage: "Cứ ở bên nhau hồn nhiên, vui vẻ và chụp thêm thật nhiều tấm ảnh đáng yêu như thế này nữa nhé em!"
    },
    {
      url: "images/secret/photo-08.jpg",
      caption: "Hai Chiếc Bóng Sát Cạnh Nhau",
      date: "",
      backTitle: "Những buổi tối đi dạo",
      backMessage: "Thích cả những buổi tối đi dạo bình yên, chỉ nhìn bóng hai đứa đổ xuống mặt đường thôi cũng thấy lòng ấm áp."
    },
    {
      url: "images/secret/photo-09.jpg",
      caption: "Bóng Trái Tim Nhỏ Của Hai Đứa",
      date: "",
      backTitle: "Điều đáng yêu nhất",
      backMessage: "Mỗi lần đi cạnh em, đến cả chiếc bóng trên mặt đường cũng trở nên đáng yêu lạ thường."
    }
  ],

  // 5. Chòm sao "7 Điều Nhỏ Bé Anh Thương Ở Em"
  constellation: {
    badge: "✨ Chòm Sao Hoàng Mai",
    heading: "7 Điều Nhỏ Bé Anh Thương Ở Em",
    hint: "Chạm vào từng ngôi sao phát sáng trên bầu trời để đọc lời nhắn anh giấu bên trong",
    stars: [
      {
        id: 1,
        x: 14,
        y: 62,
        label: "Ánh Mắt",
        title: "Ngôi sao thứ 1 — Ánh mắt rạng rỡ",
        message: "Mỗi khi em kể về điều em thích, mắt em sáng long lanh như có cả bầu trời sao trong đó."
      },
      {
        id: 2,
        x: 27,
        y: 34,
        label: "Nụ Cười",
        title: "Ngôi sao thứ 2 — Nụ cười chữa lành",
        message: "Dù một ngày có mệt mỏi đến đâu, chỉ cần thấy em cười là anh lại có thêm thật nhiều năng lượng."
      },
      {
        id: 3,
        x: 41,
        y: 52,
        label: "Sự Chân Thành",
        title: "Ngôi sao thứ 3 — Trái tim ấm áp",
        message: "Anh luôn quý sự tử tế và cách em quan tâm âm thầm đến những người xung quanh."
      },
      {
        id: 4,
        x: 54,
        y: 24,
        label: "Ngày 07/11",
        title: "Ngôi sao thứ 4 — Cái gật đầu ngày 07/11/2026",
        message: "Ngôi sao sáng nhất bầu trời của anh — khoảnh khắc em đồng ý để anh trở thành người thương của em."
      },
      {
        id: 5,
        x: 68,
        y: 48,
        label: "Sự Mạnh Mẽ",
        title: "Ngôi sao thứ 5 — Cô gái kiên cường",
        message: "Anh rất tự hào khi thấy em luôn nỗ lực không ngừng cho việc học và ước mơ của mình. Khi nào mệt, cứ tựa vào anh nhé."
      },
      {
        id: 6,
        x: 79,
        y: 28,
        label: "Sự Dễ Thương",
        title: "Ngôi sao thứ 6 — Những nét đáng yêu rất riêng",
        message: "Từ những lúc em vui vẻ líu lo cho đến cả những lúc em hơi ngại ngùng, mọi phiên bản của em đều đáng yêu trong mắt anh."
      },
      {
        id: 7,
        x: 88,
        y: 60,
        label: "Bình Yên",
        title: "Ngôi sao thứ 7 — Cảm giác bình yên khi bên em",
        message: "Ở cạnh em, anh không cần phải gồng mình là ai khác — chỉ cần là chính anh và thương em thật lòng."
      }
    ]
  },

  // 6. Nhấn giữ trái tim 3 giây mở khóa lời hứa bí mật
  holdHeart: {
    badge: "💫 Bí Mật Cuối Thư",
    heading: "Một Lời Hứa Chỉ Dành Cho Riêng Em",
    instruction: "Đặt tay nhấn giữ trái tim cực quang trong 3 giây để mở khóa lời hứa của anh",
    holdingText: "Giữ thêm chút nữa nhé em...",
    unlockedBadge: "✦ Đã Mở Khóa Lời Hứa 07/11/2026 ✦",
    promiseTitle: "Anh Hứa Với Hoàng Mai...",
    promiseText: "Dù thời gian có trôi qua bao nhiêu mùa, dù sau này có những lúc bận rộn hay thử thách, anh vẫn sẽ chọn nắm tay em, chọn lắng nghe em trước tiên, và yêu thương em bằng tất cả sự chân thành như ngày đầu tiên 07/11/2026. Cảm ơn em vì đã đồng ý đi cùng anh!",
    promiseFooter: "Mãi thương em — Vũ Hoàng Mai 🤍"
  },

  // 7. Playlist nhạc nền Đĩa Than (2 bài chính chuyển qua lại: Until I Found You <-> Gói Con Tim Làm Quà, kèm Lỡ Thương Nhau & playlist phụ)
  musicPlaylist: [
    {
      title: "Until I Found You",
      artist: "Stephen Sanchez",
      src: "music/secret/until-i-found-you.mp3",
      startTime: 56,
      highlightLyric: "“I would never fall in love again until I found her...”"
    },
    {
      title: "Gói Con Tim Làm Quà",
      artist: "Mounter x Nguyễn Hùng (Bò Sữa Bay OST)",
      src: "music/secret/goi-con-tim-lam-qua.mp3",
      startTime: 60,
      highlightLyric: "“Gói con tim làm quà gửi riêng em — người anh đã chờ thật lâu...”"
    },
    {
      title: "Lỡ Thương Nhau",
      artist: "Bò Sữa Bay OST",
      src: "music/secret/lo-thuong-nhau.mp3",
      startTime: 52,
      highlightLyric: "“Lỡ thương nhau rồi thì nắm tay nhau đi qua thật nhiều mùa nữa nhé em...”"
    },
    {
      title: "Chờ Chút",
      artist: "CONGB (Tình Hà Say Hi)",
      src: "music/secret/cho-chut.mp3",
      startTime: 41,
      highlightLyric: "“Chờ anh chút thôi, khi mùa đông vừa sang... xếp lại hết ngổn ngang.”"
    },
    {
      title: "Die With A Smile",
      artist: "Lady Gaga & Bruno Mars",
      src: "music/secret/die-with-a-smile.mp3",
      startTime: 49,
      highlightLyric: "“If the world was ending, I'd wanna be next to you...”"
    }
  ]
};

window.SECRET_CONFIG = SECRET_CONFIG;
