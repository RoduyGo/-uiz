/**
 * TUTUONG QUIZ APP - LOGIC ENGINE
 * Single Page Application with Local Storage, Shuffling, Bookmarks, and Vietnamese Text Search
 */

// --- STATE MANAGEMENT ---
let originalQuestions = []; // Source questions (120 questions from questions-data.js or upload)
let activeQuestions = [];   // Questions currently filtered/ordered for the quiz
let currentIndex = 0;       // Current question index in activeQuestions
let userAnswers = {};       // Format: { questionId: { selectedIndex: X, isCorrect: Y, answerText: Z, shuffledIndexes: [] } }
let bookmarks = new Set();  // Set of question IDs
let quizMode = 'sequential'; // 'sequential', 'shuffle', 'errors', 'bookmarks'
let selectedChapter = 'all'; // 'all', '1', '2'
let searchQuery = '';

// Stats
let currentStreak = 0;
let bestStreak = 0;
let startTime = Date.now();
let timerInterval = null;

// --- DOM ELEMENTS ---
const elements = {
    // Navigation & Sidebar
    qGrid: document.getElementById('question-grid'),
    searchInput: document.getElementById('search-input'),
    navHeader: document.getElementById('nav-header'),
    
    // Top Bar & Controls
    chapterSelect: document.getElementById('chapter-select'),
    modeSelect: document.getElementById('mode-select'),
    themeToggle: document.getElementById('theme-toggle'),
    resetBtn: document.getElementById('reset-btn'),
    importBtn: document.getElementById('import-btn'),
    fileInput: document.getElementById('file-input'),
    
    // Stats Board
    statAttempted: document.getElementById('stat-attempted'),
    statCorrect: document.getElementById('stat-correct'),
    statIncorrect: document.getElementById('stat-incorrect'),
    statStreak: document.getElementById('stat-streak'),
    statAccuracy: document.getElementById('stat-accuracy'),
    statTime: document.getElementById('stat-time'),
    
    // Quiz Card
    quizCard: document.getElementById('quiz-card'),
    progressFill: document.getElementById('progress-fill'),
    qBadge: document.getElementById('q-badge'),
    bookmarkBtn: document.getElementById('bookmark-btn'),
    qText: document.getElementById('question-text'),
    optionsList: document.getElementById('options-list'),
    feedbackBox: document.getElementById('feedback-box'),
    
    // Navigation Buttons
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn')
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadQuestions();
    initEventListeners();
    startTimer();
});

// Load theme preference
function initTheme() {
    const savedTheme = localStorage.getItem('quiz_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleUI(savedTheme);
}

// Switch Light / Dark Mode
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('quiz_theme', newTheme);
    updateThemeToggleUI(newTheme);
}

function updateThemeToggleUI(theme) {
    if (elements.themeToggle) {
        const icon = elements.themeToggle.querySelector('.theme-toggle-icon');
        icon.textContent = theme === 'dark' ? '☀️' : '🌙';
        elements.themeToggle.title = theme === 'dark' ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối';
    }
}

// Load questions from initialQuestions (from questions-data.js) or localStorage
function loadQuestions() {
    // Check if custom questions are saved in localStorage
    const savedQuestions = localStorage.getItem('quiz_custom_questions');
    if (savedQuestions) {
        try {
            originalQuestions = JSON.parse(savedQuestions);
        } catch (e) {
            console.error("Error parsing saved custom questions, reverting to default.", e);
            originalQuestions = [...initialQuestions];
        }
    } else if (typeof initialQuestions !== 'undefined') {
        originalQuestions = [...initialQuestions];
    } else {
        showEmptyState("Không tìm thấy dữ liệu câu hỏi. Hãy kéo thả file JSON câu hỏi vào đây hoặc click để tải lên.");
        return;
    }

    // Load progress and bookmarks
    const savedAnswers = localStorage.getItem('quiz_user_answers');
    if (savedAnswers) {
        try { userAnswers = JSON.parse(savedAnswers); } catch (e) { userAnswers = {}; }
    }

    const savedBookmarks = localStorage.getItem('quiz_bookmarks');
    if (savedBookmarks) {
        try { bookmarks = new Set(JSON.parse(savedBookmarks)); } catch (e) { bookmarks = new Set(); }
    }

    const savedMode = localStorage.getItem('quiz_mode') || 'sequential';
    quizMode = savedMode;
    if (elements.modeSelect) elements.modeSelect.value = quizMode;

    const savedChapter = localStorage.getItem('quiz_selected_chapter') || 'all';
    selectedChapter = savedChapter;
    if (elements.chapterSelect) elements.chapterSelect.value = selectedChapter;

    const savedStreak = localStorage.getItem('quiz_streak_data');
    if (savedStreak) {
        try {
            const streakData = JSON.parse(savedStreak);
            currentStreak = streakData.current || 0;
            bestStreak = streakData.best || 0;
        } catch (e) {
            currentStreak = 0;
            bestStreak = 0;
        }
    }

    // Apply Mode Filters and Setup active list
    applyModeAndFilter();
}

// --- CORE LOGIC - FILTERS & MODES ---
function applyModeAndFilter() {
    let filtered = [...originalQuestions];

    // 0. Filter by Chapter
    if (selectedChapter !== 'all') {
        const chapterNum = parseInt(selectedChapter, 10);
        filtered = filtered.filter(q => q.chapter === chapterNum);
    }

    // 1. Filter by Search Query (if any)
    if (searchQuery.trim() !== '') {
        const cleanQuery = removeVietnameseAccents(searchQuery.toLowerCase());
        filtered = filtered.filter(q => {
            const cleanQuestion = removeVietnameseAccents(q.question.toLowerCase());
            const cleanAnswers = q.answers.map(ans => removeVietnameseAccents(ans.toLowerCase())).join(' ');
            return cleanQuestion.includes(cleanQuery) || cleanAnswers.includes(cleanQuery);
        });
    }

    // 2. Filter by Mode
    if (quizMode === 'shuffle') {
        // Shuffle active list
        filtered = shuffleArray(filtered);
    } else if (quizMode === 'errors') {
        // Only show questions answered incorrectly
        filtered = filtered.filter(q => {
            return userAnswers[q.id] && userAnswers[q.id].isCorrect === false;
        });
    } else if (quizMode === 'bookmarks') {
        // Only show bookmarked questions
        filtered = filtered.filter(q => bookmarks.has(q.id));
    }

    activeQuestions = filtered;
    
    // Ensure current index is within bounds
    if (currentIndex >= activeQuestions.length) {
        currentIndex = Math.max(0, activeQuestions.length - 1);
    } else if (currentIndex < 0) {
        currentIndex = 0;
    }

    updateStats();
    renderSidebarGrid();
    renderQuestion();
}

// Helper to remove Vietnamese accents for intelligent search
function removeVietnameseAccents(str) {
    return str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D');
}

// Shuffle arrays (Fisher-Yates)
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// --- RENDER FUNCTIONS ---
function renderQuestion() {
    if (activeQuestions.length === 0) {
        showEmptyStateForActiveMode();
        return;
    }

    elements.quizCard.style.display = 'flex';
    const currentQ = activeQuestions[currentIndex];
    
    // Fade in animation
    elements.quizCard.classList.remove('fade-in');
    void elements.quizCard.offsetWidth; // Trigger reflow
    elements.quizCard.classList.add('fade-in');

    // Update Progress
    const progressPercent = ((currentIndex + 1) / activeQuestions.length) * 100;
    elements.progressFill.style.width = `${progressPercent}%`;

    // Header Info
    elements.qBadge.textContent = `Câu hỏi ${currentIndex + 1} / ${activeQuestions.length} (ID: ${currentQ.id})`;
    
    // Bookmark icon state
    if (bookmarks.has(currentQ.id)) {
        elements.bookmarkBtn.classList.add('active');
        elements.bookmarkBtn.textContent = '★';
    } else {
        elements.bookmarkBtn.classList.remove('active');
        elements.bookmarkBtn.textContent = '☆';
    }

    // Question text
    elements.qText.textContent = currentQ.question;

    // Render Options
    elements.optionsList.innerHTML = '';
    const answerState = userAnswers[currentQ.id];

    // Determine how options should be ordered
    let displayedAnswers = [...currentQ.answers];
    let originalIndexes = [0, 1, 2, 3]; // Mapping to track correct index

    // Check if we already shuffled and answered this question, keep that order
    if (answerState && answerState.shuffledIndexes) {
        originalIndexes = answerState.shuffledIndexes;
        displayedAnswers = originalIndexes.map(idx => currentQ.answers[idx]);
    } else if (quizMode === 'shuffle') {
        // If shuffle mode, randomize options and save mapping
        const zip = currentQ.answers.map((ans, idx) => ({ ans, idx }));
        const shuffledZip = shuffleArray(zip);
        displayedAnswers = shuffledZip.map(item => item.ans);
        originalIndexes = shuffledZip.map(item => item.idx);
    }

    displayedAnswers.forEach((ans, displayIdx) => {
        const origIdx = originalIndexes[displayIdx]; // The index in the original JSON array
        
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        
        // Option label (A, B, C, D)
        const marker = document.createElement('span');
        marker.className = 'option-marker';
        marker.textContent = String.fromCharCode(65 + displayIdx); // A, B, C, D...
        
        const textSpan = document.createElement('span');
        textSpan.textContent = ans;

        optionBtn.appendChild(marker);
        optionBtn.appendChild(textSpan);

        // Interaction state
        if (answerState) {
            optionBtn.disabled = true;
            // Highlight selected option
            if (answerState.selectedIndex === origIdx) {
                if (answerState.isCorrect) {
                    optionBtn.classList.add('selected-correct');
                } else {
                    optionBtn.classList.add('selected-incorrect');
                }
            } 
            // Highlight correct answer if selected was incorrect
            else if (origIdx === currentQ.correct_index) {
                optionBtn.classList.add('correct-reveal');
            }
        } else {
            // Click handler for unanswered question
            optionBtn.onclick = () => selectOption(currentQ, origIdx, originalIndexes);
        }

        elements.optionsList.appendChild(optionBtn);
    });

    // Feedback box logic
    if (answerState) {
        elements.feedbackBox.style.display = 'block';
        let feedbackHTML = '';
        if (answerState.isCorrect) {
            elements.feedbackBox.className = 'feedback-box correct';
            feedbackHTML = `<strong>Chính xác!</strong> Đáp án đúng là: <em>${currentQ.correct_answer}</em>`;
        } else {
            elements.feedbackBox.className = 'feedback-box incorrect';
            feedbackHTML = `<strong>Chưa đúng!</strong> Bạn đã chọn: <em>"${currentQ.answers[answerState.selectedIndex]}"</em>.<br><strong>Đáp án đúng:</strong> <em>"${currentQ.correct_answer}"</em>.`;
        }

        // Add a "Redo" button inside the feedback box dynamically
        feedbackHTML += `<div style="margin-top: 12px; display: flex; justify-content: flex-end;">
            <button id="redo-q-btn" class="btn-glass" style="padding: 6px 12px; font-size: 12px; font-weight: 700; border-radius: 6px; background: rgba(255, 255, 255, 0.05); color: var(--text-primary); cursor: pointer;">
                🔄 Làm lại câu này
            </button>
        </div>`;
        elements.feedbackBox.innerHTML = feedbackHTML;

        // Bind redo button
        const redoBtn = document.getElementById('redo-q-btn');
        if (redoBtn) {
            redoBtn.onclick = () => {
                delete userAnswers[currentQ.id];
                localStorage.setItem('quiz_user_answers', JSON.stringify(userAnswers));
                currentStreak = 0; // reset streak on redoing to keep it honest
                localStorage.setItem('quiz_streak_data', JSON.stringify({ current: currentStreak, best: bestStreak }));
                updateStats();
                renderQuestion();
                renderSidebarGrid();
            };
        }
    } else {
        elements.feedbackBox.style.display = 'none';
    }

    // Navigation buttons state
    elements.prevBtn.disabled = currentIndex === 0;
    elements.nextBtn.disabled = currentIndex === activeQuestions.length - 1;
}

// Handle option selection
function selectOption(question, selectedIdx, shuffledIndexes) {
    const isCorrect = selectedIdx === question.correct_index;
    
    // Save answer state
    userAnswers[question.id] = {
        selectedIndex: selectedIdx,
        isCorrect: isCorrect,
        answerText: question.answers[selectedIdx],
        shuffledIndexes: shuffledIndexes
    };

    // Update streak
    if (isCorrect) {
        currentStreak++;
        if (currentStreak > bestStreak) {
            bestStreak = currentStreak;
        }
    } else {
        currentStreak = 0;
    }

    // Sync to local storage
    localStorage.setItem('quiz_user_answers', JSON.stringify(userAnswers));
    localStorage.setItem('quiz_streak_data', JSON.stringify({ current: currentStreak, best: bestStreak }));

    // Real-time render update
    updateStats();
    renderQuestion();
    renderSidebarGrid();

    // Auto-advance with a slight delay if correct for smooth UX (optional, let's keep it manual or fast)
    /*
    if (isCorrect && currentIndex < activeQuestions.length - 1) {
        setTimeout(() => {
            navigateQuestion(1);
        }, 1000);
    }
    */
}

// Bookmarking handler
function toggleBookmark() {
    if (activeQuestions.length === 0) return;
    const currentQ = activeQuestions[currentIndex];
    
    if (bookmarks.has(currentQ.id)) {
        bookmarks.delete(currentQ.id);
    } else {
        bookmarks.add(currentQ.id);
    }

    localStorage.setItem('quiz_bookmarks', JSON.stringify(Array.from(bookmarks)));
    
    // Update active lists if in bookmarks mode
    if (quizMode === 'bookmarks') {
        const prevId = currentQ.id;
        applyModeAndFilter();
        // Try to stay close to index if current bookmarked was removed
        const newIdx = activeQuestions.findIndex(q => q.id === prevId);
        if (newIdx !== -1) {
            currentIndex = newIdx;
        }
    }

    renderQuestion();
    renderSidebarGrid();
}

// Navigation
function navigateQuestion(direction) {
    const newIdx = currentIndex + direction;
    if (newIdx >= 0 && newIdx < activeQuestions.length) {
        currentIndex = newIdx;
        renderQuestion();
        renderSidebarGrid();
    }
}

// Stats Board calculation
function updateStats() {
    const totalQuestions = originalQuestions.length;
    let attempted = 0;
    let correct = 0;
    let incorrect = 0;

    // Calculate from original questions
    originalQuestions.forEach(q => {
        if (userAnswers[q.id]) {
            attempted++;
            if (userAnswers[q.id].isCorrect) {
                correct++;
            } else {
                incorrect++;
            }
        }
    });

    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    // Set DOM elements
    if (elements.statAttempted) elements.statAttempted.textContent = `${attempted} / ${totalQuestions}`;
    if (elements.statCorrect) elements.statCorrect.textContent = correct;
    if (elements.statIncorrect) elements.statIncorrect.textContent = incorrect;
    if (elements.statStreak) elements.statStreak.textContent = `${currentStreak} (Max: ${bestStreak})`;
    if (elements.statAccuracy) elements.statAccuracy.textContent = `${accuracy}%`;
}

// Timer Logic
function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    const savedTime = parseInt(localStorage.getItem('quiz_elapsed_time') || '0', 10);
    startTime = Date.now() - savedTime;

    timerInterval = setInterval(() => {
        const elapsedMs = Date.now() - startTime;
        localStorage.setItem('quiz_elapsed_time', elapsedMs.toString());
        
        const seconds = Math.floor((elapsedMs / 1000) % 60);
        const minutes = Math.floor((elapsedMs / (1000 * 60)) % 60);
        const hours = Math.floor((elapsedMs / (1000 * 60 * 60)));

        const format = (num) => String(num).padStart(2, '0');
        
        if (elements.statTime) {
            if (hours > 0) {
                elements.statTime.textContent = `${format(hours)}:${format(minutes)}:${format(seconds)}`;
            } else {
                elements.statTime.textContent = `${format(minutes)}:${format(seconds)}`;
            }
        }
    }, 1000);
}

// Sidebar grid generation
function renderSidebarGrid() {
    elements.qGrid.innerHTML = '';
    
    // Set Sidebar section title
    elements.navHeader.textContent = `Câu hỏi ôn tập (${activeQuestions.length})`;

    activeQuestions.forEach((q, idx) => {
        const qBtn = document.createElement('button');
        qBtn.className = 'q-btn';
        qBtn.textContent = q.id; // Show original ID so they can cross-ref
        qBtn.title = `Câu hỏi ${idx + 1} (ID: ${q.id})`;

        // Visual status classes
        if (idx === currentIndex) qBtn.classList.add('active');
        
        const answer = userAnswers[q.id];
        if (answer) {
            if (answer.isCorrect) qBtn.classList.add('correct');
            else qBtn.classList.add('incorrect');
        }

        if (bookmarks.has(q.id)) {
            qBtn.classList.add('bookmarked');
        }

        qBtn.onclick = () => {
            currentIndex = idx;
            renderQuestion();
            renderSidebarGrid();
        };

        elements.qGrid.appendChild(qBtn);
    });
}

// --- STATE EMPTY & ERROR HANDLING ---
function showEmptyState(message) {
    elements.quizCard.style.display = 'none';
    elements.prevBtn.disabled = true;
    elements.nextBtn.disabled = true;
    
    // Render uploader drag box
    elements.optionsList.innerHTML = '';
    elements.qText.textContent = '';
    
    const dragBox = document.createElement('div');
    dragBox.className = 'empty-state fade-in';
    dragBox.onclick = () => elements.fileInput.click();

    const icon = document.createElement('div');
    icon.className = 'empty-icon';
    icon.textContent = '📥';

    const title = document.createElement('div');
    title.className = 'empty-title';
    title.textContent = 'Tải câu hỏi ôn tập';

    const desc = document.createElement('div');
    desc.className = 'empty-desc';
    desc.textContent = message;

    dragBox.appendChild(icon);
    dragBox.appendChild(title);
    dragBox.appendChild(desc);

    elements.optionsList.appendChild(dragBox);
    elements.quizCard.style.display = 'flex';
    elements.qBadge.textContent = 'Trạng thái ứng dụng';
    elements.feedbackBox.style.display = 'none';
}

function showEmptyStateForActiveMode() {
    let message = "Không tìm thấy câu hỏi phù hợp.";
    if (quizMode === 'errors') {
        message = "Tuyệt vời! Bạn không có câu hỏi nào bị sai. Hãy tiếp tục ôn luyện các chế độ khác!";
    } else if (quizMode === 'bookmarks') {
        message = "Bạn chưa đánh dấu câu hỏi nào. Hãy click vào ngôi sao ★ trên các câu hỏi để đưa vào danh sách xem lại!";
    } else if (searchQuery.trim() !== '') {
        message = `Không tìm thấy câu hỏi nào khớp với từ khóa: "${searchQuery}".`;
    }

    elements.quizCard.style.display = 'flex';
    elements.progressFill.style.width = '0%';
    elements.qBadge.textContent = 'Danh sách trống';
    elements.qText.textContent = 'Trống';
    elements.optionsList.innerHTML = '';

    const emptyBox = document.createElement('div');
    emptyBox.className = 'empty-state';
    emptyBox.style.width = '100%';
    emptyBox.style.border = 'none';

    const icon = document.createElement('div');
    icon.className = 'empty-icon';
    icon.textContent = quizMode === 'errors' ? '🎉' : '🔍';

    const title = document.createElement('div');
    title.className = 'empty-title';
    title.textContent = quizMode === 'errors' ? 'Sổ tay câu sai trống!' : 'Không có dữ liệu';

    const desc = document.createElement('div');
    desc.className = 'empty-desc';
    desc.textContent = message;

    emptyBox.appendChild(icon);
    emptyBox.appendChild(title);
    emptyBox.appendChild(desc);

    elements.optionsList.appendChild(emptyBox);
    elements.feedbackBox.style.display = 'none';
    elements.bookmarkBtn.classList.remove('active');
    
    elements.prevBtn.disabled = true;
    elements.nextBtn.disabled = true;
}

// --- INTERACTIVE EVENT LISTENERS ---
function initEventListeners() {
    // Chapter switcher
    if (elements.chapterSelect) {
        elements.chapterSelect.onchange = (e) => {
            selectedChapter = e.target.value;
            localStorage.setItem('quiz_selected_chapter', selectedChapter);
            currentIndex = 0; // Reset index to first question when switching chapters
            applyModeAndFilter();
        };
    }

    // Mode switcher
    if (elements.modeSelect) {
        elements.modeSelect.onchange = (e) => {
            quizMode = e.target.value;
            localStorage.setItem('quiz_mode', quizMode);
            currentIndex = 0; // Reset index to first question when switching modes
            applyModeAndFilter();
        };
    }

    // Search bar input (with debounce)
    let searchTimeout;
    if (elements.searchInput) {
        elements.searchInput.oninput = (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchQuery = e.target.value;
                currentIndex = 0;
                applyModeAndFilter();
            }, 300);
        };
    }

    // Navigation buttons
    if (elements.prevBtn) elements.prevBtn.onclick = () => navigateQuestion(-1);
    if (elements.nextBtn) elements.nextBtn.onclick = () => navigateQuestion(1);
    if (elements.bookmarkBtn) elements.bookmarkBtn.onclick = () => toggleBookmark();
    if (elements.themeToggle) elements.themeToggle.onclick = () => toggleTheme();

    // Reset button handler
    if (elements.resetBtn) {
        elements.resetBtn.onclick = () => {
            let confirmMsg = "Bạn có chắc chắn muốn xóa lịch sử làm bài và làm lại từ đầu? Mọi đánh dấu và thống kê sẽ bị xóa.";
            let onlyActiveChapter = false;

            if (selectedChapter !== 'all') {
                const choice = confirm(`Bạn đang ở Chương ${selectedChapter}.\n\n- Click OK để CHỈ XÓA lịch sử làm bài của riêng Chương này.\n- Click Cancel để chọn xóa toàn bộ tất cả các Chương.`);
                if (choice) {
                    onlyActiveChapter = true;
                } else {
                    if (!confirm("Bạn có muốn XÓA TOÀN BỘ lịch sử ôn tập của tất cả các Chương không?")) {
                        return;
                    }
                }
            } else {
                if (!confirm(confirmMsg)) return;
            }

            if (onlyActiveChapter) {
                // Delete only answers and bookmarks belonging to the active chapter
                const chapterNum = parseInt(selectedChapter, 10);
                
                originalQuestions.forEach(q => {
                    if (q.chapter === chapterNum) {
                        delete userAnswers[q.id];
                        bookmarks.delete(q.id);
                    }
                });

                currentStreak = 0;
                localStorage.setItem('quiz_user_answers', JSON.stringify(userAnswers));
                localStorage.setItem('quiz_bookmarks', JSON.stringify(Array.from(bookmarks)));
                localStorage.setItem('quiz_streak_data', JSON.stringify({ current: currentStreak, best: bestStreak }));
            } else {
                // Clear everything
                userAnswers = {};
                bookmarks = new Set();
                currentStreak = 0;
                bestStreak = 0;
                startTime = Date.now();
                
                localStorage.removeItem('quiz_user_answers');
                localStorage.removeItem('quiz_bookmarks');
                localStorage.removeItem('quiz_streak_data');
                localStorage.removeItem('quiz_elapsed_time');
                startTimer();
            }

            applyModeAndFilter();
        };
    }

    // File import trigger
    if (elements.importBtn) {
        elements.importBtn.onclick = () => elements.fileInput.click();
    }

    if (elements.fileInput) {
        elements.fileInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file) handleFileImport(file);
        };
    }

    // Keyboard support for super fast navigation/answering
    document.onkeydown = (e) => {
        // Only if not typing in search box
        if (document.activeElement === elements.searchInput) return;

        if (e.key === 'ArrowLeft' && !elements.prevBtn.disabled) navigateQuestion(-1);
        if (e.key === 'ArrowRight' && !elements.nextBtn.disabled) navigateQuestion(1);
        if (e.key === 'f' || e.key === 'F') toggleBookmark(); // Bookmark shortcut

        // Answer keys A, B, C, D (or 1, 2, 3, 4)
        if (activeQuestions.length > 0) {
            const currentQ = activeQuestions[currentIndex];
            if (!userAnswers[currentQ.id]) {
                const options = elements.optionsList.querySelectorAll('.option-btn');
                if (options.length > 0) {
                    if (e.key === 'a' || e.key === 'A' || e.key === '1') options[0]?.click();
                    if (e.key === 'b' || e.key === 'B' || e.key === '2') options[1]?.click();
                    if (e.key === 'c' || e.key === 'C' || e.key === '3') options[2]?.click();
                    if (e.key === 'd' || e.key === 'D' || e.key === '4') options[3]?.click();
                }
            }
        }
    };

    // Drag & Drop event listener for app body
    const dropZone = document.body;
    
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.border = '2px dashed var(--primary)';
    });

    dropZone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        dropZone.style.border = 'none';
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.border = 'none';
        const file = e.dataTransfer.files[0];
        if (file && file.name.endsWith('.json')) {
            handleFileImport(file);
        } else {
            alert('Vui lòng chỉ kéo thả file định dạng JSON câu hỏi.');
        }
    });
}

// File JSON parser and validator
function handleFileImport(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            if (Array.isArray(data) && data.length > 0 && validateQuestionFormat(data[0])) {
                if (confirm(`Tìm thấy ${data.length} câu hỏi mới. Bạn có muốn nhập bộ câu hỏi này vào không? Tiến trình hiện tại sẽ được giữ nguyên (nếu trùng ID sẽ cập nhật đáp án mới).`)) {
                    originalQuestions = data;
                    localStorage.setItem('quiz_custom_questions', JSON.stringify(data));
                    currentIndex = 0;
                    applyModeAndFilter();
                    alert("Nhập bộ câu hỏi mới thành công!");
                }
            } else {
                alert("File JSON không đúng cấu trúc bộ câu hỏi (Mỗi câu phải có id, question, answers[], correct_answer, correct_index).");
            }
        } catch (err) {
            alert("Có lỗi xảy ra khi đọc file JSON: " + err.message);
        }
    };
    reader.readAsText(file, 'UTF-8');
}

// Simple schema validation
function validateQuestionFormat(obj) {
    return (
        obj.hasOwnProperty('id') &&
        obj.hasOwnProperty('question') &&
        obj.hasOwnProperty('answers') &&
        Array.isArray(obj.answers) &&
        obj.hasOwnProperty('correct_answer') &&
        obj.hasOwnProperty('correct_index')
    );
}
