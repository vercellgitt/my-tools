
const beginnings = [
  "A meaningful life is not measured by how much you own, but by how much kindness you bring into the world.",
  "Never allow a difficult chapter to convince you that your entire story is a failure.",
  "Success is not simply reaching your destination; it is becoming a better person throughout the journey.",
  "Your past may explain some of your struggles, but it does not have the power to decide your future.",
  "The strongest people are not those who never fall, but those who find the courage to rise again.",
  "Do not compare your journey with someone else's success, because every person grows at a different pace.",
  "True happiness begins when you stop waiting for perfect circumstances and start appreciating what you have.",
  "Education is not only about gaining knowledge; it is also about developing wisdom, patience, and understanding.",
  "A positive attitude cannot remove every problem, but it can give you the strength to face difficult situations.",
  "Your dreams become more achievable when you replace excuses with discipline and consistent action.",
  "Life becomes more beautiful when you learn to forgive others without forgetting the lessons they taught you.",
  "The most valuable investment you can make is in your knowledge, character, and personal development.",
  "Do not be afraid of making mistakes, because every honest mistake can become a valuable lesson.",
  "A peaceful mind is worth more than a life spent constantly trying to impress other people.",
  "Small acts of kindness can create a positive difference in someone's life that you may never fully understand.",
  "Your circumstances may be difficult today, but your decisions can help build a better tomorrow.",
  "Real confidence comes from knowing your values and remaining true to yourself when life becomes challenging.",
  "Time is one of life's greatest treasures, so spend it on people and activities that truly matter.",
  "You cannot control every event in life, but you can choose how you respond to each experience.",
  "A successful future is often built through ordinary actions repeated with patience and determination.",
  "Never underestimate the power of a calm mind, a grateful heart, and a determined attitude.",
  "Personal growth begins when you accept responsibility for your choices instead of blaming everything around you.",
  "The people who genuinely care about you will value your character more than your achievements.",
  "Every new morning gives you another opportunity to learn, improve, and make meaningful choices.",
  "A beautiful life is created not by avoiding every difficulty, but by finding purpose through every experience."
];

const endings = [
  "Remember that progress is often invisible before it becomes noticeable.",
  "Be patient with yourself, because meaningful change takes time and consistent effort.",
  "Choose to learn from your experiences instead of allowing them to make you bitter.",
  "Give your best effort today, even when the final result is still uncertain.",
  "Treat people with respect, because everyone is fighting battles you may not see.",
  "Focus on what you can improve rather than wasting your energy on what you cannot control.",
  "Never let temporary disappointment destroy your belief in a better future.",
  "Make decisions that your future self will be grateful for.",
  "Remember that your worth is not determined by the opinions of other people.",
  "Keep learning, because an open mind creates opportunities that ignorance cannot see.",
  "Be grateful for your progress, even when you have not reached all your goals.",
  "Use your failures as lessons and your achievements as reasons to remain humble.",
  "Protect your peace by choosing your priorities and relationships wisely.",
  "Let your actions demonstrate the values that you want others to see in you.",
  "Do not wait for motivation every morning; build habits that keep you moving forward.",
  "Give yourself permission to start again whenever you realize that you need a new direction.",
  "Remember that genuine success should improve your character, not destroy your kindness.",
  "Listen carefully, think deeply, and speak with honesty and compassion.",
  "Spend less time worrying about yesterday and more time preparing for tomorrow.",
  "Keep your goals meaningful and your daily actions consistent."
];

export const motivationalMessagesAboutLifeQuotes =
  beginnings.flatMap((beginning, beginningIndex) =>
    endings.map((ending, endingIndex) => ({
      id: beginningIndex * endings.length + endingIndex + 1,
      text: `${beginning} ${ending}`,
    }))
  );
