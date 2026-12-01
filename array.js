// 배열: 순서를 가진 데이터들의 집합
const daysOfWeek = ["월요일","화요일","수요일","목요일","금요일","토요일","일요일"];
console.log("🚀 ~ daysOfWeek:", daysOfWeek);

const today = daysOfWeek[1];
console.log("🚀 ~ today:", today);

// 배열에서 pickle 요소를 뽑아와서 콘솔에 출력하기
const agentList = ["claude","chatGPT","gemini","canva ai","antigravity","hermes","openclaw","pickle"];
console.log(agentList[6]);
console.log(agentList[agentList.length - 1]);

// 객체: key와 value로 구성된 속성들의 묶음
const player = {
  name: "이지혁",
  level: 3,
  tier: "챌린저"
}
console.log("🚀 ~ player:", player);
console.log(player["tier"]);
console.log(player.tier);   // 권장⭐