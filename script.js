
// 1. 정답 숫자 만들기
let answer = Math.floor(Math.random() * 100) + 1;

// 2. 시도 횟수
let count = 0;

// 3. 정답 확인 함수
function checkAnswer() {

  // 입력한 숫자 가져오기
  let guess = Number(document.getElementById("guess").value);

  // 입력값 확인
  if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
    document.getElementById("message").textContent =
      "1부터 100 사이의 정수를 입력하세요!";
    return;
  }

  // 시도 횟수 증가
  count++;

  // 정답 비교
  if (guess === answer) {
    document.getElementById("message").textContent =
      "🎉 정답입니다! " + count + "번 만에 성공!";
  }
  else if (guess < answer) {
    document.getElementById("message").textContent =
      "UP! 더 큰 숫자입니다. (시도: " + count + "회)";
  }
  else {
    document.getElementById("message").textContent =
      "DOWN! 더 작은 숫자입니다. (시도: " + count + "회)";
  }
}

// 4. 게임 다시 시작하기
function restartGame() {
  answer = Math.floor(Math.random() * 100) + 1;
  count = 0;

  document.getElementById("guess").value = "";
  document.getElementById("message").textContent =
    "새로운 게임을 시작하세요!";
}
