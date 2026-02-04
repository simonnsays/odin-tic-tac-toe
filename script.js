function GameBoard() {
    let board = []
    const rows = 3
    const columns = 3

    const getBoard = () => board

    const selectCell = (row, column, player) => {
        const selectedCell = board[row][column]

        if(selectCell.value === '') return

        selectedCell.addMarker(player.marker)
    } 

    const printBoard = () => {
        return board.map(row => row.map(cell => cell.getValue()))
    }

    const clear = () => {
        board = []
            for(let i = 0; i < rows; i++) {
            board[i] = []
            for(let j = 0; j < columns; j++) {
                board[i].push(Cell(i, j))
            }
        } 
    }

    clear()

    return {getBoard, selectCell, printBoard, clear}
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
    let activePlayer = players[0]
    let roundCount = 0
    const roundState = {
        done: false,
        winner: null
    }

    const getActivePlayer = () => activePlayer

    const switchPlayer = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0]
    }

    const winCheck = (currentMarker) => {
        const winConditions = [
            [[0, 0], [0, 1], [0, 2]],
            [[1, 0], [1, 1], [1, 2]],
            [[2, 0], [2, 1], [2, 2]],
            [[0, 0], [1, 0], [2, 0]],
            [[0, 1], [1, 1], [2, 1]],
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
        if(roundState.done) return 
        board.selectCell(cell[0], cell[1], activePlayer)
        
        if(winCheck(activePlayer.marker)) {
            roundState.done = true
            roundState.winner = activePlayer
            console.log(`${activePlayer.playerName} Wins with their marker ${activePlayer.marker}`)
            return
        }

        if(roundCount === 8) {
            console.log("It's a tie!")
            roundState.winner = 'tie'
            roundState.done = true
            return
        }


        switchPlayer()
        roundCount++
    }

    const getRoundState = () => roundState

    const restart = () => {
        activePlayer = players[0]
        roundCount = 0
        roundState.done = false
        roundState.winner = null

        board.clear()
    }

    return {playRound, getActivePlayer, getRoundState, restart}
}

function DOMController() {
    const gridContainer = document.querySelector('.game-grid')
    const newGameBtn = document.querySelector('#newGame')
    const p1El = document.querySelector('.p1')
    const p2El = document.querySelector('.p2')
    const banner = document.querySelector('.banner')

    const board = GameBoard()
    const game = gameController(board)

    const createBoard = () => {
        for (let i = 0; i < 3; i++) {
            for(let j = 0; j < 3; j++) {
                const tile = document.createElement('button')
                tile.className = 'tile'
                tile.dataset.type = 'button'
                tile.dataset.row = i
                tile.dataset.column = j
                gridContainer.appendChild(tile)
            }
        }
    }

    const updateScreen = () => {
        const roundState = game.getRoundState()
        const activePlayer = game.getActivePlayer()
        const boardState = board.getBoard()
        ;[p1El, p2El].forEach(el => el.classList.remove('active'))
        if(activePlayer.playerName === 'Player One') {
            p1El.classList.add('active')
        } else {
            p2El.classList.add('active')
        }

        boardState.forEach((row) => {
            row.forEach((col) => {
                const location = col.getLocation()
                const el = document.querySelector(
                    `[data-row="${location[0]}"][data-column="${location[1]}"]`
                )
                el.textContent = col.getValue()
            })
        })

        if(roundState.done && roundState.winner !== 'tie') {
            banner.textContent = `The Winner is ${roundState.winner.playerName}!`
        } else if (roundState.done && roundState.winner === 'tie') {
            banner.textContent = `It's a tie...`
        } else {
            banner.textContent = ''
        }
    }

    const clickHandler = (e) => {
        if(!e.target.classList.contains('tile')) return
        game.playRound([e.target.dataset.row, e.target.dataset.column])
        updateScreen()
    }

    const newGameHandler = () => {
        game.restart()
        updateScreen()
    }

    newGameBtn.addEventListener('click', () => newGameHandler())
    window.addEventListener('click', (e) => clickHandler(e))
    createBoard()
    updateScreen()
}

const screen = DOMController()