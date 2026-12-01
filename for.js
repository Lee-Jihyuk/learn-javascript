// 반복문: 특정 조건에 따라 똑같은 기능을 반복해서 수행하는 것
/**
 * for 문
 * - 세 가지 구성요소: 초기화, 반복 조건식, 증감식
 */
let i;
for (i = 0; i < 10; i++) {
  console.log(`${i}번째 실행 중`);
}
// 예상하는 마지막 i값: 10
// for문 안에서 지역변수로 선언하면 for문을 벗어나면 사용못함
// for문 실행 이전에 전역변수로 미리 선언해 놓고 for문을 실행
console.log(`예상하는 마지막 i: ${i}`);

// forEach
const hot = ["강타","문희준","이재원","토니안","장우혁"];
console.log("🚀 ~ hot:", hot);

// 메서드: 함수
hot.forEach((member, i) => {
  console.log(`${i}번째 멤버: ${member} 짱`);
})