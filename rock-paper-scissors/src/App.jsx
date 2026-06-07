import React, { useState } from 'react';

const App = () => {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);

  const choices = ['rock', 'paper', 'scissors'];

  const playGame = (userSelection) => {
    const computerSelection = choices[Math.floor(Math.random() * choices.length)];
    setUserChoice(userSelection);
    setComputerChoice(computerSelection);
    
    if (userSelection === computerSelection) {
      setResult("It's a Tie!");
    } else if (
      (userSelection === 'rock' && computerSelection === 'scissors') ||
      (userSelection === 'paper' && computerSelection === 'rock') ||
      (userSelection === 'scissors' && computerSelection === 'paper')
    ) {
      setResult("You Win!");
      setUserScore((prev) => prev + 1);
    } else {
      setResult("You Lose!");
      setCompScore((prev) => prev + 1);
    }
  };

  const resetGame = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult(null);
    setUserScore(0);
    setCompScore(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-8">Rock Paper Scissors</h1>
      
      <div className="text-2xl font-semibold mb-6 bg-white p-4 rounded-lg shadow-md">
        <p>You: {userScore} | Computer: {compScore}</p>
      </div>

      <div className="flex gap-4">
        {choices.map((choice) => (
          <button 
            key={choice} 
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 capitalize" 
            onClick={() => playGame(choice)}
          >
            {choice}
          </button>
        ))}
      </div>
      
      {userChoice && (
        <div className="mt-8 text-center bg-white p-6 rounded-xl shadow-lg">
          <p>You chose: {userChoice}</p>
          <p>Computer chose: {computerChoice}</p>
          <h2 className="text-3xl font-bold my-4 text-gray-800">{result}</h2>
          <button 
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600" 
            onClick={resetGame}
          >
            Reset Game
          </button>
        </div>
      )}
    </div>
  );
};

export default App;