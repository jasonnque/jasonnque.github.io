/* ==========================================================================
   STUDENTS CONFIG & LOGIN HELPER
   ==========================================================================
   HOW TO ADD A NEW STUDENT:
   1. Add a new object inside STUDENTS below with a unique id, name, password,
      and classId (matching a filename inside students/classes/<classId>.js).
   2. That's it! No new HTML page needed—portal.html loads their class
      content + any personal notes/extras automatically.

   HOW TO CREATE A NEW CLASS:
   1. Copy students/classes/sample-class.js -> students/classes/my-class.js
   2. Change the class ID inside registerClass('my-class', { ... })
   3. Assign students to classId: 'my-class' below.
   ========================================================================== */

(function (root) {
    const SESSION_KEY = 'jasonq_student_session_v1';

    // Registry where class files (students/classes/*.js) register their content
    root.StudentClasses = root.StudentClasses || {};
    root.registerStudentClass = function (classId, data) {
        root.StudentClasses[classId] = data;
    };

    const STUDENTS = [
        {
            id: 'jason',
            name: 'Jason',
            password: 'test123',
            classId: 'sample-class',
            teacherNote: 'Welcome to your study space! Try the flip cards first, then test yourself with the worksheet and story.',
            extraGoals: [
                'Bonus personal goal: Write 1 sentence using "used to" in Part C of the worksheet.'
            ],
            extraVocabCards: [
                // Optional: add personal vocab cards just for this student
            ],
            extraSentenceCards: [
                // Optional: add personal sentence cards just for this student
            ],
            extraProjects: [
                // Optional: add personal games/projects/links just for this student
                // { title: 'My Mini Game', tag: 'Game', description: 'Short note...', href: '../projects.html' }
            ]
        }
        /*
        ,
        {
            id: 'amy',
            name: 'Amy',
            password: 'amy-password',
            classId: 'sample-class',   // Shares all content from students/classes/sample-class.js!
            teacherNote: 'Great work on your pronunciation last week!',
            extraGoals: [],
            extraVocabCards: [],
            extraSentenceCards: [],
            extraProjects: []
        }
        */
    ];

    function findStudentById(id) {
        return STUDENTS.find(function (s) { return s.id === id; }) || null;
    }

    function getSession() {
        try {
            const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || !parsed.id) return null;
            return findStudentById(parsed.id);
        } catch (err) {
            return null;
        }
    }

    function setSession(student) {
        const payload = JSON.stringify({
            id: student.id,
            loggedInAt: Date.now()
        });
        try {
            sessionStorage.setItem(SESSION_KEY, payload);
            localStorage.setItem(SESSION_KEY, payload);
        } catch (err) {
            // Ignore storage errors
        }
    }

    function clearSession() {
        try {
            sessionStorage.removeItem(SESSION_KEY);
            localStorage.removeItem(SESSION_KEY);
        } catch (err) {
            // Ignore storage errors
        }
    }

    function login(inputName, inputPassword) {
        const cleanName = String(inputName || '').trim().toLowerCase();
        const cleanPass = String(inputPassword || '');

        const match = STUDENTS.find(function (s) {
            return (
                (s.name.toLowerCase() === cleanName || s.id.toLowerCase() === cleanName) &&
                s.password === cleanPass
            );
        });

        if (!match) return null;

        setSession(match);
        return match;
    }

    function requireAnyStudent(loginPagePath) {
        const student = getSession();
        if (!student) {
            window.location.replace(loginPagePath || '../students.html');
            return null;
        }
        return student;
    }

    function logout(loginPagePath) {
        clearSession();
        window.location.href = loginPagePath || '../students.html';
    }

    // Dynamically loads students/classes/<classId>.js (works on GitHub Pages AND file://)
    function loadClassPack(classId, callback) {
        if (root.StudentClasses[classId]) {
            callback(null, root.StudentClasses[classId]);
            return;
        }
        const script = document.createElement('script');
        script.src = 'classes/' + encodeURIComponent(classId) + '.js';
        script.onload = function () {
            if (root.StudentClasses[classId]) {
                callback(null, root.StudentClasses[classId]);
            } else {
                callback(new Error('Class file loaded, but class "' + classId + '" was not registered.'));
            }
        };
        script.onerror = function () {
            callback(new Error('Could not find class file: students/classes/' + classId + '.js'));
        };
        document.head.appendChild(script);
    }

    root.StudentPortal = {
        STUDENTS: STUDENTS,
        PORTAL_PAGE: 'students/portal.html',
        getSession: getSession,
        login: login,
        requireAnyStudent: requireAnyStudent,
        logout: logout,
        loadClassPack: loadClassPack
    };
})(window);
