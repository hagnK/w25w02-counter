let count = 0;

const countEl = document.getElementById("count");
const incBtn = document.getElementById("inc");
const decBtn = document.getElementById("dec");
const resetBtn = document.getElementById("reset");

function render() {
  countEl.textContent = count;
}

// 클릭 이벤트를 기다리고 있다 > click 이벤트
// 클릭 이벤트가 발생시 함수를 발생
incBtn.addEventListener("click", () => {  
  count++;            // () 파라미터가 없다,=> 화살표 함수
  render();
});

decBtn.addEventListener("click", () => {
    if(count > 0){
        count--;
        render();
    }
});

resetBtn.addEventListener("click", () => {
  count = 0;
  render();
});

render();
