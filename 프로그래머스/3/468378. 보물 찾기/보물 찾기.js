function solution(depth, money, excavate) {
    const w = depth.length;
    
    // DP 테이블 및 선택 위치 저장(opt) 테이블 초기화
    // dp[i][j]: i열부터 j열 사이(1-based)에서 보물을 찾기 위한 최악의 최소 비용
    const dp = Array.from({ length: w + 2 }, () => new Array(w + 2).fill(0));
    const opt = Array.from({ length: w + 2 }, () => new Array(w + 2).fill(0));

    // 1. 기저 조건: 길이가 1인 구간 (i == j)
    for (let i = 1; i <= w; i++) {
        dp[i][i] = depth[i - 1];
        opt[i][i] = i;
    }

    // 2. 구간 DP 수행 (구간 길이 len: 2 ~ w)
    for (let len = 2; len <= w; len++) {
        for (let i = 1; i <= w - len + 1; i++) {
            const j = i + len - 1;
            let minCost = Infinity;
            let bestK = i;

            for (let k = i; k <= j; k++) {
                const leftCost = (k > i) ? dp[i][k - 1] : 0;
                const rightCost = (k < j) ? dp[k + 1][j] : 0;
                
                // k를 팠을 때 최악의 상황 비용
                const cost = depth[k - 1] + Math.max(leftCost, rightCost);

                if (cost < minCost) {
                    minCost = cost;
                    bestK = k;
                }
            }
            dp[i][j] = minCost;
            opt[i][j] = bestK;
        }
    }

    // 3. DP 최적 경로(opt)를 따라 실시간 굴착 수행
    let L = 1;
    let R = w;

    while (L <= R) {
        // 현재 구간 [L, R]에서 가장 효율적인 굴착 열 선택
        const k = opt[L][R];
        const res = excavate(k);

        if (res === 0) {
            return k; // 보물 발견
        } else if (res === -1) {
            R = k - 1; // 보물이 왼쪽에 있음
        } else if (res === 1) {
            L = k + 1; // 보물이 오른쪽에 있음
        }
    }

    return 0;
}