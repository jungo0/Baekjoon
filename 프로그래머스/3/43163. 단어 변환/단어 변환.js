function solution(begin, target, words) {
    // target 단어가 words 안에 없으면 변환 불가능하므로 바로 0 반환
    if (!words.includes(target)) {
        return 0;
    }

    // BFS를 위한 큐 생성: [현재 단어, 변환 단계 수]
    const queue = [[begin, 0]];
    // 방문한 단어 추적용 Set
    const visited = new Set([begin]);

    // 두 단어가 딱 한 글자만 다른지 확인하는 헬퍼 함수
    const isOneCharDiff = (word1, word2) => {
        let diffCount = 0;
        for (let i = 0; i < word1.length; i++) {
            if (word1[i] !== word2[i]) {
                diffCount++;
            }
            if (diffCount > 1) return false;
        }
        return diffCount === 1;
    };

    while (queue.length > 0) {
        const [currentWord, steps] = queue.shift();

        // 목표 단어에 도달하면 최소 단계 수 반환
        if (currentWord === target) {
            return steps;
        }

        // words 배열을 순회하며 이동 가능한 다음 단어 탐색
        for (const word of words) {
            if (!visited.has(word) && isOneCharDiff(currentWord, word)) {
                visited.add(word);
                queue.push([word, steps + 1]);
            }
        }
    }

    return 0;
}