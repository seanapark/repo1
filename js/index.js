// 홈 페이지 전용
{
const teachingMethods = [
  {
    stage: '수업 직후',
    summary: '오늘 배운 내용은 그날 확인합니다',
    description: '매 수업이 끝날 때 짧은 단원 시험을 봅니다. 배운 개념을 학생이 문제에 적용할 수 있는지 확인합니다.'
  },
  {
    stage: '문항별 분석',
    summary: '점수에서 한 걸음 더 들어갑니다',
    description: '틀린 문항을 하나씩 짚어 학생마다 막히는 유형을 찾습니다. 어떤 내용을 다음 수업에서 다시 다룰지도 이때 정합니다.'
  },
  {
    stage: '당일 안내',
    summary: '다음에 다룰 유형까지 공유합니다',
    description: '학부모님께 시험 결과와 틀린 문항을 그날 전달합니다. 다음 수업에서 다시 다룰 유형도 함께 안내합니다.'
  }
];

class Component extends DCLogic {
  renderVals() {
    return {
      methods: teachingMethods.map((method, index) => {
        const expanded = this.state.openMethod === index;
        return {
          ...method,
          expanded: String(expanded),
          hidden: String(!expanded),
          toggle: () => this.setState(state => ({ openMethod: state.openMethod === index ? null : index }))
        };
      }),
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
