
// 오늘 날짜를 화면에 보여 주기
const todayDate = document.getElementById("todayDate");

const today = new Date();

todayDate.textContent =
    today.getFullYear() + "년 " +
    (today.getMonth() + 1) + "월 " +
    today.getDate() + "일";


// 필요한 HTML 요소 가져오기
const todoInput = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");
const progressMessage = document.getElementById("progressMessage");

const praiseEmoji = document.getElementById("praiseEmoji");
const praiseTitle = document.getElementById("praiseTitle");
const praiseText = document.getElementById("praiseText");

const emptyMessage = document.getElementById("emptyMessage");


// 할 일 추가 함수
function addTodo() {

    // 입력한 글자 가져오기
    const text = todoInput.value.trim();

    // 아무것도 입력하지 않았다면 알려 주기
    if (text === "") {
        alert("할 일을 먼저 적어 주세요! 😊");
        todoInput.focus();
        return;
    }

    // 새로운 할 일 상자 만들기
    const li = document.createElement("li");
    li.className = "todo-item";

    // 체크박스와 글자 넣기
    const label = document.createElement("label");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-check";

    const span = document.createElement("span");
    span.textContent = text;

    label.appendChild(checkbox);
    label.appendChild(span);

    // 삭제 버튼 만들기
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "삭제";
    deleteButton.className = "delete-button";

    // 할 일 상자에 넣기
    li.appendChild(label);
    li.appendChild(deleteButton);

    // 목록에 추가하기
    todoList.appendChild(li);

    // 입력창 비우기
    todoInput.value = "";

    // 새 할 일이 생겼으니 진행 상황 다시 계산
    updateProgress();

    // 입력창에 다시 커서 놓기
    todoInput.focus();
}


// 추가 버튼을 누르면 할 일 추가
addButton.addEventListener("click", addTodo);


// 엔터 키를 눌러도 할 일 추가
todoInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTodo();
    }

});


// 할 일 목록에서 체크하거나 삭제할 때 실행
todoList.addEventListener("click", function(event) {

    const target = event.target;

    // 삭제 버튼을 눌렀을 때
    if (target.classList.contains("delete-button")) {

        const item = target.closest(".todo-item");

        // 해당 할 일 삭제
        item.remove();

        // 달성률 다시 계산
        updateProgress();
    }

});


// 체크박스가 바뀌면 실행
todoList.addEventListener("change", function(event) {

    if (event.target.classList.contains("todo-check")) {

        const checkbox = event.target;

        const item = checkbox.closest(".todo-item");

        // 체크했으면 완료 표시
        if (checkbox.checked) {

            item.classList.add("completed");

            // 칭찬 애니메이션
            praiseEmoji.textContent = "🎉";

            praiseTitle.textContent = "정말 잘했어!";

            praiseText.textContent =
                "하나를 해냈어! 너는 정말 멋진 사람이야 💗";

        } else {

            // 체크를 풀면 완료 표시 제거
            item.classList.remove("completed");

            praiseEmoji.textContent = "🐰";

            praiseTitle.textContent = "다시 도전해 보자!";

            praiseText.textContent =
                "괜찮아! 천천히 해도 충분히 잘하고 있어.";

        }

        // 진행 상황 업데이트
        updateProgress();

    }

});


// 달성률을 계산하는 함수
function updateProgress() {

    // 모든 할 일 가져오기
    const items = document.querySelectorAll(".todo-item");

    // 전체 할 일 개수
    const total = items.length;

    // 완료한 할 일 개수
    const completed = document.querySelectorAll(
        ".todo-check:checked"
    ).length;

    // 달성률 계산
    let percent = 0;

    if (total > 0) {
        percent = Math.round((completed / total) * 100);
    }

    // 화면에 숫자 표시
    progressText.textContent =
        completed + "개 / " + total + "개 완료!";

    progressPercent.textContent = percent + "%";

    // 무지개 게이지 채우기
    progressBar.style.width = percent + "%";

    // 할 일이 없으면 안내 문구 보여 주기
    emptyMessage.style.display =
        total === 0 ? "block" : "none";


    // 달성률에 따라 칭찬 문구 바꾸기
    if (total === 0) {

        progressMessage.textContent =
            "새로운 할 일을 추가해 볼까요? 🌷";

        praiseEmoji.textContent = "🐰";

        praiseTitle.textContent = "오늘도 파이팅!";

        praiseText.textContent =
            "작은 시작도 정말 멋진 일이야!";

    }

    else if (percent === 100) {

        progressMessage.textContent =
            "와! 오늘의 미션을 모두 성공했어! 🎊";

        praiseEmoji.textContent = "🏆";

        praiseTitle.textContent =
            "오늘의 할 일 올 클리어!";

        praiseText.textContent =
            "정말 대단해! 오늘 하루도 최고야! 💖";

    }

    else if (percent >= 50) {

        progressMessage.textContent =
            "절반 이상 성공했어! 조금만 더 힘내자! 💪";

    }

    else if (percent > 0) {

        progressMessage.textContent =
            "좋은 출발이야! 하나씩 해 보자! 🌱";

    }

    else {

        progressMessage.textContent =
            "첫 번째 할 일을 시작해 볼까? 🌈";

    }

}


// 처음 화면을 열었을 때 진행 상황 계산
updateProgress();
