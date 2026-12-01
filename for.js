// 반복문: 특정 조건에 따라 똑같은 기능을 반복해서 수행하는 것
/**
 * for 문
 * - 세 가지 구성요소: 초기화, 반복 조건식, 증감식
 */
let i;
for (i = 0; i < 10; i++) {
  console.log(`${i}번째 실행 중`);
}

/**
 * 예상하는 마지막 i값: 10
 * for문 안에서 지역변수로 선언하면 for문을 벗어나면 사용못함
 * for문 실행 이전에 전역변수로 미리 선언해 놓고 for문을 실행
 */
console.log(`예상하는 마지막 i: ${i}`);

// forEach: 배열을 순회하면서 각 요소들을 조작할 수 있는 함수
const hot = ["강타","문희준","이재원","토니안","장우혁"];
console.log("🚀 ~ hot:", hot);

// 메서드: 함수
hot.forEach((member, i) => {
  console.log(`${i}번째 멤버: ${member} 짱`);
})

const resceneMembers = ["wony","liv","minami","may","zena"];
console.log("🚀 ~ resceneMembers:", resceneMembers);

/**
 * 자주 사용되는 배열함수
 * - map: 기존 배열을 조작해서 새로운 배열을 리턴
 * - filter: 배열안의 요소들 중에서 특정 조건을 만족하는
 *           요소들을 묶어서 해로운 배열로 리턴
 */
const emojiMembers = resceneMembers.map((member) => `${member}❤️`);
console.log("🚀 ~ emojiMembers:", emojiMembers);

const filteredMembers = resceneMembers.filter((member) => member.length >= 4);
console.log("🚀 ~ filteredMembers:", filteredMembers);
