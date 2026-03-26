// ── 상태 ──────────────────────────────────────────────
let todos = [];           // [{ id, text, completed, createdAt }]
let currentFilter = 'all'; // 'all' | 'active' | 'completed'

// ── localStorage ──────────────────────────────────────
function loadTodos() {
  try {
    todos = JSON.parse(localStorage.getItem('todos')) || [];
  } catch {
    todos = [];
  }
}

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// ── CRUD ──────────────────────────────────────────────
function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  todos.unshift({
    id: Date.now(),
    text: trimmed,
    completed: false,
    createdAt: new Date().toISOString(),
  });
  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();
    renderTodos();
  }
}

function deleteTodo(id) {
  // 삭제 애니메이션 후 제거
  const item = document.querySelector(`[data-id="${id}"]`);
  if (item) {
    item.classList.add('removing');
    item.addEventListener('animationend', () => {
      todos = todos.filter(t => t.id !== id);
      saveTodos();
      renderTodos();
    }, { once: true });
  }
}

function clearCompleted() {
  todos = todos.filter(t => !t.completed);
  saveTodos();
  renderTodos();
}

// ── 렌더링 ────────────────────────────────────────────
function renderTodos() {
  const list = document.getElementById('todo-list');
  const emptyState = document.getElementById('empty-state');
  const footerInfo = document.getElementById('footer-info');

  // 필터 적용
  const filtered = todos.filter(todo => {
    if (currentFilter === 'active')    return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true;
  });

  list.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.classList.remove('hidden');
    footerInfo.classList.add('hidden');
  } else {
    emptyState.classList.add('hidden');
    footerInfo.classList.remove('hidden');

    filtered.forEach(todo => {
      const li = document.createElement('li');
      li.className = `todo-item${todo.completed ? ' completed' : ''}`;
      li.dataset.id = todo.id;

      li.innerHTML = `
        <input
          type="checkbox"
          class="todo-checkbox"
          ${todo.completed ? 'checked' : ''}
          aria-label="완료 토글"
        />
        <span class="todo-text flex-1 text-sm text-gray-700 dark:text-gray-200 break-all">
          ${escapeHtml(todo.text)}
        </span>
        <button class="todo-delete" aria-label="삭제">
          <i class="fa-solid fa-xmark text-sm"></i>
        </button>
      `;

      // 이벤트 바인딩
      li.querySelector('.todo-checkbox').addEventListener('change', () => toggleTodo(todo.id));
      li.querySelector('.todo-delete').addEventListener('click', () => deleteTodo(todo.id));

      list.appendChild(li);
    });
  }

  updateCounter();
}

function updateCounter() {
  const remaining = todos.filter(t => !t.completed).length;
  const el = document.getElementById('remaining-count');
  el.textContent = `${remaining}개 남음`;
}

// ── 유틸 ──────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── 다크모드 ──────────────────────────────────────────
function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = saved ? saved === 'dark' : prefersDark;

  document.documentElement.classList.toggle('dark', isDark);
  updateThemeIcon(isDark);
}

function updateThemeIcon(isDark) {
  const icon = document.getElementById('theme-icon');
  icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

// ── 초기화 ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadTodos();
  initTheme();
  renderTodos();

  // 다크모드 토글
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark);
  });

  // 추가 버튼
  document.getElementById('add-btn').addEventListener('click', () => {
    const input = document.getElementById('todo-input');
    addTodo(input.value);
    input.value = '';
    input.focus();
  });

  // Enter 키 입력
  document.getElementById('todo-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      document.getElementById('add-btn').click();
    }
  });

  // 필터 탭
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTodos();
    });
  });

  // 완료 항목 일괄 삭제
  document.getElementById('clear-completed').addEventListener('click', clearCompleted);
});
