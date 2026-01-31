let currentPage = 0;
const totalPages = 5;

let userScores = [0, 0, 0, 0, 0];

function selectAnswer(element, questionIndex) {
    const parent = element.parentElement;
    const siblingAnswers = parent.querySelectorAll('.answer');
    siblingAnswers.forEach(ans => ans.classList.remove('selected'));
    element.classList.add('selected');
    const points = parseInt(element.getAttribute('data-points'));
    userScores[questionIndex] = points;
    console.log("Current Scores Array:", userScores);
}

function updateProgressBar() {
    const progressBar = document.getElementById('progress-bar');
    
    // חישוב האחוזים: 
    // אנחנו מחלקים את (העמוד הנוכחי + 1) במספר השאלות הכולל (5)
    // כך בעמוד 0 (שאלה 1) נהיה ב-20%, ובעמוד 4 (שאלה 5) נהיה ב-100%
    let progressPercent = ((currentPage + 1) / 5) * 100;

    // אם הגענו לעמוד התוצאה (אינדקס 5), נשמור על 100% או נחביא את המד
    if (currentPage > 4) {
        progressPercent = 100;
        // אפשר גם להסתיר את המד בעמוד התוצאה:
        // document.getElementById('progress-container').style.display = 'none';
    }

    progressBar.style.width = progressPercent + "%";
}

function goToPage(index) {
    currentPage = index;
    const allPages = document.querySelectorAll('.question-page');
    allPages.forEach(page => page.classList.remove('active'));
    
    const targetPage = document.getElementById(`page-${index}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    updateNavigation();
    updateProgressBar();
}

function updateNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    prevBtn.onclick = function() {
        if (currentPage > 0) {
            goToPage(currentPage - 1);
        } else {
            console.log("נשארים בעמוד הראשון");
        }
    };

    nextBtn.onclick = function() {
        if (currentPage < totalPages - 1) {
            goToPage(currentPage + 1);
        } else {
            console.log("נשארים בעמוד האחרון");
            // בשלב הבא כאן תוכלי להוסיף את כפתור "סיימתי"
        }
    };

    if (currentPage === 4) { // עמוד השאלה האחרונה (אינדקס 4)
        nextBtn.innerText = "צפו בתוצאה!";
        nextBtn.onclick = showFinalResult;
    } else {
        nextBtn.innerText = "הבא";
        nextBtn.onclick = () => goToPage(currentPage + 1);
    }

    if (currentPage === 5) {
        document.getElementById('navigation-controls').style.display = 'none';
    }
}

function showFinalResult() {
    const totalScore = userScores.reduce((sum, current) => sum + current, 0);
    let title = "";
    let description = "";

    if (totalScore >= 110) { // הציון הגבוה
        title = "וואו, מי זה ההיסטוריון הזה?";
        description = "מאיפה כל הידע הרנדומלי הזה? ענית על הכל נכון!";
    } 
    else if (totalScore >= 70) { // ציון בינוני
        title = "וואלה, ידעת דבר או שניים!";
        description = "יש לך ידע עולם לא רע בכלל. מגניב!";
    } 
    else { // ציון נמוך (מתחת ל-70)
        title = "אז היסטוריה זה לא הצד החזק שלך...";
        description = "לא נורא, תמיד אפשר לנסות שוב או פשוט לחכות שסידני סוויני תיבחר.";
    }

    document.getElementById('result-title').innerText = title;
    document.getElementById('result-description').innerText = description;
    goToPage(5);
}

window.onload = function() {
    goToPage(0);
};