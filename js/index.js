// 홈 페이지 전용
{
const teachingMethods = [
  {
    question: '어떻게 가르치나요?',
    summary: '개념을 문제에 연결하는 힘을 기릅니다.',
    description: '핵심 개념이 왜 성립하는지부터 설명합니다. 기본 문제에서 개념을 확인한 뒤, 어려운 문제에서 어떤 개념을 꺼내 써야 하는지 연습합니다.'
  },
  {
    question: '배운 내용은 어떻게 확인하나요?',
    summary: '매 수업 끝에 시험을 봅니다.',
    description: '그날 배운 내용을 문제로 확인합니다. 틀린 문항을 하나씩 살펴 학생마다 막히는 유형과 다음 수업에서 다시 볼 부분을 찾습니다.'
  },
  {
    question: '학부모는 결과를 어떻게 받나요?',
    summary: '시험 결과와 다시 볼 유형을 그날 전합니다.',
    description: '시험 결과와 함께 어떤 문항을 틀렸는지, 다음 수업에서 어떤 유형을 다시 볼지 학부모님께 알려드립니다.'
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
