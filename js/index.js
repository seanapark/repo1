// 홈 페이지 전용
{
class Component extends DCLogic {
  renderVals() {
    return {
      notices: [
        { title: '12월 시간표 변경 안내', date: '11.27' },
        { title: '겨울방학 특강 신청 시작', date: '11.20' },
        { title: '기말고사 대비 주말 보강 일정', date: '11.13' }
      ]
    };
  }
}
window.Component = Component;
}
