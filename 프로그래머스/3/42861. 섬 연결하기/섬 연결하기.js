function solution(n, costs) {
    // 1. 인접 리스트(양방향 그래프) 생성
    const graph = Array.from({ length: n }, () => []);
    for (const [u, v, cost] of costs) {
        graph[u].push([v, cost]);
        graph[v].push([u, cost]);
    }

    // 2. 방문 체크 배열 및 변수 초기화
    const visited = Array(n).fill(false);
    let totalCost = 0;
    let connectedCount = 0;

    // 3. 0번 섬부터 탐색 시작
    visited[0] = true;
    connectedCount = 1;

    // 현재 방문한 섬들과 연결된 모든 간선 후보들을 담을 배열
    let edges = [...graph[0]];

    while (connectedCount < n) {
        // 비용이 가장 작은 간선을 선택하기 위해 정렬
        edges.sort((a, b) => a[1] - b[1]);

        let nextNode = -1;
        let minCost = 0;
        let targetIndex = -1;

        // 아직 방문하지 않은 섬으로 향하는 가장 저렴한 간선 찾기
        for (let i = 0; i < edges.length; i++) {
            const [next, cost] = edges[i];
            if (!visited[next]) {
                nextNode = next;
                minCost = cost;
                targetIndex = i;
                break;
            }
        }

        // 사용한 간선은 후보 목록에서 제거
        edges.splice(targetIndex, 1);

        // 새로운 섬을 연결할 수 있는 경우
        if (nextNode !== -1) {
            visited[nextNode] = true;
            totalCost += minCost;
            connectedCount++;

            // 새로 방문한 섬에 연결된 새로운 간선들을 후보 목록에 추가
            for (const edge of graph[nextNode]) {
                edges.push(edge);
            }
        }
    }

    return totalCost;
}