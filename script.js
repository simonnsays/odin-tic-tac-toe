function GameBoard() {
    const board = []
    const rows = 3
    const columns = 3

    for(let i = 0; i < rows; i++) {
        board[i] = []
        for(let j = 0; j < columns; j++) {
            board[i].push(Cell(i, j))
        }
    } 

    const getBoard = () => board

    const selectCell = (row, column, player) => {
        const selectedCell = board[row][column]

        if(selectCell.value === '') return

        selectedCell.addMarker(player.marker)
    } 

    const printBoard = () => {
        return board.map(row => row.map(cell => cell.getValue()))
    }

    return {getBoard, selectCell, printBoard}
}

function Cell(row, column) {
    let value = ''

    const addMarker = (player) => {
        if (value !== '') return 
        value = player
    } 

    const getValue = () => value

    const getLocation = () => Object.freeze([row, column])


    return {addMarker, getValue, getLocation}
}

function gameController(
    board,
    playerOneName = "Player One", 
    playerTwoName = 'Player Two'
) {
    const players = [
        {
            playerName: playerOneName,
            marker: 'X'
        },
        {
            playerName: playerTwoName,
            marker: 'O' 
        }
    ]
    // const board = GameBoard()
    let activePlayer = players[0]
    let roundCount = 0
    let roundDone = false

    const getRoundcount = () => roundCount

    const getActivePlayer = () => activePlayer

    const switchPlayer = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0]
    }

    const winCheck = (currentMarker) => {
        const winConditions = [
            [[0, 0], [0, 1], [0, 2]],
            [[1, 0], [1, 1], [1, 2]],
            [[2, 0], [2, 1], [2, 2]],
            [[0, 0], [1, 0], [1, 2]],
            [[1, 0], [1, 1], [2, 1]],
            [[0, 2], [1, 2], [2, 2]],
            [[0, 0], [1, 1], [2, 2]],
            [[0, 2], [1, 1], [2, 0]],
        ]

        const state = board.getBoard()
        for(let i = 0; i < winConditions.length; i++) {
            const possibleStrike = []
            for(let j = 0; j < winConditions[i].length; j++) {
                possibleStrike.push(
                    state[winConditions[i][j][0]][winConditions[i][j][1]].getValue()
                )
            }
            if(possibleStrike.every(mark => mark === currentMarker)) return true
        }
        return false
    }

    const playRound = (cell) => {
        if(roundDone) return 
        board.selectCell(cell[0], cell[1], activePlayer)
        console.log(board.printBoard())
        
        if(winCheck(activePlayer.marker)) {
            roundDone = true
            console.log(`${activePlayer.playerName} Wins with their marker ${activePlayer.marker}`)
            return
        }

        if(roundCount === 8) {
            console.log("It's a tie!")
            roundDone = true
            return
        }


        switchPlayer()
        roundCount++
    }

    return {playRound, getActivePlayer, getRoundcount}
}

function DOMController() {
    const gridContainer = document.querySelector('.game-grid')
    const newGameBtn = document.querySelector('#newGame')
    const p1El = document.querySelector('.p1')
    const p2El = document.querySelector('.p2')

    // get activeplayer information and display it
    // get board state
    const board = GameBoard()
    const game = gameController(board)
    const tileElements = []

    const createBoard = () => {
        for (let i = 0; i < 3; i++) {
            for(let j = 0; j < 3; j++) {
                const tile = document.createElement('button')
                tile.className = 'tile'
                tile.dataset.type = 'button'
                tile.dataset.row = i
                tile.dataset.column = j
                gridContainer.appendChild(tile)
                tileElements.push(tile)
            }
        }
    }

    const updateScreen = () => {
        [p1El, p2El].forEach(el => el.className = '')
        const activePlayer = game.getActivePlayer()
        if(activePlayer.playerName === 'Player One') {
            p1El.classList.add('active')
        } else {
            p2El.classList.add('active')
        }

        const state = board.getBoard()
        state.forEach((row, rowIndex) => {
            row.forEach((col, colIndex) => {
                const location = col.getLocation()
                document.querySelector(
                    `[data-row="${location[0]}"][data-column="${location[1]}"`
                ).textContent = col.getValue()

                // document.querySelector() 
                // console.log()
                // console.log(col.getValue())
            })
        })
        console.log()
        console.log(state)
    }
    createBoard()
    updateScreen()
}

const screen = DOMController()
// game.playRound([1, 0])
// game.playRound([1, 1])
// game.playRound([2, 1])
// game.playRound([0, 0])
// game.playRound([2, 2])
// game.playRound([2, 0])
// game.playRound([0, 2])
// game.playRound([1, 2])
// game.playRound([0, 1])

// game.playRound([0, 2])
// game.playRound([1, 1])
// game.playRound([2, 2])
// game.playRound([0, 1])
// game.playRound([2, 1])
// game.playRound([2, 0])
// game.playRound([1, 2])

// game.playRound([0, 2])
// game.playRound([1, 1])
// game.playRound([0, 1])
// game.playRound([0, 0])
// game.playRound([1, 0])
// game.playRound([2, 2])


