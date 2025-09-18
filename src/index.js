function calculateRanking(victories, defeats) {

   const balanceOfVictories = victories - defeats;
   
  let level = '';

  if (victories < 10) {
    level = 'Ferro';
  } else if (victories >= 10 && victories <= 20) {
    level = 'Bronze';
  } else if (victories >= 21 && victories <= 50) {
    level = 'Prata';
  } else if (victories >= 51 && victories <= 80) {
    level = 'Ouro';
  } else if (victories >= 81 && victories <= 90) {
    level = 'Diamante';
  } else if (victories >= 91 && victories <= 100) {
    level = 'Lendário';
  } else if (victories >= 101) {
    level = 'Imortal';
  }

   console.log(`O Herói tem de saldo de ${balanceOfVictories} está no nível de ${level}`);
}

calculateRanking(9, 92);  // 9 vitorias e 92 derrotas = Ferro
calculateRanking(12, 89); // 12 vitorias e 89 derrotas = Bronze
calculateRanking(23, 78); // 23 vitorias e 78 derrotas = Prata
calculateRanking(55, 46); // 55 vitorias e 46 derrotas = Ouro
calculateRanking(83, 18); // 83 vitorias e 18 derrotas = Diamante
calculateRanking(94, 7);  // 94 vitorias e 7 derrotas = Lendario
calculateRanking(101, 0); // 101 vitorias e 0 derrotas = Imortal