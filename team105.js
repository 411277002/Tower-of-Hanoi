const diskSelect = document.getElementById('disk-select');
const moveCount = document.getElementById('move-count');
const minMoves = document.getElementById('min-moves');
const restartBtn = document.getElementById('restart-btn');
const towers = document.querySelectorAll('.t');

let currentDiskNum = 3;
let currentMove = 0;
let draggedDisk = null;

for (let i = 3; i <= 10; i++) {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = i;
    diskSelect.appendChild(option);
}
diskSelect.value = currentDiskNum;

function updateMinMoves() {
    const min = Math.pow(2, currentDiskNum) - 1;
    minMoves.textContent = min;
}

function renderDisks(num) {
    towers.forEach(tower => {
        [...tower.querySelectorAll('.disk')].forEach(d => d.remove());
    });

    for (let i = num; i > 0; i--) {
        const disk = document.createElement('div');
        disk.classList.add('disk');
        disk.style.width = `${40 + i * 20}px`;
        disk.style.height = '20px';
        disk.style.backgroundColor = `hsl(${i * 40}, 70%, 60%)`;
        disk.style.marginTop = '4px';
        disk.style.borderRadius = '5px';
        disk.dataset.size = i;
        disk.addEventListener('dragstart', dragStart);
        towers[0].appendChild(disk);
    }
    updateDraggable();
}

function updateDraggable() {
    towers.forEach(tower => {
        const disks = tower.querySelectorAll('.disk');
        disks.forEach(disk => disk.draggable = false);
        if (disks.length > 0) {
            disks[disks.length - 1].draggable = true;
        }
    });
}

function dragStart(e) {
    draggedDisk = e.target;
}

function dragOver(e) {
    e.preventDefault();
}

function dropDisk(e) {
    e.preventDefault();
    if (!draggedDisk) return;

    const targetTower = e.currentTarget;
    const topDisk = targetTower.querySelector('.disk:last-child');

    if (topDisk && parseInt(draggedDisk.dataset.size) > parseInt(topDisk.dataset.size)) {
        alert("不能把大圓盤放到小圓盤上");
        return;
    }

    targetTower.appendChild(draggedDisk);
    currentMove++;
    moveCount.textContent = currentMove;

    updateDraggable();

    if (towers[2].querySelectorAll('.disk').length === currentDiskNum) {
        setTimeout(() => {
            alert(`總步數：${currentMove}，最少步數：${minMoves.textContent}`);
        }, 200);
    }
}

towers.forEach(tower => {
    tower.addEventListener('dragover', dragOver);
    tower.addEventListener('drop', dropDisk);
});

diskSelect.addEventListener('change', () => {
    currentDiskNum = parseInt(diskSelect.value);
    currentMove = 0;
    moveCount.textContent = currentMove;
    updateMinMoves();
    renderDisks(currentDiskNum);
});

restartBtn.addEventListener('click', () => {
    currentDiskNum = parseInt(diskSelect.value);
    currentMove = 0;
    moveCount.textContent = currentMove;
    updateMinMoves();
    renderDisks(currentDiskNum);
    console.log("重新開始遊戲，圓盤數量：" + currentDiskNum);
});

updateMinMoves();
renderDisks(currentDiskNum);