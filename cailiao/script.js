const tocItems = Array.from(document.querySelectorAll('.toc-item'));
const chapters = Array.from(document.querySelectorAll('.chapter'));
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentIndex = 0;

// 初始化：只显示当前页
function initPage() {
    chapters.forEach((ch, idx) => {
        ch.style.display = idx === currentIndex ? 'block' : 'none';
    });
    tocItems.forEach((t, idx) => {
        t.classList.toggle('active', idx === currentIndex);
    });
    updateButtons();
}

// 切换页面（稳定无闪回）
function goToChapter(newIndex) {
    // 隐藏所有
    chapters.forEach(ch => ch.style.display = 'none');
    // 显示目标
    chapters[newIndex].style.display = 'block';

    // 目录高亮
    tocItems.forEach(t => t.classList.remove('active'));
    tocItems[newIndex].classList.add('active');

    currentIndex = newIndex;
    updateButtons();
}

// 目录点击
tocItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        goToChapter(index);
    });
});

// 上一页
prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        goToChapter(currentIndex - 1);
    }
});

// 下一页
nextBtn.addEventListener('click', () => {
    if (currentIndex < chapters.length - 1) {
        goToChapter(currentIndex + 1);
    }
});

// 首尾按钮禁用
function updateButtons() {
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === chapters.length - 1;
}

// 初始化执行
initPage();

// ========== 搜索功能（稳定不破坏跳转） ==========
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', function () {
    const key = this.value.trim().toLowerCase();

    // 清除旧高亮
    chapters.forEach(ch => {
        ch.querySelectorAll('.highlight').forEach(el => el.outerHTML = el.innerHTML);
    });

    if (!key) {
        initPage();
        tocItems.forEach(item => item.style.display = "block");
        return;
    }

    // 过滤目录
    tocItems.forEach(item => {
        const text = item.innerText.toLowerCase();
        item.style.display = text.includes(key) ? "block" : "none";
    });

    // 内容匹配+高亮
    chapters.forEach(ch => {
        const text = ch.innerText.toLowerCase();
        if (text.includes(key)) {
            ch.style.display = "block";
            const reg = new RegExp(`(${key})`, "gi");
            ch.innerHTML = ch.innerHTML.replace(reg, '<span class="highlight">$1</span>');
        } else {
            ch.style.display = "none";
        }
    });
});