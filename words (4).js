/* words.js - dữ liệu game "Tìm đồ vật: Du lịch bốn thành phố" (Bangkok · London · Sydney · Tokyo)
   Mỗi đồ vật: w = câu/cụm từ học sinh phải đọc, lab = tên ngắn hiện ở bảng kết quả, vi = nghĩa tiếng Việt,
   prompt = câu hỏi hiện trên màn hình đọc, e = emoji, x,y,s = vị trí và cỡ (khung 960x540),
   alt = cách máy có thể "nghe nhầm" nhưng vẫn tính đúng, dis = từ gây nhiễu khi chọn chế độ ghép câu,
   area/ring = vùng bấm và vòng khoanh cho đồ vật lớn. Thêm -ed: visit -> visited, watch -> watched, climb -> climbed. */
const GAME_DATA = {
  scenes: [
    { id: 'bkk', name: 'Bangkok', icon: '🛕', snd: 'Thái Lan', bg: 'bkk', items: [
      { w: 'Bangkok', lab: 'Bangkok', icon: '📍', vi: 'thủ đô của Thái Lan', alt: ['bang cock', 'bankok', 'bang kok', 'bangkock'], big: 1, area: { r: [75, 227, 190, 58] }, ring: [170, 256, 108, 40] },
      { w: 'I visited the temple.', lab: 'visit the temple', prompt: 'What did you do there?', vi: 'thăm ngôi đền', e: '🛕', x: 650, y: 385, s: 120, dis: ['visit', 'watched'] },
      { w: 'I watched a show.', lab: 'watch a show', prompt: 'What did you do there?', vi: 'xem một buổi biểu diễn', e: '🎭', x: 420, y: 360, s: 76, dis: ['watch', 'visited'] },
      { w: 'last summer', lab: 'last summer', vi: 'mùa hè năm ngoái', e: '🌞', x: 800, y: 105, s: 90, alt: ['last sumer'] } ] },
    { id: 'ldn', name: 'London', icon: '🕰️', snd: 'Anh', bg: 'ldn', items: [
      { w: 'London', lab: 'London', icon: '📍', vi: 'thủ đô của nước Anh', alt: ['landon', 'londen', 'lon don'], big: 1, area: { r: [705, 302, 190, 58] }, ring: [800, 331, 108, 40] },
      { w: 'I watched a show.', lab: 'watch a show', prompt: 'What did you do there?', vi: 'xem một buổi biểu diễn', e: '🎭', x: 235, y: 355, s: 76, dis: ['watch', 'climbed'] },
      { w: 'last weekend', lab: 'last weekend', vi: 'cuối tuần trước', e: '📅', x: 560, y: 340, s: 76, alt: ['last week end'] },
      { w: 'last summer', lab: 'last summer', vi: 'mùa hè năm ngoái', e: '🌞', x: 860, y: 105, s: 80, alt: ['last sumer'] } ] },
    { id: 'syd', name: 'Sydney', icon: '🎭', snd: 'Úc', bg: 'syd', items: [
      { w: 'Sydney', lab: 'Sydney', icon: '📍', vi: 'thành phố lớn của nước Úc', alt: ['sidney', 'sidni', 'sid knee'], big: 1, area: { r: [55, 272, 190, 58] }, ring: [150, 301, 108, 40] },
      { w: 'I watched a show.', lab: 'watch a show', prompt: 'What did you do there?', vi: 'xem một buổi biểu diễn', e: '🎭', x: 430, y: 350, s: 70, dis: ['watch', 'visited'] },
      { w: 'last weekend', lab: 'last weekend', vi: 'cuối tuần trước', e: '📅', x: 680, y: 335, s: 72, alt: ['last week end'] },
      { w: 'I climbed the mountain.', lab: 'climb the mountain', prompt: 'What did you do there?', vi: 'leo núi', e: '⛰️', x: 840, y: 320, s: 170, dis: ['climb', 'temple'] } ] },
    { id: 'tyo', name: 'Tokyo', icon: '🗼', snd: 'Nhật Bản', bg: 'tyo', items: [
      { w: 'Tokyo', lab: 'Tokyo', icon: '📍', vi: 'thủ đô của Nhật Bản', alt: ['tokio', 'toki o', 'to kyo'], big: 1, area: { r: [55, 302, 190, 58] }, ring: [150, 331, 108, 40] },
      { w: 'I visited the temple.', lab: 'visit the temple', prompt: 'What did you do there?', vi: 'thăm ngôi đền', e: '⛩️', x: 340, y: 370, s: 120, dis: ['visit', 'climbed'] },
      { w: 'I climbed the mountain.', lab: 'climb the mountain', prompt: 'What did you do there?', vi: 'leo núi', big: 1, icon: '🗻', area: { r: [520, 160, 360, 260] }, ring: [700, 300, 185, 150], dis: ['climb', 'temple'] },
      { w: 'last summer', lab: 'last summer', vi: 'mùa hè năm ngoái', e: '🌞', x: 880, y: 100, s: 80, alt: ['last sumer'] } ] }
  ]
};
