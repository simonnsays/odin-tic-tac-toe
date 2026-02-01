function GameBoard() {
    const board = []
    const rows = 3
    const columns = 3

    for(let i = 0; i < rows; i++) {
        board[i] = []
        for(let j = 0; j < columns; j++) {
            board[i].push(Cell())
        }
    } 

    const getBoard = () => board

    const selectCell = (row, column, player) => {
        const selectedCell = board[row][column]

        if(selectCell.value === ' ') return

        selectedCell.addMarker(player.marker)
    } 

    const printBoard = () => {
        return board.map(row => row.map(cell => cell.getValue()))
    }

    return {getBoard, selectCell, printBoard}
}

function Cell() {
    let value = ''

    const addMarker = (player) => {
        if (value !== '') return 
        value = player
    } 

    const getValue = () => value


    return {addMarker, getValue}
}

function gameController(playerOneName = "Player One", playerTwoName = 'Player Two') {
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
    const board = GameBoard()
    let activePlayer = players[0]

    const getActivePlayer = () => activePlayer

    const switchPlayer = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0]
    }

    const playRound = (cell) => {
        board.selectCell(cell[0], cell[1], activePlayer)
        
        switchPlayer()
        console.log(board.printBoard(0))
    }

    return {playRound, getActivePlayer}
}

const game = gameController()
game.playRound([1, 0])
game.playRound([1, 1])
game.playRound([0, 0])
game.playRound([0, 1])
game.playRound([2, 0])
// game.playRound([2, 2])

