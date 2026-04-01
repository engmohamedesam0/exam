function sortPeople(names, heights) {

    let member = heights.map((stature, idx) => [stature, names[idx]]);
    let arr = [];

    while (member.length > 0) {
        let crownIndex = 0;

        for (let i = 1; i < member.length; i++) {
            if (member[i][0] > member[crownIndex][0]) {
                crownIndex = i;
            }
        }

        arr.push(member[crownIndex][1]);
        member.splice(crownIndex, 1);
    }

    return arr;
}