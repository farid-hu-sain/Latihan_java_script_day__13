const POIN_MAKSIMAL = 1000
const POIN_BONUS = 50

export default function hitungTotalPoin(Poin) {
const total = Poin.reduce((a, b) => a + b, 0) 
return total > POIN_MAKSIMAL ? POIN_BONUS : total
}
