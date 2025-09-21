// gameWinners to store '', 'user', or 'computer' based on winner of said game
// userChoice is either 'rock', 'paper', or 'scissors'. It represents the user's selection
// computerChoice is either 'rock', 'paper', or 'scissors'. It represents the computer's selection.
// printOutcomeMessage('some-string') prints 'some-string' where the outcome message should display.
// 'It's a tie :| You both picked rock'
// printScoreMessage('some-string') prints 'some-string' where the score message should display.
// 'Scores - You: 0, Computer: 0'
// printGameHistoryMessage('some-string') prints 'some-string' where the game history message should display.
// 

let gameWinners = []
function play(userChoice, computerChoice) {
    if ((userChoice == 'rock') && (computerChoice == 'paper'))
        gameWinners.push('computer') 
    
    if ((userChoice == 'rock') && (computerChoice == 'scissors'))
        gameWinners.push('user')

    if ((userChoice == 'rock') && (computerChoice == 'rock'))
        gameWinners.push('')

    if ((userChoice == 'paper') && (computerChoice == 'rock'))
        gameWinners.push('user')

    if ((userChoice == 'paper') && (computerChoice == 'paper'))
        gameWinners.push('')

    if ((userChoice == 'paper') && (computerChoice == 'scissors'))
        gameWinners.push('computer')

    if ((userChoice == 'scissors') && (computerChoice == 'rock'))
        gameWinners.push('computer')

    if ((userChoice == 'scissors') && (computerChoice == 'paper'))
        gameWinners.push('user')

    if ((userChoice == 'scissors') && (computerChoice == 'scissors'))
        gameWinners.push('')

    console.log(gameWinners)


    const lastWinner = gameWinners[gameWinners.length - 1]

   if(lastWinner == 'user')
        printOutcomeMessage('User Wins. You played ' + userChoice + '. Computer played ' + computerChoice)
   else if(lastWinner == 'computer') 
        printOutcomeMessage('Computer Wins. You played ' + userChoice + '. Computer played ' + computerChoice)
    else
        printOutcomeMessage('It\'s a tie. You both picked ' + userChoice)

    var yourScore = 0
    var computerScore = 0

    for (i = 0; i < gameWinners.length; i = i + 1) {
       if(gameWinners[i] == 'user') {
        yourScore = yourScore + 1
       }
       else if(gameWinners[i] == 'computer') {
        computerScore = computerScore + 1
       }   
    }
    printScoreMessage(yourScore + ' : ' + computerScore)
}

// #region ui stuff
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-play-button]').forEach((el) => {
        el.addEventListener('click', (e) => {
            play(
                e.target.getAttribute('data-action'),
                ['rock', 'paper', 'scissors'][Math.floor(Math.random() * 3)],
            )
        })
    })

    document.querySelector('[data-history-button]').addEventListener('click', (e) => {
        printGameHistoryMessage(gameHistoryMessage())
    })
})

function printGameHistoryMessage(message) {
    document.getElementById('history').textContent = message
}

function printOutcomeMessage(message) {
    document.getElementById('result').textContent = message
}

function printScoreMessage(message) {
    document.getElementById('score').textContent = message
}
// #endregion