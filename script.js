'use strict';

const game = {
    team1: 'Bayern Munich',
    team2: 'Borrussia Dortmund',
    players: [
        [
            'Neuer',
            'Pavard',
            'Martinez',
            'Alaba',
            'Davies',
            'Kimmich',
            'Goretzka',
            'Coman',
            'Muller',
            'Gnarby',
            'Lewandowski',
        ],
        [
            'Burki',
            'Schulz',
            'Hummels',
            'Akanji',
            'Hakimi',
            'Weigl',
            'Witsel',
            'Hazard',
            'Brandt',
            'Sancho',
            'Gotze',
        ],
    ],
    score: '4:0',
    scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
    date: 'Nov 9th, 2037',
    odds: {
        team1: 1.33,
        x: 3.25,
        team2: 6.5,
    },
};

const [players1, players2] = game.players;

const [gk, ...fieldPlayers] = players1;

const allPlayers = [...players1, ...players2];

const players1Final = [...players1, 'Thiago', 'Coutinho', 'Perisic'];

const team1 = game.odds.team1;
const draw = game.odds.x;
const team2 = game.odds.team2;

const printGoals = function (playerName) {
    let goals = 0;
    for (const scorer of game.scored) {
        if (scorer === playerName) {
            goals++;
        }
    }
    console.log(`${playerName} a marqué ${goals} but(s).`);
};

printGoals('Lewandowski');
printGoals('Gnarby');

if (team1 < team2) {
    console.log("L'équipe 1 (Bayern Munich) a le plus de chance de gagner.")
} else if (team1 > team2) {
    console.log("L'équipe 2 (Borrussia Dortmund) a le plus de chance de gagner.");
}


for (const [index, player] of game.scored.entries()) {
    console.log(`But ${index + 1} : ${player}`);
}

const odds = Object.values(game.odds);
let average = 0;
for (const odd of odds) {
    average += odd;
}
average /= odds.length;
console.log(`Moyenne des probabilités : ${average.toFixed(2)}`);

const scorers = {};
for (const player of game.scored) {
    scorers[player] ? scorers[player]++ : (scorers[player] = 1);
}
console.log(scorers);



let gameEvents = [
    [17, '⚽ GOAL'],
    [36, '🔁 Substitution'],
    [47, '⚽ GOAL'],
    [61, '🔁 Substitution'],
    [64, '🟨 Yellow card'],
    [69, '🟥 Red card'],
    [70, '🔁 Substitution'],
    [72, '🔁 Substitution'],
    [76, '⚽ GOAL'],
    [80, '⚽ GOAL'],
    [92, '🟨 Yellow card'],
];

const events = [...new Set(gameEvents.map(event => event[1]))];
console.log(events);

const indexToRemove = gameEvents.findIndex(event => event[0] === 64);
if (indexToRemove !== -1) {
    gameEvents.splice(indexToRemove, 1);
}

console.log(
    `Un évènement est apparu en moyenne toutes les ${90 / gameEvents.length} minutes`
);

for (const [min, event] of gameEvents) {
    const half = min <= 45 ? 'PREMIÈRE' : 'DEUXIÈME';
    console.log(`[${half} MOITIÉ] ${min} . ${event}`);
}