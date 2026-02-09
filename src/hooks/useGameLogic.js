import { useState } from 'react';

export const useGameLogic = (cardValues) => {
	const [cards, setCards] = useState(() => {
		const shuffled = [...cardValues].sort(() => Math.random() - 0.5);
		return shuffled.map((value, index) => ({
			id: index,
			value,
			isFlipped: false,
			isMatched: false,
		}));
	}); // 16 items

	const [flippedCards, setFlippedCards] = useState([]); // 0-2 items

	const [_matchedCards, setMatchedCards] = useState([]);
	const [score, setScore] = useState(0);
	const [moves, setMoves] = useState(0);

	const initializeGame = () => {
		// shuffle cards
		const shuffled = [...cardValues].sort(() => Math.random() - 0.5);
		const finalCards = shuffled.map((value, index) => ({
			id: index,
			value,
			isFlipped: false,
			isMatched: false,
		}));

		setCards(finalCards);
		setFlippedCards([]);
		setMatchedCards([]);
		setScore(0);
		setMoves(0);
	};

	const handleClick = (card) => {
		// dont allow click if card is flipped or matched or already 2 cards flipped
		if (card.isFlipped || card.isMatched || flippedCards.length >= 2) {
			return;
		}

		// Flip the card
		setCards((prev) =>
			prev.map((c) => (c.id === card.id ? { ...c, isFlipped: true } : c)),
		);

		const newFlippedCards = [...flippedCards, card.id];
		setFlippedCards(newFlippedCards);

		// check for match if two cards are flipped
		if (flippedCards.length === 1) {
			setMoves((prev) => prev + 1);
			const firstCard = cards.find((c) => c.id === flippedCards[0]);

			if (firstCard.value === card.value) {
				// matched cards
				setTimeout(() => {
					setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
					setScore((prev) => prev + 10);

					// update card matched state
					setCards((prev) =>
						prev.map((c) => {
							if (c.id === card.id || c.id === firstCard.id) {
								return { ...c, isMatched: true, isFlipped: false };
							}
							return c;
						}),
					);
					setFlippedCards([]);
				}, 500);
			} else {
				// flip back card 1 and card 2
				setTimeout(() => {
					setCards((prev) =>
						prev.map((c) => {
							if (newFlippedCards.includes(c.id))
								return { ...c, isFlipped: false };
							return c;
						}),
					);
					setFlippedCards([]);
				}, 1000);
			}
		}
	};

	const isGameComplete = _matchedCards.length === cardValues.length;

	return {
		cards,
		score,
		moves,
		isGameComplete,
		initializeGame,
		handleClick,
	};
};
