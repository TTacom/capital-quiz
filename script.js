document.addEventListener('DOMContentLoaded', () => {
    // 웹서버 없이 실행하기 위해 데이터를 script.js에 직접 포함
    const allData = [
        // 아시아
        { country: '대한민국', capital: '서울', continent: '아시아' },
        { country: '일본', capital: '도쿄', continent: '아시아' },
        { country: '중국', capital: '베이징', continent: '아시아' },
        { country: '인도', capital: '뉴델리', continent: '아시아' },
        { country: '인도네시아', capital: '자카르타', continent: '아시아' },
        { country: '파키스탄', capital: '이슬라마바드', continent: '아시아' },
        { country: '방글라데시', capital: '다카', continent: '아시아' },
        { country: '러시아', capital: '모스크바', continent: '유럽' }, // 유럽으로 분류
        { country: '필리핀', capital: '마닐라', continent: '아시아' },
        { country: '베트남', capital: '하노이', continent: '아시아' },
        { country: '이란', capital: '테헤란', continent: '아시아' },
        { country: '터키', capital: '앙카라', continent: '아시아' },
        { country: '태국', capital: '방콕', continent: '아시아' },
        { country: '미얀마', capital: '네피도', continent: '아시아' },
        { country: '이라크', capital: '바그다드', continent: '아시아' },
        { country: '아프가니스탄', capital: '카불', continent: '아시아' },
        { country: '사우디아라비아', capital: '리야드', continent: '아시아' },
        { country: '우즈베키스탄', capital: '타슈켄트', continent: '아시아' },
        { country: '말레이시아', capital: '쿠알라룸푸르', continent: '아시아' },
        { country: '네팔', capital: '카트만두', continent: '아시아' },
        { country: '조선민주주의인민공화국', capital: '평양', continent: '아시아' },
        { country: '스리랑카', capital: '콜롬보', continent: '아시아' },
        { country: '카자흐스탄', capital: '아스타나', continent: '아시아' },
        { country: '시리아', capital: '다마스쿠스', continent: '아시아' },
        { country: '캄보디아', capital: '프놈펜', continent: '아시아' },
        { country: '요르단', capital: '암만', continent: '아시아' },
        { country: '아제르바이잔', capital: '바쿠', continent: '아시아' },
        { country: '아랍에미리트', capital: '아부다비', continent: '아시아' },
        { country: '타지키스탄', capital: '두샨베', continent: '아시아' },
        { country: '이스라엘', capital: '예루살렘', continent: '아시아' },
        { country: '라오스', capital: '비엔티안', continent: '아시아' },
        { country: '키르기스스탄', capital: '비슈케크', continent: '아시아' },
        { country: '투르크메니스탄', capital: '아시가바트', continent: '아시아' },
        { country: '싱가포르', capital: '싱가포르', continent: '아시아' },
        { country: '오만', capital: '무스카트', continent: '아시아' },
        { country: '카타르', capital: '도하', continent: '아시아' },
        { country: '바레인', capital: '마나마', continent: '아시아' },
        { country: '부탄', capital: '팀부', continent: '아시아' },
        { country: '몰디브', capital: '말레', continent: '아시아' },
        { country: '브루나이', capital: '반다르스리브가완', continent: '아시아' },
        // 유럽
        { country: '독일', capital: '베를린', continent: '유럽' },
        { country: '영국', capital: '런던', continent: '유럽' },
        { country: '프랑스', capital: '파리', continent: '유럽' },
        { country: '이탈리아', capital: '로마', continent: '유럽' },
        { country: '스페인', capital: '마드리드', continent: '유럽' },
        { country: '우크라이나', capital: '키이우', continent: '유럽' },
        { country: '폴란드', capital: '바르샤바', continent: '유럽' },
        { country: '루마니아', capital: '부쿠레슈티', continent: '유럽' },
        { country: '네덜란드', capital: '암스테르담', continent: '유럽' },
        { country: '벨기에', capital: '브뤼셀', continent: '유럽' },
        { country: '그리스', capital: '아테네', continent: '유럽' },
        { country: '포르투갈', capital: '리스본', continent: '유럽' },
        { country: '체코', capital: '프라하', continent: '유럽' },
        { country: '스웨덴', capital: '스톡홀름', continent: '유럽' },
        { country: '헝가리', capital: '부다페스트', continent: '유럽' },
        { country: '벨라루스', capital: '민스크', continent: '유럽' },
        { country: '오스트리아', capital: '빈', continent: '유럽' },
        { country: '스위스', capital: '베른', continent: '유럽' },
        { country: '불가리아', capital: '소피아', continent: '유럽' },
        { country: '덴마크', capital: '코펜하겐', continent: '유럽' },
        { country: '핀란드', capital: '헬싱키', continent: '유럽' },
        { country: '슬로바키아', capital: '브라티슬라바', continent: '유럽' },
        { country: '노르웨이', capital: '오슬로', continent: '유럽' },
        { country: '아일랜드', capital: '더블린', continent: '유럽' },
        { country: '크로아티아', capital: '자그레브', continent: '유럽' },
        { country: '보스니아 헤르체고비나', capital: '사라예보', continent: '유럽' },
        { country: '알바니아', capital: '티라나', continent: '유럽' },
        { country: '리투아니아', capital: '빌뉴스', continent: '유럽' },
        { country: '슬로베니아', capital: '류블랴나', continent: '유럽' },
        { country: '라트비아', capital: '리가', continent: '유럽' },
        { country: '에스토니아', capital: '탈린', continent: '유럽' },
        { country: '룩셈부르크', capital: '룩셈부르크', continent: '유럽' },
        { country: '아이슬란드', capital: '레이캬비크', continent: '유럽' },
        // 아메리카
        { country: '미국', capital: '워싱턴 D.C.', continent: '아메리카' },
        { country: '브라질', capital: '브라질리아', continent: '아메리카' },
        { country: '멕시코', capital: '멕시코시티', continent: '아메리카' },
        { country: '콜롬비아', capital: '보고타', continent: '아메리카' },
        { country: '아르헨티나', capital: '부에노스아이레스', continent: '아메리카' },
        { country: '캐나다', capital: '오타와', continent: '아메리카' },
        { country: '페루', capital: '리마', continent: '아메리카' },
        { country: '베네수엘라', capital: '카라카스', continent: '아메리카' },
        { country: '칠레', capital: '산티아고', continent: '아메리카' },
        { country: '에콰도르', capital: '키토', continent: '아메리카' },
        { country: '과테말라', capital: '과테말라 시티', continent: '아메리카' },
        { country: '쿠바', capital: '아바나', continent: '아메리카' },
        { country: '아이티', capital: '포르토프랭스', continent: '아메리카' },
        { country: '볼리비아', capital: '수크레', continent: '아메리카' },
        { country: '도미니카 공화국', capital: '산토도밍고', continent: '아메리카' },
        { country: '온두라스', capital: '테구시갈파', continent: '아메리카' },
        { country: '파라과이', capital: '아순시온', continent: '아메리카' },
        { country: '엘살바도르', capital: '산살바도르', continent: '아메리카' },
        { country: '니카라과', capital: '마나과', continent: '아메리카' },
        { country: '코스타리카', capital: '산호세', continent: '아메리카' },
        { country: '파나마', capital: '파나마시티', continent: '아메리카' },
        { country: '우루과이', capital: '몬테비데오', continent: '아메리카' },
        { country: '자메이카', capital: '킹스턴', continent: '아메리카' },
        // 아프리카
        { country: '나이지리아', capital: '아부자', continent: '아프리카' },
        { country: '에티오피아', capital: '아디스아바바', continent: '아프리카' },
        { country: '이집트', capital: '카이로', continent: '아프리카' },
        { country: '콩고 민주 공화국', capital: '킨샤사', continent: '아프리카' },
        { country: '남아프리카 공화국', capital: '프리토리아', continent: '아프리카' },
        { country: '탄자니아', capital: '도도마', continent: '아프리카' },
        { country: '케냐', capital: '나이로비', continent: '아프리카' },
        { country: '알제리', capital: '알제', continent: '아프리카' },
        { country: '수단', capital: '하르툼', continent: '아프리카' },
        { country: '모로코', capital: '라바트', continent: '아프리카' },
        { country: '앙골라', capital: '루안다', continent: '아프리카' },
        { country: '모잠비크', capital: '마푸투', continent: '아프리카' },
        { country: '가나', capital: '아크라', continent: '아프리카' },
        { country: '마다가스카르', capital: '안타나나리보', continent: '아프리카' },
        { country: '카메룬', capital: '야운데', continent: '아프리카' },
        { country: '코트디부아르', capital: '야무수크로', continent: '아프리카' },
        { country: '니제르', capital: '니아메', continent: '아프리카' },
        { country: '말리', capital: '바마코', continent: '아프리카' },
        { country: '부르키나파소', capital: '와가두구', continent: '아프리카' },
        { country: '말라위', capital: '릴롱궤', continent: '아프리카' },
        { country: '잠비아', capital: '루사카', continent: '아프리카' },
        { country: '세네갈', capital: '다카르', continent: '아프리카' },
        { country: '차드', capital: '은자메나', continent: '아프리카' },
        { country: '소말리아', capital: '모가디슈', continent: '아프리카' },
        { country: '짐바브웨', capital: '하라레', continent: '아프리카' },
        { country: '기니', capital: '코나크리', continent: '아프리카' },
        { country: '르완다', capital: '키갈리', continent: '아프리카' },
        { country: '베냉', capital: '포르토노보', continent: '아프리카' },
        { country: '부룬디', capital: '기테가', continent: '아프리카' },
        { country: '튀니지', capital: '튀니스', continent: '아프리카' },
        { country: '토고', capital: '로메', continent: '아프리카' },
        { country: '시에라리온', capital: '프리타운', continent: '아프리카' },
        { country: '리비아', capital: '트리폴리', continent: '아프리카' },
        { country: '라이베리아', capital: '몬로비아', continent: '아프리카' },
        { country: '중앙 아프리카 공화국', capital: '방기', continent: '아프리카' },
        { country: '모리타니', capital: '누악쇼트', continent: '아프리카' },
        { country: '나미비아', capital: '빈트후크', continent: '아프리카' },
        { country: '보츠와나', capital: '가보로네', continent: '아프리카' },
        { country: '가봉', capital: '리브르빌', continent: '아프리카' },
        { country: '감비아', capital: '반줄', continent: '아프리카' },
        // 오세아니아
        { country: '호주', capital: '캔버라', continent: '오세아니아' },
        { country: '파푸아뉴기니', capital: '포트모르즈비', continent: '오세아니아' },
        { country: '뉴질랜드', capital: '웰링턴', continent: '오세아니아' },
        { country: '피지', capital: '수바', continent: '오세아니아' },
        { country: '솔로몬 제도', capital: '호니아라', continent: '오세아니아' },
        { country: '바누아투', capital: '포트빌라', continent: '오세아니아' },
        { country: '사모아', capital: '아피아', continent: '오세아니아' },
        { country: '키리바시', capital: '타라와', continent: '오세아니아' },
        { country: '통가', capital: '누쿠알로파', continent: '오세아니아' },
        { country: '마셜 제도', capital: '마주로', continent: '오세아니아' },
        { country: '팔라우', capital: '응게룰무드', continent: '오세아니아' },
        { country: '투발루', capital: '푸나푸티', continent: '오세아니아' },
        { country: '나우루', capital: '야렌', continent: '오세아니아' }
    ];

    const screens = {
        start: document.getElementById('start-screen'),
        menu: document.getElementById('menu-screen'),
        setup: document.getElementById('setup-screen'),
        quiz: document.getElementById('quiz-screen'),
        gameOver: document.getElementById('game-over-screen'),
        continentSelect: document.getElementById('continent-select-screen'),
    };

    const buttons = {
        start: document.getElementById('start-button'),
        menu: document.querySelectorAll('.menu-button'),
        multipleChoice: document.getElementById('multiple-choice-btn'),
        shortAnswer: document.getElementById('short-answer-btn'),
        backToMenuFromSetup: document.getElementById('back-to-menu-from-setup-btn'),
        continentButtons: document.querySelectorAll('.continent-button'),
        backToMenuFromContinentSelect: document.getElementById('back-to-menu-from-continent-select-btn'),
        submitAnswer: document.getElementById('submit-answer-btn'),
        restart: document.getElementById('restart-btn'),
        backToMenuFromScoreboard: document.getElementById('back-to-menu-from-scoreboard-btn'),
    };

    const inputs = {
        name: document.getElementById('name-input'),
        shortAnswer: document.getElementById('short-answer-input'),
    };

    const displays = {
        welcomeMessage: document.getElementById('welcome-message'),
        lives: document.getElementById('lives'),
        score: document.getElementById('score'),
        levelTitle: document.getElementById('level-title'),
        question: document.getElementById('question'),
        answerOptions: document.getElementById('answer-options'),
        shortAnswerContainer: document.getElementById('short-answer-container'),
        feedback: document.getElementById('feedback'),
        finalScore: document.getElementById('final-score'),
        scoreboardList: document.getElementById('scoreboard-list'),
        choicesOptions: document.getElementById('choices-options'),
    };

    let quizData = [];
    let currentQuestionIndex = 0;
    let lives = 3;
    let score = 0;
    let userName = '';
    let quizType = '';
    let numChoices = 0;
    let currentLevel = 0;

    let gameMode = 'level'; // 'level' 또는 'continent'

    const levels = [
        { name: '1단계: 아시아', continents: ['아시아'] },
        { name: '2단계: 유럽', continents: ['유럽'] },
        { name: '3단계: 아메리카', continents: ['아메리카'] },
        { name: '4단계: 아프리카/오세아니아', continents: ['아프리카', '오세아니아'] },
    ];

    // 데이터 로드 함수는 이제 필요 없으므로, 바로 시작 로직으로 갑니다.
    function initialize() {
        showScreen('start');
    }

    // 화면 전환
    function showScreen(screenName) {
        Object.values(screens).forEach(screen => screen.classList.remove('active'));
        screens[screenName].classList.add('active');
    }

    // 게임 시작
    buttons.start.addEventListener('click', () => {
        userName = inputs.name.value.trim();
        if (userName) {
            displays.welcomeMessage.textContent = `${userName}님, 환영합니다!`;
            showScreen('menu');
        } else {
            alert('이름을 입력해주세요!');
        }
    });

    // 메뉴 선택
    buttons.menu.forEach(button => {
        button.addEventListener('click', (e) => {
            const action = e.target.dataset.action;
            if (action === 'start-game') {
                // 설정 화면으로 돌아갈 때 선택지 초기화
                displays.choicesOptions.style.display = 'none';
                showScreen('setup');
            } else if (action === 'select-continent') {
                showScreen('continentSelect');
            } else if (action === 'show-scoreboard') {
                displayScoreboard();
                showScreen('scoreboard');
            }
        });
    });

    buttons.backToMenuFromSetup.addEventListener('click', () => showScreen('menu'));
    buttons.backToMenuFromContinentSelect.addEventListener('click', () => showScreen('menu'));

    // 대륙 선택
    buttons.continentButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            gameMode = 'continent';
            const selectedContinent = e.target.dataset.continent;
            quizData = allData.filter(item => item.continent === selectedContinent);
            // 퀴즈 설정 화면으로 이동하여 객관식/주관식 선택
            displays.choicesOptions.style.display = 'none'; 
            showScreen('setup');
        });
    });

    // 퀴즈 유형 선택
    buttons.multipleChoice.addEventListener('click', () => {
        quizType = 'multiple-choice';
        displays.choicesOptions.style.display = 'block';
    });

    buttons.shortAnswer.addEventListener('click', () => {
        quizType = 'short-answer';
        numChoices = 0;
        startGame();
    });

    buttons.choiceOptions.forEach(button => {
        button.addEventListener('click', (e) => {
            numChoices = parseInt(e.target.dataset.count, 10);
            startGame();
        });
    });

    function startGame() {
        lives = 3;
        score = 0;
        if (gameMode === 'level') {
            currentLevel = 0;
            startLevel();
        } else { // continent 모드
            quizData = quizData.sort(() => 0.5 - Math.random()); // 셔플
            currentQuestionIndex = 0;
            displays.levelTitle.textContent = `${quizData[0].continent} 퀴즈`;
            updateStatus();
            showQuestion();
            showScreen('quiz');
        }
    }

    function startLevel() {
        if (currentLevel >= levels.length) {
            endGame(true); // 모든 레벨 클리어
            return;
        }

        const levelInfo = levels[currentLevel];
        displays.levelTitle.textContent = levelInfo.name;
        quizData = allData.filter(item => levelInfo.continents.includes(item.continent));
        quizData = quizData.sort(() => 0.5 - Math.random()); // 셔플
        currentQuestionIndex = 0;
        
        updateStatus();
        showQuestion();
        showScreen('quiz');
    }

    function updateStatus() {
        displays.lives.textContent = `목숨: ${'❤️'.repeat(lives)}`;
        displays.score.textContent = `점수: ${score}`;
    }

    function showQuestion() {
        displays.feedback.textContent = '';
        displays.feedback.style.color = '';
        if (gameMode === 'level' && currentQuestionIndex >= quizData.length) {
            // 레벨 클리어 메시지
            displays.feedback.textContent = `우와, ${userName}님! ${levels[currentLevel].name}를 모두 맞혔어!`;
            displays.feedback.style.color = 'blue';
            currentLevel++;
            setTimeout(startLevel, 2000); // 다음 레벨 시작 전 2초 대기
            return;
        }

        const questionData = quizData[currentQuestionIndex];
        displays.question.textContent = `${questionData.country}의 수도는 어디일까요?`;

        if (quizType === 'multiple-choice') {
            displays.shortAnswerContainer.style.display = 'none';
            displays.answerOptions.style.display = 'block';
            displays.answerOptions.innerHTML = '';

            const correctAnswer = questionData.capital;
            const wrongAnswers = allData
                .map(item => item.capital)
                .filter(capital => capital !== correctAnswer);
            
            const choices = [correctAnswer];
            while (choices.length < numChoices) {
                const randomChoice = wrongAnswers[Math.floor(Math.random() * wrongAnswers.length)];
                if (!choices.includes(randomChoice)) {
                    choices.push(randomChoice);
                }
            }

            choices.sort(() => 0.5 - Math.random());

            choices.forEach(choice => {
                const button = document.createElement('button');
                button.textContent = choice;
                button.addEventListener('click', () => handleAnswer(choice === correctAnswer));
                displays.answerOptions.appendChild(button);
            });
        } else { // 주관식
            displays.answerOptions.style.display = 'none';
            displays.shortAnswerContainer.style.display = 'block';
            inputs.shortAnswer.value = '';
            inputs.shortAnswer.focus();
        }
    }

    buttons.submitAnswer.addEventListener('click', () => {
        const userAnswer = inputs.shortAnswer.value.trim();
        if (userAnswer) {
            const correctAnswer = quizData[currentQuestionIndex].capital;
            handleAnswer(userAnswer.toLowerCase() === correctAnswer.toLowerCase());
        }
    });
    
    inputs.shortAnswer.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            buttons.submitAnswer.click();
        }
    });

    function handleAnswer(isCorrect) {
        const correctAnswer = quizData[currentQuestionIndex].capital;
        if (isCorrect) {
            displays.feedback.textContent = `우와, ${userName}님! 대단해! 정답이야!`;
            displays.feedback.style.color = 'green';
            score += (quizType === 'short-answer' ? 15 : 10);
        } else {
            lives--;
            displays.feedback.textContent = `아쉬워! 정답은 ${correctAnswer}였어. 다음 문제는 맞힐 수 있을 거야!`;
            displays.feedback.style.color = 'red';
        }

        updateStatus();

        if (lives === 0) {
            setTimeout(() => endGame(false), 2000);
        } else {
            currentQuestionIndex++;
            setTimeout(showQuestion, 2000);
        }
    }

    function endGame(isCleared) {
        if (isCleared) {
            displays.finalScore.textContent = `축하합니다! 모든 문제를 맞혔어요! 최종 점수: ${score}점`;
        } else {
            displays.finalScore.textContent = `${userName}님의 최종 점수는 ${score}점입니다!`;
        }
        saveScore(userName, score);
        showScreen('gameOver');
    }

    function saveScore(name, score) {
        let scoreboard = JSON.parse(localStorage.getItem('scoreboard')) || [];
        const existingEntryIndex = scoreboard.findIndex(entry => entry.name === name);

        if (existingEntryIndex > -1) {
            // 이름이 이미 점수판에 있을 경우
            if (score > scoreboard[existingEntryIndex].score) {
                // 새 점수가 기존 점수보다 높을 때만 업데이트
                scoreboard[existingEntryIndex].score = score;
            }
        } else {
            // 새로운 이름이면 점수판에 추가
            scoreboard.push({ name, score });
        }

        scoreboard.sort((a, b) => b.score - a.score);
        // 상위 10개 기록만 저장
        localStorage.setItem('scoreboard', JSON.stringify(scoreboard.slice(0, 10)));
    }

    function displayScoreboard() {
        let scoreboard = JSON.parse(localStorage.getItem('scoreboard')) || [];
        displays.scoreboardList.innerHTML = '';
        if (scoreboard.length === 0) {
            displays.scoreboardList.innerHTML = '<li>아직 기록이 없습니다.</li>';
        } else {
            scoreboard.forEach((entry, index) => {
                const li = document.createElement('li');
                li.textContent = `${index + 1}등: ${entry.name} - ${entry.score}점`;
                displays.scoreboardList.appendChild(li);
            });
        }
    }

    // 메뉴로 돌아가기 버튼
    buttons.restart.addEventListener('click', () => showScreen('start'));
    buttons.backToMenuFromScoreboard.addEventListener('click', () => showScreen('menu'));

    // 초기화
    initialize();
});