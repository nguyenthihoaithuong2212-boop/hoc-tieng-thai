// Nội dung bài học tiếng Thái cho người Việt — dùng chung cho trang web và phiếu PDF.
// Thanh điệu (cách gọi của series 21 ngày): 0 ngang, 1 huyền/nặng, 2 cao ^, 3 sắc, 4 hỏi.
// Phiên âm kiểu chữ Việt: ngang không dấu; huyền (à) ở âm tiết sống, nặng (ạ) ở âm tiết chết/ngắn;
// sắc (á); hỏi (ả); thanh cao viết dấu ^ sau âm tiết (maa^). Nguyên âm dài viết đôi (aa, ii, ưư, êê…).
// ด = đ, จ = ch, ฉ ช = ch', ผ พ = ph', ส ซ = x, ออ = o, เออ = ơ, แ = e, เ = ê, โ = ô.
// Kiểu bài tập: tone {w,r?,a,e}, mc {q,o,a,e}, order {q,w}, match {p}.
var TONES = ['Ngang', 'Huyền / nặng', 'Cao ^', 'Sắc', 'Hỏi'];

var STAGES = [
/* ============================ CHẶNG 1 ============================ */
// 21 ngày đọc viết tiếng Thái: theo thứ tự bài và cách phiên âm kiểu chữ Việt của series
// "21 ngày tự học tiếng Thái". Lời giảng, ví dụ và bài tập do trang này tự biên soạn.
{ n: '๑', title: '21 ngày đọc viết tiếng Thái', when: 'Tuần 1–3',
  lessons: [
  { title: 'Ngày 1 · Ba phụ âm trung đầu tiên và 4 dấu thanh',
    intro: 'Bắt đầu bằng 3 phụ âm trung, 3 nguyên âm dài và 4 dấu thanh. Từ hôm nay, mọi phiên âm trên trang đều ghi bằng chữ Việt có dấu.',
    sec: [
      ['Ba phụ âm', '<table><tr><th>Chữ</th><th>Tên chữ</th><th>Âm</th></tr><tr><td class="th">ก</td><td><span class="th">ก ไก่</span> koo kày</td><td>k / c</td></tr><tr><td class="th">อ</td><td><span class="th">อ อ่าง</span> oo àang</td><td>không phát âm, chỉ "đỡ" nguyên âm</td></tr><tr><td class="th">จ</td><td><span class="th">จ จาน</span> choo chaan</td><td>ch</td></tr></table>Quy tắc viết: viết từ trái sang phải, nét móc tròn (đầu chữ) viết trước.'],
      ['Ba nguyên âm dài', 'Dấu – là chỗ đặt phụ âm. <span class="th">–า</span> /aa/ · <span class="th">–อ</span> /oo/ (như "o" tiếng Việt) · <span class="th">โ–</span> /ôô/ (như "ô"). Ví dụ: <span class="th">ก + –า = กา</span> kaa, <span class="th">ก + โ– = โก</span> kôô. Khi อ đứng đầu, ta chỉ nghe nguyên âm: <span class="th">อา</span> aa, <span class="th">ออ</span> oo, <span class="th">โอ</span> ôô.'],
      ['Thanh điệu ghi bằng dấu tiếng Việt', '<table><tr><th>Thanh</th><th>Ghi là</th><th>Cách đọc</th></tr><tr><td>Ngang</td><td>kaa</td><td>giọng bình thường</td></tr><tr><td>Huyền</td><td>kàa</td><td>như thanh huyền</td></tr><tr><td>Cao ^</td><td>kaa^</td><td>vút cao rồi hạ xuống; tiếng Việt không có, nên ghi bằng ^ sau âm tiết</td></tr><tr><td>Sắc</td><td>káa</td><td>như thanh sắc</td></tr><tr><td>Hỏi</td><td>kảa</td><td>như thanh hỏi, kéo dài</td></tr></table>Thanh huyền khi rơi vào âm tiết ngắn hoặc tận cùng bằng k, t, p thì ghi bằng dấu nặng: kạ, đệk.'],
      ['Bốn dấu thanh trên phụ âm trung', 'Dấu đặt ở <b>phía trên bên phải</b> phụ âm. Với phụ âm trung, dấu nào đọc thanh đó:<table><tr><th>Dấu</th><th>Tên</th><th>Ví dụ</th></tr><tr><td class="th">่</td><td>mái ệk</td><td><span class="th">ก่า</span> kàa (huyền)</td></tr><tr><td class="th">้</td><td>mái thoo</td><td><span class="th">ก้า</span> kaa^ (cao)</td></tr><tr><td class="th">๊</td><td>mái trii</td><td><span class="th">ก๊า</span> káa (sắc)</td></tr><tr><td class="th">๋</td><td>mái ch\'ặt-tạ-waa</td><td><span class="th">ก๋า</span> kảa (hỏi)</td></tr></table>']
    ],
    vocab: [['กา','kaa','con quạ; ấm nước'],['จาน','chaan','cái đĩa'],['โก','kôô','(âm tiết luyện đọc)'],['จอ','choo','màn hình'],['อา','aa','chú, cô (em của bố)'],['จ๋า','chảa','dạ (đáp lời thân mật)'],['ก๋า','kảa','(âm tiết luyện thanh hỏi)'],['ก๊า','káa','(âm tiết luyện thanh sắc)']],
    ex: [
      {t:'tone', w:'กา', a:0, e:'Không dấu, phụ âm trung, nguyên âm dài: ngang — kaa.'},
      {t:'tone', w:'ก่า', a:1, e:'Phụ âm trung + ่: huyền — kàa.'},
      {t:'tone', w:'ก้า', a:2, e:'Phụ âm trung + ้: cao ^ — kaa^.'},
      {t:'tone', w:'ก๊า', a:3, e:'Phụ âm trung + ๊: sắc — káa.'},
      {t:'tone', w:'จ๋า', a:4, e:'Phụ âm trung + ๋: hỏi — chảa.'},
      {t:'mc', q:'<span class="th">โจ</span> đọc là:', o:['chôô','choo','chaa','kôô'], a:0, e:'จ = ch, โ– = ôô.'},
      {t:'mc', q:'Trong <span class="th">ออ</span>, chữ อ đầu tiên:', o:['không phát âm','đọc là "o"','đọc là "a"','đọc là "ơ"'], a:0, e:'อ đứng đầu chỉ đỡ nguyên âm; ออ đọc là oo.'},
      {t:'match', p:[['ก','k'],['จ','ch'],['–า','aa'],['–อ','oo'],['โ–','ôô']]}
    ]},
  { title: 'Ngày 2 · Thêm 6 phụ âm trung và 3 nguyên âm',
    intro: 'Hoàn thành 9 phụ âm trung và học 3 nguyên âm đứng trước phụ âm: เ– แ– เ–อ.',
    sec: [
      ['Sáu phụ âm trung', '<table><tr><th>Chữ</th><th>Tên chữ</th><th>Âm</th></tr><tr><td class="th">ด</td><td><span class="th">ด เด็ก</span> đoo đệk</td><td>đ</td></tr><tr><td class="th">ต</td><td><span class="th">ต เต่า</span> too tàu</td><td>t</td></tr><tr><td class="th">บ</td><td><span class="th">บ ใบไม้</span> boo bay máai</td><td>b</td></tr><tr><td class="th">ป</td><td><span class="th">ป ปลา</span> poo plaa</td><td>p</td></tr><tr><td class="th">ฎ</td><td><span class="th">ฎ ชฎา</span> đoo ch\'á-đaa</td><td>đ</td></tr><tr><td class="th">ฏ</td><td><span class="th">ฏ ปฏัก</span> too pạ-tặk</td><td>t</td></tr></table>ด và ฎ cùng đọc là đ; ต và ฏ cùng đọc là t. Dùng chữ nào thì phải nhớ theo từng từ, giống như khi nào viết "ng", khi nào viết "ngh" trong tiếng Việt. Câu nhớ 9 phụ âm trung: <span class="th">ไก่จิกเด็กตายบนปากโอ่ง</span> (có thêm ฎ ฏ).'],
      ['Ba nguyên âm mới', '<span class="th">เ–</span> /êê/ · <span class="th">แ–</span> /ee/ (như "e") · <span class="th">เ–อ</span> /ơơ/. Phụ âm nằm sau เ, แ và nằm giữa เ–อ: <span class="th">เด</span> đêê, <span class="th">แด</span> đee, <span class="th">เดอ</span> đơơ. Vị trí đứng của nguyên âm phải học thuộc.']
    ],
    vocab: [['ตา','taa','mắt; ông ngoại'],['ปา','paa','ném'],['ป่า','pàa','rừng'],['ป้า','paa^','bác gái'],['แก','kee','mày; ông/bà (già)'],['แก่','kèe','già'],['แต่','tèe','nhưng'],['เจอ','chơơ','gặp'],['บ้า','baa^','điên'],['โต๊ะ','tố','cái bàn']],
    ex: [
      {t:'tone', w:'ป่า', a:1, e:'Trung + ่: huyền — pàa.'},
      {t:'tone', w:'ป้า', a:2, e:'Trung + ้: cao ^ — paa^.'},
      {t:'tone', w:'แก่', a:1, e:'Trung + ่: huyền — kèe.'},
      {t:'tone', w:'เจอ', a:0, e:'Không dấu, nguyên âm dài: ngang — chơơ.'},
      {t:'tone', w:'บ้า', a:2, e:'Trung + ้: cao ^ — baa^.'},
      {t:'mc', q:'<span class="th">แต</span> đọc là:', o:['tee','têê','tơơ','taa'], a:0, e:'แ– = ee.'},
      {t:'mc', q:'Chữ nào đọc giống <span class="th">ด</span>?', o:['<span class="th">ฎ</span>','<span class="th">ฏ</span>','<span class="th">ต</span>','<span class="th">บ</span>'], a:0, e:'ด và ฎ đều là đ.'},
      {t:'match', p:[['ด','đ'],['ต','t'],['บ','b'],['ป','p'],['เ–อ','ơơ']]}
    ]},
  { title: 'Ngày 3 · Phụ âm cao: ข ห ฉ và nguyên âm ii, ưư, uu',
    intro: 'Phụ âm cao có một quy tắc rất dễ nhớ: ghép với nguyên âm dài mà không có dấu thì luôn đọc thanh hỏi.',
    sec: [
      ['Ba phụ âm cao', '<table><tr><th>Chữ</th><th>Tên chữ</th><th>Âm</th></tr><tr><td class="th">ข</td><td><span class="th">ข ไข่</span> khỏo khày</td><td>kh</td></tr><tr><td class="th">ห</td><td><span class="th">ห หีบ</span> hỏo hịip</td><td>h</td></tr><tr><td class="th">ฉ</td><td><span class="th">ฉ ฉิ่ง</span> ch\'ỏo ch\'ìng</td><td>ch\' (ch bật hơi, như "ch" tiếng Anh)</td></tr></table>Dấu phẩy trên <b>ch\'</b> nghĩa là bật hơi; <b>ch</b> không có dấu phẩy là chữ จ.'],
      ['Ba nguyên âm', '<span class="th">–ี</span> /ii/ (dấu trên đầu) · <span class="th">–ือ</span> /ưư/ · <span class="th">–ู</span> /uu/ (dấu dưới chân). Ví dụ: <span class="th">ดี</span> đii, <span class="th">ปู</span> puu, <span class="th">กือ</span> kưư.'],
      ['Phụ âm cao đọc thế nào', 'So sánh: <span class="th">กา</span> kaa (trung → ngang) và <span class="th">ขา</span> khảa (cao → hỏi). Có dấu thì theo dấu, nhưng phụ âm cao chỉ dùng 2 dấu: <span class="th">่</span> → huyền (<span class="th">ข่า</span> khàa), <span class="th">้</span> → cao ^ (<span class="th">ข้า</span> khaa^). Mẹo: phụ âm cao "đi đâu cũng hỏi".']
    ],
    vocab: [['ขา','khảa','chân'],['หู','hủu','tai'],['ดี','đii','tốt'],['ปู','puu','con cua'],['ตู้','tuu^','cái tủ'],['ห้า','haa^','năm (số 5)'],['ขู่','khùu','dọa'],['ฉี่','ch\'ìi','đi tiểu'],['มือ','mưư','tay']],
    ex: [
      {t:'tone', w:'ขา', a:4, e:'Cao + nguyên âm dài, không dấu: hỏi — khảa.'},
      {t:'tone', w:'หู', a:4, e:'hủu.'},
      {t:'tone', w:'ข่า', a:1, e:'Cao + ่: huyền — khàa.'},
      {t:'tone', w:'ห้า', a:2, e:'Cao + ้: cao ^ — haa^.'},
      {t:'tone', w:'ดี', a:0, e:'ด là phụ âm trung: ngang — đii.'},
      {t:'tone', w:'ตู้', a:2, e:'Trung + ้: tuu^.'},
      {t:'mc', q:'Viết sai vị trí nguyên âm: chữ nào viết <b>đúng</b>?', o:['<span class="th">ขือ</span>','<span class="th">ขอื</span>','<span class="th">ือข</span>','<span class="th">อขื</span>'], a:0, e:'–ือ: dấu trên đầu phụ âm, อ đứng sau.'},
      {t:'mc', q:'<span class="th">ฉ</span> phiên âm là:', o:['ch\'','ch','x','kh'], a:0, e:'ฉ bật hơi: ch\'.'}
    ]},
  { title: 'Ngày 4 · Bảy phụ âm cao còn lại và 3 nguyên âm đôi',
    intro: 'Học nốt phụ âm cao. Chỉ 10 chữ được dùng (ฃ đã bỏ): ข ฉ ฐ ถ ผ ฝ ศ ษ ส ห.',
    sec: [
      ['Bảy phụ âm cao', '<table><tr><th>Chữ</th><th>Tên chữ</th><th>Âm</th></tr><tr><td class="th">ส</td><td><span class="th">ส เสือ</span> xỏo xửaa</td><td>x</td></tr><tr><td class="th">ศ</td><td><span class="th">ศ ศาลา</span> xỏo xảa-laa</td><td>x</td></tr><tr><td class="th">ษ</td><td><span class="th">ษ ฤๅษี</span> xỏo rưư-xỉi</td><td>x</td></tr><tr><td class="th">ผ</td><td><span class="th">ผ ผึ้ง</span> ph\'ỏo ph\'ưng^</td><td>ph\' (p bật hơi, không phải "ph" = f)</td></tr><tr><td class="th">ฝ</td><td><span class="th">ฝ ฝา</span> fỏo fảa</td><td>f (như "ph" tiếng Việt)</td></tr><tr><td class="th">ถ</td><td><span class="th">ถ ถุง</span> thỏo thủng</td><td>th</td></tr><tr><td class="th">ฐ</td><td><span class="th">ฐ ฐาน</span> thỏo thảan</td><td>th</td></tr></table>Câu nhớ phụ âm cao: <span class="th">ผีฝากถุงข้าวสารให้ฉัน</span> (con ma gửi túi gạo cho tôi).'],
      ['Ba nguyên âm đôi', '<span class="th">–ัว</span> /uaa/ · <span class="th">เ–ีย</span> /iaa/ · <span class="th">เ–ือ</span> /ưaa/. Ví dụ: <span class="th">หัว</span> hủaa (đầu), <span class="th">เสีย</span> xỉaa (hỏng), <span class="th">เสือ</span> xửaa (hổ).']
    ],
    vocab: [['เสือ','xửaa','con hổ'],['เสื้อ','xưaa^','cái áo'],['หัว','hủaa','cái đầu'],['ผี','ph\'ỉi','con ma'],['ฝา','fảa','cái nắp'],['ถือ','thửư','cầm'],['เสีย','xỉaa','hỏng, mất'],['สี่','xìi','bốn'],['ผ้า','ph\'aa^','vải']],
    ex: [
      {t:'tone', w:'เสือ', a:4, e:'Cao, không dấu: hỏi — xửaa.'},
      {t:'tone', w:'เสื้อ', a:2, e:'Cao + ้: cao ^ — xưaa^.'},
      {t:'tone', w:'หัว', a:4, e:'hủaa.'},
      {t:'tone', w:'สี่', a:1, e:'Cao + ่: huyền — xìi.'},
      {t:'tone', w:'ผ้า', a:2, e:'ph\'aa^.'},
      {t:'mc', q:'Ba chữ nào cùng đọc là "x"?', o:['<span class="th">ส ศ ษ</span>','<span class="th">ส ฉ ห</span>','<span class="th">ถ ฐ ผ</span>','<span class="th">ฝ ผ ส</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">ฝ</span> đọc như:', o:['"ph" tiếng Việt (f)','p bật hơi','b','th'], a:0, e:'ฝ = f; ผ mới là p bật hơi (ph\').'},
      {t:'match', p:[['ส','x'],['ผ','ph\''],['ฝ','f'],['ถ','th'],['เ–ีย','iaa']]}
    ]},
  { title: 'Ngày 5 · 23 phụ âm thấp',
    intro: 'Phụ âm thấp nhiều nhất, nhưng cách đọc lại dễ: không dấu thì đọc ngang, giống phụ âm trung.',
    sec: [
      ['Bảng phụ âm thấp', '<table><tr><th>Chữ</th><th>Tên chữ</th><th>Âm</th></tr><tr><td class="th">ค</td><td><span class="th">ค ควาย</span> khoo khwaai</td><td>kh</td></tr><tr><td class="th">ฆ</td><td><span class="th">ฆ ระฆัง</span> khoo rá-khăng</td><td>kh</td></tr><tr><td class="th">ง</td><td><span class="th">ง งู</span> ngoo nguu</td><td>ng</td></tr><tr><td class="th">ช</td><td><span class="th">ช ช้าง</span> ch\'oo ch\'áang</td><td>ch\'</td></tr><tr><td class="th">ซ</td><td><span class="th">ซ โซ่</span> xoo xôô^</td><td>x</td></tr><tr><td class="th">ฌ</td><td><span class="th">ฌ เฌอ</span> ch\'oo ch\'ơơ</td><td>ch\'</td></tr><tr><td class="th">ญ</td><td><span class="th">ญ หญิง</span> yoo yỉng</td><td>y (như "d" giọng miền Nam)</td></tr><tr><td class="th">ฑ</td><td><span class="th">ฑ มณโฑ</span> thoo môn-thôô</td><td>th</td></tr><tr><td class="th">ฒ</td><td><span class="th">ฒ ผู้เฒ่า</span> thoo ph\'uu^-thau^</td><td>th</td></tr><tr><td class="th">ณ</td><td><span class="th">ณ เณร</span> noo nêên</td><td>n</td></tr><tr><td class="th">ท</td><td><span class="th">ท ทหาร</span> thoo thá-hảan</td><td>th</td></tr><tr><td class="th">ธ</td><td><span class="th">ธ ธง</span> thoo thông</td><td>th</td></tr><tr><td class="th">น</td><td><span class="th">น หนู</span> noo nủu</td><td>n</td></tr><tr><td class="th">พ</td><td><span class="th">พ พาน</span> ph\'oo ph\'aan</td><td>ph\'</td></tr><tr><td class="th">ฟ</td><td><span class="th">ฟ ฟัน</span> foo făn</td><td>f</td></tr><tr><td class="th">ภ</td><td><span class="th">ภ สำเภา</span> ph\'oo xẳm-ph\'au</td><td>ph\'</td></tr><tr><td class="th">ม</td><td><span class="th">ม ม้า</span> moo máa</td><td>m</td></tr><tr><td class="th">ย</td><td><span class="th">ย ยักษ์</span> yoo yắk</td><td>y</td></tr><tr><td class="th">ร</td><td><span class="th">ร เรือ</span> roo rưaa</td><td>r</td></tr><tr><td class="th">ล</td><td><span class="th">ล ลิง</span> loo ling</td><td>l</td></tr><tr><td class="th">ว</td><td><span class="th">ว แหวน</span> woo wẻen</td><td>w (như "qu")</td></tr><tr><td class="th">ฬ</td><td><span class="th">ฬ จุฬา</span> loo chụ-laa</td><td>l</td></tr><tr><td class="th">ฮ</td><td><span class="th">ฮ นกฮูก</span> hoo nốk-huuk^</td><td>h</td></tr></table>'],
      ['Tổng kết 42 phụ âm đang dùng', 'Tiếng Thái có 44 phụ âm, 2 chữ (ฃ ฅ) đã bỏ. Còn lại: <b>9 trung</b> <span class="th">ก จ ด ต ฎ ฏ บ ป อ</span> · <b>10 cao</b> <span class="th">ข ฉ ฐ ถ ผ ฝ ศ ษ ส ห</span> · <b>23 thấp</b>: tất cả chữ còn lại. Mỗi nhóm có quy tắc đọc riêng, nên khi gặp chữ mới, việc đầu tiên là hỏi: chữ này thuộc nhóm nào?']
    ],
    vocab: [['งู','nguu','con rắn'],['ช้าง','ch\'áang','con voi'],['ม้า','máa','con ngựa'],['ลิง','ling','con khỉ'],['เรือ','rưaa','thuyền'],['ฟัน','făn','răng'],['ควาย','khwaai','con trâu'],['ธง','thông','lá cờ']],
    ex: [
      {t:'mc', q:'Chữ nào là phụ âm <b>thấp</b>?', o:['<span class="th">ค</span>','<span class="th">ข</span>','<span class="th">ก</span>','<span class="th">ส</span>'], a:0, e:''},
      {t:'mc', q:'Chữ nào là phụ âm <b>cao</b>?', o:['<span class="th">ถ</span>','<span class="th">ท</span>','<span class="th">ธ</span>','<span class="th">ฑ</span>'], a:0, e:'ถ cao; ท ธ ฑ đều thấp.'},
      {t:'mc', q:'Cặp nào cùng âm nhưng khác nhóm?', o:['<span class="th">ซ / ส</span>','<span class="th">ก / ด</span>','<span class="th">ม / น</span>','<span class="th">บ / ป</span>'], a:0, e:'ซ (thấp) và ส (cao) đều là x.'},
      {t:'mc', q:'Có bao nhiêu phụ âm thấp đang dùng?', o:['23','24','10','9'], a:0, e:''},
      {t:'match', p:[['ง','ng'],['ญ','y'],['ว','w'],['ร','r'],['ฟ','f']]},
      {t:'match', p:[['ค','kh'],['ช','ch\''],['พ','ph\''],['ท','th'],['ฮ','h']]}
    ]},
  { title: 'Ngày 6 · Phụ âm thấp gặp dấu: nâng dấu',
    intro: 'Một câu cần nhớ cả đời: phụ âm thấp gặp dấu thì "nâng dấu".',
    sec: [
      ['Không dấu', 'Phụ âm thấp + nguyên âm dài, không dấu → ngang: <span class="th">นา</span> naa (ruộng), <span class="th">มา</span> maa (đến), <span class="th">คือ</span> khưư (là).'],
      ['Nâng dấu', 'Phụ âm thấp chỉ đi với 2 dấu, và cả hai đều đọc cao lên một bậc:<table><tr><th>Dấu</th><th>Nếu là phụ âm trung</th><th>Phụ âm thấp đọc</th></tr><tr><td class="th">่</td><td>huyền</td><td>cao ^ — <span class="th">พ่อ</span> ph\'oo^ (bố)</td></tr><tr><td class="th">้</td><td>cao ^</td><td>sắc — <span class="th">ม้า</span> máa (ngựa)</td></tr></table>'],
      ['So sánh 3 nhóm', '<table><tr><th>Nhóm</th><th>่</th><th>้</th></tr><tr><td>Trung</td><td><span class="th">ก่า</span> kàa</td><td><span class="th">ก้า</span> kaa^</td></tr><tr><td>Cao</td><td><span class="th">ข่า</span> khàa</td><td><span class="th">ข้า</span> khaa^</td></tr><tr><td>Thấp</td><td><span class="th">ค่า</span> khaa^</td><td><span class="th">ค้า</span> kháa</td></tr></table>']
    ],
    vocab: [['พ่อ','ph\'oo^','bố'],['แม่','mee^','mẹ'],['พี่','ph\'ii^','anh, chị'],['ที่','thii^','ở, nơi'],['น้า','náa','dì, cậu (em của mẹ)'],['นา','naa','ruộng'],['ค่า','khaa^','giá trị, tiền (phí)'],['ร้อ','róo','(âm tiết luyện)']],
    ex: [
      {t:'tone', w:'พ่อ', a:2, e:'Thấp + ่ → nâng lên cao ^: ph\'oo^.'},
      {t:'tone', w:'แม่', a:2, e:'mee^.'},
      {t:'tone', w:'ม้า', a:3, e:'Thấp + ้ → nâng lên sắc: máa.'},
      {t:'tone', w:'น้า', a:3, e:'náa.'},
      {t:'tone', w:'นา', a:0, e:'Không dấu: ngang.'},
      {t:'tone', w:'ที่', a:2, e:'thii^.'},
      {t:'tone', w:'ข้า', a:2, e:'Phụ âm cao không nâng dấu: ้ → cao ^.'},
      {t:'mc', q:'<span class="th">ค่า</span> và <span class="th">ข้า</span> có thanh:', o:['Giống nhau (cao ^)','Khác nhau','Đều huyền','Đều sắc'], a:0, e:'ค thấp + ่ → cao ^; ข cao + ้ → cao ^.'}
    ]},
  { title: 'Ngày 7 · Nguyên âm ngắn và 4 nguyên âm đặc biệt',
    intro: 'Mỗi nguyên âm dài có một bạn ngắn. Âm tiết ngắn mở (không có phụ âm cuối) có quy tắc thanh riêng.',
    sec: [
      ['Ngắn và dài', '<table><tr><th>Ngắn</th><th>Dài</th></tr><tr><td><span class="th">–ะ</span> a</td><td><span class="th">–า</span> aa</td></tr><tr><td><span class="th">–ิ</span> i</td><td><span class="th">–ี</span> ii</td></tr><tr><td><span class="th">–ึ</span> ư</td><td><span class="th">–ือ</span> ưư</td></tr><tr><td><span class="th">–ุ</span> u</td><td><span class="th">–ู</span> uu</td></tr><tr><td><span class="th">เ–ะ</span> ê</td><td><span class="th">เ–</span> êê</td></tr><tr><td><span class="th">แ–ะ</span> e</td><td><span class="th">แ–</span> ee</td></tr><tr><td><span class="th">โ–ะ</span> ô</td><td><span class="th">โ–</span> ôô</td></tr><tr><td><span class="th">เ–าะ</span> o</td><td><span class="th">–อ</span> oo</td></tr><tr><td><span class="th">เ–อะ</span> ơ</td><td><span class="th">เ–อ</span> ơơ</td></tr><tr><td><span class="th">–ัวะ</span> ua</td><td><span class="th">–ัว</span> uaa</td></tr><tr><td><span class="th">เ–ียะ</span> ia</td><td><span class="th">เ–ีย</span> iaa</td></tr><tr><td><span class="th">เ–ือะ</span> ưa</td><td><span class="th">เ–ือ</span> ưaa</td></tr></table>'],
      ['Âm tiết ngắn mở', 'Phụ âm trung hoặc cao + nguyên âm ngắn → <b>nặng</b>: <span class="th">จะ</span> chạ (sẽ), <span class="th">กะ</span> kạ. Phụ âm thấp + nguyên âm ngắn → <b>sắc</b>: <span class="th">นะ</span> ná (nhé), <span class="th">คะ</span> khá.'],
      ['Bốn nguyên âm đặc biệt', '<span class="th">–ำ</span> ăm · <span class="th">เ–า</span> au · <span class="th">ใ–</span> ay · <span class="th">ไ–</span> ay. Đọc hơi ngắn nhưng tính như âm tiết dài (theo quy tắc không dấu bình thường): <span class="th">ทำ</span> thăm (làm), <span class="th">เขา</span> khảu (anh ấy), <span class="th">ใจ</span> chay (tim), <span class="th">ไป</span> pay (đi). ใ và ไ đọc giống hệt nhau, cách chọn chữ học ở ngày 19.']
    ],
    vocab: [['จะ','chạ','sẽ'],['นะ','ná','nhé'],['ทำ','thăm','làm'],['เขา','khảu','anh ấy, chị ấy'],['เรา','rau','chúng ta'],['ใจ','chay','tim, lòng'],['ไป','pay','đi'],['ไม่','may^','không'],['ใส่','xày','mặc, bỏ vào'],['เท่า','thau^','bằng']],
    ex: [
      {t:'tone', w:'จะ', a:1, e:'Trung + ngắn mở → nặng: chạ.'},
      {t:'tone', w:'นะ', a:3, e:'Thấp + ngắn mở → sắc: ná.'},
      {t:'tone', w:'ขิ', a:1, e:'Cao + ngắn mở → nặng: khị.'},
      {t:'tone', w:'เขา', a:4, e:'Cao, nguyên âm đặc biệt tính như dài: hỏi — khảu.'},
      {t:'tone', w:'ใจ', a:0, e:'chay.'},
      {t:'tone', w:'ไม่', a:2, e:'Thấp + ่ → cao ^: may^.'},
      {t:'tone', w:'ใส่', a:1, e:'Cao + ่ → huyền: xày.'},
      {t:'mc', q:'Nguyên âm ngắn của <span class="th">โ–</span> (ôô) là:', o:['<span class="th">โ–ะ</span>','<span class="th">เ–าะ</span>','<span class="th">–ุ</span>','<span class="th">เ–ะ</span>'], a:0, e:''}
    ]},
  { title: 'Ngày 8 · Tổng hợp quy tắc đọc',
    intro: 'Gom mọi thứ đã học thành 2 bảng: khi chưa có dấu và khi có dấu. Luôn xét dấu trước.',
    sec: [
      ['Khi chưa có dấu', '<table><tr><th>Trường hợp</th><th>Đọc</th><th>Ví dụ</th></tr><tr><td>Trung hoặc cao + nguyên âm ngắn</td><td>nặng</td><td><span class="th">กะ</span> kạ, <span class="th">หะ</span> hạ</td></tr><tr><td>Thấp + nguyên âm ngắn</td><td>sắc</td><td><span class="th">นะ</span> ná</td></tr><tr><td>Trung hoặc thấp + nguyên âm dài/đặc biệt</td><td>ngang</td><td><span class="th">กา</span> kaa, <span class="th">ใน</span> nay</td></tr><tr><td>Cao + nguyên âm dài/đặc biệt</td><td>hỏi</td><td><span class="th">ขา</span> khảa, <span class="th">เถา</span> thảu</td></tr></table>'],
      ['Khi có dấu', '1. Phụ âm trung, phụ âm cao: dấu nào đọc nấy (่ huyền, ้ cao ^).<br>2. Phụ âm thấp: nâng dấu (่ → cao ^, ้ → sắc).']
    ],
    vocab: [['พ่อแม่','ph\'oo^-mee^','bố mẹ'],['ดู','đuu','xem'],['ทีวี','thii-wii','ti vi'],['ตา','taa','mắt'],['เข่า','khàu','đầu gối'],['เท้า','tháu','bàn chân']],
    ex: [
      {t:'tone', w:'เข่า', a:1, e:'Cao + ่: khàu.'},
      {t:'tone', w:'เท้า', a:3, e:'Thấp + ้ → sắc: tháu.'},
      {t:'tone', w:'หะ', a:1, e:'Cao + ngắn mở: hạ.'},
      {t:'tone', w:'ใน', a:0, e:'nay.'},
      {t:'order', q:'Anh ấy xem ti vi.', w:['เขา','ดู','ทีวี']},
      {t:'order', q:'Mẹ mặc áo.', w:['แม่','ใส่','เสื้อ']},
      {t:'order', q:'Anh (chị) không đi.', w:['พี่','ไม่','ไป']}
    ]},
  { title: 'Ngày 9 · Phụ âm cuối sống',
    intro: 'Âm tiết kết thúc bằng ng, n, m, i, w là âm tiết sống: đọc theo quy tắc của nguyên âm dài.',
    sec: [
      ['Năm âm cuối sống', '<table><tr><th>Âm cuối</th><th>Chữ</th><th>Ví dụ</th></tr><tr><td>-ng</td><td class="th">ง</td><td><span class="th">นาง</span> naang</td></tr><tr><td>-n</td><td class="th">น ณ ร ล ญ ฬ</td><td><span class="th">งาน</span> ngaan, <span class="th">อาหาร</span> aa-hảan</td></tr><tr><td>-m</td><td class="th">ม</td><td><span class="th">สาม</span> xảam</td></tr><tr><td>-i</td><td class="th">ย</td><td><span class="th">ตาย</span> taai</td></tr><tr><td>-w</td><td class="th">ว</td><td><span class="th">ลาว</span> laaw</td></tr></table>Chú ý: ร và ล ở cuối đều đọc thành -n.']
    ],
    vocab: [['งาน','ngaan','công việc'],['สาม','xảam','ba'],['ตาย','taai','chết'],['ขาว','khảaw','trắng'],['ลาว','laaw','Lào'],['อาหาร','aa-hảan','thức ăn'],['บ้าน','baan^','nhà'],['ร้อน','róon','nóng'],['เรียน','riaan','học'],['สวย','xủaai','đẹp']],
    ex: [
      {t:'tone', w:'สาม', a:4, e:'Cao + sống: hỏi.'},
      {t:'tone', w:'งาน', a:0, e:'Thấp + sống: ngang.'},
      {t:'tone', w:'บ้าน', a:2, e:'Trung + ้: baan^.'},
      {t:'tone', w:'ร้อน', a:3, e:'Thấp + ้ → sắc: róon.'},
      {t:'tone', w:'ขาว', a:4, e:'khảaw.'},
      {t:'mc', q:'Âm cuối của <span class="th">อาหาร</span> là:', o:['-n','-r','-l','-m'], a:0, e:'ร cuối đọc -n.'},
      {t:'mc', q:'Âm cuối của <span class="th">ตาย</span> là:', o:['-i','-y (như "d")','-n','-w'], a:0, e:'ย cuối tạo vần -i: taai.'}
    ]},
  { title: 'Ngày 10 · Nguyên âm đổi hình khi có âm cuối',
    intro: 'Một số nguyên âm ngắn đổi hình hoặc "biến mất" khi có phụ âm cuối. Đây là lý do nhiều từ trông như không có nguyên âm.',
    sec: [
      ['Các thay đổi', '<table><tr><th>Không âm cuối</th><th>Có âm cuối</th><th>Ví dụ</th></tr><tr><td class="th">–ะ</td><td class="th">–ั–</td><td><span class="th">กัน</span> kăn (nhau)</td></tr><tr><td class="th">เ–ะ</td><td class="th">เ–็–</td><td><span class="th">เป็น</span> pên (là)</td></tr><tr><td class="th">แ–ะ</td><td class="th">แ–็–</td><td><span class="th">แข็ง</span> khẻng (cứng)</td></tr><tr><td class="th">โ–ะ</td><td>biến mất</td><td><span class="th">คน</span> khôn (người)</td></tr><tr><td class="th">เ–อ</td><td class="th">เ–ิ–</td><td><span class="th">เดิน</span> đơơn (đi bộ)</td></tr><tr><td class="th">เ–อ + ย</td><td class="th">เ–ย</td><td><span class="th">เคย</span> khơơi (từng)</td></tr><tr><td class="th">–ัว</td><td class="th">–ว–</td><td><span class="th">สวน</span> xủaan (vườn)</td></tr></table>Mẹo: hai phụ âm đứng liền nhau mà không có nguyên âm, hãy thử đọc với ô ngắn: <span class="th">ฝน</span> fổn (mưa), <span class="th">ลม</span> lôm (gió).']
    ],
    vocab: [['กัน','kăn','nhau'],['เป็น','pên','là'],['คน','khôn','người'],['ฝน','fổn','mưa'],['ลม','lôm','gió'],['เดิน','đơơn','đi bộ'],['เคย','khơơi','từng'],['สวน','xủaan','vườn'],['เย็น','yên','mát, buổi chiều']],
    ex: [
      {t:'mc', q:'<span class="th">คน</span> có nguyên âm gì?', o:['ô ngắn (ẩn)','o dài','a ngắn','không có nguyên âm'], a:0, e:'โ–ะ biến mất khi có âm cuối: khôn.'},
      {t:'mc', q:'<span class="th">เดิน</span> đọc là:', o:['đơơn','đin','đêên','đưn'], a:0, e:'เ–อ + น → เ–ิน.'},
      {t:'tone', w:'คน', a:0, e:'khôn.'},
      {t:'tone', w:'ฝน', a:4, e:'Cao + sống: fổn.'},
      {t:'tone', w:'เป็น', a:0, e:'pên.'},
      {t:'tone', w:'สวน', a:4, e:'xủaan.'},
      {t:'mc', q:'<span class="th">สวย</span> có nguyên âm:', o:['uaa (ัว bị ẩn dấu)','u','ô','oo'], a:0, e:'ส + –ัว + ย → สวย xủaai.'}
    ]},
  { title: 'Ngày 11 · Phụ âm cuối chết',
    intro: 'Âm tiết kết thúc bằng k, t, p là âm tiết chết. Âm cuối bị chặn, không bật ra, giống "các, cát, cáp".',
    sec: [
      ['Chữ cho từng âm cuối', '<b>-k</b>: <span class="th">ก ข ค ฆ</span><br><b>-t</b>: <span class="th">ด ต จ ช ซ ฎ ฏ ฐ ฑ ฒ ถ ท ธ ศ ษ ส</span><br><b>-p</b>: <span class="th">บ ป พ ภ ฟ</span>'],
      ['Quy tắc đọc', '<table><tr><th>Phụ âm đầu</th><th>Đọc</th><th>Ví dụ</th></tr><tr><td>Trung hoặc cao + âm cuối chết</td><td>nặng</td><td><span class="th">กับ</span> kặp, <span class="th">ปาก</span> pạak, <span class="th">สิบ</span> xịp</td></tr><tr><td>Thấp + chết + nguyên âm ngắn</td><td>sắc</td><td><span class="th">นก</span> nốk, <span class="th">รัก</span> rắk</td></tr><tr><td>Thấp + chết + nguyên âm dài</td><td>cao ^</td><td><span class="th">มาก</span> maak^, <span class="th">ลูก</span> luuk^</td></tr></table>Để phân biệt sống/chết, nghe âm cuối: âm sống kéo dài được, âm chết dừng đột ngột.']
    ],
    vocab: [['กับ','kặp','với'],['ปาก','pạak','miệng'],['สิบ','xịp','mười'],['นก','nốk','con chim'],['รัก','rắk','yêu'],['มาก','maak^','nhiều, rất'],['ลูก','luuk^','con'],['พูด','ph\'uut^','nói'],['คิด','khít','nghĩ'],['สุข','xụk','hạnh phúc']],
    ex: [
      {t:'tone', w:'ปาก', a:1, e:'Trung + chết: nặng — pạak.'},
      {t:'tone', w:'สิบ', a:1, e:'Cao + chết: nặng — xịp.'},
      {t:'tone', w:'นก', a:3, e:'Thấp + chết ngắn: sắc — nốk.'},
      {t:'tone', w:'มาก', a:2, e:'Thấp + chết dài: cao ^ — maak^.'},
      {t:'tone', w:'พูด', a:2, e:'ph\'uut^.'},
      {t:'tone', w:'คิด', a:3, e:'khít.'},
      {t:'mc', q:'Âm cuối của <span class="th">รส</span> là:', o:['-t','-x','-k','-p'], a:0, e:'ส cuối đọc -t: rốt.'},
      {t:'mc', q:'Âm cuối của <span class="th">ภาพ</span> là:', o:['-p','-ph\'','-f','-k'], a:0, e:''}
    ]},
  { title: 'Ngày 12 · Phụ âm dẫn ห',
    intro: 'ห câm đứng trước ng, y, n, m, r, l, w biến phụ âm đó thành phụ âm cao. Khi đọc, không phát âm chữ ห.',
    sec: [
      ['Cách hoạt động', '<table><tr><th>Không có ห</th><th>Có ห dẫn</th></tr><tr><td><span class="th">นา</span> naa</td><td><span class="th">หนา</span> nảa (dày)</td></tr><tr><td><span class="th">มา</span> maa</td><td><span class="th">หมา</span> mảa (chó)</td></tr><tr><td><span class="th">น้า</span> náa</td><td><span class="th">หน้า</span> naa^ (mặt; trang)</td></tr><tr><td><span class="th">รือ</span> rưư</td><td><span class="th">หรือ</span> rửư (hoặc)</td></tr></table>Sau khi có ห, cứ đọc theo đúng quy tắc phụ âm cao: sống không dấu → hỏi, chết → nặng, ่ → huyền, ้ → cao ^.']
    ],
    vocab: [['หมา','mảa','con chó'],['หมู','mủu','con lợn'],['หนู','nủu','con chuột'],['หวาน','wảan','ngọt'],['หลาย','lảai','nhiều'],['หน้า','naa^','mặt; trang'],['ใหม่','mày','mới'],['หมด','một','hết'],['หลับ','lặp','ngủ (say)'],['หญิง','yỉng','nữ']],
    ex: [
      {t:'tone', w:'หมา', a:4, e:'mảa.'},
      {t:'tone', w:'หน้า', a:2, e:'ห dẫn + ้: naa^.'},
      {t:'tone', w:'ใหม่', a:1, e:'ห dẫn + ่: mày.'},
      {t:'tone', w:'หวาน', a:4, e:'wảan.'},
      {t:'tone', w:'หลับ', a:1, e:'Như phụ âm cao + chết: lặp.'},
      {t:'mc', q:'Trong <span class="th">หนู</span>, chữ ห:', o:['không đọc, chỉ đổi nhóm','đọc là h','đọc là nh','kéo dài nguyên âm'], a:0, e:''},
      {t:'match', p:[['หมา','chó'],['หมู','lợn'],['หนู','chuột'],['หวาน','ngọt'],['หญิง','nữ']]}
    ]},
  { title: 'Ngày 13 · Phụ âm dẫn อ',
    intro: 'อ câm đứng trước ย biến ย thành phụ âm trung. Chỉ có đúng 4 từ, học thuộc là xong.',
    sec: [
      ['Bốn từ', '<span class="th">อย่า</span> yàa (đừng) · <span class="th">อยู่</span> yùu (ở) · <span class="th">อย่าง</span> yàang (kiểu, loại) · <span class="th">อยาก</span> yạak (muốn). Nếu không có อ dẫn, ย thấp + ่ sẽ đọc thanh cao ^; nhờ อ, các từ này đọc huyền (hoặc nặng với อยาก vì âm cuối chết).']
    ],
    vocab: [['อย่า','yàa','đừng'],['อยู่','yùu','ở'],['อย่าง','yàang','kiểu, loại'],['อยาก','yạak','muốn'],['กิน','kin','ăn'],['ข้าว','khaaw^','cơm, gạo'],['ฉัน','ch\'ẳn','tôi (nữ)'],['ผม','ph\'ổm','tôi (nam)']],
    ex: [
      {t:'tone', w:'อยู่', a:1, e:'อ dẫn → trung + ่: yùu.'},
      {t:'tone', w:'อยาก', a:1, e:'Trung + chết: yạak.'},
      {t:'tone', w:'อย่า', a:1, e:'yàa.'},
      {t:'mc', q:'Có bao nhiêu từ dùng อ dẫn ย?', o:['4','20','10','Rất nhiều'], a:0, e:''},
      {t:'order', q:'Tôi (nữ) ở nhà.', w:['ฉัน','อยู่','บ้าน']},
      {t:'order', q:'Tôi (nam) muốn ăn cơm.', w:['ผม','อยาก','กิน','ข้าว']},
      {t:'order', q:'Đừng đi!', w:['อย่า','ไป']}
    ]},
  { title: 'Ngày 14 · Phụ âm kép',
    intro: 'Hai phụ âm đứng đầu có thể đọc dính liền, đọc tách thành hai âm tiết, hoặc có một chữ "giả" không đọc.',
    sec: [
      ['Kép dính', 'Hai phụ âm đọc liền trong một âm tiết, gồm kr, kl, kw, khr, khl, khw, pr, pl, ph\'r, ph\'l, tr: <span class="th">ปลา</span> plaa (cá), <span class="th">ขวา</span> khwảa (phải), <span class="th">กว่า</span> kwàa (hơn), <span class="th">ครู</span> khruu (thầy cô). Thanh đọc theo phụ âm <b>đứng đầu</b>.'],
      ['Kép tách', 'Không đọc liền được thì chèn "a" ngắn: <span class="th">ตลาด</span> tạ-lạat (chợ), <span class="th">สมอง</span> xạ-mỏong (não), <span class="th">ขนม</span> khạ-nổm (bánh). Âm tiết sau đọc theo nhóm của phụ âm đầu.'],
      ['Kép giả', '<span class="th">จร ศร สร ซร</span>: chữ ร không đọc. <span class="th">จริง</span> ching (thật), <span class="th">สร้าง</span> xaang^ (xây). <span class="th">ทร</span> đọc như ซ: <span class="th">ทราบ</span> xaap^ (biết), <span class="th">ทราย</span> xaai (cát).']
    ],
    vocab: [['ปลา','plaa','con cá'],['ขวา','khwảa','bên phải'],['กว่า','kwàa','hơn'],['ครู','khruu','thầy cô'],['ตลาด','tạ-lạat','chợ'],['ขนม','khạ-nổm','bánh'],['จริง','ching','thật'],['ทราบ','xaap^','biết (trang trọng)']],
    ex: [
      {t:'tone', w:'กว่า', a:1, e:'Theo ก (trung) + ่: kwàa.'},
      {t:'tone', w:'ขวา', a:4, e:'Theo ข (cao): khwảa.'},
      {t:'mc', q:'<span class="th">จริง</span> đọc là:', o:['ching','chring','ch\'ing','chạ-ring'], a:0, e:'จร: ร câm.'},
      {t:'mc', q:'<span class="th">ทราย</span> đọc là:', o:['xaai','thraai','thạ-raai','taai'], a:0, e:'ทร = ซ.'},
      {t:'mc', q:'<span class="th">ตลาด</span> đọc là:', o:['tạ-lạat','tlaat','lạat','tạ-laat'], a:0, e:'Kép tách; ล theo nhóm của ต (trung) + chết → nặng.'},
      {t:'mc', q:'<span class="th">ครู</span> thuộc loại kép:', o:['dính','tách','giả','không phải kép'], a:0, e:''}
    ]},
  { title: 'Ngày 15 · Các ký hiệu',
    intro: 'Bốn ký hiệu hay gặp trên biển hiệu, báo và mạng xã hội.',
    sec: [
      ['Ký hiệu câm ์', 'Phụ âm có dấu <span class="th">์</span> (thanthakhát) phía trên thì bỏ qua, không đọc: <span class="th">เบอร์</span> bơơ (số điện thoại), <span class="th">ฟิล์ม</span> fim (phim), <span class="th">ลิฟต์</span> líp (thang máy). Rất hay gặp ở từ mượn tiếng Anh.'],
      ['Ký hiệu lặp ๆ', 'Lặp lại từ đứng trước: <span class="th">เด็กๆ</span> = เด็กเด็ก đệk-đệk (bọn trẻ), <span class="th">ช้าๆ</span> ch\'áa-ch\'áa (chầm chậm).'],
      ['Ký hiệu viết tắt ฯ và ฯลฯ', '<span class="th">ฯ</span> rút gọn một tên dài: <span class="th">กรุงเทพฯ</span> là tên Bangkok viết tắt. <span class="th">ฯลฯ</span> nghĩa là "vân vân".']
    ],
    vocab: [['เบอร์','bơơ','số (điện thoại)'],['ฟิล์ม','fim','phim (cuộn)'],['ลิฟต์','líp','thang máy'],['เด็กๆ','đệk-đệk','bọn trẻ'],['ช้าๆ','ch\'áa-ch\'áa','chầm chậm'],['กรุงเทพฯ','krung-thêêp^','Bangkok']],
    ex: [
      {t:'mc', q:'<span class="th">เบอร์</span> đọc là:', o:['bơơ','bơơn','bơ-rơ','bơơr'], a:0, e:'ร có ์ nên câm.'},
      {t:'mc', q:'<span class="th">ดีๆ</span> nghĩa là viết:', o:['ดีดี','ดี','ดีดีดี','ดีๆดี'], a:0, e:''},
      {t:'mc', q:'<span class="th">ฯลฯ</span> nghĩa là:', o:['vân vân','viết tắt tên','lặp lại','không đọc'], a:0, e:''},
      {t:'mc', q:'Trong <span class="th">ลิฟต์</span>, chữ nào không đọc?', o:['ต','ล','ฟ','ิ'], a:0, e:'ต mang dấu ์.'},
      {t:'match', p:[['์','không đọc'],['ๆ','lặp lại'],['ฯ','viết tắt'],['ฯลฯ','vân vân']]}
    ]},
  { title: 'Ngày 16 · Quy tắc chữ ร',
    intro: 'Chữ ร có hai cách đọc đặc biệt, phải học thuộc.',
    sec: [
      ['Một chữ ร cuối', 'Phụ âm + ร ở cuối, không có nguyên âm: đọc là "oon". <span class="th">ละคร</span> lá-khoon (kịch), <span class="th">ถาวร</span> thảa-woon (bền vững), <span class="th">อวยพร</span> uaai-ph\'oon (chúc phúc).'],
      ['Hai chữ รร', 'Có phụ âm cuối phía sau → đọc "ă": <span class="th">กรรม</span> kăm (nghiệp). Không có phụ âm cuối → đọc "ăn": <span class="th">สรรหา</span> xẳn-hảa (tuyển chọn), <span class="th">บรรทุก</span> băn-thúk (chở).']
    ],
    vocab: [['ละคร','lá-khoon','phim truyền hình, kịch'],['อวยพร','uaai-ph\'oon','chúc phúc'],['กรรม','kăm','nghiệp'],['ธรรม','thăm','đạo, giáo lý'],['บรรทุก','băn-thúk','chở'],['พรรค','ph\'ắk','đảng (chính trị)']],
    ex: [
      {t:'mc', q:'<span class="th">ละคร</span> đọc là:', o:['lá-khoon','lá-khoor','lá-khôn','lá-khrơ'], a:0, e:'คร cuối → khoon.'},
      {t:'mc', q:'<span class="th">ธรรม</span> đọc là:', o:['thăm','thăn-ăm','thrăm','thoom'], a:0, e:'รร + phụ âm cuối ม → ă.'},
      {t:'mc', q:'<span class="th">บรรทุก</span> đọc là:', o:['băn-thúk','bra-thúk','boon-thúk','băm-thúk'], a:0, e:'รร không có phụ âm cuối → ăn.'},
      {t:'mc', q:'Từ nào đọc có "oon"?', o:['<span class="th">อวยพร</span>','<span class="th">กรรม</span>','<span class="th">ครู</span>','<span class="th">ร้อน</span>'], a:0, e:''}
    ]},
  { title: 'Ngày 17 · Hai chữ ฤ và ฤๅ',
    intro: 'Hai chữ hiếm, gặp chủ yếu ở từ mượn và từ cổ. Gặp từ nào thì nhớ cách viết từ đó.',
    sec: [
      ['Cách đọc', '<span class="th">ฤ</span> thường đọc là "rư": <span class="th">ฤดู</span> rư-đuu (mùa). Đứng sau ก ต ท ป ศ ส thường đọc "ri": <span class="th">อังกฤษ</span> ăng-krịt (nước Anh). Một số từ đọc "rơơ": <span class="th">ฤกษ์</span> rơơk^ (giờ lành). <span class="th">ฤๅ</span> đọc là "rưư" (từ cổ, nghĩa là "hay, hoặc").']
    ],
    vocab: [['ฤดู','rư-đuu','mùa'],['อังกฤษ','ăng-krịt','nước Anh, tiếng Anh'],['ฤกษ์','rơơk^','giờ lành'],['ฤดูร้อน','rư-đuu róon','mùa hè'],['ฤดูฝน','rư-đuu fổn','mùa mưa']],
    ex: [
      {t:'mc', q:'<span class="th">ฤดู</span> đọc là:', o:['rư-đuu','ri-đuu','rơơ-đuu','rưư-đuu'], a:0, e:''},
      {t:'mc', q:'<span class="th">อังกฤษ</span> nghĩa là:', o:['nước Anh, tiếng Anh','mùa hè','giờ lành','nước Thái'], a:0, e:''},
      {t:'mc', q:'Trong <span class="th">อังกฤษ</span>, ฤ đọc là:', o:['ri','rư','rơơ','rưư'], a:0, e:'Đứng sau ก.'},
      {t:'match', p:[['ฤดู','mùa'],['ฤดูร้อน','mùa hè'],['ฤดูฝน','mùa mưa'],['ฤกษ์','giờ lành']]}
    ]},
  { title: 'Ngày 18 · Luyện đọc câu',
    intro: 'Áp dụng mọi quy tắc để đọc câu hoàn chỉnh. Che phiên âm, tự đọc trước, rồi bấm nghe để so.',
    reading: {
      th: 'วันนี้ฉันตื่นเช้า ฉันกินข้าวกับแม่ แล้วไปตลาด ที่ตลาดมีผลไม้หลายอย่าง ฉันซื้อมะม่วงสองลูก มะม่วงหวานมาก',
      vi: 'Hôm nay tôi dậy sớm. Tôi ăn cơm với mẹ, rồi đi chợ. Ở chợ có nhiều loại trái cây. Tôi mua hai quả xoài. Xoài rất ngọt.'},
    sec: [
      ['Phiên âm từng câu', '<span class="th">วันนี้ฉันตื่นเช้า</span> — wăn-níi ch\'ẳn từưn ch\'áu<br><span class="th">ฉันกินข้าวกับแม่</span> — ch\'ẳn kin khaaw^ kặp mee^<br><span class="th">แล้วไปตลาด</span> — léew pay tạ-lạat<br><span class="th">ที่ตลาดมีผลไม้หลายอย่าง</span> — thii^ tạ-lạat mii ph\'ổn-lá-máai lảai yàang<br><span class="th">ฉันซื้อมะม่วงสองลูก</span> — ch\'ẳn xứư má-muaang^ xỏong luuk^<br><span class="th">มะม่วงหวานมาก</span> — má-muaang^ wảan maak^'],
      ['Mẹo đọc liền', 'Tiếng Thái viết liền không cách giữa các từ; dấu cách thường đánh dấu hết câu hoặc hết ý. Hãy tìm nguyên âm trước, rồi gom phụ âm quanh nó thành từng âm tiết.']
    ],
    vocab: [['วันนี้','wăn-níi','hôm nay'],['ตื่น','từưn','thức dậy'],['เช้า','ch\'áu','buổi sáng, sớm'],['แล้ว','léew','rồi'],['ผลไม้','ph\'ổn-lá-máai','trái cây'],['ซื้อ','xứư','mua'],['มะม่วง','má-muaang^','xoài'],['มี','mii','có']],
    ex: [
      {t:'mc', q:'Người viết đi đâu?', o:['Đi chợ','Đi học','Đi làm','Đi biển'], a:0, e:'<span class="th">ไปตลาด</span>'},
      {t:'mc', q:'Người viết mua gì?', o:['Hai quả xoài','Một quả xoài','Cơm','Áo'], a:0, e:'<span class="th">มะม่วงสองลูก</span>'},
      {t:'tone', w:'ซื้อ', a:3, e:'Thấp + ้ → sắc: xứư.'},
      {t:'tone', w:'ตื่น', a:1, e:'Trung + ่: từưn (huyền).'},
      {t:'order', q:'Xoài rất ngọt.', w:['มะม่วง','หวาน','มาก']},
      {t:'order', q:'Tôi (nữ) ăn cơm với mẹ.', w:['ฉัน','กิน','ข้าว','กับ','แม่']}
    ]},
  { title: 'Ngày 19 · Khi nào dùng ใ, khi nào dùng ไ',
    intro: 'ใ và ไ đọc giống nhau. Chỉ có 20 từ viết bằng ใ; mọi từ khác đều dùng ไ.',
    sec: [
      ['20 từ dùng ใ', '<div class="grid">ใหญ่ · ใหม่ · ให้ · สะใภ้ · ใช้ · ใฝ่ · ใจ · ใส่ · หลงใหล · ใคร · ใคร่ · ใบ · ใส · ใด · ใน · ใช่ · ใต้ · ใบ้ · ใย · ใกล้</div>Người Thái học thuộc danh sách này qua một bài thơ truyền thống bắt đầu bằng <span class="th">ผู้ใหญ่หาผ้าใหม่ ให้สะใภ้ใช้คล้องคอ…</span>. Mẹo: thuộc các từ hay dùng trước: ใน (trong), ให้ (cho), ใจ (tim), ใคร (ai), ใช่ (đúng), ใหม่ (mới), ใหญ่ (to).']
    ],
    vocab: [['ใน','nay','trong'],['ให้','hay^','cho'],['ใคร','khray','ai'],['ใช่','ch\'ay^','đúng, phải'],['ใหญ่','yày','to, lớn'],['ใต้','tay^','dưới'],['ไฟ','fay','lửa, đèn'],['ไกล','klay','xa']],
    ex: [
      {t:'mc', q:'Chọn cách viết đúng của "mới":', o:['<span class="th">ใหม่</span>','<span class="th">ไหม่</span>'], a:0, e:'ใหม่ nằm trong 20 từ.'},
      {t:'mc', q:'Chọn cách viết đúng của "đi":', o:['<span class="th">ไป</span>','<span class="th">ใป</span>'], a:0, e:'Không nằm trong 20 từ → ไ.'},
      {t:'mc', q:'Chọn cách viết đúng của "trong":', o:['<span class="th">ใน</span>','<span class="th">ไน</span>'], a:0, e:''},
      {t:'mc', q:'Chọn cách viết đúng của "lửa":', o:['<span class="th">ไฟ</span>','<span class="th">ใฟ</span>'], a:0, e:''},
      {t:'mc', q:'Chọn cách viết đúng của "ai":', o:['<span class="th">ใคร</span>','<span class="th">ไคร</span>'], a:0, e:''},
      {t:'mc', q:'Chọn cách viết đúng của "xa":', o:['<span class="th">ไกล</span>','<span class="th">ใกล</span>'], a:0, e:'Cẩn thận: "gần" là ใกล้ (có trong 20 từ), còn "xa" là ไกล.'}
    ]},
  { title: 'Ngày 20 · Hai kiểu chữ: có đầu tròn và hiện đại',
    intro: 'Chữ Thái có hai nhóm font. Sách vở dùng kiểu có đầu tròn; biển hiệu, quảng cáo, phim, bao bì thì phần lớn dùng kiểu hiện đại, không có đầu tròn. Trang này lấy kiểu có đầu tròn làm chữ chính (chữ to), kiểu hiện đại không đầu tròn làm chữ phụ (chữ nhỏ bên dưới).',
    sec: [
      ['So sánh', '<div class="fontcmp"><div><small>Kiểu có đầu tròn (chữ chính)</small><span class="th">ฉันชอบเรียนภาษาไทย</span></div><div><small>Kiểu hiện đại, không đầu tròn (chữ phụ)</small><span class="mod">ฉันชอบเรียนภาษาไทย</span></div></div>Câu trên nghĩa là "Tôi thích học tiếng Thái": ch\'ẳn ch\'oop^ riaan ph\'aa-xảa thay.'],
      ['Chữ dễ nhầm ở kiểu hiện đại', 'Không có đầu tròn, nhiều chữ trông giống chữ Latin: <span class="mod">ก</span> giống "n", <span class="mod">บ</span> giống "U", <span class="mod">ร</span> giống "S", <span class="mod">พ</span> giống "W", <span class="mod">ล</span> giống "a", <span class="mod">ท</span> giống "n" có móc. Hãy nhìn kỹ phần chân và phần đuôi chữ. Bí quyết duy nhất là đọc nhiều: biển hiệu, thực đơn, phụ đề phim.']
    ],
    vocab: [['ชอบ','ch\'oop^','thích'],['ภาษา','ph\'aa-xảa','ngôn ngữ'],['ไทย','thay','Thái'],['ป้าย','paai^','biển hiệu'],['ร้าน','ráan','cửa hàng']],
    ex: [
      {t:'match', f:1, p:[['ก','ก'],['บ','บ'],['ร','ร'],['พ','พ'],['ล','ล']]},
      {t:'match', f:1, p:[['ท','ท'],['ถ','ถ'],['ภ','ภ'],['ม','ม'],['ส','ส']]},
      {t:'mc', q:'Ở kiểu hiện đại, chữ trông giống "S" là:', o:['<span class="mod">ร</span>','<span class="mod">ส</span>','<span class="mod">ซ</span>','<span class="mod">ล</span>'], a:0, e:''},
      {t:'mc', q:'Kiểu chữ nào phổ biến trên biển hiệu và quảng cáo?', o:['Kiểu hiện đại, không đầu tròn','Kiểu có đầu tròn','Chữ viết tay','Chữ Latin'], a:0, e:''}
    ]},
  { title: 'Ngày 21 · Tổng ôn và tự kiểm tra',
    intro: 'Bài kiểm tra cuối chặng: trộn mọi quy tắc từ ngày 1 đến ngày 20. Đạt từ 8/10 trở lên là bạn sẵn sàng sang chặng 2.',
    sec: [
      ['Bốn câu hỏi khi đọc một âm tiết', '1. Phụ âm đầu thuộc nhóm nào (trung / cao / thấp), có ห hay อ dẫn không?<br>2. Có dấu thanh không? Có thì xét dấu trước.<br>3. Âm tiết sống hay chết?<br>4. Nguyên âm ngắn hay dài?']
    ],
    vocab: [['เพื่อน','ph\'ưaan^','bạn'],['หนังสือ','nẳng-xửư','sách'],['ถูก','thụuk','rẻ; đúng'],['ช้าง','ch\'áang','con voi'],['ก๋วยเตี๋ยว','kủaai-tỉaaw','hủ tiếu']],
    ex: [
      {t:'tone', w:'เพื่อน', a:2, e:'Thấp + ่ → cao ^.'},
      {t:'tone', w:'ถูก', a:1, e:'Cao + chết: nặng.'},
      {t:'tone', w:'ช้าง', a:3, e:'Thấp + ้ → sắc.'},
      {t:'tone', w:'หนัง', a:4, e:'ห dẫn, sống: hỏi.'},
      {t:'tone', w:'ก๋วย', a:4, e:'Trung + ๋: hỏi.'},
      {t:'tone', w:'รถ', a:3, e:'Thấp + chết ngắn: sắc — rốt.'},
      {t:'tone', w:'ข้าว', a:2, e:'Cao + ้: cao ^.'},
      {t:'tone', w:'อยาก', a:1, e:'อ dẫn → trung, chết: nặng.'},
      {t:'mc', q:'<span class="th">ทราย</span> đọc là:', o:['xaai','thraai','raai','thaai'], a:0, e:'ทร = ซ.'},
      {t:'mc', q:'Viết đúng chữ "cho":', o:['<span class="th">ให้</span>','<span class="th">ไห้</span>'], a:0, e:''}
    ]}
  ],
  ws: [
    {h:'Đọc thanh với 3 nhóm phụ âm', i:'Ghi phiên âm kiểu chữ Việt cho mỗi âm tiết.',
     items:[['ก่า','kàa'],['ก้า','kaa^'],['ข่า','khàa'],['ข้า','khaa^'],['ค่า','khaa^'],['ค้า','kháa'],['จ๊า','cháa'],['จ๋า','chảa'],['ขา','khảa'],['คา','khaa']]},
    {h:'Ngắn mở, sống, chết', i:'Ghi phiên âm.',
     items:[['จะ','chạ'],['นะ','ná'],['หะ','hạ'],['สาม','xảam'],['งาน','ngaan'],['ปาก','pạak'],['นก','nốk'],['มาก','maak^'],['สิบ','xịp'],['พูด','ph\'uut^']]},
    {h:'Phụ âm dẫn và phụ âm kép', i:'Ghi phiên âm.',
     items:[['หมา','mảa'],['หน้า','naa^'],['ใหม่','mày'],['อยู่','yùu'],['อยาก','yạak'],['ปลา','plaa'],['กว่า','kwàa'],['จริง','ching'],['ทราย','xaai'],['ตลาด','tạ-lạat']]},
    {h:'Nguyên âm ẩn và ký hiệu', i:'Ghi phiên âm.',
     items:[['คน','khôn'],['เดิน','đơơn'],['เป็น','pên'],['สวน','xủaan'],['เบอร์','bơơ'],['เด็กๆ','đệk-đệk'],['ละคร','lá-khoon'],['ฤดู','rư-đuu']]},
    {h:'ใ hay ไ', i:'Điền ใ hoặc ไ vào chỗ trống.',
     items:[['__ป (đi)','ไป'],['__จ (tim)','ใจ'],['__ฟ (lửa)','ไฟ'],['__น (trong)','ใน'],['ห__ม่ (mới)','ใหม่'],['__กล (xa)','ไกล'],['__กล้ (gần)','ใกล้'],['__ช่ (đúng)','ใช่']]},
    {h:'Luyện đọc câu', i:'Đọc to, ghi phiên âm rồi dịch sang tiếng Việt.',
     items:[['แม่ใส่เสื้อ','mee^ xày xưaa^ — Mẹ mặc áo'],['เขาดูทีวี','khảu đuu thii-wii — Anh ấy xem ti vi'],['ผมอยากกินข้าว','ph\'ổm yạak kin khaaw^ — Tôi muốn ăn cơm'],['ฉันอยู่บ้าน','ch\'ẳn yùu baan^ — Tôi ở nhà']]}
  ]},


/* ============================ CHẶNG 2 ============================ */
{ n: '๒', title: 'Ôn chắc bảng chữ cái và luật thanh', when: 'Tháng 1–2',
  lessons: [
  { title: 'Phụ âm lớp trung',
    intro: 'Chặng này ôn lại phần chữ của 21 ngày theo từng nhóm phụ âm, làm thật nhiều bài để đọc thanh thành phản xạ. 42 phụ âm đang dùng chia 3 nhóm: trung (9), cao (10), thấp (23).',
    sec: [
      ['9 phụ âm lớp trung', 'Mỗi chữ có một "tên" gồm âm của nó + một từ ví dụ, như cách đọc "a, bờ, cờ" của tiếng Việt.<table><tr><th>Chữ</th><th>Tên</th><th>Âm đầu</th></tr><tr><td class="th big">ก</td><td><span class="th">ก ไก่</span> koo kày</td><td>k</td></tr><tr><td class="th big">จ</td><td><span class="th">จ จาน</span> choo chaan</td><td>ch</td></tr><tr><td class="th big">ฎ</td><td><span class="th">ฎ ชฎา</span> đoo ch\'á-đaa</td><td>d</td></tr><tr><td class="th big">ฏ</td><td><span class="th">ฏ ปฏัก</span> too pạ-tặk</td><td>t</td></tr><tr><td class="th big">ด</td><td><span class="th">ด เด็ก</span> đoo đệk</td><td>d</td></tr><tr><td class="th big">ต</td><td><span class="th">ต เต่า</span> too tàu</td><td>t</td></tr><tr><td class="th big">บ</td><td><span class="th">บ ใบไม้</span> boo bay-máai</td><td>b</td></tr><tr><td class="th big">ป</td><td><span class="th">ป ปลา</span> poo plaa</td><td>p</td></tr><tr><td class="th big">อ</td><td><span class="th">อ อ่าง</span> oo àang</td><td>câm, đỡ nguyên âm</td></tr></table>Mẹo nhớ: câu <span class="th">ไก่จิกเด็กตายบนปากโอ่ง</span> (gà mổ đứa trẻ chết trên miệng chum) chứa đủ ก จ ด ต บ ป อ.'],
      ['Âm tiết sống và chết', '<b>Sống</b>: kết thúc bằng nguyên âm dài, hoặc âm cuối -m, -n, -ng, -i, -u (và các vần ไ ใ เา ำ). <b>Chết</b>: kết thúc bằng nguyên âm ngắn, hoặc âm cuối -k, -t, -p.'],
      ['Luật thanh lớp trung', '<table><tr><th>Trường hợp</th><th>Thanh</th><th>Ví dụ</th></tr><tr><td>Sống, không dấu</td><td>Ngang</td><td><span class="th">ดี</span> đii — tốt</td></tr><tr><td>Chết, không dấu</td><td>Nặng</td><td><span class="th">ตก</span> tộk — rơi</td></tr><tr><td>Dấu ่ (mái ếk)</td><td>Huyền</td><td><span class="th">อ่าน</span> àan — đọc</td></tr><tr><td>Dấu ้ (mái thô)</td><td>Cao ^</td><td><span class="th">ป้า</span> paa^ — bác gái</td></tr><tr><td>Dấu ๊ (mái tri)</td><td>Sắc</td><td><span class="th">โต๊ะ</span> tố — cái bàn</td></tr><tr><td>Dấu ๋ (mái chặt-ta-wa)</td><td>Hỏi</td><td><span class="th">จ๋า</span> chảa — dạ (gọi thân mật)</td></tr></table>Lớp trung là lớp duy nhất dùng được cả 4 dấu thanh một cách đều đặn.']
    ],
    vocab: [['กา','kaa','con quạ, ấm nước'],['ดี','đii','tốt'],['ปู','puu','con cua'],['จาน','chaan','cái đĩa'],['บิน','bin','bay'],['ดู','đuu','xem'],['ตก','tộk','rơi'],['จบ','chộp','kết thúc'],['ปิด','pịt','đóng, tắt'],['เด็ก','đệk','trẻ em'],['อ่าน','àan','đọc'],['โต๊ะ','tố','cái bàn'],['บ้าน','baan^','nhà'],['เก่ง','kềng','giỏi']],
    ex: [
      {t:'tone', w:'ดี', a:0, e:'ด nhóm trung, nguyên âm dài: sống, không dấu → ngang.'},
      {t:'tone', w:'ตก', a:1, e:'ต nhóm trung, âm cuối -k: chết → nặng: tộk.'},
      {t:'tone', w:'อ่าน', a:1, e:'Nhóm trung + ่ → huyền.'},
      {t:'tone', w:'บ้าน', a:2, e:'Nhóm trung + ้ → cao ^: baan^.'},
      {t:'tone', w:'โต๊ะ', a:3, e:'Nhóm trung + ๊ → sắc: tố.'},
      {t:'tone', w:'บิน', a:0, e:'Âm cuối -n: sống → ngang.'},
      {t:'tone', w:'เด็ก', a:1, e:'Âm cuối -k: chết → nặng.'},
      {t:'mc', q:'Âm tiết nào là âm tiết <b>chết</b>?', o:['<span class="th">จบ</span>','<span class="th">จาน</span>','<span class="th">ดู</span>','<span class="th">ปู</span>'], a:0, e:'จบ kết thúc bằng -p.'},
      {t:'mc', q:'Chữ nào <b>không</b> thuộc lớp trung?', o:['<span class="th">ข</span>','<span class="th">ก</span>','<span class="th">ด</span>','<span class="th">ป</span>'], a:0, e:'ข thuộc lớp cao.'},
      {t:'match', p:[['ก','k'],['จ','ch'],['ด','đ'],['ต','t'],['บ','b'],['ป','p']]}
    ]},
  { title: 'Phụ âm lớp cao',
    intro: '10 phụ âm nhóm cao đang dùng đều là âm bật hơi hoặc âm xát (kh, ch\', th, ph\', f, x, h). Điểm đặc trưng: âm tiết sống không dấu mang thanh hỏi.',
    sec: [
      ['10 phụ âm nhóm cao (và ฃ đã bỏ)', '<table><tr><th>Chữ</th><th>Tên</th><th>Âm đầu</th></tr><tr><td class="th big">ข</td><td><span class="th">ข ไข่</span> khoo khày</td><td>kh</td></tr><tr><td class="th big">ฃ</td><td><span class="th">ฃ ขวด</span> (đã bỏ, không dùng)</td><td>kh</td></tr><tr><td class="th big">ฉ</td><td><span class="th">ฉ ฉิ่ง</span> ch\'oo ch\'ìng</td><td>ch\'</td></tr><tr><td class="th big">ฐ</td><td><span class="th">ฐ ฐาน</span> thoo thảan</td><td>th</td></tr><tr><td class="th big">ถ</td><td><span class="th">ถ ถุง</span> thoo thủng</td><td>th</td></tr><tr><td class="th big">ผ</td><td><span class="th">ผ ผึ้ง</span> ph\'oo ph\'ưng^</td><td>ph\'</td></tr><tr><td class="th big">ฝ</td><td><span class="th">ฝ ฝา</span> foo fảa</td><td>f</td></tr><tr><td class="th big">ศ</td><td><span class="th">ศ ศาลา</span> xoo xảa-laa</td><td>s</td></tr><tr><td class="th big">ษ</td><td><span class="th">ษ ฤๅษี</span> xoo rưư-xỉi</td><td>s</td></tr><tr><td class="th big">ส</td><td><span class="th">ส เสือ</span> xoo xửaa</td><td>s</td></tr><tr><td class="th big">ห</td><td><span class="th">ห หีบ</span> hoo hịip</td><td>h</td></tr></table>Mẹo nhớ: <span class="th">ผีฝากถุงข้าวสารให้ฉัน</span> (con ma gửi túi gạo cho tôi) chứa ผ ฝ ถ ข ส ห ฉ.'],
      ['Luật thanh lớp cao', '<table><tr><th>Trường hợp</th><th>Thanh</th><th>Ví dụ</th></tr><tr><td>Sống, không dấu</td><td>Hỏi</td><td><span class="th">ขา</span> khảa — chân</td></tr><tr><td>Chết, không dấu</td><td>Nặng</td><td><span class="th">ผัก</span> ph\'ặk — rau</td></tr><tr><td>Dấu ่</td><td>Huyền</td><td><span class="th">สี่</span> xìi — bốn</td></tr><tr><td>Dấu ้</td><td>Cao ^</td><td><span class="th">ห้า</span> haa^ — năm</td></tr></table>Lớp cao không dùng ๊ và ๋.']
    ],
    vocab: [['ขา','khảa','chân'],['หู','hủu','tai'],['สี','xỉi','màu'],['ผี','ph\'ỉi','con ma'],['ถุง','thủng','túi'],['ฝน','fổn','mưa'],['สอง','xỏong','hai'],['สาม','xảam','ba'],['ผัก','ph\'ặk','rau'],['ขับ','khặp','lái (xe)'],['สี่','xìi','bốn'],['ห้า','haa^','năm (số 5)'],['ถ้า','thaa^','nếu'],['สุข','xụk','hạnh phúc']],
    ex: [
      {t:'tone', w:'ขา', a:4, e:'Nhóm cao, sống, không dấu → hỏi.'},
      {t:'tone', w:'ผัก', a:1, e:'Nhóm cao, chết (-k) → nặng.'},
      {t:'tone', w:'สี่', a:1, e:'Nhóm cao + ่ → huyền.'},
      {t:'tone', w:'ห้า', a:2, e:'Nhóm cao + ้ → cao ^.'},
      {t:'tone', w:'ฝน', a:4, e:'Âm cuối -n: sống → hỏi.'},
      {t:'tone', w:'ขับ', a:1, e:'Âm cuối -p: chết → nặng.'},
      {t:'tone', w:'ถ้า', a:2, e:'Nhóm cao + ้ → cao ^.'},
      {t:'mc', q:'Chữ nào thuộc lớp cao?', o:['<span class="th">ถ</span>','<span class="th">ท</span>','<span class="th">ต</span>','<span class="th">ด</span>'], a:0, e:'ถ lớp cao; ท lớp thấp; ต, ด lớp trung.'},
      {t:'mc', q:'<span class="th">หู</span> nghĩa là gì?', o:['tai','mắt','chân','màu'], a:0, e:'hủu = tai.'},
      {t:'match', p:[['ข','kh'],['ฉ','ch\''],['ถ','th'],['ผ','ph\''],['ฝ','f'],['ส','x']]}
    ]},
  { title: 'Phụ âm lớp thấp và chữ ห dẫn đầu',
    intro: '23 phụ âm đang dùng còn lại thuộc nhóm thấp. Nhiều chữ có "anh em" lớp cao cùng âm: ค/ข, ท/ถ, พ/ผ, ฟ/ฝ, ซ/ส, ช/ฉ, ฮ/ห.',
    sec: [
      ['23 phụ âm nhóm thấp', '<div class="grid">ค kh · ฅ kh (đã bỏ) · ฆ kh · ง ng · ช ch\' · ซ x · ฌ ch\' · ญ y · ฑ th · ฒ th · ณ n · ท th · ธ th · น n · พ ph\' · ฟ f · ภ ph\' · ม m · ย y · ร r · ล l · ว w · ฬ l · ฮ h</div>Hay gặp nhất: <span class="th">ค ควาย</span> (trâu), <span class="th">ง งู</span> (rắn), <span class="th">ช ช้าง</span> (voi), <span class="th">ท ทหาร</span> (lính), <span class="th">น หนู</span> (chuột), <span class="th">พ พาน</span> (khay), <span class="th">ม ม้า</span> (ngựa), <span class="th">ร เรือ</span> (thuyền), <span class="th">ล ลิง</span> (khỉ), <span class="th">ว แหวน</span> (nhẫn). Cách nhớ: chữ nào không thuộc 9 chữ nhóm trung và 10 chữ nhóm cao thì là nhóm thấp.'],
      ['Luật thanh lớp thấp', '<table><tr><th>Trường hợp</th><th>Thanh</th><th>Ví dụ</th></tr><tr><td>Sống, không dấu</td><td>Ngang</td><td><span class="th">คน</span> khôn — người</td></tr><tr><td>Chết, nguyên âm ngắn</td><td>Sắc</td><td><span class="th">รัก</span> rắk — yêu</td></tr><tr><td>Chết, nguyên âm dài</td><td>Cao ^</td><td><span class="th">มาก</span> maak^ — nhiều</td></tr><tr><td>Dấu ่ (nâng dấu)</td><td>Cao ^</td><td><span class="th">พ่อ</span> ph\'oo^ — bố</td></tr><tr><td>Dấu ้ (nâng dấu)</td><td>Sắc</td><td><span class="th">น้ำ</span> náam — nước</td></tr></table>Chú ý: trên nhóm thấp, dấu được "nâng" một bậc: ่ đọc thanh cao ^, ้ đọc thanh sắc.'],
      ['ห dẫn đầu và อ dẫn đầu', 'Các âm ng, n, m, y, r, l, w chỉ có chữ lớp thấp. Muốn chúng mang thanh hỏi, huyền hay nặng, người Thái đặt chữ ห câm phía trước; khi đó âm tiết theo luật nhóm cao: <span class="th">หมา</span> mảa (chó), <span class="th">หนู</span> nủu (chuột), <span class="th">หมู</span> mủu (lợn), <span class="th">หวาน</span> wảan (ngọt), <span class="th">หญิง</span> yỉng (nữ), <span class="th">หนึ่ง</span> nừng (một). Riêng 4 từ dùng อ câm trước ย, theo luật nhóm trung: <span class="th">อย่า อยู่ อย่าง อยาก</span>.']
    ],
    vocab: [['คน','khôn','người'],['งาน','ngaan','công việc'],['รัก','rắk','yêu'],['มาก','maak^','nhiều, rất'],['ลูก','luuk^','con'],['พูด','ph\'uut^','nói'],['พ่อ','ph\'oo^','bố'],['แม่','mee^','mẹ'],['น้ำ','náam','nước'],['ร้อน','róon','nóng'],['ช้าง','ch\'áang','con voi'],['หมู','mủu','con lợn'],['หวาน','wảan','ngọt'],['อยู่','yùu','ở'],['อยาก','yạak','muốn']],
    ex: [
      {t:'tone', w:'คน', a:0, e:'Nhóm thấp, sống, không dấu → ngang.'},
      {t:'tone', w:'รัก', a:3, e:'Nhóm thấp, chết, nguyên âm ngắn → sắc.'},
      {t:'tone', w:'มาก', a:2, e:'Nhóm thấp, chết, nguyên âm dài → cao ^.'},
      {t:'tone', w:'พ่อ', a:2, e:'Nhóm thấp + ่ → cao ^.'},
      {t:'tone', w:'น้ำ', a:3, e:'Nhóm thấp + ้ → sắc.'},
      {t:'tone', w:'หมู', a:4, e:'ห dẫn → theo nhóm cao, sống → hỏi.'},
      {t:'tone', w:'อยู่', a:1, e:'อ dẫn → theo nhóm trung, dấu ่ → huyền.'},
      {t:'tone', w:'ช้าง', a:3, e:'Nhóm thấp + ้ → sắc.'},
      {t:'mc', q:'Chữ ห câm trong <span class="th">หมา</span> có tác dụng gì?', o:['Biến âm tiết theo luật nhóm cao','Thêm âm h vào đầu','Kéo dài nguyên âm','Làm âm tiết chết'], a:0, e:'ห không đọc, chỉ đổi nhóm để có thanh hỏi.'},
      {t:'mc', q:'Cặp nào cùng âm nhưng khác lớp?', o:['<span class="th">ค / ข</span>','<span class="th">ก / ค</span>','<span class="th">ด / ต</span>','<span class="th">บ / ป</span>'], a:0, e:'ค (thấp) và ข (cao) đều là kh.'}
    ]},
  { title: 'Bảng luật thanh tổng hợp',
    intro: 'Mọi từ tiếng Thái đều đọc được bằng 4 câu hỏi: nhóm phụ âm đầu? sống hay chết? nguyên âm dài hay ngắn? có dấu thanh không?',
    sec: [
      ['Một bảng để thuộc', '<table><tr><th></th><th>Sống</th><th>Chết ngắn</th><th>Chết dài</th><th>่</th><th>้</th><th>๊</th><th>๋</th></tr><tr><th>Trung</th><td>Ngang</td><td>Nặng</td><td>Nặng</td><td>Huyền</td><td>Cao ^</td><td>Sắc</td><td>Hỏi</td></tr><tr><th>Cao</th><td>Hỏi</td><td>Nặng</td><td>Nặng</td><td>Huyền</td><td>Cao ^</td><td>–</td><td>–</td></tr><tr><th>Thấp</th><td>Ngang</td><td>Sắc</td><td>Cao ^</td><td>Cao ^</td><td>Sắc</td><td>–</td><td>–</td></tr></table>Dấu ่ cho thanh huyền, trừ nhóm thấp (cao ^). Dấu ้ cho thanh cao ^, trừ nhóm thấp (sắc).'],
      ['Ví dụ phân tích', '<span class="th">เพื่อน</span> (bạn): พ nhóm thấp + ่ → cao ^: ph\'ưaan^.<br><span class="th">สวย</span> (đẹp): ส nhóm cao, âm cuối -i sống → hỏi: xủaai.<br><span class="th">ถูก</span> (rẻ, đúng): ถ nhóm cao, -k chết → nặng: thụuk.<br><span class="th">คิด</span> (nghĩ): ค nhóm thấp, chết, i ngắn → sắc: khít.<br><span class="th">ชอบ</span> (thích): ช nhóm thấp, chết, oo dài → cao ^: ch\'oop^.']
    ],
    vocab: [['เพื่อน','ph\'ưaan^','bạn'],['สวย','xủaai','đẹp'],['ถูก','thụuk','rẻ; đúng'],['คิด','khít','nghĩ'],['ชอบ','ch\'oop^','thích'],['ร้าน','ráan','cửa hàng'],['ปลา','plaa','cá'],['หนังสือ','nẳng-xửư','sách'],['เรียน','riaan','học'],['ไทย','thay','Thái']],
    ex: [
      {t:'tone', w:'เพื่อน', a:2, e:'Nhóm thấp + ่ → cao ^.'},
      {t:'tone', w:'สวย', a:4, e:'Nhóm cao, sống → hỏi.'},
      {t:'tone', w:'ถูก', a:1, e:'Nhóm cao, chết → nặng.'},
      {t:'tone', w:'คิด', a:3, e:'Nhóm thấp, chết ngắn → sắc.'},
      {t:'tone', w:'ชอบ', a:2, e:'Nhóm thấp, chết dài → cao ^.'},
      {t:'tone', w:'ร้าน', a:3, e:'Nhóm thấp + ้ → sắc.'},
      {t:'tone', w:'ปลา', a:0, e:'Nhóm trung, sống → ngang.'},
      {t:'tone', w:'เก่ง', a:1, e:'Nhóm trung + ่ → huyền.'},
      {t:'tone', w:'หนัง', a:4, e:'ห dẫn, âm cuối -ng sống → hỏi.'},
      {t:'mc', q:'Dấu ้ trên chữ nhóm thấp cho thanh gì?', o:['Sắc','Cao ^','Huyền','Hỏi'], a:0, e:'Ví dụ น้ำ náam, ร้อน róon.'}
    ]}
  ],
  ws: [
    {h:'Luyện viết 44 phụ âm (kể cả ฃ ฅ đã bỏ)', i:'Viết mỗi chữ vào các ô trống, bắt đầu từ vòng tròn nhỏ (đầu chữ).', grid:'กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ'},
    {h:'Phân lớp phụ âm', i:'Viết T (trung), C (cao) hoặc Th (thấp).',
     items:[['ก','T'],['ข','C'],['ค','Th'],['จ','T'],['ช','Th'],['ฉ','C'],['ด','T'],['ท','Th'],['ถ','C'],['บ','T'],['ป','T'],['พ','Th'],['ผ','C'],['ฝ','C'],['ฟ','Th'],['ม','Th'],['ส','C'],['ห','C'],['อ','T'],['ร','Th']]},
    {h:'Sống hay chết', i:'Viết S (sống) hoặc C (chết).',
     items:[['<span class="th">มา</span>','S'],['<span class="th">นก</span>','C'],['<span class="th">กิน</span>','S'],['<span class="th">จบ</span>','C'],['<span class="th">ดู</span>','S'],['<span class="th">ปิด</span>','C'],['<span class="th">สาม</span>','S'],['<span class="th">ผัก</span>','C'],['<span class="th">ไป</span>','S'],['<span class="th">ทุก</span>','C'],['<span class="th">ลม</span>','S'],['<span class="th">มาก</span>','C']]},
    {h:'Suy ra thanh điệu', i:'Viết thanh của mỗi từ và giải thích ngắn (nhóm + sống/chết + dấu).',
     items:[['<span class="th">ดี</span>','Ngang (trung, sống)'],['<span class="th">ไข่</span>','Huyền (cao + ่)'],['<span class="th">ม้า</span>','Sắc (thấp + ้)'],['<span class="th">หมา</span>','Hỏi (ห dẫn, sống)'],['<span class="th">นก</span>','Sắc (thấp, chết ngắn)'],['<span class="th">ลูก</span>','Cao ^ (thấp, chết dài)'],['<span class="th">ป่า</span>','Huyền (trung + ่)'],['<span class="th">ข้าว</span>','Cao ^ (cao + ้)'],['<span class="th">สอง</span>','Hỏi (cao, sống)'],['<span class="th">ที่</span>','Cao ^ (thấp + ่)'],['<span class="th">กับ</span>','Nặng (trung, chết)'],['<span class="th">รถ</span>','Sắc (thấp, chết ngắn)'],['<span class="th">ก๋วย</span>','Hỏi (trung + ๋)'],['<span class="th">ใหม่</span>','Huyền (ห dẫn + ่)'],['<span class="th">ชื่อ</span>','Cao ^ (thấp + ่)']]}
  ]},

/* ============================ CHẶNG 3 ============================ */
{ n: '๓', title: 'Giao tiếp sinh tồn (A1)', when: 'Tháng 2–4',
  lessons: [
  { title: 'Chào hỏi và giới thiệu',
    intro: 'Hai từ quan trọng nhất: <span class="th">ครับ</span> (khrắp) cho nam, <span class="th">ค่ะ</span> (kha^) cho nữ, đặt cuối câu để lịch sự. Nữ hỏi thì dùng <span class="th">คะ</span> (khá).',
    sec: [
      ['Hội thoại', '<div class="dlg"><p><b>Nam:</b> <span class="th">สวัสดีครับ ผมชื่อนาม คุณชื่ออะไรครับ</span><br><i>xạ-wặt-đii khrắp, ph\'ổm ch\'ưư Naam. khun ch\'ưư ạ-ray khrắp</i><br>Xin chào, tôi tên Nam. Bạn tên gì?</p><p><b>Mali:</b> <span class="th">สวัสดีค่ะ ฉันชื่อมะลิ ยินดีที่ได้รู้จักค่ะ</span><br><i>xạ-wặt-đii kha^, ch\'ẳn ch\'ưư Má-lí. yin-đii thii^ đay^ rúu-chặk kha^</i><br>Chào bạn, tôi tên Mali. Rất vui được làm quen.</p><p><b>Nam:</b> <span class="th">คุณเป็นคนไทยใช่ไหมครับ</span><br><i>khun pên khôn thay ch\'ay^ mảy khrắp</i><br>Bạn là người Thái phải không?</p><p><b>Mali:</b> <span class="th">ใช่ค่ะ แล้วคุณล่ะคะ</span><br><i>ch\'ay^ kha^. léew khun la^ khá</i><br>Đúng vậy. Còn bạn thì sao?</p><p><b>Nam:</b> <span class="th">ผมเป็นคนเวียดนามครับ</span><br><i>ph\'ổm pên khôn wiaat^-naam khrắp</i><br>Tôi là người Việt Nam.</p><p><b>Mali:</b> <span class="th">พูดภาษาไทยเก่งนะคะ</span><br><i>ph\'uut^ ph\'aa-xảa thay kềng ná khá</i><br>Bạn nói tiếng Thái giỏi nhé.</p><p><b>Nam:</b> <span class="th">ขอบคุณครับ ยังพูดไม่ค่อยเก่งครับ</span><br><i>khọop-khun khrắp, yăng ph\'uut^ may^ khooi^ kềng khrắp</i><br>Cảm ơn, tôi vẫn nói chưa giỏi lắm.</p></div>'],
      ['Xưng hô', '<span class="th">ผม</span> ph\'ổm (tôi, nam) · <span class="th">ฉัน</span> ch\'ẳn (tôi, nữ, thân mật) · <span class="th">ดิฉัน</span> đị-ch\'ẳn (tôi, nữ, trang trọng) · <span class="th">คุณ</span> khun (bạn, anh, chị) · <span class="th">พี่</span> ph\'ii^ (anh chị, người lớn tuổi hơn) · <span class="th">น้อง</span> nóong (em). Giống tiếng Việt, người Thái hay xưng bằng tên hoặc quan hệ: "<span class="th">พี่</span> đi trước nhé".']
    ],
    vocab: [['สวัสดี','xạ-wặt-đii','xin chào, tạm biệt'],['ขอบคุณ','khọop-khun','cảm ơn'],['ขอโทษ','khỏo-thôôt^','xin lỗi'],['ไม่เป็นไร','may^ pên ray','không sao'],['สบายดีไหม','xạ-baai đii mảy','khỏe không?'],['ชื่อ','ch\'ưư^','tên'],['อะไร','ạ-ray','gì'],['ใช่','ch\'ay^','đúng, phải'],['ไม่ใช่','may^ ch\'ay^','không phải'],['เป็น','pên','là'],['ภาษา','ph\'aa-xảa','ngôn ngữ'],['ยินดีที่ได้รู้จัก','yin-đii thii^ đay^ rúu-chặk','rất vui được làm quen']],
    ex: [
      {t:'mc', q:'Một bạn nữ kết thúc câu trần thuật lịch sự bằng từ nào?', o:['<span class="th">ค่ะ</span>','<span class="th">คะ</span>','<span class="th">ครับ</span>','<span class="th">นะ</span>'], a:0, e:'ค่ะ khâ cho câu trần thuật; คะ khá cho câu hỏi.'},
      {t:'mc', q:'Ai đó xin lỗi bạn. Bạn đáp:', o:['<span class="th">ไม่เป็นไร</span>','<span class="th">ขอบคุณ</span>','<span class="th">ขอโทษ</span>','<span class="th">สวัสดี</span>'], a:0, e:'mâi pen rai = không sao đâu.'},
      {t:'mc', q:'<span class="th">ยินดีที่ได้รู้จัก</span> nghĩa là:', o:['Rất vui được làm quen','Hẹn gặp lại','Bạn khỏe không','Tôi không hiểu'], a:0, e:''},
      {t:'order', q:'Tôi tên Nam. (nam nói)', w:['ผม','ชื่อ','นาม','ครับ']},
      {t:'order', q:'Bạn tên gì? (nam hỏi)', w:['คุณ','ชื่อ','อะไร','ครับ']},
      {t:'order', q:'Tôi là người Việt Nam. (nữ nói)', w:['ฉัน','เป็น','คน','เวียดนาม','ค่ะ']},
      {t:'match', p:[['สวัสดี','xin chào'],['ขอบคุณ','cảm ơn'],['ขอโทษ','xin lỗi'],['ใช่','đúng'],['ชื่อ','tên']]}
    ]},
  { title: 'Số đếm và mua sắm',
    intro: 'Số tiếng Thái ghép rất đều, giống tiếng Việt. Chỉ cần nhớ 2 ngoại lệ: <span class="th">เอ็ด</span> (ết) cho số 1 ở cuối và <span class="th">ยี่</span> (yii^) cho số 2 ở hàng chục.',
    sec: [
      ['Số đếm', '<table><tr><th>Số</th><th>Chữ số Thái</th><th>Đọc</th></tr><tr><td>0</td><td class="th">๐</td><td><span class="th">ศูนย์</span> xủun</td></tr><tr><td>1</td><td class="th">๑</td><td><span class="th">หนึ่ง</span> nừng</td></tr><tr><td>2</td><td class="th">๒</td><td><span class="th">สอง</span> xỏong</td></tr><tr><td>3</td><td class="th">๓</td><td><span class="th">สาม</span> xảam</td></tr><tr><td>4</td><td class="th">๔</td><td><span class="th">สี่</span> xìi</td></tr><tr><td>5</td><td class="th">๕</td><td><span class="th">ห้า</span> haa^</td></tr><tr><td>6</td><td class="th">๖</td><td><span class="th">หก</span> hộk</td></tr><tr><td>7</td><td class="th">๗</td><td><span class="th">เจ็ด</span> chệt</td></tr><tr><td>8</td><td class="th">๘</td><td><span class="th">แปด</span> pẹet</td></tr><tr><td>9</td><td class="th">๙</td><td><span class="th">เก้า</span> kau^</td></tr><tr><td>10</td><td class="th">๑๐</td><td><span class="th">สิบ</span> xịp</td></tr></table>11 <span class="th">สิบเอ็ด</span> xịp-ệt · 20 <span class="th">ยี่สิบ</span> yii^-xịp · 21 <span class="th">ยี่สิบเอ็ด</span> · 35 <span class="th">สามสิบห้า</span> · 100 <span class="th">ร้อย</span> róoi · 1.000 <span class="th">พัน</span> ph\'ăn · 10.000 <span class="th">หมื่น</span> mừn · 100.000 <span class="th">แสน</span> xẻen · 1.000.000 <span class="th">ล้าน</span> láan. Tiếng Thái có từ riêng cho 10.000 và 100.000: 50.000 là <span class="th">ห้าหมื่น</span>, không phải "năm mươi nghìn".'],
      ['Mua sắm', '<div class="dlg"><p><span class="th">อันนี้เท่าไหร่ครับ</span> — ăn níi thau^-rày khrắp — Cái này bao nhiêu?</p><p><span class="th">ร้อยห้าสิบบาทค่ะ</span> — róoi haa^-xịp bạat kha^ — 150 baht.</p><p><span class="th">แพงจัง ลดได้ไหมครับ</span> — ph\'eeng chăng, lốt đay^ mảy khrắp — Đắt quá, bớt được không?</p><p><span class="th">ร้อยยี่สิบบาทก็ได้ค่ะ</span> — róoi yii^-xịp bạat ko^ đay^ kha^ — 120 cũng được.</p><p><span class="th">โอเค เอาอันนี้ครับ</span> — ôô-khêê, au ăn níi khrắp — OK, lấy cái này.</p></div>']
    ],
    vocab: [['เท่าไหร่','thau^-rày','bao nhiêu'],['บาท','bạat','baht (tiền Thái)'],['แพง','ph\'eeng','đắt'],['ถูก','thụuk','rẻ'],['ลด','lốt','giảm'],['ได้ไหม','đay^ mảy','được không?'],['เอา','au','lấy'],['อันนี้','ăn níi','cái này'],['ร้อย','róoi','trăm'],['พัน','ph\'ăn','nghìn']],
    ex: [
      {t:'mc', q:'<span class="th">สามสิบเอ็ด</span> là số mấy?', o:['31','13','30','301'], a:0, e:'สามสิบ 30 + เอ็ด 1.'},
      {t:'mc', q:'Số 25 đọc là:', o:['<span class="th">ยี่สิบห้า</span>','<span class="th">สองสิบห้า</span>','<span class="th">ห้าสิบสอง</span>','<span class="th">สองห้า</span>'], a:0, e:'Hàng chục 2 dùng ยี่.'},
      {t:'mc', q:'Chữ số <span class="th">๗</span> là:', o:['7','4','9','1'], a:0, e:''},
      {t:'mc', q:'50.000 baht là:', o:['<span class="th">ห้าหมื่นบาท</span>','<span class="th">ห้าสิบพันบาท</span>','<span class="th">ห้าแสนบาท</span>','<span class="th">ห้าพันบาท</span>'], a:0, e:'หมื่น = 10.000.'},
      {t:'mc', q:'<span class="th">แพงจัง</span> nghĩa là:', o:['Đắt quá','Rẻ quá','Ngon quá','Xa quá'], a:0, e:''},
      {t:'match', p:[['๓','3'],['๕','5'],['๘','8'],['๙','9'],['๒','2']]},
      {t:'order', q:'Cái này bao nhiêu? (nam hỏi)', w:['อันนี้','เท่าไหร่','ครับ']},
      {t:'order', q:'Bớt được không? (nữ hỏi)', w:['ลด','ได้','ไหม','คะ']}
    ]},
  { title: 'Ăn uống và hỏi đường',
    intro: 'Mẫu câu <span class="th">ขอ</span> (khỏo) + thứ bạn muốn + <span class="th">หน่อย</span> (nòoi) là cách gọi món lịch sự và dễ nhất.',
    sec: [
      ['Gọi món', '<span class="th">ขอเมนูหน่อยครับ</span> — khỏo mêê-nuu nòoi khrắp — Cho xin thực đơn.<br><span class="th">ขอข้าวผัดหนึ่งจานค่ะ</span> — khỏo khaaw^-ph\'ặt nừng chaan kha^ — Cho một đĩa cơm chiên.<br><span class="th">ไม่เผ็ด</span> may^ ph\'ệt — không cay · <span class="th">เผ็ดนิดหน่อย</span> ph\'ệt nít-nòoi — cay một chút.<br><span class="th">อร่อยมาก</span> ạ-ròoi maak^ — ngon lắm.<br><span class="th">เช็คบิลด้วยครับ</span> — ch\'ếk-bin đuaai^ khrắp — Tính tiền giúp.'],
      ['Hỏi đường', '<span class="th">ห้องน้ำอยู่ที่ไหนคะ</span> — hoong^-náam yùu thii^-nảy khá — Nhà vệ sinh ở đâu?<br><span class="th">ตรงไป</span> trông pay — đi thẳng · <span class="th">เลี้ยวซ้าย</span> líaaw xáai — rẽ trái · <span class="th">เลี้ยวขวา</span> líaaw khwảa — rẽ phải · <span class="th">อยู่ข้างๆ</span> yùu khaang^-khaang^ — ở ngay bên cạnh · <span class="th">ใกล้ไหม</span> klay^ mảy — có gần không?<br>Dấu <span class="th">ๆ</span> nghĩa là lặp lại từ trước nó.']
    ],
    vocab: [['ขอ','khỏo','xin, cho tôi'],['หน่อย','nòoi','chút (làm câu mềm)'],['ข้าวผัด','khaaw^-ph\'ặt','cơm chiên'],['จาน','chaan','đĩa'],['เผ็ด','ph\'ệt','cay'],['อร่อย','ạ-ròoi','ngon'],['กิน','kin','ăn'],['ห้องน้ำ','hoong^-náam','nhà vệ sinh'],['ที่ไหน','thii^-nảy','ở đâu'],['ซ้าย','xáai','trái'],['ขวา','khwảa','phải'],['ตรงไป','trông pay','đi thẳng']],
    ex: [
      {t:'mc', q:'Bạn không ăn được cay. Bạn nói:', o:['<span class="th">ไม่เผ็ด</span>','<span class="th">เผ็ดมาก</span>','<span class="th">อร่อย</span>','<span class="th">ไม่หวาน</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">เลี้ยวขวา</span> nghĩa là:', o:['Rẽ phải','Rẽ trái','Đi thẳng','Quay lại'], a:0, e:''},
      {t:'mc', q:'Muốn tính tiền, bạn nói:', o:['<span class="th">เช็คบิลด้วย</span>','<span class="th">ขอเมนู</span>','<span class="th">อร่อยมาก</span>','<span class="th">ตรงไป</span>'], a:0, e:''},
      {t:'order', q:'Cho tôi một đĩa cơm chiên. (nam)', w:['ขอ','ข้าวผัด','หนึ่ง','จาน','ครับ']},
      {t:'order', q:'Nhà vệ sinh ở đâu? (nữ)', w:['ห้องน้ำ','อยู่','ที่ไหน','คะ']},
      {t:'match', p:[['ซ้าย','trái'],['ขวา','phải'],['ตรงไป','đi thẳng'],['อร่อย','ngon'],['เผ็ด','cay']]}
    ]},
  // Sáu bài theo chủ đề giáo trình "Tiếng Thái cơ sở 1" (bài 2–7); nội dung tự soạn.
  {"title":"Học ở đâu: trường lớp và môn học","intro":"Bài này luyện ba kiểu câu hỏi hay gặp nhất khi làm quen: hỏi nơi chốn với <span class=\"th\">ที่ไหน</span>, hỏi có/không với <span class=\"th\">ไหม</span> và <span class=\"th\">ใช่ไหม</span>, hỏi \"gì\" với <span class=\"th\">อะไร</span>. Từ để hỏi trong tiếng Thái luôn đứng cuối câu, giống tiếng Việt.","sec":[["Hội thoại","<div class=\"dlg\"><p><b>Somchai:</b> <span class=\"th\">คุณเรียนที่ไหนครับ</span><br><i>khun rian thii^ nảy khrắp</i><br>Bạn học ở đâu?</p><p><b>Lan:</b> <span class=\"th\">ฉันเรียนที่มหาวิทยาลัยภาษาต่างประเทศค่ะ</span><br><i>ch'ẳn rian thii^ má-hảa-wít-thá-yaa-lay ph'aa-xảa tàang-prạ-thêêt^ kha^</i><br>Tôi học ở trường Đại học Ngoại ngữ.</p><p><b>Somchai:</b> <span class=\"th\">เรียนวิชาเอกอะไรครับ</span><br><i>rian wí-ch'aa ệêk ạ-ray khrắp</i><br>Bạn học chuyên ngành gì?</p><p><b>Lan:</b> <span class=\"th\">วิชาเอกภาษาอังกฤษ วิชาโทภาษาไทยค่ะ</span><br><i>wí-ch'aa ệêk ph'aa-xảa ăng-krịt, wí-ch'aa thôô ph'aa-xảa thay kha^</i><br>Ngành chính tiếng Anh, ngành phụ tiếng Thái.</p><p><b>Somchai:</b> <span class=\"th\">ภาษาไทยยากไหมครับ</span><br><i>ph'aa-xảa thay yaak^ mảy khrắp</i><br>Tiếng Thái có khó không?</p><p><b>Lan:</b> <span class=\"th\">ไม่ยากค่ะ แต่เขียนยากนิดหน่อย</span><br><i>may^ yaak^ kha^, tèe khỉan yaak^ nít-nòoi</i><br>Không khó, nhưng viết thì hơi khó một chút.</p><p><b>Somchai:</b> <span class=\"th\">คุณเรียนชั้นปีที่เท่าไรครับ</span><br><i>khun rian ch'án pii thii^ thau^-ray khrắp</i><br>Bạn học năm thứ mấy?</p><p><b>Lan:</b> <span class=\"th\">ปีที่สองค่ะ คุณเป็นนักศึกษาใช่ไหมคะ</span><br><i>pii thii^ xỏong kha^. khun pên nák-xựk-xảa ch'ay^ mảy khá</i><br>Năm thứ hai. Bạn là sinh viên phải không?</p><p><b>Somchai:</b> <span class=\"th\">ไม่ใช่ครับ ผมเป็นครู สอนภาษาไทยที่โรงเรียน</span><br><i>may^ ch'ay^ khrắp. ph'ổm pên khruu, xỏon ph'aa-xảa thay thii^ rôông-rian</i><br>Không phải. Tôi là giáo viên, dạy tiếng Thái ở trường phổ thông.</p></div>"],["Mẫu câu","<table><tr><th>Mẫu câu</th><th>Nghĩa</th></tr><tr><td><span class=\"th\">คุณเรียนที่ไหน</span><br><i>khun rian thii^ nảy</i></td><td>Bạn học ở đâu? → <span class=\"th\">ฉันเรียนที่…</span> Tôi học ở…</td></tr><tr><td><span class=\"th\">ภาษาไทยยากไหม</span><br><i>ph'aa-xảa thay yaak^ mảy</i></td><td>Tiếng Thái khó không? → <span class=\"th\">ยาก</span> / <span class=\"th\">ไม่ยาก</span>. Không có từ \"có\": trả lời bằng chính tính từ hoặc động từ trong câu hỏi.</td></tr><tr><td><span class=\"th\">คุณเป็นนักศึกษาใช่ไหม</span><br><i>khun pên nák-xựk-xảa ch'ay^ mảy</i></td><td>Bạn là sinh viên phải không? → <span class=\"th\">ใช่</span> phải / <span class=\"th\">ไม่ใช่</span> không phải.</td></tr><tr><td><span class=\"th\">คุณเรียนวิชาเอกอะไร</span><br><i>khun rian wí-ch'aa ệêk ạ-ray</i></td><td>Bạn học chuyên ngành gì?</td></tr><tr><td><span class=\"th\">คุณเรียนชั้นปีที่เท่าไร</span><br><i>khun rian ch'án pii thii^ thau^-ray</i></td><td>Bạn học năm thứ mấy? → <span class=\"th\">ปีที่หนึ่ง</span> năm thứ nhất.</td></tr></table>Khác nhau giữa <span class=\"th\">ไหม</span> và <span class=\"th\">ใช่ไหม</span>: <span class=\"th\">ไหม</span> hỏi thật sự chưa biết (\"có… không?\"), <span class=\"th\">ใช่ไหม</span> hỏi để xác nhận điều mình đã đoán (\"…phải không?\")."]],"vocab":[["ห้องเรียน","hoong^-rian","phòng học"],["โรงเรียน","rôông-rian","trường (phổ thông)"],["มหาวิทยาลัย","má-hảa-wít-thá-yaa-lay","trường đại học"],["ครู / อาจารย์","khruu / aa-chaan","thầy cô giáo / giảng viên"],["นักเรียน","nák-rian","học sinh"],["นักศึกษา","nák-xựk-xảa","sinh viên"],["สอน","xỏon","dạy"],["วิชาเอก","wí-ch'aa ệêk","ngành chính"],["วิชาโท","wí-ch'aa thôô","ngành phụ"],["ยาก","yaak^","khó"],["ง่าย","ngaai^","dễ"],["เข้าใจ","khau^-chay","hiểu"],["อ่าน","àan","đọc"],["เขียน","khỉan","viết"],["ภาษาต่างประเทศ","ph'aa-xảa tàang-prạ-thêêt^","ngoại ngữ"]],"ex":[{"t":"mc","q":"Người kia hỏi <span class=\"th\">ภาษาไทยยากไหม</span> và bạn thấy không khó. Trả lời:","o":["<span class=\"th\">ไม่ยาก</span>","<span class=\"th\">ไม่ใช่</span>","<span class=\"th\">ยากไหม</span>","<span class=\"th\">ใช่</span>"],"a":0,"e":"Câu hỏi với ไหม được trả lời bằng chính tính từ: ยาก hoặc ไม่ยาก."},{"t":"mc","q":"Bạn đúng là sinh viên. Trả lời câu <span class=\"th\">คุณเป็นนักศึกษาใช่ไหม</span>:","o":["<span class=\"th\">ใช่</span>","<span class=\"th\">ยาก</span>","<span class=\"th\">เป็นไหม</span>","<span class=\"th\">ไม่ใช่</span>"],"a":0,"e":"ใช่ไหม → ใช่ (phải) hoặc ไม่ใช่ (không phải)."},{"t":"mc","q":"Từ để hỏi \"ở đâu\" là:","o":["<span class=\"th\">ที่ไหน</span>","<span class=\"th\">อะไร</span>","<span class=\"th\">ไหม</span>","<span class=\"th\">เท่าไร</span>"],"a":0,"e":""},{"t":"mc","q":"<span class=\"th\">วิชาโท</span> nghĩa là:","o":["ngành phụ","ngành chính","phòng học","giảng viên"],"a":0,"e":""},{"t":"order","q":"Bạn học ở đâu? (nữ hỏi)","w":["คุณ","เรียน","ที่ไหน","คะ"]},{"t":"order","q":"Tiếng Thái khó không? (nam hỏi)","w":["ภาษาไทย","ยาก","ไหม","ครับ"]},{"t":"order","q":"Tôi học năm thứ hai. (nữ nói)","w":["ฉัน","เรียน","ชั้นปีที่","สอง","ค่ะ"]},{"t":"match","p":[["ครู","thầy cô giáo"],["นักศึกษา","sinh viên"],["ห้องเรียน","phòng học"],["สอน","dạy"],["ง่าย","dễ"]]}]},
  {"title":"Nói được mấy thứ tiếng: tuổi, năm sinh, số điện thoại","intro":"Hai từ hỏi về số: <span class=\"th\">กี่</span> (mấy) đứng trước đơn vị đếm, <span class=\"th\">เท่าไร</span> (bao nhiêu) đứng cuối câu. Thêm cách nói tuổi, năm Phật lịch và số điện thoại.","sec":[["Hội thoại","<div class=\"dlg\"><p><b>Thầy giáo:</b> <span class=\"th\">หนูเรียนภาษาไทยกี่ปีแล้วครับ</span><br><i>nủu rian ph'aa-xảa thay kìi pii léew khrắp</i><br>Em học tiếng Thái mấy năm rồi?</p><p><b>Sinh viên:</b> <span class=\"th\">หนูเรียนได้หนึ่งปีแล้วค่ะ</span><br><i>nủu rian đay^ nừng pii léew kha^</i><br>Em học được một năm rồi ạ.</p><p><b>Thầy giáo:</b> <span class=\"th\">หนูพูดได้กี่ภาษาครับ</span><br><i>nủu ph'uut^ đay^ kìi ph'aa-xảa khrắp</i><br>Em nói được mấy thứ tiếng?</p><p><b>Sinh viên:</b> <span class=\"th\">สามภาษาค่ะ ภาษาเวียดนาม ภาษาอังกฤษ และภาษาไทย</span><br><i>xảam ph'aa-xảa kha^: ph'aa-xảa wiaat^-naam, ph'aa-xảa ăng-krịt lé ph'aa-xảa thay</i><br>Ba thứ tiếng ạ: tiếng Việt, tiếng Anh và tiếng Thái.</p><p><b>Thầy giáo:</b> <span class=\"th\">ขอโทษครับ หนูอายุเท่าไรครับ</span><br><i>khỏo-thôôt^ khrắp, nủu aa-yú thau^-ray khrắp</i><br>Xin lỗi, em bao nhiêu tuổi?</p><p><b>Sinh viên:</b> <span class=\"th\">ยี่สิบปีค่ะ หนูเกิดปี พ.ศ. ๒๕๔๙</span><br><i>yii^-xịp pii kha^. nủu kợơt pii ph'oo xỏo xỏong-phan-haa^-rói-xìi-xịp-kau^</i><br>Em 20 tuổi. Em sinh năm 2549 Phật lịch (2006).</p><p><b>Thầy giáo:</b> <span class=\"th\">เบอร์โทรศัพท์ของหนูคืออะไรครับ</span><br><i>bơơ thôô-rá-xặp khỏong nủu khưư ạ-ray khrắp</i><br>Số điện thoại của em là gì?</p><p><b>Sinh viên:</b> <span class=\"th\">ศูนย์-เก้า-หนึ่ง-สาม-สอง-ห้า-แปด-เจ็ด-หก-สี่ค่ะ</span><br><i>xủun kau^ nừng xảam xỏong haa^ pẹet chệt hộk xìi kha^</i><br>0913 258 764 ạ.</p></div>"],["Hỏi số lượng","<table><tr><th>Mẫu câu</th><th>Nghĩa</th></tr><tr><td><span class=\"th\">คุณพูดได้กี่ภาษา</span><br><i>khun ph'uut^ đay^ kìi ph'aa-xảa</i></td><td>Bạn nói được mấy thứ tiếng? <span class=\"th\">กี่</span> + đơn vị (ภาษา, ปี, คน…).</td></tr><tr><td><span class=\"th\">ห้องเรียนมีกี่คน</span><br><i>hoong^-rian mii kìi khôn</i></td><td>Lớp có mấy người?</td></tr><tr><td><span class=\"th\">คุณอายุเท่าไร</span><br><i>khun aa-yú thau^-ray</i></td><td>Bạn bao nhiêu tuổi? <span class=\"th\">เท่าไร</span> đứng cuối câu.</td></tr><tr><td><span class=\"th\">คุณเกิดปีไหน</span><br><i>khun kợơt pii nảy</i></td><td>Bạn sinh năm nào? <span class=\"th\">ไหน</span> = nào.</td></tr><tr><td><span class=\"th\">คุณเป็นคนไทยหรือเปล่า</span><br><i>khun pên khôn thay rửư plàu</i></td><td>Bạn là người Thái hay không? <span class=\"th\">หรือเปล่า</span> gần giống <span class=\"th\">ไหม</span>.</td></tr></table>Động từ + <span class=\"th\">ได้</span> = làm được: <span class=\"th\">พูดได้</span> nói được, <span class=\"th\">อ่านได้</span> đọc được. Kết thúc câu bằng <span class=\"th\">แล้ว</span> (rồi): <span class=\"th\">เรียนได้หนึ่งปีแล้ว</span> học được một năm rồi."],["Tuổi và năm Phật lịch","Tuổi người từ khoảng 10 tuổi trở lên dùng <span class=\"th\">ปี</span>: <span class=\"th\">ยี่สิบปี</span>. Trẻ nhỏ dưới 10 tuổi dùng <span class=\"th\">ขวบ</span>: <span class=\"th\">ห้าขวบ</span> năm tuổi. Hỏi tuổi người lớn hơn mình nên mở đầu bằng <span class=\"th\">ขอโทษ</span> cho lịch sự.<br>Thái Lan dùng lịch Phật giáo <span class=\"th\">พ.ศ.</span>, lớn hơn năm dương lịch <span class=\"th\">ค.ศ.</span> 543 năm: 2026 + 543 = 2569. Số điện thoại đọc từng chữ số một, số 0 là <span class=\"th\">ศูนย์</span>."]],"vocab":[["กี่","kìi","mấy"],["เท่าไร","thau^-ray","bao nhiêu"],["ได้","đay^","được"],["แล้ว","léew","rồi"],["อายุ","aa-yú","tuổi"],["ปี","pii","năm; tuổi"],["ขวบ","khụap","tuổi (trẻ dưới 10 tuổi)"],["เกิด","kợơt","sinh ra"],["เดือน","đưan","tháng"],["เบอร์โทรศัพท์","bơơ thôô-rá-xặp","số điện thoại"],["หรือเปล่า","rửư plàu","…hay không?"],["ภาษาจีน","ph'aa-xảa chiin","tiếng Trung"],["ประมาณ","prạ-maan","khoảng"]],"ex":[{"t":"mc","q":"Hỏi \"Bạn nói được mấy thứ tiếng?\":","o":["<span class=\"th\">คุณพูดได้กี่ภาษา</span>","<span class=\"th\">คุณพูดภาษาอะไร</span>","<span class=\"th\">คุณอายุเท่าไร</span>","<span class=\"th\">คุณเรียนที่ไหน</span>"],"a":0,"e":""},{"t":"mc","q":"Nói \"bé năm tuổi\":","o":["<span class=\"th\">ห้าขวบ</span>","<span class=\"th\">ห้าคน</span>","<span class=\"th\">ห้าภาษา</span>","<span class=\"th\">ห้าเดือน</span>"],"a":0,"e":"Trẻ dưới 10 tuổi dùng ขวบ."},{"t":"mc","q":"Năm 2026 dương lịch là năm Phật lịch:","o":["2569","2483","2526","2570"],"a":0,"e":"2026 + 543 = 2569."},{"t":"mc","q":"<span class=\"th\">กี่</span> đứng ở đâu trong câu?","o":["Trước đơn vị đếm: กี่ปี, กี่คน","Cuối câu, sau ครับ/ค่ะ","Đầu câu","Sau เท่าไร"],"a":0,"e":""},{"t":"order","q":"Bạn bao nhiêu tuổi? (nam hỏi)","w":["คุณ","อายุ","เท่าไร","ครับ"]},{"t":"order","q":"Tôi học tiếng Thái được hai năm rồi. (nữ nói)","w":["ฉัน","เรียน","ภาษาไทย","ได้","สอง","ปี","แล้ว","ค่ะ"]},{"t":"order","q":"Lớp học có mấy người? (nam hỏi)","w":["ห้องเรียน","มี","กี่","คน","ครับ"]},{"t":"match","p":[["กี่","mấy"],["อายุ","tuổi"],["เกิด","sinh ra"],["เดือน","tháng"],["ขวบ","tuổi (trẻ em)"]]}]},
  {"title":"Mấy giờ rồi: cách nói giờ của người Thái","intro":"Người Thái chia ngày thành nhiều buổi, mỗi buổi có cách gọi giờ riêng: <span class=\"th\">ตี</span> lúc nửa đêm về sáng, <span class=\"th\">โมงเช้า</span> buổi sáng, <span class=\"th\">บ่าย</span> buổi chiều, <span class=\"th\">โมงเย็น</span> chiều tối và <span class=\"th\">ทุ่ม</span> buổi tối. Văn bản hành chính dùng giờ 24 với <span class=\"th\">นาฬิกา</span>, nhưng nói chuyện thì dùng cách dưới đây.","sec":[["Bảng giờ","<table><tr><th>Giờ</th><th>Tiếng Thái</th><th>Đọc</th></tr><tr><td>1:00 – 5:00</td><td><span class=\"th\">ตีหนึ่ง … ตีห้า</span></td><td>tii nừng … tii haa^</td></tr><tr><td>6:00</td><td><span class=\"th\">หกโมงเช้า</span></td><td>hộk môông ch'áu</td></tr><tr><td>7:00 – 11:00</td><td><span class=\"th\">เจ็ดโมง(เช้า) … สิบเอ็ดโมง</span></td><td>chệt môông (ch'áu) … xịp-ệt môông</td></tr><tr><td>12:00</td><td><span class=\"th\">เที่ยง / เที่ยงตรง</span></td><td>thiang^ / thiang^ trông</td></tr><tr><td>13:00</td><td><span class=\"th\">บ่ายโมง</span></td><td>bàai môông</td></tr><tr><td>14:00 – 15:00</td><td><span class=\"th\">บ่ายสองโมง, บ่ายสามโมง</span></td><td>bàai xỏong môông, bàai xảam môông</td></tr><tr><td>16:00 – 18:00</td><td><span class=\"th\">สี่โมงเย็น … หกโมงเย็น</span></td><td>xìi môông yên … hộk môông yên</td></tr><tr><td>19:00 – 23:00</td><td><span class=\"th\">หนึ่งทุ่ม … ห้าทุ่ม</span></td><td>nừng thum^ … haa^ thum^</td></tr><tr><td>24:00</td><td><span class=\"th\">เที่ยงคืน</span></td><td>thiang^ khưưn</td></tr><tr><td>7:30</td><td><span class=\"th\">เจ็ดโมงครึ่ง</span></td><td>chệt môông khrưng^</td></tr><tr><td>13:15</td><td><span class=\"th\">บ่ายโมงสิบห้านาที</span></td><td>bàai môông xịp-haa^ naa-thii</td></tr></table>Mẹo nhớ <span class=\"th\">ทุ่ม</span>: 19 giờ là \"tiếng trống thứ nhất\" của buổi tối, nên 20:00 = <span class=\"th\">สองทุ่ม</span>, 21:00 = <span class=\"th\">สามทุ่ม</span>. <span class=\"th\">ครึ่ง</span> = rưỡi, <span class=\"th\">นาที</span> = phút."],["Hội thoại","<div class=\"dlg\"><p><b>Nam:</b> <span class=\"th\">ขอโทษครับ ตอนนี้กี่โมงแล้วครับ</span><br><i>khỏo-thôôt^ khrắp, toon níi kìi môông léew khrắp</i><br>Xin lỗi, bây giờ mấy giờ rồi?</p><p><b>Mai:</b> <span class=\"th\">สิบโมงครึ่งค่ะ</span><br><i>xịp môông khrưng^ kha^</i><br>Mười giờ rưỡi.</p><p><b>Nam:</b> <span class=\"th\">บ่ายนี้คุณมีเรียนไหมครับ</span><br><i>bàai níi khun mii rian mảy khrắp</i><br>Chiều nay bạn có giờ học không?</p><p><b>Mai:</b> <span class=\"th\">มีค่ะ เรียนตั้งแต่บ่ายโมงถึงสี่โมงเย็น</span><br><i>mii kha^. rian tăng^-tèe bàai môông thửng xìi môông yên</i><br>Có. Học từ 1 giờ đến 4 giờ chiều.</p><p><b>Nam:</b> <span class=\"th\">เลิกเรียนแล้วไปกินข้าวด้วยกันไหมครับ</span><br><i>lơơk^ rian léew pay kin khaau^ đuay^ kăn mảy khrắp</i><br>Tan học rồi đi ăn cơm cùng nhau không?</p><p><b>Mai:</b> <span class=\"th\">ได้ค่ะ เจอกันหกโมงเย็นนะคะ</span><br><i>đay^ kha^. chơơ kăn hộk môông yên ná khá</i><br>Được. Gặp nhau lúc 6 giờ chiều nhé.</p></div>"],["Mẫu câu","<table><tr><th>Mẫu câu</th><th>Nghĩa</th></tr><tr><td><span class=\"th\">ตอนนี้กี่โมงแล้ว</span><br><i>toon níi kìi môông léew</i></td><td>Bây giờ mấy giờ rồi?</td></tr><tr><td><span class=\"th\">คุณเรียนตอนกี่โมง</span><br><i>khun rian toon kìi môông</i></td><td>Bạn học lúc mấy giờ?</td></tr><tr><td><span class=\"th\">คุณทำงานวันละกี่ชั่วโมง</span><br><i>khun tham ngaan wan lá kìi ch'ua^-môông</i></td><td>Mỗi ngày bạn làm việc mấy tiếng? <span class=\"th\">วันละ</span> = mỗi ngày.</td></tr><tr><td><span class=\"th\">คุณเลิกเรียนตอนไหน</span><br><i>khun lơơk^ rian toon nảy</i></td><td>Bạn tan học lúc nào?</td></tr><tr><td><span class=\"th\">ตั้งแต่…ถึง…</span><br><i>tăng^-tèe … thửng …</i></td><td>từ … đến …</td></tr></table>"]],"vocab":[["เวลา","wêê-laa","thời gian"],["นาฬิกา","naa-lí-kaa","đồng hồ"],["โมง","môông","giờ"],["ชั่วโมง","ch'ua^-môông","tiếng (đồng hồ)"],["นาที","naa-thii","phút"],["ครึ่ง","khrưng^","rưỡi, một nửa"],["ตอนนี้","toon níi","bây giờ"],["เช้า","ch'áu","buổi sáng"],["เที่ยง","thiang^","buổi trưa"],["บ่าย","bàai","buổi chiều"],["เย็น","yên","chiều tối"],["กลางคืน","klaang khưưn","ban đêm"],["เลิกเรียน","lơơk^ rian","tan học"],["สาย","xảai","muộn"],["ด้วยกัน","đuay^ kăn","cùng nhau"]],"ex":[{"t":"mc","q":"9 giờ sáng nói là:","o":["<span class=\"th\">เก้าโมงเช้า</span>","<span class=\"th\">เก้าทุ่ม</span>","<span class=\"th\">ตีเก้า</span>","<span class=\"th\">บ่ายเก้าโมง</span>"],"a":0,"e":""},{"t":"mc","q":"20 giờ nói là:","o":["<span class=\"th\">สองทุ่ม</span>","<span class=\"th\">แปดโมงเย็น</span>","<span class=\"th\">ตีแปด</span>","<span class=\"th\">บ่ายแปดโมง</span>"],"a":0,"e":"Từ 19 đến 23 giờ đếm bằng ทุ่ม: 19 giờ là หนึ่งทุ่ม, nên 20 giờ là สองทุ่ม."},{"t":"mc","q":"<span class=\"th\">บ่ายสามโมงครึ่ง</span> là:","o":["15:30","13:30","3:30","21:30"],"a":0,"e":"บ่าย + ba giờ = 15 giờ, ครึ่ง = rưỡi."},{"t":"mc","q":"<span class=\"th\">ตีสอง</span> là:","o":["2 giờ sáng","2 giờ chiều","8 giờ tối","12 giờ trưa"],"a":0,"e":""},{"t":"order","q":"Bây giờ mấy giờ rồi? (nữ hỏi)","w":["ตอนนี้","กี่","โมง","แล้ว","คะ"]},{"t":"order","q":"Tôi học từ 8 giờ đến 12 giờ trưa. (nam nói)","w":["ผม","เรียน","ตั้งแต่","แปดโมง","ถึง","เที่ยง","ครับ"]},{"t":"order","q":"Mỗi ngày bạn làm việc mấy tiếng? (nữ hỏi)","w":["คุณ","ทำงาน","วันละ","กี่","ชั่วโมง","คะ"]},{"t":"match","p":[["เที่ยงคืน","12 giờ đêm"],["ครึ่ง","rưỡi"],["นาที","phút"],["ชั่วโมง","tiếng đồng hồ"],["สาย","muộn"]]}]},
  {"title":"Hôm nay thứ mấy: ngày, tháng, năm","intro":"Tên các ngày trong tuần đều bắt đầu bằng <span class=\"th\">วัน</span>, tên tháng thì có đuôi cho biết số ngày. Bài này cũng phân biệt hai chữ \"là\": <span class=\"th\">เป็น</span> và <span class=\"th\">คือ</span>.","sec":[["Ngày trong tuần","<table><tr><th>Thứ</th><th>Tiếng Thái</th><th>Đọc</th></tr><tr><td>Thứ Hai</td><td><span class=\"th\">วันจันทร์</span></td><td>wan chăn</td></tr><tr><td>Thứ Ba</td><td><span class=\"th\">วันอังคาร</span></td><td>wan ăng-khaan</td></tr><tr><td>Thứ Tư</td><td><span class=\"th\">วันพุธ</span></td><td>wan ph'út</td></tr><tr><td>Thứ Năm</td><td><span class=\"th\">วันพฤหัสบดี</span></td><td>wan ph'á-rứ-hặt-xạ-boo-đii</td></tr><tr><td>Thứ Sáu</td><td><span class=\"th\">วันศุกร์</span></td><td>wan xụk</td></tr><tr><td>Thứ Bảy</td><td><span class=\"th\">วันเสาร์</span></td><td>wan xảu</td></tr><tr><td>Chủ nhật</td><td><span class=\"th\">วันอาทิตย์</span></td><td>wan aa-thít</td></tr></table>Nói ngắn: <span class=\"th\">วันพฤหัส</span> (wan ph'á-rứ-hặt) cho thứ Năm."],["Mười hai tháng","<table><tr><th>Tháng</th><th>Tiếng Thái</th><th>Tháng</th><th>Tiếng Thái</th></tr><tr><td>1</td><td><span class=\"th\">มกราคม</span></td><td>7</td><td><span class=\"th\">กรกฎาคม</span></td></tr><tr><td>2</td><td><span class=\"th\">กุมภาพันธ์</span></td><td>8</td><td><span class=\"th\">สิงหาคม</span></td></tr><tr><td>3</td><td><span class=\"th\">มีนาคม</span></td><td>9</td><td><span class=\"th\">กันยายน</span></td></tr><tr><td>4</td><td><span class=\"th\">เมษายน</span></td><td>10</td><td><span class=\"th\">ตุลาคม</span></td></tr><tr><td>5</td><td><span class=\"th\">พฤษภาคม</span></td><td>11</td><td><span class=\"th\">พฤศจิกายน</span></td></tr><tr><td>6</td><td><span class=\"th\">มิถุนายน</span></td><td>12</td><td><span class=\"th\">ธันวาคม</span></td></tr></table>Mẹo: tháng có đuôi <span class=\"th\">-คม</span> có 31 ngày, đuôi <span class=\"th\">-ยน</span> có 30 ngày, riêng <span class=\"th\">กุมภาพันธ์</span> đuôi <span class=\"th\">-พันธ์</span> có 28 hoặc 29 ngày. Ngày tháng viết theo thứ tự: thứ, ngày, tháng, năm: <span class=\"th\">วันเสาร์ที่ ๒๐ ธันวาคม ๒๕๖๙</span> (Thứ Bảy, 20/12/2569)."],["Hội thoại","<div class=\"dlg\"><p><b>Thu:</b> <span class=\"th\">วันนี้วันอะไรคะ</span><br><i>wan níi wan ạ-ray khá</i><br>Hôm nay thứ mấy?</p><p><b>Dam:</b> <span class=\"th\">วันศุกร์ครับ</span><br><i>wan xụk khrắp</i><br>Thứ Sáu.</p><p><b>Thu:</b> <span class=\"th\">เดือนหน้าฉันจะไปเที่ยวเชียงใหม่ค่ะ</span><br><i>đưan naa^ ch'ẳn chạ pay thiaw^ ch'iang-mày kha^</i><br>Tháng sau tôi sẽ đi chơi Chiang Mai.</p><p><b>Dam:</b> <span class=\"th\">ไปวันที่เท่าไรครับ</span><br><i>pay wan thii^ thau^-ray khrắp</i><br>Đi ngày bao nhiêu?</p><p><b>Thu:</b> <span class=\"th\">วันที่สองมกราคมค่ะ ไปห้าวัน</span><br><i>wan thii^ xỏong mốk-kạ-raa-khôm kha^, pay haa^ wan</i><br>Ngày 2 tháng Một, đi năm ngày.</p><p><b>Dam:</b> <span class=\"th\">ตรงกับวันเสาร์พอดีครับ</span><br><i>trông kặp wan xảu ph'oo-đii khrắp</i><br>Đúng vào thứ Bảy luôn.</p></div>"],["Mẫu câu và เป็น / คือ","<table><tr><th>Mẫu câu</th><th>Nghĩa</th></tr><tr><td><span class=\"th\">วันนี้วันอะไร</span><br><i>wan níi wan ạ-ray</i></td><td>Hôm nay thứ mấy? → <span class=\"th\">วันนี้วันจันทร์</span></td></tr><tr><td><span class=\"th\">วันนี้วันที่เท่าไร</span><br><i>wan níi wan thii^ thau^-ray</i></td><td>Hôm nay ngày bao nhiêu? → <span class=\"th\">วันที่ยี่สิบ</span></td></tr><tr><td><span class=\"th\">เดือนนี้เดือนอะไร</span><br><i>đưan níi đưan ạ-ray</i></td><td>Tháng này là tháng mấy?</td></tr><tr><td><span class=\"th\">วันเกิดของคุณวันที่เท่าไร</span><br><i>wan kợơt khỏong khun wan thii^ thau^-ray</i></td><td>Sinh nhật bạn ngày nào?</td></tr></table><span class=\"th\">เป็น</span> cho biết ai đó hoặc cái gì thuộc loại nào, làm nghề gì, giữ vai trò gì: <span class=\"th\">เขาเป็นครู</span> anh ấy là giáo viên. <span class=\"th\">คือ</span> dùng khi chỉ đích danh, giới thiệu hoặc định nghĩa, gần với \"chính là\": <span class=\"th\">นี่คือแม่ของฉัน</span> đây là mẹ tôi; <span class=\"th\">วันสงกรานต์คือวันที่ ๑๓ เมษายน</span> Tết Songkran là ngày 13 tháng Tư."]],"vocab":[["วันนี้","wan níi","hôm nay"],["เมื่อวาน","mưa^-waan","hôm qua"],["พรุ่งนี้","ph'rung^-níi","ngày mai"],["สัปดาห์ / อาทิตย์","xặp-đaa / aa-thít","tuần"],["เดือน","đưan","tháng"],["ปี","pii","năm"],["วันที่","wan thii^","ngày (số)"],["วันเกิด","wan kợơt","sinh nhật"],["วันหยุด","wan yụt","ngày nghỉ"],["สุดสัปดาห์","xụt xặp-đaa","cuối tuần"],["เดือนหน้า","đưan naa^","tháng sau"],["ปีที่แล้ว","pii thii^ léew","năm ngoái"],["ไปเที่ยว","pay thiaw^","đi chơi, đi du lịch"],["จะ","chạ","sẽ"]],"ex":[{"t":"mc","q":"Thứ Hai là:","o":["<span class=\"th\">วันจันทร์</span>","<span class=\"th\">วันอังคาร</span>","<span class=\"th\">วันพุธ</span>","<span class=\"th\">วันอาทิตย์</span>"],"a":0,"e":""},{"t":"mc","q":"Tháng có đuôi <span class=\"th\">-ยน</span> có bao nhiêu ngày?","o":["30","31","28","29"],"a":0,"e":"Đuôi -คม: 31 ngày; đuôi -ยน: 30 ngày."},{"t":"mc","q":"Giới thiệu \"Đây là mẹ tôi\": <span class=\"th\">นี่___แม่ของฉัน</span>","o":["<span class=\"th\">คือ</span>","<span class=\"th\">เป็น</span>","<span class=\"th\">มี</span>","<span class=\"th\">อยู่</span>"],"a":0,"e":"Chỉ đích danh, giới thiệu một người: dùng คือ."},{"t":"mc","q":"<span class=\"th\">พรุ่งนี้</span> nghĩa là:","o":["ngày mai","hôm qua","hôm nay","tuần sau"],"a":0,"e":""},{"t":"order","q":"Hôm nay thứ mấy? (nam hỏi)","w":["วันนี้","วัน","อะไร","ครับ"]},{"t":"order","q":"Hôm nay ngày bao nhiêu? (nữ hỏi)","w":["วันนี้","วันที่","เท่าไร","คะ"]},{"t":"order","q":"Tháng sau tôi sẽ đi chơi. (nữ nói)","w":["เดือนหน้า","ฉัน","จะ","ไปเที่ยว","ค่ะ"]},{"t":"match","p":[["วันอาทิตย์","Chủ nhật"],["วันเสาร์","Thứ Bảy"],["เมื่อวาน","hôm qua"],["สัปดาห์","tuần"],["มกราคม","tháng Một"]]}]},
  {"title":"Ăn cơm chưa: sinh hoạt hằng ngày","intro":"Câu chào quen thuộc của người Thái cũng giống người Việt: <span class=\"th\">กินข้าวหรือยัง</span> \"ăn cơm chưa?\". Bài này học ba kiểu câu: <span class=\"th\">หรือยัง</span> (chưa?), <span class=\"th\">เป็นไหม</span> (có biết làm không?) và <span class=\"th\">บ้าง</span> (những gì?), cùng các việc làm hằng ngày.","sec":[["Hội thoại","<div class=\"dlg\"><p><b>Somsak:</b> <span class=\"th\">สวัสดีครับคุณฮวา กินข้าวหรือยังครับ</span><br><i>xạ-wặt-đii khrắp khun Hoa, kin khaau^ rửư yăng khrắp</i><br>Chào chị Hoa, chị ăn cơm chưa?</p><p><b>Hoa:</b> <span class=\"th\">กินแล้วค่ะ แล้วคุณล่ะคะ</span><br><i>kin léew kha^. léew khun la^ khá</i><br>Ăn rồi. Còn anh?</p><p><b>Somsak:</b> <span class=\"th\">ยังไม่กินครับ ผมเพิ่งตื่นนอน</span><br><i>yăng may^ kin khrắp. ph'ổm ph'ơng^ từưn-noon</i><br>Chưa ăn. Tôi vừa mới ngủ dậy.</p><p><b>Hoa:</b> <span class=\"th\">วันหยุดคุณทำอะไรบ้างคะ</span><br><i>wan yụt khun tham ạ-ray baang^ khá</i><br>Ngày nghỉ anh thường làm những gì?</p><p><b>Somsak:</b> <span class=\"th\">ผมมักจะออกกำลังกาย ดูหนัง แล้วก็ทำอาหารครับ</span><br><i>ph'ổm mák chạ ọok-kăm-lăng-kaai, đuu nẳng, léew ko^ tham aa-hảan khrắp</i><br>Tôi hay tập thể dục, xem phim, rồi nấu ăn.</p><p><b>Hoa:</b> <span class=\"th\">คุณทำอาหารเวียดนามเป็นไหมคะ</span><br><i>khun tham aa-hảan wiaat^-naam pên mảy khá</i><br>Anh có biết nấu món Việt không?</p><p><b>Somsak:</b> <span class=\"th\">ยังไม่เป็นครับ สอนผมหน่อยได้ไหมครับ</span><br><i>yăng may^ pên khrắp. xỏon ph'ổm nòoi đay^ mảy khrắp</i><br>Chưa biết. Chị dạy tôi một chút được không?</p></div>"],["Mẫu câu","<table><tr><th>Mẫu câu</th><th>Nghĩa</th></tr><tr><td><span class=\"th\">คุณกินข้าวหรือยัง</span><br><i>khun kin khaau^ rửư yăng</i></td><td>Bạn ăn cơm chưa? → <span class=\"th\">กินแล้ว</span> ăn rồi / <span class=\"th\">ยังไม่กิน</span> chưa ăn.</td></tr><tr><td><span class=\"th\">คุณขับรถเป็นไหม</span><br><i>khun khặp rốt pên mảy</i></td><td>Bạn biết lái xe không? → <span class=\"th\">ขับเป็น</span> biết lái / <span class=\"th\">ขับไม่เป็น</span> không biết lái.</td></tr><tr><td><span class=\"th\">วันหยุดคุณทำอะไรบ้าง</span><br><i>wan yụt khun tham ạ-ray baang^</i></td><td>Ngày nghỉ bạn làm những gì? <span class=\"th\">บ้าง</span> cuối câu hỏi báo trước rằng câu trả lời sẽ kể ra nhiều thứ.</td></tr></table><span class=\"th\">เป็น</span> ở đây nghĩa là \"biết làm\" một kỹ năng phải học mới có: bơi, lái xe, nấu ăn. Còn <span class=\"th\">ได้</span> là \"làm được\" nói chung. Thói quen dùng <span class=\"th\">มักจะ</span> (thường) hoặc <span class=\"th\">ทุกวัน</span> (mỗi ngày): <span class=\"th\">ฉันตื่นนอนหกโมงทุกวัน</span> ngày nào tôi cũng dậy lúc 6 giờ."]],"vocab":[["ตื่นนอน","từưn-noon","ngủ dậy"],["แปรงฟัน","preeng făn","đánh răng"],["ล้างหน้า","láang naa^","rửa mặt"],["อาบน้ำ","ạap náam","tắm"],["แต่งตัว","tèng tua","mặc quần áo"],["ไปทำงาน","pay tham ngaan","đi làm"],["กลับบ้าน","klặp baan^","về nhà"],["พักผ่อน","ph'ák ph'òon","nghỉ ngơi"],["ฟังเพลง","făng ph'leeng","nghe nhạc"],["ดูหนัง","đuu nẳng","xem phim"],["ออกกำลังกาย","ọok-kăm-lăng-kaai","tập thể dục"],["ทำอาหาร","tham aa-hảan","nấu ăn"],["ล้างจาน","láang chaan","rửa bát"],["ซักผ้า","xák ph'aa^","giặt quần áo"],["ขับรถ","khặp rốt","lái xe"]],"ex":[{"t":"mc","q":"Hỏi \"Bạn ăn cơm chưa?\":","o":["<span class=\"th\">กินข้าวหรือยัง</span>","<span class=\"th\">กินข้าวไหม</span>","<span class=\"th\">กินข้าวเป็นไหม</span>","<span class=\"th\">กินข้าวที่ไหน</span>"],"a":0,"e":""},{"t":"mc","q":"Bạn chưa tắm. Trả lời câu <span class=\"th\">อาบน้ำหรือยัง</span>:","o":["<span class=\"th\">ยังไม่อาบ</span>","<span class=\"th\">อาบไม่เป็น</span>","<span class=\"th\">ไม่ใช่</span>","<span class=\"th\">อาบแล้ว</span>"],"a":0,"e":"หรือยัง → …แล้ว (rồi) hoặc ยังไม่… (chưa)."},{"t":"mc","q":"<span class=\"th\">คุณว่ายน้ำเป็นไหม</span> hỏi gì?","o":["Bạn biết bơi không?","Bạn bơi chưa?","Bạn thích bơi không?","Bạn bơi ở đâu?"],"a":0,"e":"เป็นไหม = có biết (làm việc gì) không."},{"t":"mc","q":"Thêm <span class=\"th\">บ้าง</span> vào cuối câu hỏi khi:","o":["chờ câu trả lời kể ra nhiều thứ","muốn hỏi \"chưa\"","muốn hỏi \"có biết không\"","muốn nói lịch sự hơn"],"a":0,"e":""},{"t":"order","q":"Tôi ăn rồi. (nam nói)","w":["ผม","กิน","แล้ว","ครับ"]},{"t":"order","q":"Ngày nghỉ bạn làm những gì? (nữ hỏi)","w":["วันหยุด","คุณ","ทำ","อะไร","บ้าง","คะ"]},{"t":"order","q":"Tôi không biết lái xe. (nữ nói)","w":["ฉัน","ขับรถ","ไม่","เป็น","ค่ะ"]},{"t":"match","p":[["ตื่นนอน","ngủ dậy"],["อาบน้ำ","tắm"],["แปรงฟัน","đánh răng"],["กลับบ้าน","về nhà"],["ซักผ้า","giặt quần áo"]]}]},
  {"title":"Có mấy anh chị em: gia đình và loại từ","intro":"Tiếng Thái gọi người thân theo bên nội, bên ngoại và theo tuổi so với bố mẹ, khá giống tiếng Việt. Bài này cũng giới thiệu loại từ <span class=\"th\">ลักษณนาม</span>: khi đếm, sau con số phải có một từ chỉ loại, như \"người\", \"quyển\", \"cái\".","sec":[["Hội thoại","<div class=\"dlg\"><p><b>Mai:</b> <span class=\"th\">ครอบครัวของคุณมีกี่คนคะ</span><br><i>khroop^-khrua khỏong khun mii kìi khôn khá</i><br>Gia đình bạn có mấy người?</p><p><b>Tawan:</b> <span class=\"th\">มีห้าคนครับ คือ พ่อ แม่ พี่สาว น้องชาย และผม</span><br><i>mii haa^ khôn khrắp: ph'oo^, mee^, ph'ii^ xảau, nóong ch'aai lé ph'ổm</i><br>Năm người: bố, mẹ, chị gái, em trai và tôi.</p><p><b>Mai:</b> <span class=\"th\">คุณเป็นลูกคนที่เท่าไรคะ</span><br><i>khun pên luuk^ khôn thii^ thau^-ray khá</i><br>Bạn là con thứ mấy?</p><p><b>Tawan:</b> <span class=\"th\">ผมเป็นลูกคนกลางครับ พี่สาวแต่งงานแล้ว มีลูกสองคน</span><br><i>ph'ổm pên luuk^ khôn klaang khrắp. ph'ii^ xảau tèng ngaan léew, mii luuk^ xỏong khôn</i><br>Tôi là con giữa. Chị gái tôi lập gia đình rồi, có hai con.</p><p><b>Mai:</b> <span class=\"th\">คุณก็เป็นน้าแล้วนะคะ</span><br><i>khun ko^ pên náa léew ná khá</i><br>Vậy là bạn làm cậu rồi nhé.</p><p><b>Tawan:</b> <span class=\"th\">ใช่ครับ หลานน่ารักมาก</span><br><i>ch'ay^ khrắp. lảan naa^-rák maak^</i><br>Đúng vậy. Hai cháu đáng yêu lắm.</p></div>"],["Gọi người thân","<table><tr><th>Tiếng Thái</th><th>Đọc</th><th>Nghĩa</th></tr><tr><td><span class=\"th\">ปู่ / ย่า</span></td><td>pùu / yaa^</td><td>ông nội / bà nội</td></tr><tr><td><span class=\"th\">ตา / ยาย</span></td><td>taa / yaai</td><td>ông ngoại / bà ngoại</td></tr><tr><td><span class=\"th\">ลุง / ป้า</span></td><td>lung / paa^</td><td>bác trai / bác gái (anh, chị của bố hoặc mẹ)</td></tr><tr><td><span class=\"th\">น้า</span></td><td>náa</td><td>dì, cậu (em của mẹ)</td></tr><tr><td><span class=\"th\">อา</span></td><td>aa</td><td>chú, cô (em của bố)</td></tr><tr><td><span class=\"th\">ลูกพี่ลูกน้อง</span></td><td>luuk^ ph'ii^ luuk^ nóong</td><td>anh chị em họ</td></tr><tr><td><span class=\"th\">หลาน</span></td><td>lảan</td><td>cháu</td></tr></table>Con cả là <span class=\"th\">ลูกคนโต</span>, con giữa <span class=\"th\">ลูกคนกลาง</span>, con út <span class=\"th\">ลูกคนเล็ก</span> hoặc <span class=\"th\">ลูกคนสุดท้อง</span>. Khi hỏi <span class=\"th\">มีพี่น้องกี่คน</span>, người Thái thường đếm cả bản thân mình."],["Loại từ","Công thức: <b>danh từ + số + loại từ</b>. <span class=\"th\">น้องสาวสองคน</span> hai em gái · <span class=\"th\">หนังสือสามเล่ม</span> ba quyển sách · <span class=\"th\">ปากกาหนึ่งด้าม</span> một cây bút · <span class=\"th\">แมวสองตัว</span> hai con mèo. Loại từ còn đứng giữa danh từ và tính từ để chỉ rõ cái nào: <span class=\"th\">ลูกชายคนโต</span> người con trai cả, <span class=\"th\">ปากกาด้ามสีแดง</span> cây bút màu đỏ.<table><tr><th>Mẫu câu</th><th>Nghĩa</th></tr><tr><td><span class=\"th\">ครอบครัวของคุณมีกี่คน</span><br><i>khroop^-khrua khỏong khun mii kìi khôn</i></td><td>Gia đình bạn có mấy người?</td></tr><tr><td><span class=\"th\">คุณมีพี่ชายไหม</span><br><i>khun mii ph'ii^ ch'aai mảy</i></td><td>Bạn có anh trai không? → <span class=\"th\">มี</span> / <span class=\"th\">ไม่มี</span></td></tr><tr><td><span class=\"th\">คุณเป็นลูกคนที่เท่าไร</span><br><i>khun pên luuk^ khôn thii^ thau^-ray</i></td><td>Bạn là con thứ mấy?</td></tr><tr><td><span class=\"th\">คุณแต่งงานหรือยัง</span><br><i>khun tèng ngaan rửư yăng</i></td><td>Bạn lập gia đình chưa? → <span class=\"th\">แต่งงานแล้ว</span> / <span class=\"th\">ยังไม่ได้แต่งงาน</span></td></tr></table>"]],"vocab":[["ครอบครัว","khroop^-khrua","gia đình"],["พ่อ","ph'oo^","bố"],["แม่","mee^","mẹ"],["พี่ชาย","ph'ii^ ch'aai","anh trai"],["พี่สาว","ph'ii^ xảau","chị gái"],["น้องชาย","nóong ch'aai","em trai"],["น้องสาว","nóong xảau","em gái"],["พี่น้อง","ph'ii^-nóong","anh chị em"],["ลูก","luuk^","con"],["หลาน","lảan","cháu"],["ญาติ","yaat^","họ hàng"],["แต่งงาน","tèng ngaan","kết hôn"],["สามี","xảa-mii","chồng"],["ภรรยา","ph'an-rá-yaa","vợ"],["โสด","xộôt","độc thân"]],"ex":[{"t":"mc","q":"Bà ngoại là:","o":["<span class=\"th\">ยาย</span>","<span class=\"th\">ย่า</span>","<span class=\"th\">ป้า</span>","<span class=\"th\">น้า</span>"],"a":0,"e":"ตา ยาย: ông bà ngoại; ปู่ ย่า: ông bà nội."},{"t":"mc","q":"Loại từ dùng khi đếm người:","o":["<span class=\"th\">คน</span>","<span class=\"th\">ตัว</span>","<span class=\"th\">เล่ม</span>","<span class=\"th\">ด้าม</span>"],"a":0,"e":""},{"t":"mc","q":"<span class=\"th\">ฉันเป็นลูกคนเล็ก</span> nghĩa là:","o":["Tôi là con út","Tôi là con cả","Tôi là con giữa","Tôi là con một"],"a":0,"e":""},{"t":"mc","q":"Em gái của mẹ gọi là:","o":["<span class=\"th\">น้า</span>","<span class=\"th\">อา</span>","<span class=\"th\">ป้า</span>","<span class=\"th\">ยาย</span>"],"a":0,"e":"Em của mẹ: น้า; em của bố: อา."},{"t":"order","q":"Gia đình bạn có mấy người? (nam hỏi)","w":["ครอบครัว","ของ","คุณ","มี","กี่","คน","ครับ"]},{"t":"order","q":"Tôi có hai em gái. (nữ nói)","w":["ฉัน","มี","น้องสาว","สอง","คน","ค่ะ"]},{"t":"order","q":"Anh trai tôi chưa kết hôn. (nam nói)","w":["พี่ชาย","ของ","ผม","ยัง","ไม่ได้","แต่งงาน","ครับ"]},{"t":"match","p":[["พ่อ","bố"],["แม่","mẹ"],["พี่สาว","chị gái"],["น้องชาย","em trai"],["หลาน","cháu"]]}]}
  ],
  ws: [
    {h:'Số đếm', i:'Viết số bằng chữ Thái (hoặc phiên âm).',
     items:[['12','สิบสอง'],['20','ยี่สิบ'],['21','ยี่สิบเอ็ด'],['47','สี่สิบเจ็ด'],['99','เก้าสิบเก้า'],['101','หนึ่งร้อยเอ็ด'],['350','สามร้อยห้าสิบ'],['1.200','หนึ่งพันสองร้อย'],['15.000','หนึ่งหมื่นห้าพัน'],['250.000','สองแสนห้าหมื่น']]},
    {h:'Đọc chữ số Thái', i:'Viết sang chữ số Ả Rập.',
     items:[['๑๔','14'],['๓๙','39'],['๑๒๐','120'],['๕๖๘','568'],['๒๕๖๙','2569']]},
    {h:'Dịch sang tiếng Thái', i:'Viết bằng chữ Thái nếu được, không thì viết phiên âm.',
     items:[['Xin chào, tôi tên Lan. (nữ)','สวัสดีค่ะ ฉันชื่อลาน'],['Cảm ơn nhiều. (nam)','ขอบคุณมากครับ'],['Cái này bao nhiêu tiền?','อันนี้เท่าไหร่'],['Đắt quá!','แพงจัง / แพงมาก'],['Cho tôi xin nước.','ขอน้ำหน่อย'],['Không cay.','ไม่เผ็ด'],['Ngân hàng ở đâu?','ธนาคารอยู่ที่ไหน'],['Đi thẳng rồi rẽ trái.','ตรงไปแล้วเลี้ยวซ้าย']]},
    {h:'Điền vào hội thoại', i:'Chọn từ: เท่าไหร่ · ลด · เอา · แพง · ครับ',
     items:[['A: อันนี้ ____ ครับ','เท่าไหร่'],['B: สองร้อยบาทค่ะ','—'],['A: ____ จัง ____ ได้ไหมครับ','แพง / ลด'],['B: ร้อยแปดสิบก็ได้ค่ะ','—'],['A: โอเค ____ อันนี้ ____','เอา / ครับ']]}
  ]},

/* ============================ CHẶNG 4 ============================ */
{ n: '๔', title: 'Ngữ pháp nền (A2)', when: 'Tháng 4–8',
  lessons: [
  { title: 'Thì: sẽ, đang, rồi, từng',
    intro: 'Động từ tiếng Thái không bao giờ đổi hình. Thời gian được báo bằng từ phụ, đúng như "sẽ, đang, đã, rồi" của tiếng Việt.',
    sec: [
      ['Các từ chỉ thời', '<table><tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr><tr><td><span class="th">จะ</span> chạ</td><td>sẽ</td><td><span class="th">ผมจะไปเชียงใหม่</span> — Tôi sẽ đi Chiang Mai.</td></tr><tr><td><span class="th">กำลัง</span> kăm-lăng</td><td>đang</td><td><span class="th">เขากำลังกินข้าว</span> — Anh ấy đang ăn cơm.</td></tr><tr><td><span class="th">แล้ว</span> léew</td><td>rồi (cuối câu)</td><td><span class="th">ฉันกินข้าวแล้ว</span> — Tôi ăn cơm rồi.</td></tr><tr><td><span class="th">เคย</span> khơơi</td><td>từng</td><td><span class="th">คุณเคยไปภูเก็ตไหม</span> — Bạn từng đi Phuket chưa?</td></tr><tr><td><span class="th">ยังไม่</span> yăng may^</td><td>chưa</td><td><span class="th">ผมยังไม่ได้กิน</span> — Tôi chưa ăn.</td></tr></table>Khi đã có từ chỉ thời gian (<span class="th">เมื่อวาน</span> hôm qua, <span class="th">พรุ่งนี้</span> ngày mai), không cần thêm từ chỉ thời: <span class="th">เมื่อวานผมไปตลาด</span> — Hôm qua tôi đi chợ.'],
      ['Hai nghĩa của ได้', 'Đứng <b>sau</b> động từ: có thể. <span class="th">ผมพูดภาษาไทยได้</span> — Tôi nói được tiếng Thái.<br>Đứng <b>trước</b> động từ: đã (hay dùng trong câu phủ định). <span class="th">ผมไม่ได้ไป</span> — Tôi đã không đi.']
    ],
    vocab: [['จะ','chạ','sẽ'],['กำลัง','kăm-lăng','đang'],['แล้ว','léew','rồi'],['เคย','khơơi','từng'],['ยัง','yăng','vẫn, còn'],['ได้','đay^','được, có thể; đã'],['เมื่อวาน','mưaa^-waan','hôm qua'],['วันนี้','wăn-níi','hôm nay'],['พรุ่งนี้','ph\'rung^-níi','ngày mai'],['ตลาด','tạ-lạat','chợ'],['ทำงาน','thăm-ngaan','làm việc'],['เที่ยว','thiaaw^','đi chơi, du lịch']],
    ex: [
      {t:'mc', q:'"Tôi <b>đang</b> làm việc" — điền: <span class="th">ผม ___ ทำงาน</span>', o:['<span class="th">กำลัง</span>','<span class="th">จะ</span>','<span class="th">เคย</span>','<span class="th">แล้ว</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">ฉันเคยไปญี่ปุ่น</span> nghĩa là:', o:['Tôi từng đi Nhật','Tôi sẽ đi Nhật','Tôi đang ở Nhật','Tôi không đi Nhật'], a:0, e:''},
      {t:'mc', q:'<span class="th">ผมว่ายน้ำได้</span> nghĩa là:', o:['Tôi biết bơi','Tôi đã bơi','Tôi sẽ bơi','Tôi không bơi'], a:0, e:'ได้ sau động từ = có thể.'},
      {t:'mc', q:'"Tôi chưa ăn" là:', o:['<span class="th">ยังไม่ได้กิน</span>','<span class="th">กินแล้ว</span>','<span class="th">จะกิน</span>','<span class="th">กำลังกิน</span>'], a:0, e:''},
      {t:'order', q:'Ngày mai tôi sẽ đi chợ.', w:['พรุ่งนี้','ผม','จะ','ไป','ตลาด']},
      {t:'order', q:'Cô ấy ăn cơm rồi.', w:['เขา','กิน','ข้าว','แล้ว']},
      {t:'order', q:'Bạn từng đi Phuket chưa?', w:['คุณ','เคย','ไป','ภูเก็ต','ไหม']}
    ]},
  { title: 'Loại từ',
    intro: 'Như "con, cái, chiếc" tiếng Việt. Khác biệt duy nhất là thứ tự: <b>danh từ + số + loại từ</b>. "Hai con mèo" là <span class="th">แมวสองตัว</span> (mèo hai con).',
    sec: [
      ['Loại từ hay dùng', '<table><tr><th>Loại từ</th><th>Dùng cho</th><th>Ví dụ</th></tr><tr><td><span class="th">คน</span> khôn</td><td>người</td><td><span class="th">นักเรียนสามคน</span> — 3 học sinh</td></tr><tr><td><span class="th">ตัว</span> tuaa</td><td>con vật, áo quần, bàn ghế</td><td><span class="th">แมวสองตัว</span> — 2 con mèo</td></tr><tr><td><spăn class="th">อัน</span> an</td><td>đồ vật nhỏ, chung chung</td><td><span class="th">อันนี้</span> — cái này</td></tr><tr><td><span class="th">เล่ม</span> lêm^</td><td>sách, vở, dao</td><td><span class="th">หนังสือห้าเล่ม</span> — 5 quyển sách</td></tr><tr><td><span class="th">คัน</span> khăn</td><td>xe, ô</td><td><span class="th">รถหนึ่งคัน</span> — 1 chiếc xe</td></tr><tr><td><span class="th">ใบ</span> bay</td><td>lá, vé, túi, cốc rỗng</td><td><span class="th">ตั๋วสองใบ</span> — 2 vé</td></tr><tr><td><span class="th">หลัง</span> lẳng</td><td>nhà</td><td><span class="th">บ้านหลังนี้</span> — ngôi nhà này</td></tr><tr><td><span class="th">ขวด / แก้ว / จาน</span></td><td>chai / ly / đĩa (đồ đựng)</td><td><span class="th">กาแฟสองแก้ว</span> — 2 ly cà phê</td></tr></table>'],
      ['Với "này, kia"', 'Danh từ + loại từ + <span class="th">นี้</span> níi (này) / <span class="th">นั้น</span> nắn (đó) / <span class="th">โน้น</span> nốôn (kia): <span class="th">เสื้อตัวนี้</span> — cái áo này. Giống tiếng Việt: "áo cái này" chỉ đổi chỗ chút ít.']
    ],
    vocab: [['ตัว','tuaa','con, cái (con vật, áo)'],['คน','khôn','người (loại từ)'],['เล่ม','lêm^','quyển'],['คัน','khăn','chiếc (xe)'],['ใบ','bay','tờ, chiếc (vé, túi)'],['หลัง','lẳng','ngôi (nhà)'],['แก้ว','keew^','ly, cốc'],['ขวด','khụaat','chai'],['แมว','meew','con mèo'],['ตั๋ว','tủaa','vé'],['นี้','níi','này'],['นั้น','nắn','đó']],
    ex: [
      {t:'mc', q:'<span class="th">หมาสาม ___</span> (3 con chó)', o:['<span class="th">ตัว</span>','<span class="th">คน</span>','<span class="th">เล่ม</span>','<span class="th">คัน</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">หนังสือสอง ___</span> (2 quyển sách)', o:['<span class="th">เล่ม</span>','<span class="th">ใบ</span>','<span class="th">อัน</span>','<span class="th">ตัว</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">รถห้า ___</span> (5 chiếc xe)', o:['<span class="th">คัน</span>','<span class="th">ตัว</span>','<span class="th">หลัง</span>','<span class="th">ขวด</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">เพื่อนสี่ ___</span> (4 người bạn)', o:['<span class="th">คน</span>','<span class="th">ตัว</span>','<span class="th">อัน</span>','<span class="th">ใบ</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">ตั๋วหนึ่ง ___</span> (1 vé)', o:['<span class="th">ใบ</span>','<span class="th">เล่ม</span>','<span class="th">คัน</span>','<span class="th">คน</span>'], a:0, e:''},
      {t:'order', q:'Hai ly cà phê.', w:['กาแฟ','สอง','แก้ว']},
      {t:'order', q:'Cái áo này đẹp.', w:['เสื้อ','ตัว','นี้','สวย']}
    ]},
  { title: 'Câu hỏi, phủ định, so sánh',
    intro: 'Câu hỏi giữ nguyên trật tự câu, chỉ thêm từ hỏi, thường ở cuối. Phủ định chỉ cần thêm <span class="th">ไม่</span> (may^) trước động từ hoặc tính từ.',
    sec: [
      ['Từ để hỏi', '<span class="th">ไหม</span> mảy — …không? · <span class="th">หรือเปล่า</span> rửư-plàu — …hay không? · <span class="th">ใช่ไหม</span> ch\'ay^ mảy — …phải không? · <span class="th">อะไร</span> ạ-ray — gì · <span class="th">ใคร</span> khray — ai · <span class="th">ที่ไหน</span> thii^-nảy — ở đâu · <span class="th">เมื่อไหร่</span> mưaa^-rày — khi nào · <span class="th">ทำไม</span> thăm-may — tại sao (đứng đầu câu) · <span class="th">อย่างไร / ยังไง</span> yàang-ray / yăng-ngay — thế nào.'],
      ['Phủ định', '<span class="th">ไม่</span> + động từ / tính từ: <span class="th">ไม่ร้อน</span> — không nóng. <span class="th">ไม่ใช่</span> + danh từ: <span class="th">ผมไม่ใช่คนไทย</span> — Tôi không phải người Thái. Trả lời "có/không" bằng cách lặp động từ: <span class="th">ไปไหม — ไป / ไม่ไป</span>.'],
      ['So sánh', '<span class="th">กว่า</span> kwàa — hơn: <span class="th">ภูเก็ตร้อนกว่าเชียงใหม่</span> (Phuket nóng hơn Chiang Mai). <span class="th">ที่สุด</span> thii^-xụt — nhất: <span class="th">อันนี้ถูกที่สุด</span> (cái này rẻ nhất). <span class="th">เท่ากัน</span> thau^-kăn — bằng nhau.']
    ],
    vocab: [['ใคร','khray','ai'],['ที่ไหน','thii^-nảy','đâu'],['เมื่อไหร่','mưaa^-rày','khi nào'],['ทำไม','thăm-may','tại sao'],['ยังไง','yăng-ngay','thế nào'],['หรือเปล่า','rửư-plàu','hay không'],['กว่า','kwàa','hơn'],['ที่สุด','thii^-xụt','nhất'],['เท่ากัน','thau^-kăn','bằng nhau'],['ใหญ่','yày','to'],['เล็ก','lếk','nhỏ'],['เย็น','yên','mát, lạnh']],
    ex: [
      {t:'mc', q:'"Ai" trong tiếng Thái là:', o:['<span class="th">ใคร</span>','<span class="th">อะไร</span>','<span class="th">ที่ไหน</span>','<span class="th">ทำไม</span>'], a:0, e:''},
      {t:'mc', q:'"Tôi không phải giáo viên" — chọn cách phủ định đúng:', o:['<span class="th">ผมไม่ใช่ครู</span>','<span class="th">ผมไม่ครู</span>','<span class="th">ผมครูไม่</span>','<span class="th">ไม่ผมครู</span>'], a:0, e:'Trước danh từ dùng ไม่ใช่.'},
      {t:'mc', q:'<span class="th">บ้านนี้ใหญ่ที่สุด</span> nghĩa là:', o:['Nhà này to nhất','Nhà này to hơn','Nhà này không to','Nhà này to bằng'], a:0, e:''},
      {t:'mc', q:'Hỏi "Bạn đi không?" — trả lời "không đi":', o:['<span class="th">ไม่ไป</span>','<span class="th">ไม่ใช่</span>','<span class="th">ไม่ได้</span>','<span class="th">ไม่เป็นไร</span>'], a:0, e:'Lặp lại động từ với ไม่.'},
      {t:'order', q:'Bangkok nóng hơn Chiang Mai.', w:['กรุงเทพฯ','ร้อน','กว่า','เชียงใหม่']},
      {t:'order', q:'Bạn sống ở đâu?', w:['คุณ','อยู่','ที่ไหน']},
      {t:'order', q:'Tại sao bạn học tiếng Thái?', w:['ทำไม','คุณ','เรียน','ภาษาไทย']}
    ]}
  ],
  ws: [
    {h:'Điền loại từ', i:'Chọn: คน · ตัว · เล่ม · คัน · ใบ · หลัง · แก้ว · ขวด',
     items:[['นักเรียนห้า ___','คน'],['ช้างสอง ___','ตัว'],['หนังสือสาม ___','เล่ม'],['รถเมล์หนึ่ง ___','คัน'],['บ้านสอง ___','หลัง'],['น้ำสาม ___','ขวด / แก้ว'],['ตั๋วสี่ ___','ใบ'],['เสื้อสอง ___','ตัว'],['หมอสอง ___','คน'],['เบียร์หก ___','ขวด']]},
    {h:'Chọn từ chỉ thời', i:'Điền จะ · กำลัง · แล้ว · เคย · ยังไม่',
     items:[['พรุ่งนี้ผม ___ ไปทำงาน','จะ'],['ตอนนี้แม่ ___ ทำอาหาร','กำลัง'],['ฉันกินข้าว ___','แล้ว'],['คุณ ___ ไปเชียงรายไหม','เคย'],['เขา ___ มา','ยังไม่'],['ปีหน้าเรา ___ เรียนภาษาไทย','จะ'],['ผม ___ กินทุเรียน ไม่ชอบเลย','เคย'],['รถไฟออก ___','แล้ว']]},
    {h:'Sắp xếp thành câu', i:'Viết lại theo đúng trật tự.',
     items:[['ไป / ไหม / คุณ / ตลาด','คุณไปตลาดไหม'],['สวย / ที่สุด / ทะเล / นี้','ทะเลนี้สวยที่สุด'],['แมว / ตัว / สาม / ผม / มี','ผมมีแมวสามตัว'],['ใคร / เป็น / นั่น','นั่นเป็นใคร (นั่นใคร)'],['ไม่ / ร้อน / วันนี้','วันนี้ไม่ร้อน'],['จะ / เมื่อไหร่ / มา / คุณ','คุณจะมาเมื่อไหร่']]},
    {h:'Dịch sang tiếng Thái', i:'',
     items:[['Tôi chưa từng đi Thái Lan.','ผมยังไม่เคยไปประเทศไทย'],['Cô ấy đang học.','เขากำลังเรียน'],['Cái này rẻ hơn cái đó.','อันนี้ถูกกว่าอันนั้น'],['Bạn có mấy người anh chị?','คุณมีพี่กี่คน'],['Tôi nói tiếng Thái được một chút.','ผมพูดภาษาไทยได้นิดหน่อย']]}
  ]},

/* ============================ CHẶNG 5 ============================ */
{ n: '๕', title: 'Trung cấp (B1)', when: 'Tháng 8–14',
  lessons: [
  { title: 'Tiếng Thái nói hằng ngày',
    intro: 'Giáo trình dạy văn chuẩn, nhưng ngoài đời người Thái nói khác. Các từ đệm cuối câu mang cảm xúc, giống "nhé, đi, mà, cơ" của tiếng Việt.',
    sec: [
      ['Từ đệm cuối câu', '<table><tr><th>Từ</th><th>Sắc thái</th><th>Ví dụ</th></tr><tr><td><span class="th">นะ</span> ná</td><td>nhé, nha (mềm, thân)</td><td><span class="th">ไปก่อนนะ</span> — Đi trước nhé.</td></tr><tr><td><span class="th">สิ</span> xị</td><td>đi! (thúc giục)</td><td><span class="th">กินสิ</span> — Ăn đi!</td></tr><tr><td><span class="th">เลย</span> lơơi</td><td>luôn, ngay; hoàn toàn</td><td><span class="th">ไม่ชอบเลย</span> — Chẳng thích chút nào.</td></tr><tr><td><span class="th">จัง</span> chăng</td><td>quá (cảm thán)</td><td><span class="th">หิวจัง</span> — Đói quá.</td></tr><tr><td><span class="th">หรอก</span> rọok</td><td>đâu (làm mềm phủ định)</td><td><span class="th">ไม่แพงหรอก</span> — Không đắt đâu.</td></tr></table>'],
      ['Từ bị rút gọn khi nói', '<span class="th">ไหม</span> → <span class="th">มั้ย</span> (máy) · <span class="th">หรือเปล่า</span> → <span class="th">ป่ะ</span> (pạ) · <span class="th">เขา</span> → <span class="th">เค้า</span> (kháu) · <span class="th">อย่างไร</span> → <span class="th">ยังไง</span> · <span class="th">อะไร</span> → "rai". Câu hỏi thăm kiểu Thái: <span class="th">กินข้าวยัง</span> — Ăn cơm chưa? (= Dạo này thế nào?), giống hệt người Việt.']
    ],
    vocab: [['นะ','ná','nhé, nha'],['สิ','xị','đi! (thúc)'],['เลย','lơơi','luôn; hoàn toàn'],['จัง','chăng','quá'],['หรอก','rọok','đâu'],['มั้ย','máy','không? (khẩu ngữ)'],['เค้า','kháu','anh ấy (khẩu ngữ)'],['หิว','hỉw','đói'],['เหนื่อย','nừaai','mệt'],['ง่วง','nguaang^','buồn ngủ'],['สนุก','xạ-nụk','vui'],['ก่อน','kòon','trước']],
    ex: [
      {t:'mc', q:'Bạn muốn giục bạn mình: "Ngồi đi!"', o:['<span class="th">นั่งสิ</span>','<span class="th">นั่งหรอก</span>','<span class="th">นั่งจัง</span>','<span class="th">นั่งไหม</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">ไม่แพงหรอก</span> nghĩa là:', o:['Không đắt đâu','Đắt quá','Không đắt chút nào','Đắt không?'], a:0, e:''},
      {t:'mc', q:'<span class="th">กินข้าวยัง</span> thực chất thường dùng để:', o:['Hỏi thăm, chào','Mời ăn','Chê đồ ăn','Gọi món'], a:0, e:'Như "Ăn cơm chưa?" của người Việt.'},
      {t:'mc', q:'<span class="th">เค้า</span> trong khẩu ngữ là cách nói của:', o:['<span class="th">เขา</span>','<span class="th">เข้า</span>','<span class="th">ข้าว</span>','<span class="th">เก้า</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">หิวจัง</span> nghĩa là:', o:['Đói quá','No quá','Mệt quá','Buồn ngủ quá'], a:0, e:''},
      {t:'match', p:[['นะ','nhé'],['สิ','đi!'],['จัง','quá'],['หรอก','đâu'],['มั้ย','không?']]}
    ]},
  { title: 'Liên từ và câu ghép',
    intro: 'Để nói dài hơn một câu, bạn cần khoảng 10 liên từ. Trật tự giống tiếng Việt gần như hoàn toàn.',
    sec: [
      ['Liên từ chính', '<table><tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr><tr><td><span class="th">และ</span> lé</td><td>và</td><td><span class="th">ข้าวและน้ำ</span></td></tr><tr><td><span class="th">แต่</span> tèe</td><td>nhưng</td><td><span class="th">อร่อยแต่แพง</span> — ngon nhưng đắt</td></tr><tr><td><span class="th">หรือ</span> rửư</td><td>hoặc, hay</td><td><span class="th">ชาหรือกาแฟ</span> — trà hay cà phê</td></tr><tr><td><span class="th">เพราะ</span> ph\'ró</td><td>vì</td><td><span class="th">ไม่ไปเพราะฝนตก</span> — không đi vì trời mưa</td></tr><tr><td><span class="th">ก็เลย</span> ko^ lơơi</td><td>nên</td><td><span class="th">ฝนตกก็เลยไม่ไป</span> — trời mưa nên không đi</td></tr><tr><td><span class="th">ถ้า…ก็…</span> thaa^… ko^…</td><td>nếu… thì…</td><td><span class="th">ถ้าว่างก็มานะ</span> — nếu rảnh thì đến nhé</td></tr><tr><td><span class="th">ตอนที่ / เมื่อ</span></td><td>khi</td><td><span class="th">ตอนที่ผมเด็ก…</span> — khi tôi còn nhỏ…</td></tr><tr><td><span class="th">ก่อน / หลังจาก</span></td><td>trước / sau khi</td><td><span class="th">หลังจากกินข้าว</span> — sau khi ăn</td></tr><tr><td><span class="th">ถึงแม้ว่า…แต่…</span></td><td>mặc dù… nhưng…</td><td><span class="th">ถึงแม้ว่าเหนื่อยแต่สนุก</span></td></tr><tr><td><span class="th">ที่</span> thii^</td><td>mà (mệnh đề quan hệ)</td><td><span class="th">คนที่ผมรัก</span> — người mà tôi yêu</td></tr></table>']
    ],
    vocab: [['และ','lé','và'],['แต่','tèe','nhưng'],['หรือ','rửư','hoặc'],['เพราะ','ph\'ró','vì'],['ก็เลย','ko^ lơơi','nên'],['ถ้า','thaa^','nếu'],['ตอนที่','toon-thii^','khi'],['หลังจาก','lẳng-chạak','sau khi'],['ถึงแม้ว่า','thửng-mée-waa^','mặc dù'],['ว่าง','waang^','rảnh'],['ฝนตก','fổn tộk','trời mưa']],
    ex: [
      {t:'mc', q:'<span class="th">อร่อย ___ แพง</span> (ngon nhưng đắt)', o:['<span class="th">แต่</span>','<span class="th">และ</span>','<span class="th">หรือ</span>','<span class="th">เพราะ</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">ผมไม่ไป ___ ป่วย</span> (vì ốm)', o:['<span class="th">เพราะ</span>','<span class="th">ถ้า</span>','<span class="th">แต่</span>','<span class="th">ก็เลย</span>'], a:0, e:''},
      {t:'mc', q:'<span class="th">ร้านที่ผมชอบ</span> nghĩa là:', o:['Quán mà tôi thích','Tôi thích quán','Quán này tôi thích nhất','Tôi đến quán'], a:0, e:'ที่ nối mệnh đề, như "mà".'},
      {t:'mc', q:'<span class="th">ถ้ามีเวลาก็จะไป</span> nghĩa là:', o:['Nếu có thời gian thì sẽ đi','Vì có thời gian nên đi','Có thời gian nhưng không đi','Khi có thời gian đã đi'], a:0, e:''},
      {t:'order', q:'Trời mưa nên tôi không đi.', w:['ฝนตก','ก็เลย','ผม','ไม่','ไป']},
      {t:'order', q:'Nếu rảnh thì đến nhé.', w:['ถ้า','ว่าง','ก็','มา','นะ']},
      {t:'order', q:'Sau khi ăn cơm tôi đi ngủ.', w:['หลังจาก','กินข้าว','ผม','ไป','นอน']}
    ]},
  { title: 'Đọc hiểu: chuyến đi Chiang Mai',
    intro: 'Đọc đoạn văn hai lần: lần đầu không tra từ, lần hai tra những từ còn thiếu. Bấm "Hiện bản dịch" chỉ sau khi đã làm bài.',
    reading: {
      th: 'เมื่อเดือนที่แล้ว ฉันไปเที่ยวเชียงใหม่กับเพื่อนสองคน เราไปโดยรถไฟ ใช้เวลาประมาณสิบสองชั่วโมง อากาศที่นั่นเย็นกว่ากรุงเทพฯ มาก ตอนเช้าเราไปวัดบนดอยสุเทพ ตอนเย็นเราไปเดินตลาดกลางคืนและกินข้าวซอย ฉันชอบเชียงใหม่มากเพราะคนใจดีและอาหารอร่อย ปีหน้าฉันอยากกลับไปอีก',
      vi: 'Tháng trước, tôi đi chơi Chiang Mai với hai người bạn. Chúng tôi đi bằng tàu hỏa, mất khoảng mười hai tiếng. Thời tiết ở đó mát hơn Bangkok nhiều. Buổi sáng chúng tôi lên chùa trên núi Doi Suthep. Buổi tối chúng tôi dạo chợ đêm và ăn khao soi. Tôi rất thích Chiang Mai vì người dân tốt bụng và đồ ăn ngon. Năm sau tôi muốn quay lại nữa.'},
    sec: [],
    vocab: [['เดือนที่แล้ว','đưaan thii^ léew','tháng trước'],['โดย','đôôi','bằng (phương tiện)'],['รถไฟ','rốt-fay','tàu hỏa'],['ใช้เวลา','ch\'áy wêê-laa','mất (thời gian)'],['ประมาณ','prạ-maan','khoảng'],['ชั่วโมง','ch\'uaa^-môông','giờ, tiếng'],['อากาศ','aa-kạat','thời tiết'],['วัด','wắt','chùa'],['ดอย','đooi','núi (miền Bắc)'],['ตลาดกลางคืน','tạ-lạat klaang-khưưn','chợ đêm'],['ใจดี','chay-đii','tốt bụng'],['อีก','ịik','nữa']],
    ex: [
      {t:'mc', q:'Người viết đi Chiang Mai với ai?', o:['Hai người bạn','Gia đình','Một mình','Ba người bạn'], a:0, e:'<span class="th">กับเพื่อนสองคน</span>'},
      {t:'mc', q:'Họ đi bằng phương tiện gì?', o:['Tàu hỏa','Máy bay','Xe buýt','Ô tô riêng'], a:0, e:'<span class="th">โดยรถไฟ</span>'},
      {t:'mc', q:'Chuyến đi mất bao lâu?', o:['Khoảng 12 tiếng','Khoảng 2 tiếng','Khoảng 20 tiếng','Một ngày'], a:0, e:'<span class="th">ประมาณสิบสองชั่วโมง</span>'},
      {t:'mc', q:'Thời tiết Chiang Mai thế nào?', o:['Mát hơn Bangkok nhiều','Nóng hơn Bangkok','Giống Bangkok','Mưa nhiều'], a:0, e:'<span class="th">เย็นกว่ากรุงเทพฯ มาก</span>'},
      {t:'mc', q:'Buổi tối họ làm gì?', o:['Dạo chợ đêm và ăn khao soi','Lên chùa','Đi tàu về','Ngủ sớm'], a:0, e:''},
      {t:'mc', q:'Vì sao người viết thích Chiang Mai?', o:['Người tốt bụng, đồ ăn ngon','Rẻ và gần','Có biển đẹp','Có nhiều trung tâm mua sắm'], a:0, e:'<span class="th">เพราะคนใจดีและอาหารอร่อย</span>'}
    ]}
  ],
  ws: [
    {h:'Điền liên từ', i:'Chọn: และ · แต่ · หรือ · เพราะ · ก็เลย · ถ้า · ที่ · หลังจาก',
     items:[['คุณจะดื่มชา ___ กาแฟ','หรือ'],['ผมชอบแมว ___ หมา','และ'],['อาหารร้านนี้อร่อย ___ แพงมาก','แต่'],['ฉันไม่ไปทำงาน ___ ป่วย','เพราะ'],['รถติดมาก ___ มาสาย','ก็เลย'],['___ ฝนตก เราจะอยู่บ้าน','ถ้า'],['คน ___ ยืนอยู่ตรงนั้นคือครูของฉัน','ที่'],['___ เลิกงาน ผมไปยิม','หลังจาก']]},
    {h:'Đọc hiểu', i:'Đọc đoạn văn rồi trả lời bằng tiếng Việt.',
     text:'วันเสาร์ที่แล้วผมตื่นสาย เพราะคืนวันศุกร์ดูหนังจนดึก ตอนเที่ยงผมไปกินก๋วยเตี๋ยวที่ร้านใกล้บ้าน ร้านนี้คนเยอะมาก แต่ก๋วยเตี๋ยวอร่อยและราคาไม่แพง ชามละห้าสิบบาท ตอนบ่ายฝนตกหนัก ผมก็เลยอยู่บ้านอ่านหนังสือ ตอนเย็นแม่โทรมาถามว่าพรุ่งนี้จะกลับบ้านไหม ผมบอกว่าจะกลับ',
     items:[['Vì sao người viết dậy muộn?','Vì tối thứ Sáu xem phim đến khuya'],['Buổi trưa anh ấy ăn gì, ở đâu?','Ăn hủ tiếu ở quán gần nhà'],['Một bát giá bao nhiêu?','50 baht'],['Vì sao buổi chiều ở nhà?','Vì trời mưa to'],['Mẹ gọi để hỏi gì?','Ngày mai có về nhà không']]},
    {h:'Viết nhật ký', i:'Mỗi đề viết 5–6 câu, dùng ít nhất 2 liên từ. Nhờ người Thái sửa (HelloTalk, gia sư).',
     items:[['Một ngày cuối tuần của tôi','(tự viết)'],['Món ăn Thái tôi thích nhất và vì sao','(tự viết)'],['Kế hoạch học tiếng Thái tháng tới','(tự viết)']]}
  ]},

/* ============================ CHẶNG 6 ============================ */
{ n: '๖', title: 'Nâng cao (B2 trở lên)', when: 'Từ tháng 14',
  lessons: [
  { title: 'Cấu tạo từ và từ gốc Pali–Sanskrit',
    intro: 'Từ vựng nâng cao phần lớn được ghép từ vài "mảnh" cố định. Nắm được mảnh là đoán được nghĩa, như cách người Việt hiểu từ Hán Việt.',
    sec: [
      ['Tiền tố tạo danh từ', '<table><tr><th>Mảnh</th><th>Tác dụng</th><th>Ví dụ</th></tr><tr><td><span class="th">การ</span> kaan</td><td>động từ → danh từ (sự, việc)</td><td><span class="th">การเรียน</span> việc học, <span class="th">การศึกษา</span> giáo dục</td></tr><tr><td><span class="th">ความ</span> khwaam</td><td>tính từ/động từ trạng thái → danh từ</td><td><span class="th">ความสุข</span> hạnh phúc, <span class="th">ความรัก</span> tình yêu</td></tr><tr><td><span class="th">นัก</span> nắk</td><td>người làm (nhà, -giả)</td><td><span class="th">นักเรียน</span> học sinh, <span class="th">นักร้อง</span> ca sĩ</td></tr><tr><td><span class="th">ผู้</span> ph\'uu^</td><td>người (trang trọng)</td><td><span class="th">ผู้จัดการ</span> giám đốc, quản lý</td></tr><tr><td><span class="th">ช่าง</span> ch\'aang^</td><td>thợ</td><td><span class="th">ช่างตัดผม</span> thợ cắt tóc</td></tr><tr><td><span class="th">โรง</span> rôông</td><td>tòa nhà lớn</td><td><span class="th">โรงเรียน</span> trường, <span class="th">โรงแรม</span> khách sạn, <span class="th">โรงพยาบาล</span> bệnh viện</td></tr></table>'],
      ['Gốc Pali–Sanskrit', 'Giống từ Hán Việt, chúng ghép theo trật tự <b>bổ nghĩa trước, chính sau</b> (ngược với từ thuần Thái): <span class="th">มหา</span> (lớn) + <span class="th">วิทยา</span> (tri thức) + <span class="th">ลัย</span> (nơi) = <span class="th">มหาวิทยาลัย</span> (đại học). <span class="th">ศาสตร์</span> xạat = "học" (khoa): <span class="th">วิทยาศาสตร์</span> khoa học, <span class="th">ประวัติศาสตร์</span> lịch sử, <span class="th">เศรษฐศาสตร์</span> kinh tế học. Lưu ý những từ này thường có phụ âm cuối câm, đánh dấu bằng <span class="th">์</span> (thanthakhát).']
    ],
    vocab: [['การศึกษา','kaan-xựk-xảa','giáo dục'],['ความสุข','khwaam-xụk','hạnh phúc'],['ความคิด','khwaam-khít','suy nghĩ, ý kiến'],['นักร้อง','nắk-róong','ca sĩ'],['ผู้จัดการ','ph\'uu^-chặt-kaan','quản lý'],['โรงพยาบาล','rôông-ph\'á-yaa-baan','bệnh viện'],['มหาวิทยาลัย','má-hảa-wít-thá-yaa-lay','đại học'],['วิทยาศาสตร์','wít-thá-yaa-xạat','khoa học'],['ประวัติศาสตร์','prạ-wặt-xạat','lịch sử'],['เศรษฐกิจ','xệêt-thạ-kịt','kinh tế'],['ประเทศ','prạ-thêêt^','quốc gia'],['ภาษา','ph\'aa-xảa','ngôn ngữ']],
    ex: [
      {t:'mc', q:'<span class="th">ความสวย</span> nghĩa là:', o:['Vẻ đẹp','Người đẹp','Làm đẹp','Rất đẹp'], a:0, e:'ความ + tính từ → danh từ.'},
      {t:'mc', q:'<span class="th">นักเขียน</span> (เขียน = viết) nghĩa là:', o:['Nhà văn','Việc viết','Bút','Bài viết'], a:0, e:'นัก + động từ = người làm việc đó.'},
      {t:'mc', q:'<span class="th">การเดินทาง</span> (เดินทาง = đi lại) nghĩa là:', o:['Việc đi lại, chuyến đi','Người đi đường','Con đường','Xe cộ'], a:0, e:''},
      {t:'mc', q:'<span class="th">โรงแรม</span> nghĩa là:', o:['Khách sạn','Bệnh viện','Trường học','Nhà máy'], a:0, e:''},
      {t:'mc', q:'Mảnh <span class="th">ศาสตร์</span> trong tên các môn học tương đương:', o:['"-học" (khoa học về…)','"người"','"tòa nhà"','"sự việc"'], a:0, e:''},
      {t:'match', p:[['ความสุข','hạnh phúc'],['นักร้อง','ca sĩ'],['โรงพยาบาล','bệnh viện'],['มหาวิทยาลัย','đại học'],['ประวัติศาสตร์','lịch sử']]}
    ]},
  { title: 'Văn phong trang trọng và báo chí',
    intro: 'Cùng một ý, tiếng Thái có nhiều tầng từ theo mức trang trọng, như "ăn / dùng bữa / xơi" trong tiếng Việt, và thêm một tầng riêng dành cho hoàng gia.',
    sec: [
      ['Các tầng từ', '<table><tr><th>Thân mật</th><th>Lịch sự</th><th>Trang trọng</th><th>Hoàng gia</th><th>Nghĩa</th></tr><tr><td><span class="th">กิน</span></td><td><span class="th">ทาน</span></td><td><span class="th">รับประทาน</span></td><td><span class="th">เสวย</span></td><td>ăn</td></tr><tr><td><span class="th">นอน</span></td><td><span class="th">นอน</span></td><td><span class="th">นอน</span></td><td><span class="th">บรรทม</span></td><td>ngủ</td></tr><tr><td><span class="th">ไป</span></td><td><span class="th">ไป</span></td><td><span class="th">เดินทาง</span></td><td><span class="th">เสด็จ</span></td><td>đi</td></tr><tr><td><span class="th">ตาย</span></td><td><span class="th">เสียชีวิต</span></td><td><span class="th">ถึงแก่กรรม</span></td><td><span class="th">สวรรคต</span></td><td>chết, qua đời</td></tr></table>Từ hoàng gia (<span class="th">ราชาศัพท์</span>) bạn chỉ cần nhận ra khi nghe tin tức, không cần dùng.'],
      ['Từ nối của văn viết', '<span class="th">ซึ่ง</span> xưng^ — mà, là (trang trọng hơn ที่) · <span class="th">โดย</span> đôôi — bởi, bằng cách · <span class="th">จึง</span> chưng — vì vậy, nên · <span class="th">ดังนั้น</span> đăng-nắn — do đó · <span class="th">อย่างไรก็ตาม</span> yàang-ray ko^-taam — tuy nhiên · <span class="th">นอกจากนี้</span> nook^-chạak-níi — ngoài ra · <span class="th">เนื่องจาก</span> nưaang^-chạak — do, bởi vì.'],
      ['Bị động: ถูก và ได้รับ', 'Giống hệt "bị" và "được" của tiếng Việt. <span class="th">ถูก</span> cho việc không mong muốn: <span class="th">เขาถูกตำรวจจับ</span> — Anh ta bị cảnh sát bắt. <span class="th">ได้รับ</span> cho việc tốt: <span class="th">เธอได้รับรางวัล</span> — Cô ấy được nhận giải.']
    ],
    vocab: [['รับประทาน','rắp-prạ-thaan','dùng bữa (trang trọng)'],['เสียชีวิต','xỉaa-ch\'ii-wít','qua đời'],['ซึ่ง','xưng^','mà, là'],['จึง','chưng','vì vậy'],['ดังนั้น','đăng-nắn','do đó'],['อย่างไรก็ตาม','yàang-ray ko^-taam','tuy nhiên'],['นอกจากนี้','nook^-chạak-níi','ngoài ra'],['เนื่องจาก','nưaang^-chạak','do, bởi vì'],['ถูก','thụuk','bị'],['ได้รับ','đay^-rắp','được nhận'],['รัฐบาล','rắt-thạ-baan','chính phủ'],['ประชุม','prạ-ch\'um','họp']],
    ex: [
      {t:'mc', q:'Dạng trang trọng của <span class="th">กิน</span> trong thư mời là:', o:['<span class="th">รับประทาน</span>','<span class="th">เสวย</span>','<span class="th">ดื่ม</span>','<span class="th">นอน</span>'], a:0, e:'เสวย chỉ dùng cho hoàng gia.'},
      {t:'mc', q:'<span class="th">เขาถูกหมากัด</span> (กัด = cắn) nghĩa là:', o:['Anh ấy bị chó cắn','Anh ấy cắn chó','Chó của anh ấy cắn','Anh ấy được chó cắn'], a:0, e:'ถูก = bị.'},
      {t:'mc', q:'Từ nào nghĩa là "tuy nhiên"?', o:['<span class="th">อย่างไรก็ตาม</span>','<span class="th">นอกจากนี้</span>','<span class="th">ดังนั้น</span>','<span class="th">เนื่องจาก</span>'], a:0, e:''},
      {t:'mc', q:'Tin tức viết <span class="th">เสียชีวิต</span> nghĩa là:', o:['qua đời','bị thương','mất tích','được cứu'], a:0, e:''},
      {t:'mc', q:'<span class="th">ฝนตกหนัก ถนนจึงปิด</span> nghĩa là:', o:['Mưa to nên đường bị đóng','Đường đóng nên mưa to','Mưa to nhưng đường vẫn mở','Nếu mưa to đường sẽ đóng'], a:0, e:'จึง = vì vậy, đứng trước động từ.'},
      {t:'match', p:[['ซึ่ง','mà, là'],['จึง','vì vậy'],['นอกจากนี้','ngoài ra'],['เนื่องจาก','do, bởi vì'],['ได้รับ','được nhận']]}
    ]},
  { title: 'Đọc hiểu: bản tin thời tiết',
    intro: 'Bản tin mẫu viết theo văn phong báo chí Thái (nội dung minh họa, không phải tin thật). Chú ý các từ nối trang trọng vừa học.',
    reading: {
      th: 'กรมอุตุนิยมวิทยาประกาศว่า ในสัปดาห์หน้าจะมีฝนตกหนักในหลายจังหวัดทางภาคใต้ ประชาชนที่อาศัยอยู่ใกล้แม่น้ำควรติดตามข่าวสารอย่างใกล้ชิด นอกจากนี้ ชาวประมงไม่ควรออกเรือในช่วงนี้ เนื่องจากคลื่นลมแรง อย่างไรก็ตาม คาดว่าสภาพอากาศจะดีขึ้นในต้นเดือนหน้า',
      vi: 'Cục Khí tượng thông báo rằng tuần tới sẽ có mưa lớn ở nhiều tỉnh miền Nam. Người dân sống gần sông nên theo dõi tin tức chặt chẽ. Ngoài ra, ngư dân không nên ra khơi trong thời gian này do sóng gió mạnh. Tuy nhiên, dự báo thời tiết sẽ tốt lên vào đầu tháng sau.'},
    sec: [],
    vocab: [['กรมอุตุนิยมวิทยา','krôm ụ-tụ-ní-yôm-wít-thá-yaa','Cục Khí tượng'],['ประกาศ','prạ-kạat','thông báo'],['สัปดาห์','xặp-đaa','tuần'],['จังหวัด','chăng-wặt','tỉnh'],['ภาคใต้','ph\'aak^-tay^','miền Nam'],['ประชาชน','prạ-ch\'aa-ch\'ôn','người dân'],['อาศัย','aa-xảy','sinh sống'],['ติดตาม','tịt-taam','theo dõi'],['ชาวประมง','ch\'aaw-prạ-mông','ngư dân'],['คลื่น','khlưưn^','sóng'],['คาดว่า','khaat^-waa^','dự đoán rằng'],['สภาพอากาศ','xạ-ph\'aap^ aa-kạat','tình hình thời tiết']],
    ex: [
      {t:'mc', q:'Ai đưa ra thông báo?', o:['Cục Khí tượng','Chính phủ','Ngư dân','Cảnh sát'], a:0, e:''},
      {t:'mc', q:'Mưa lớn ở đâu?', o:['Nhiều tỉnh miền Nam','Bangkok','Miền Bắc','Toàn quốc'], a:0, e:'<span class="th">หลายจังหวัดทางภาคใต้</span>'},
      {t:'mc', q:'Ai được khuyên theo dõi tin tức chặt chẽ?', o:['Người dân sống gần sông','Khách du lịch','Học sinh','Nông dân'], a:0, e:''},
      {t:'mc', q:'Vì sao ngư dân không nên ra khơi?', o:['Sóng gió mạnh','Hết mùa cá','Tàu bị hỏng','Có lệnh cấm'], a:0, e:'<span class="th">เนื่องจากคลื่นลมแรง</span>'},
      {t:'mc', q:'Khi nào thời tiết được dự báo tốt lên?', o:['Đầu tháng sau','Cuối tuần này','Tuần tới','Cuối năm'], a:0, e:''},
      {t:'mc', q:'<span class="th">อย่างไรก็ตาม</span> trong bài dùng để:', o:['Chuyển sang ý trái ngược (tin tốt)','Bổ sung ý cùng chiều','Nêu nguyên nhân','Kết luận'], a:0, e:''}
    ]}
  ],
  ws: [
    {h:'Tạo từ mới', i:'Ghép การ / ความ / นัก với từ cho sẵn, rồi viết nghĩa.',
     items:[['___ + ร้อง (hát)','นักร้อง — ca sĩ'],['___ + รัก (yêu)','ความรัก — tình yêu'],['___ + ทำงาน (làm việc)','การทำงาน — việc làm việc'],['___ + กีฬา (thể thao)','นักกีฬา — vận động viên'],['___ + เร็ว (nhanh)','ความเร็ว — tốc độ'],['___ + ประชุม (họp)','การประชุม — cuộc họp'],['___ + ท่องเที่ยว (du lịch)','นักท่องเที่ยว — khách du lịch / การท่องเที่ยว — du lịch'],['___ + ร้อน (nóng)','ความร้อน — sức nóng']]},
    {h:'Chuyển sang văn trang trọng', i:'Viết lại bằng từ trang trọng hơn.',
     items:[['เชิญกินข้าวครับ','เชิญรับประทานอาหารครับ'],['เขาตายเมื่อวาน','เขาเสียชีวิตเมื่อวาน'],['ฝนตกหนัก ก็เลยยกเลิก','ฝนตกหนัก จึงยกเลิก / ดังนั้นจึงยกเลิก'],['แต่ว่า…','อย่างไรก็ตาม…'],['แล้วก็…','นอกจากนี้…'],['เพราะ…','เนื่องจาก…']]},
    {h:'Đọc hiểu tin tức', i:'Đọc bản tin mẫu (nội dung minh họa) và trả lời.',
     text:'กระทรวงสาธารณสุขแนะนำให้ประชาชนดื่มน้ำอย่างน้อยวันละแปดแก้ว เนื่องจากช่วงนี้อากาศร้อนจัด อุณหภูมิในกรุงเทพฯ สูงถึงสี่สิบองศา นอกจากนี้ ผู้สูงอายุและเด็กเล็กควรหลีกเลี่ยงการออกไปข้างนอกในช่วงบ่าย อย่างไรก็ตาม คาดว่าอากาศจะเย็นลงเมื่อเข้าสู่ฤดูฝนในเดือนหน้า',
     items:[['Cơ quan nào đưa ra lời khuyên?','Bộ Y tế (กระทรวงสาธารณสุข)'],['Nên uống bao nhiêu nước mỗi ngày?','Ít nhất 8 ly'],['Nhiệt độ ở Bangkok lên tới bao nhiêu?','40 độ'],['Ai nên tránh ra ngoài buổi chiều?','Người cao tuổi và trẻ nhỏ'],['Khi nào trời sẽ mát hơn?','Khi vào mùa mưa, tháng sau']]},
    {h:'Viết', i:'Viết một đoạn 120–150 chữ, dùng ít nhất 3 từ nối trang trọng.',
     items:[['Giới thiệu về thành phố bạn đang sống (dùng ซึ่ง, นอกจากนี้, อย่างไรก็ตาม)','(tự viết)']]}
  ]}
];

if (typeof module !== 'undefined') module.exports = { STAGES: STAGES, TONES: TONES };
