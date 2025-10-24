// Mo'Daily Quote Database
// A carefully curated collection of motivational quotes

const quotes = [
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Life is what happens to you while you're busy making other plans.",
        author: "John Lennon"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "It is during our darkest moments that we must focus to see the light.",
        author: "Aristotle"
    },
    {
        text: "The way to get started is to quit talking and begin doing.",
        author: "Walt Disney"
    },
    {
        text: "Don't let yesterday take up too much of today.",
        author: "Will Rogers"
    },
    {
        text: "You learn more from failure than from success. Don't let it stop you. Failure builds character.",
        author: "Unknown"
    },
    {
        text: "If you are working on something that you really care about, you don't have to be pushed. The vision pulls you.",
        author: "Steve Jobs"
    },
    {
        text: "People who are crazy enough to think they can change the world, are the ones who do.",
        author: "Rob Siltanen"
    },
    {
        text: "Failure will never overtake me if my determination to succeed is strong enough.",
        author: "Og Mandino"
    },
    {
        text: "We may encounter many defeats but we must not be defeated.",
        author: "Maya Angelou"
    },
    {
        text: "Knowing is not enough; we must apply. Wishing is not enough; we must do.",
        author: "Johann Wolfgang von Goethe"
    },
    {
        text: "Imagine your life is perfect in every respect; what would it look like?",
        author: "Brian Tracy"
    },
    {
        text: "We generate fears while we sit. We overcome them by action.",
        author: "Dr. Henry Link"
    },
    {
        text: "Whether you think you can or think you can't, you're right.",
        author: "Henry Ford"
    },
    {
        text: "Security is mostly a superstition. Life is either a daring adventure or nothing.",
        author: "Helen Keller"
    },
    {
        text: "The man who has confidence in himself gains the confidence of others.",
        author: "Hasidic Proverb"
    },
    {
        text: "The only limit to our realization of tomorrow will be our doubts of today.",
        author: "Franklin D. Roosevelt"
    },
    {
        text: "Creativity is intelligence having fun.",
        author: "Albert Einstein"
    },
    {
        text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
        author: "Ralph Waldo Emerson"
    },
    {
        text: "Life is 10% what happens to you and 90% how you react to it.",
        author: "Charles R. Swindoll"
    },
    {
        text: "Champions keep playing until they get it right.",
        author: "Billie Jean King"
    },
    {
        text: "The most difficult thing is the decision to act, the rest is merely tenacity.",
        author: "Amelia Earhart"
    },
    {
        text: "How wonderful it is that nobody need wait a single moment before starting to improve the world.",
        author: "Anne Frank"
    },
    {
        text: "Change your thoughts and you change your world.",
        author: "Norman Vincent Peale"
    },
    {
        text: "If opportunity doesn't knock, build a door.",
        author: "Milton Berle"
    },
    {
        text: "Twenty years from now you will be more disappointed by the things that you didn't do than by the ones you did do.",
        author: "Mark Twain"
    },
    {
        text: "It does not matter how slowly you go as long as you do not stop.",
        author: "Confucius"
    },
    {
        text: "Everything you've ever wanted is on the other side of fear.",
        author: "George Addair"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "The only person you are destined to become is the person you decide to be.",
        author: "Ralph Waldo Emerson"
    },
    {
        text: "Go confidently in the direction of your dreams. Live the life you have imagined.",
        author: "Henry David Thoreau"
    },
    {
        text: "Few things can help an individual more than to place responsibility on him, and to let him know that you trust him.",
        author: "Booker T. Washington"
    },
    {
        text: "Certain things catch your eye, but pursue only those that capture the heart.",
        author: "Ancient Indian Proverb"
    },
    {
        text: "Great minds discuss ideas; average minds discuss events; small minds discuss people.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "I can't change the direction of the wind, but I can adjust my sails to always reach my destination.",
        author: "Jimmy Dean"
    },
    {
        text: "If you hear a voice within you say 'you cannot paint,' then by all means paint and that voice will be silenced.",
        author: "Vincent Van Gogh"
    },
    {
        text: "There is only one way to avoid criticism: do nothing, say nothing, and be nothing.",
        author: "Aristotle"
    },
    {
        text: "The person who says it cannot be done should not interrupt the person who is doing it.",
        author: "Chinese Proverb"
    },
    {
        text: "There are no traffic jams along the extra mile.",
        author: "Roger Staubach"
    },
    {
        text: "It is never too late to be what you might have been.",
        author: "George Eliot"
    },
    {
        text: "You become what you believe.",
        author: "Oprah Winfrey"
    },
    {
        text: "I would rather die of passion than of boredom.",
        author: "Vincent van Gogh"
    },
    {
        text: "A truly rich man is one whose children run into his arms when his hands are empty.",
        author: "Unknown"
    },
    {
        text: "It is not what you do for your children, but what you have taught them to do for themselves, that will make them successful human beings.",
        author: "Ann Landers"
    },
    {
        text: "If you want your children to turn out well, spend twice as much time with them, and half as much money.",
        author: "Abigail Van Buren"
    },
    {
        text: "Build your own dreams, or someone else will hire you to build theirs.",
        author: "Farrah Gray"
    },
    {
        text: "The battles that count aren't the ones for gold medals. The struggles within yourself–the invisible battles inside all of us–that's where it's at.",
        author: "Jesse Owens"
    },
    {
        text: "Education costs money. But then so does ignorance.",
        author: "Sir Claus Moser"
    },
    {
        text: "I have learned throughout my life as a composer chiefly through my mistakes and pursuits of false assumptions, not by my exposure to founts of wisdom and knowledge.",
        author: "Igor Stravinsky"
    },
    {
        text: "The question isn't who is going to let me; it's who is going to stop me.",
        author: "Ayn Rand"
    },
    {
        text: "The most common way people give up their power is by thinking they don't have any.",
        author: "Alice Walker"
    },
    {
        text: "If you do what you've always done, you'll get what you've always gotten.",
        author: "Tony Robbins"
    },
    {
        text: "You take your life in your own hands, and what happens? A terrible thing, no one to blame.",
        author: "Erica Jong"
    },
    {
        text: "If you want to lift yourself up, lift up someone else.",
        author: "Booker T. Washington"
    },
    {
        text: "I have been impressed with the urgency of doing. Knowing is not enough; we must apply. Being willing is not enough; we must do.",
        author: "Leonardo da Vinci"
    },
    {
        text: "Limitations live only in our minds. But if we use our imaginations, our possibilities become limitless.",
        author: "Jamie Paolinetti"
    },
    {
        text: "You are never too old to set another goal or to dream a new dream.",
        author: "C.S. Lewis"
    },
    {
        text: "Try to be like the turtle - at ease in your own shell.",
        author: "Bill Copeland"
    },
    {
        text: "Very little is needed to make a happy life; it is all within yourself, in your way of thinking.",
        author: "Marcus Aurelius"
    },
    {
        text: "If you want to achieve excellence, you can get there today. As of this second, quit doing less-than-excellent work.",
        author: "Thomas J. Watson"
    }
];

// Make quotes available globally for browser usage
if (typeof window !== 'undefined') {
    window.quotes = quotes;
}

// Export the quotes array for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = quotes;
}