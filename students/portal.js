/* ==========================================================================
   STUDENT PORTAL RENDERER (portal.js)
   Combines shared class content (students/classes/<classId>.js) with any
   student-specific extras from students-config.js and renders the hub.
   ========================================================================== */

(function () {
    const student = window.StudentPortal.getSession();
    if (!student) return;

    const MASTERY_KEY = 'jasonq_vocab_mastery_' + student.id;

    function esc(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // Converts {{word}} inside story paragraphs into highlighted vocab spans
    function formatStoryParagraph(text) {
        return esc(text).replace(/\{\{([^}]+)\}\}/g, '<span class="vocab-word">$1</span>');
    }

    function loadMasteredIds() {
        try {
            const raw = localStorage.getItem(MASTERY_KEY);
            return new Set(raw ? JSON.parse(raw) : []);
        } catch (err) {
            return new Set();
        }
    }

    function saveMasteredIds(set) {
        try {
            localStorage.setItem(MASTERY_KEY, JSON.stringify(Array.from(set)));
        } catch (err) {
            // Ignore storage errors
        }
    }

    /* ---------- LOGOUT & TABS ---------- */
    document.getElementById('logout-btn').addEventListener('click', function () {
        window.StudentPortal.logout('../students.html');
    });

    const tabs = document.querySelectorAll('.student-tab');
    const panels = document.querySelectorAll('.student-panel');

    function openTab(tabName) {
        tabs.forEach(function (t) {
            const active = t.dataset.tab === tabName;
            t.classList.toggle('active', active);
            t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
            p.classList.toggle('active', p.id === 'panel-' + tabName);
        });
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            openTab(tab.dataset.tab);
        });
    });

    /* ---------- LOAD CLASS PACK & RENDER EVERYTHING ---------- */
    document.title = student.name + "'s Student Page - Jason Q";
    document.getElementById('student-greeting').textContent = 'Welcome, ' + student.name;

    window.StudentPortal.loadClassPack(student.classId, function (err, classData) {
        if (err) {
            document.getElementById('student-class-meta').textContent = err.message;
            return;
        }

        // Merge shared class content + student's personal extras
        const vocabCards = (classData.vocabCards || []).concat(student.extraVocabCards || []);
        const sentenceCards = (classData.sentenceCards || []).concat(student.extraSentenceCards || []);
        const worksheets = (classData.worksheets || []).concat(student.extraWorksheets || []);
        const stories = (classData.stories || []).concat(student.extraStories || []);
        const goals = (classData.weeklyGoals || []).concat(student.extraGoals || []);
        const projects = (classData.projects || []).concat(student.extraProjects || []);

        document.getElementById('student-class-meta').textContent =
            'Personal Study Hub \u2022 ' + (classData.className || student.classId);

        renderDashboard(student, goals, projects, {
            vocabCount: vocabCards.length,
            sentenceCount: sentenceCards.length,
            worksheetCount: worksheets.length,
            storyCount: stories.length
        });

        renderVocabCards(vocabCards);
        renderSentenceCards(sentenceCards);
        renderWorksheets(worksheets);
        renderStories(stories);
    });

    /* ---------- 1. DASHBOARD ---------- */
    function renderDashboard(stu, goals, projects, counts) {
        if (stu.teacherNote) {
            document.getElementById('teacher-note-text').textContent = stu.teacherNote;
            document.getElementById('teacher-note-box').style.display = 'block';
        }

        const grid = document.getElementById('dashboard-grid');
        grid.innerHTML = [
            {
                tag: 'Flashcards \u2022 ' + counts.vocabCount + ' Words',
                title: 'Vocabulary Cards',
                desc: 'Flip cards to practice English words, definitions, Taiwanese Mandarin meanings, and examples.',
                btn: 'Open Vocab Cards',
                tab: 'vocab'
            },
            {
                tag: 'Speaking \u2022 ' + counts.sentenceCount + ' Patterns',
                title: 'Sentence Cards',
                desc: 'Practice natural English sentence patterns from Chinese prompts before flipping to check.',
                btn: 'Open Sentence Cards',
                tab: 'sentences'
            },
            {
                tag: 'Practice \u2022 ' + counts.worksheetCount + (counts.worksheetCount === 1 ? ' Sheet' : ' Sheets'),
                title: 'Worksheets',
                desc: 'Fill-in-the-blank and multiple-choice practice with instant answer checking and print mode.',
                btn: 'Open Worksheets',
                tab: 'worksheet'
            },
            {
                tag: 'Reading \u2022 ' + counts.storyCount + (counts.storyCount === 1 ? ' Story' : ' Stories'),
                title: 'Stories',
                desc: 'Read class stories with highlighted vocabulary notes and discussion questions.',
                btn: 'Read Stories',
                tab: 'story'
            }
        ].map(function (tile) {
            return (
                '<div class="dash-tile">' +
                    '<div>' +
                        '<span class="dash-tile-tag">' + esc(tile.tag) + '</span>' +
                        '<h3>' + esc(tile.title) + '</h3>' +
                        '<p>' + esc(tile.desc) + '</p>' +
                    '</div>' +
                    '<button type="button" class="student-btn" data-jump-tab="' + tile.tab + '">' + esc(tile.btn) + '</button>' +
                '</div>'
            );
        }).join('');

        grid.querySelectorAll('[data-jump-tab]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                openTab(btn.dataset.jumpTab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        const goalsEl = document.getElementById('weekly-goals-list');
        if (goals.length) {
            goalsEl.innerHTML = goals.map(function (g) {
                return '<li>' + esc(g) + '</li>';
            }).join('');
        } else {
            goalsEl.innerHTML = '<li>No weekly goals posted yet.</li>';
        }

        const projEl = document.getElementById('projects-container');
        if (projects.length) {
            projEl.innerHTML = projects.map(function (p) {
                return (
                    '<a href="' + esc(p.href || '#') + '" class="story-card">' +
                        '<h3>' + esc(p.title) + '</h3>' +
                        (p.tag ? '<span class="story-tag">' + esc(p.tag) + '</span>' : '') +
                        '<p>' + esc(p.description || '') + '</p>' +
                    '</a>'
                );
            }).join('');
        } else {
            projEl.innerHTML =
                '<p class="content" style="font-size: 0.96rem; margin: 0;">' +
                'This space is ready for future mini-games, writing projects, audio files, or custom links added to your class file or student profile.' +
                '</p>';
        }
    }

    /* ---------- 2. VOCABULARY CARDS ---------- */
    function renderVocabCards(cards) {
        const grid = document.getElementById('vocab-grid');
        const masteredSet = loadMasteredIds();

        if (!cards.length) {
            grid.innerHTML = '<p class="content">No vocabulary cards assigned yet.</p>';
            return;
        }

        grid.innerHTML = cards.map(function (card, index) {
            const cardKey = card.id || ('vocab-' + index);
            const isMastered = masteredSet.has(cardKey);
            return (
                '<div class="flip-card' + (isMastered ? ' mastered' : '') + '" tabindex="0" data-card-key="' + esc(cardKey) + '">' +
                    '<div class="card-front">' +
                        '<span class="card-badge">' + esc(card.partOfSpeech || 'Word') + '</span>' +
                        '<h3 class="card-word">' + esc(card.word) + '</h3>' +
                        '<p class="card-hint">Click to see meaning &amp; example</p>' +
                    '</div>' +
                    '<div class="card-back">' +
                        '<span class="card-badge">Meaning</span>' +
                        '<p class="card-meaning">' + esc(card.meaning) + '</p>' +
                        '<p class="card-example">' + esc(card.example) + '</p>' +
                    '</div>' +
                    '<div class="card-footer-row">' +
                        '<span>Click to flip</span>' +
                        '<button type="button" class="master-btn">' + (isMastered ? 'Mastered' : 'Got It') + '</button>' +
                    '</div>' +
                '</div>'
            );
        }).join('');

        function updateProgress() {
            const total = grid.querySelectorAll('.flip-card').length;
            const mastered = grid.querySelectorAll('.flip-card.mastered').length;
            document.getElementById('vocab-progress').textContent = mastered + ' / ' + total + ' Mastered';
        }

        grid.addEventListener('click', function (e) {
            const masterBtn = e.target.closest('.master-btn');
            if (masterBtn) {
                e.stopPropagation();
                const card = masterBtn.closest('.flip-card');
                const key = card.dataset.cardKey;
                const isMastered = card.classList.toggle('mastered');
                masterBtn.textContent = isMastered ? 'Mastered' : 'Got It';
                if (isMastered) masteredSet.add(key);
                else masteredSet.delete(key);
                saveMasteredIds(masteredSet);
                updateProgress();
                return;
            }
            const card = e.target.closest('.flip-card');
            if (card) card.classList.toggle('flipped');
        });

        grid.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                const card = e.target.closest('.flip-card');
                if (card && !e.target.closest('.master-btn')) {
                    e.preventDefault();
                    card.classList.toggle('flipped');
                }
            }
        });

        document.getElementById('vocab-flip-all').addEventListener('click', function () {
            const list = Array.from(grid.querySelectorAll('.flip-card'));
            const anyUnflipped = list.some(function (c) { return !c.classList.contains('flipped'); });
            list.forEach(function (c) { c.classList.toggle('flipped', anyUnflipped); });
        });

        document.getElementById('vocab-shuffle').addEventListener('click', function () {
            shuffleChildren(grid);
        });

        document.getElementById('vocab-reset').addEventListener('click', function () {
            masteredSet.clear();
            saveMasteredIds(masteredSet);
            grid.querySelectorAll('.flip-card').forEach(function (c) {
                c.classList.remove('flipped', 'mastered');
                const mb = c.querySelector('.master-btn');
                if (mb) mb.textContent = 'Got It';
            });
            updateProgress();
        });

        updateProgress();
    }

    /* ---------- 3. SENTENCE CARDS ---------- */
    function renderSentenceCards(cards) {
        const grid = document.getElementById('sentence-grid');

        if (!cards.length) {
            grid.innerHTML = '<p class="content">No sentence cards assigned yet.</p>';
            return;
        }

        grid.innerHTML = cards.map(function (card, index) {
            return (
                '<div class="flip-card" tabindex="0">' +
                    '<div class="card-front">' +
                        '<span class="card-badge">' + esc(card.pattern || 'Sentence Pattern') + '</span>' +
                        '<h3 class="card-word" style="font-size: 1.12rem;">' + esc(card.prompt) + '</h3>' +
                        '<p class="card-hint">Try saying it in English, then click to check.</p>' +
                    '</div>' +
                    '<div class="card-back">' +
                        '<span class="card-badge">Natural English</span>' +
                        '<p class="card-meaning">' + esc(card.english) + '</p>' +
                        (card.tip ? '<p class="card-example">' + esc(card.tip) + '</p>' : '') +
                    '</div>' +
                    '<div class="card-footer-row">' +
                        '<span>Click to flip</span>' +
                        '<span style="color: #ab9b8e;">Speaking Card ' + (index + 1) + '</span>' +
                    '</div>' +
                '</div>'
            );
        }).join('');

        grid.addEventListener('click', function (e) {
            const card = e.target.closest('.flip-card');
            if (card) card.classList.toggle('flipped');
        });

        grid.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                const card = e.target.closest('.flip-card');
                if (card) {
                    e.preventDefault();
                    card.classList.toggle('flipped');
                }
            }
        });

        document.getElementById('sent-flip-all').addEventListener('click', function () {
            const list = Array.from(grid.querySelectorAll('.flip-card'));
            const anyUnflipped = list.some(function (c) { return !c.classList.contains('flipped'); });
            list.forEach(function (c) { c.classList.toggle('flipped', anyUnflipped); });
        });

        document.getElementById('sent-shuffle').addEventListener('click', function () {
            shuffleChildren(grid);
        });

        document.getElementById('sent-reset').addEventListener('click', function () {
            grid.querySelectorAll('.flip-card').forEach(function (c) {
                c.classList.remove('flipped');
            });
        });
    }

    function shuffleChildren(container) {
        const items = Array.from(container.children);
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = items[i];
            items[i] = items[j];
            items[j] = tmp;
        }
        items.forEach(function (el) { container.appendChild(el); });
    }

    /* ---------- 4. WORKSHEETS (Supports 1 or many) ---------- */
    function renderWorksheets(worksheets) {
        const switcher = document.getElementById('worksheet-switcher');
        const container = document.getElementById('worksheet-container');

        if (!worksheets.length) {
            switcher.innerHTML = '';
            container.innerHTML = '<div class="dash-box"><p class="content">No worksheets assigned yet.</p></div>';
            return;
        }

        function showWorksheet(idx) {
            const ws = worksheets[idx];

            if (worksheets.length > 1) {
                switcher.innerHTML = worksheets.map(function (item, i) {
                    return (
                        '<button type="button" class="student-tab' + (i === idx ? ' active' : '') + '" data-ws-idx="' + i + '">' +
                            esc(item.title) +
                        '</button>'
                    );
                }).join('');
                switcher.querySelectorAll('[data-ws-idx]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        showWorksheet(Number(btn.dataset.wsIdx));
                    });
                });
            } else {
                switcher.innerHTML = '';
            }

            let qNum = 1;
            const blanks = ws.fillBlanks || [];
            const mcs = ws.multipleChoice || [];

            const blanksHTML = blanks.length ? (
                '<div class="worksheet-section">' +
                    '<h3>Part A: Fill in the Blank</h3>' +
                    (ws.wordBank && ws.wordBank.length
                        ? '<p style="margin-top: 0; color: #d1b187; font-size: 0.94rem;"><strong>Word Bank:</strong> ' +
                          ws.wordBank.map(esc).join(' &nbsp;&bull;&nbsp; ') + '</p>'
                        : '') +
                    blanks.map(function (b) {
                        const n = qNum++;
                        return (
                            '<div class="ws-question">' +
                                n + '. ' + esc(b.before) + ' ' +
                                '<input type="text" class="ws-input" data-answer="' + esc(b.answer) + '" aria-label="Question ' + n + '">' +
                                ' ' + esc(b.after) +
                                ' <span class="ws-feedback"></span>' +
                            '</div>'
                        );
                    }).join('') +
                '</div>'
            ) : '';

            const mcHTML = mcs.length ? (
                '<div class="worksheet-section">' +
                    '<h3>Part B: Choose the Best Answer</h3>' +
                    mcs.map(function (m) {
                        const n = qNum++;
                        const radioName = 'ws-q-' + n;
                        return (
                            '<div class="ws-question" data-mc-answer="' + esc(m.answer) + '">' +
                                n + '. ' + esc(m.question) +
                                '<div class="ws-options">' +
                                    m.options.map(function (opt) {
                                        return (
                                            '<label><input type="radio" name="' + radioName + '" value="' + esc(opt.value) + '"> ' +
                                            esc(opt.label) + '</label>'
                                        );
                                    }).join('') +
                                '</div>' +
                                '<span class="ws-feedback"></span>' +
                            '</div>'
                        );
                    }).join('') +
                '</div>'
            ) : '';

            const freeHTML = ws.freeWritePrompt ? (
                '<div class="worksheet-section">' +
                    '<h3>Part C: Write Your Own Sentence</h3>' +
                    '<p class="ws-question">' + (qNum++) + '. ' + esc(ws.freeWritePrompt) + '</p>' +
                    '<textarea id="ws-freewrite" rows="3" class="ws-textarea" placeholder="Type your sentence here to discuss in class..."></textarea>' +
                '</div>'
            ) : '';

            container.innerHTML =
                '<div class="worksheet-card">' +
                    '<h2 class="section-title" style="margin-top: 0;">' + esc(ws.title) + '</h2>' +
                    (ws.subtitle ? '<p class="student-meta" style="margin-bottom: 18px;">' + esc(ws.subtitle) + '</p>' : '') +
                    blanksHTML +
                    mcHTML +
                    freeHTML +
                    '<div class="ws-actions" style="display: flex; gap: 10px; flex-wrap: wrap;">' +
                        '<button type="button" id="ws-check-btn" class="student-btn">Check Answers</button>' +
                        '<button type="button" id="ws-reset-btn" class="student-btn student-btn-secondary">Reset Worksheet</button>' +
                        '<button type="button" id="ws-print-btn" class="student-btn student-btn-secondary">Print Worksheet</button>' +
                    '</div>' +
                    '<div id="ws-score-box" class="ws-score-box" role="status"></div>' +
                '</div>';

            wireWorksheetActions(container);
        }

        showWorksheet(0);
    }

    function wireWorksheetActions(container) {
        const scoreBox = container.querySelector('#ws-score-box');

        container.querySelector('#ws-check-btn').addEventListener('click', function () {
            let score = 0;
            let total = 0;

            container.querySelectorAll('.ws-input').forEach(function (input) {
                total += 1;
                const expected = input.dataset.answer.toLowerCase();
                const actual = input.value.trim().toLowerCase();
                const fb = input.parentElement.querySelector('.ws-feedback');

                input.classList.remove('correct', 'incorrect');
                if (actual === expected) {
                    score += 1;
                    input.classList.add('correct');
                    fb.textContent = 'Correct!';
                } else {
                    input.classList.add('incorrect');
                    fb.textContent = 'Try: "' + expected + '"';
                }
            });

            container.querySelectorAll('[data-mc-answer]').forEach(function (q) {
                total += 1;
                const expected = q.dataset.mcAnswer;
                const checked = q.querySelector('input[type="radio"]:checked');
                const fb = q.querySelector('.ws-feedback');

                if (checked && checked.value === expected) {
                    score += 1;
                    fb.textContent = 'Correct!';
                } else if (!checked) {
                    fb.textContent = 'Pick an answer first.';
                } else {
                    fb.textContent = 'Not quite \u2014 try again!';
                }
            });

            let msg = 'Score: ' + score + ' / ' + total + ' \u2014 ';
            if (score === total) msg += 'Perfect work!';
            else if (score >= Math.ceil(total * 0.7)) msg += 'Nice job! Review the highlighted ones and try again.';
            else msg += 'Good start! Peek back at the Vocab & Sentence cards, then give it another try.';

            scoreBox.textContent = msg;
            scoreBox.classList.add('visible');
        });

        container.querySelector('#ws-reset-btn').addEventListener('click', function () {
            container.querySelectorAll('.ws-input').forEach(function (input) {
                input.value = '';
                input.classList.remove('correct', 'incorrect');
            });
            container.querySelectorAll('[data-mc-answer] input[type="radio"]').forEach(function (r) {
                r.checked = false;
            });
            container.querySelectorAll('.ws-feedback').forEach(function (fb) {
                fb.textContent = '';
            });
            const fw = container.querySelector('#ws-freewrite');
            if (fw) fw.value = '';
            scoreBox.textContent = '';
            scoreBox.classList.remove('visible');
        });

        container.querySelector('#ws-print-btn').addEventListener('click', function () {
            window.print();
        });
    }

    /* ---------- 5. STORIES (Supports 1 or many) ---------- */
    function renderStories(stories) {
        const switcher = document.getElementById('story-switcher');
        const container = document.getElementById('story-container');

        if (!stories.length) {
            switcher.innerHTML = '';
            container.innerHTML = '<div class="dash-box"><p class="content">No stories assigned yet.</p></div>';
            return;
        }

        function showStory(idx) {
            const st = stories[idx];

            if (stories.length > 1) {
                switcher.innerHTML = stories.map(function (item, i) {
                    return (
                        '<button type="button" class="student-tab' + (i === idx ? ' active' : '') + '" data-st-idx="' + i + '">' +
                            esc(item.title) +
                        '</button>'
                    );
                }).join('');
                switcher.querySelectorAll('[data-st-idx]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        showStory(Number(btn.dataset.stIdx));
                    });
                });
            } else {
                switcher.innerHTML = '';
            }

            const paragraphsHTML = (st.paragraphs || []).map(function (p) {
                return '<p>' + formatStoryParagraph(p) + '</p>';
            }).join('');

            const questionsHTML = st.discussionQuestions && st.discussionQuestions.length ? (
                '<div class="dash-box" style="margin-top: 24px;">' +
                    '<h3>Discussion Questions for Class</h3>' +
                    '<ol class="dash-checklist">' +
                        st.discussionQuestions.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') +
                    '</ol>' +
                '</div>'
            ) : '';

            const vocabNotesHTML = (st.vocabNotes || []).map(function (v) {
                return (
                    '<details class="vocab-item">' +
                        '<summary class="vocab-term">' + esc(v.term) + '</summary>' +
                        '<p>' + esc(v.definition) + '</p>' +
                        (v.example ? '<p class="vocab-example">&mdash; ' + esc(v.example) + '</p>' : '') +
                    '</details>'
                );
            }).join('');

            container.innerHTML =
                '<div class="story-layout" style="margin: 0; padding: 0; max-width: none;">' +
                    '<article class="story-main">' +
                        '<h2 class="section-title">' + esc(st.title) + '</h2>' +
                        (st.meta ? '<p class="story-meta">' + esc(st.meta) + '</p>' : '') +
                        '<div class="story-body">' + paragraphsHTML + '</div>' +
                        questionsHTML +
                    '</article>' +
                    (vocabNotesHTML
                        ? '<aside class="vocab-sidebar"><h3>Story Vocabulary</h3>' + vocabNotesHTML + '</aside>'
                        : '') +
                '</div>';
        }

        showStory(0);
    }
})();
