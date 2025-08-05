import json
import random
import os

DATA_FILE = "/Users/ttacom/capitals.json"
SCOREBOARD_FILE = "/Users/ttacom/scoreboard.json"

def load_data():
    """capitals.json 파일에서 국가-수도 데이터를 불러옵니다."""
    try:
        with open(DATA_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"오류: {DATA_FILE} 파일을 찾을 수 없습니다.")
        return None
    except json.JSONDecodeError:
        print(f"오류: {DATA_FILE} 파일의 형식이 올바르지 않습니다.")
        return None

def load_scoreboard():
    """scoreboard.json 파일에서 점수판 데이터를 불러옵니다."""
    if not os.path.exists(SCOREBOARD_FILE):
        return []
    try:
        with open(SCOREBOARD_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    except json.JSONDecodeError:
        return []

def save_scoreboard(scoreboard):
    """점수판 데이터를 scoreboard.json 파일에 저장합니다."""
    with open(SCOREBOARD_FILE, 'w', encoding='utf-8') as f:
        json.dump(scoreboard, f, ensure_ascii=False, indent=4)

def get_quiz_by_continent(data, continents):
    """주어진 대륙에 해당하는 국가-수도 리스트를 반환합니다."""
    return [item for item in data if item['continent'] in continents]

def play_quiz(name, quiz_type, num_choices, data):
    """퀴즈 게임을 진행합니다."""
    lives = 3
    score = 0
    levels = {
        1: (["아시아"], "1단계: 아시아"),
        2: (["유럽"], "2단계: 유럽"),
        3: (["아메리카"], "3단계: 아메리카"),
        4: (["아프리카", "오세아니아"], "4단계: 아프리카/오세아니아")
    }

    for level, (continents, level_name) in levels.items():
        print(f"\n--- {level_name} ---")
        quiz_items = get_quiz_by_continent(data, continents)
        random.shuffle(quiz_items)

        for item in quiz_items:
            if lives == 0:
                break

            country = item['country']
            correct_capital = item['capital']

            print(f"\n{name}님, {country}의 수도는 어디일까요?")
            print(f"남은 목숨: {'❤️' * lives}")

            if quiz_type == '1':  # 객관식
                choices = [correct_capital]
                all_capitals = [d['capital'] for d in data]
                all_capitals.remove(correct_capital)
                choices.extend(random.sample(all_capitals, num_choices - 1))
                random.shuffle(choices)

                for i, choice in enumerate(choices):
                    print(f"{i + 1}. {choice}")

                while True:
                    try:
                        answer = int(input("번호를 선택하세요: "))
                        if 1 <= answer <= num_choices:
                            break
                        else:
                            print(f"1에서 {num_choices} 사이의 번호를 입력해주세요.")
                    except ValueError:
                        print("숫자만 입력해주세요.")

                if choices[answer - 1] == correct_capital:
                    print(f"\n우와, {name}님! 대단해! 정답이야!")
                    score += 10
                else:
                    lives -= 1
                    print(f"\n아쉬워! 정답은 {correct_capital}였어. 다음 문제는 맞힐 수 있을 거야!")

            else:  # 주관식
                answer = input("정답을 입력하세요: ")
                if answer.strip() == correct_capital:
                    print(f"\n우와, {name}님! 대단해! 정답이야!")
                    score += 15 # 주관식이 더 어려우니 점수 추가
                else:
                    lives -= 1
                    print(f"\n아쉬워! 정답은 {correct_capital}였어. 다음 문제는 맞힐 수 있을 거야!")

        if lives == 0:
            break

        if level < 4:
            print(f"\n우와, {name}님! {level_name}를 모두 맞혔어! 이제 {levels[level+1][1]}에 도전해 보자!")

    print("\n--- 게임 종료 ---")
    print(f"{name}님의 최종 점수는 {score}점입니다!")

    scoreboard = load_scoreboard()
    scoreboard.append({"name": name, "score": score})
    scoreboard.sort(key=lambda x: x['score'], reverse=True)
    save_scoreboard(scoreboard)

def show_scoreboard():
    """점수판을 출력합니다."""
    scoreboard = load_scoreboard()
    print("\n--- 명예의 전당 ---")
    if not scoreboard:
        print("아직 기록이 없습니다.")
    else:
        for i, entry in enumerate(scoreboard):
            print(f"{i + 1}등: {entry['name']} - {entry['score']}점")
    print("--------------------")


def main():
    """메인 함수"""
    data = load_data()
    if not data:
        return

    print("✨나라별 수도 맞추기 퀴즈에 온 걸 환영해!✨")
    name = input("안녕! 이름이 뭐니? ")

    while True:
        print(f"\n{name}님, 무엇을 하고 싶으세요?")
        print("1. 게임 시작")
        print("2. 점수판 보기")
        print("3. 종료")

        choice = input("번호를 선택해주세요: ")

        if choice == '1':
            while True:
                quiz_type = input("\n어떤 퀴즈로 할까? (1. 객관식, 2. 주관식) ")
                if quiz_type in ['1', '2']:
                    break
                else:
                    print("1 또는 2를 입력해주세요.")

            num_choices = 0
            if quiz_type == '1':
                while True:
                    try:
                        num_choices = int(input("보기는 몇 개로 해줄까? (2-4) "))
                        if 2 <= num_choices <= 4:
                            break
                        else:
                            print("2, 3, 4 중에 하나를 선택해주세요.")
                    except ValueError:
                        print("숫자만 입력해주세요.")

            play_quiz(name, quiz_type, num_choices, data)

        elif choice == '2':
            show_scoreboard()
        elif choice == '3':
            print("다음에 또 놀러와! 안녕!")
            break
        else:
            print("잘못된 선택입니다. 1, 2, 3 중에서 골라주세요.")

if __name__ == "__main__":
    main()
