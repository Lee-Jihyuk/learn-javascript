// 논리연산자 - Logical operators

/**
 * 관리자 페이지 접근 조건
 * 1. 로그인 된 상태일 것
 * 2. role이 admin일 것
 */

const user = {
  isLoggedin: true,   // 로그인 여부
  role: "user"        // user, guest, admin
}

// 관리자 페이지 접근 체크
if (user.isLoggedin && user.role === "admin") {
  // 관리자 페이지의 접근이 가능한 상태
  console.log("✅ 관리자페이지 접근 가능");
} else {
  // 관리자 페이지의 접근이 불가능한 상태
  console.log("❌ 관리자페이지 접근 불가능");
}

/**
 * 회원만 접근이 가능한 페이지
 * - 조건1: 로그인 된 상태일 것
 * - 조건2: role이 admin일 것
 */
if (user.isLoggedin || user.role === "admin") {
  // 페이지 접근이 가능한 상태
  console.log("☑️ 회원페이지 접근 가능");
} else {
  // 페이지 접근이 불가능한 상태
  console.log("❌ 회원페이지 접근 불가능");
}

// const userInput = window.prompt("당신의 이름은?")

// if (!userInput.trim()) {
//   // 사용자가 입력한 값이 없는 경우
//   alert("값을 입력해주셔야 합니다.");

// } else {
//   // 사용자가 입력한 값이 있는 경우
//   console.log("🚀 ~ userInput:", userInput);
// }

// Default parameter: 값이 전달되지 않는 함수의 파라미터의
// 기본값을 설정하는 방법

const double = (num) => num * 2;
const result = double(20);
console.log("🚀 ~ result:", result);

// Object Destructuring (구조분해할당)
// 배열, 객체에서 각각의 값을 손쉽게 변수에 할당하는 방법
const colors = ["red", "blue"];

const [color2, color1] = colors;
console.log("🚀 ~ color1:", color1);
console.log("🚀 ~ color2:", color2);

const player = {
  name: "이지혁",
  tier: "다이아몬드",
  level: 3
}

// const playerName = player.name;
// const tier = player.tier;

const {tier, name: playerName} = player
console.log("🚀 ~ playerName:", playerName)
console.log("🚀 ~ tier:", tier)
