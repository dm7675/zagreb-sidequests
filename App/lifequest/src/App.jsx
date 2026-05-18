import { useEffect, useState } from "react";

const icons = ["⚔️", "🔥", "🌍", "💪", "🧠", "🎯", "👑", "🗺️"];

const quotes = [
  "Discipline beats motivation.",
  "Your life is an RPG.",
  "Consistency creates legends.",
  "Become someone younger you would admire.",
  "Small progress every day compounds.",
];

/*
  PASTE YOUR FULL 365 QUEST LIST HERE
*/
// ULTRA IMMERSIVE QUEST DATABASE
// Replace ONLY your old questPool with this

const questPool = [
  // HEALTHIER LIFESTYLE / SUBTLE WEIGHT LOSS QUESTS

"Walk for 45 minutes without headphones",
"Replace one unhealthy snack with fruit today",
"Drink water every time you feel bored",
"Walk after every meal today",
"Eat slowly for every meal",
"No eating after 9 PM",
"Take stairs every chance you get",
"Do a midnight walk instead of scrolling",
"Spend one evening outside instead of online",
"Go grocery shopping and buy only healthy food",
"Cook something healthy that actually tastes good",
"Walk to places instead of taking transport",
"Wake up early and go outside immediately",
"Spend an hour outside before touching social media",
"Do 10 pushups every time you open TikTok",
"Try a full day without sugary drinks",
"Carry a water bottle everywhere today",
"Eat without watching videos",
"Take a long walk while listening to podcasts",
"Walk around Jarun instead of staying home",
"Spend one day avoiding ultra-processed food",
"Try making a healthy high-protein meal",
"Walk during sunset instead of gaming",
"Do a short workout before showering",
"Spend a whole day being physically active",
"Stretch before sleeping",
"Wake up and immediately make your bed",
"Go outside within 10 minutes of waking up",
"Try intermittent fasting for one day",
"Eat only home-cooked meals today",
"Walk whenever you feel stressed",
"Replace doomscrolling with a night walk",
"Spend one evening with no delivery food",
"Track how much water you drink today",
"Learn one healthy recipe and master it",
"Eat until satisfied, not full",
"Spend a whole day without junk food",
"Walk while calling friends instead of sitting",
"Try a healthy café instead of fast food",
"Spend one day eating intentionally",
"Do a 30-minute walk after dinner",
"Go to sleep tired from activity, not screens",
"Start romanticizing healthy habits",
"Turn your health into a sidequest",
"Act like an athlete for one day",
"Walk through the city instead of using transport",
"Do something active every time you feel lazy",
"Spend one week trying to feel lighter and more energetic",
"Create a playlist only for walks",
"Become addicted to feeling healthy",
  // CINEMATIC
  "Walk through Zagreb at 4 AM while listening to ambient music",
  "Sit alone in a café and write fake backstories for strangers",
  "Take a tram to the last stop and explore whatever you find",
  "Pretend your life is being narrated by a movie director all day",
  "Create a cinematic montage of your week",
  "Film a rainy day like an indie movie",
  "Walk through foggy Upper Town at night",
  "Spend one hour silently watching people in Ban Jelačić Square",
  "Walk around Zagreb wearing your best outfit for absolutely no reason",
  "Take photos that look like scenes from a movie",
  "Spend an entire night outside exploring the city",
  "Stay awake until first tram and watch the city wake up",
  "Go to a random place in Zagreb you’ve never visited",
  "Make a playlist for a lonely midnight walk",
  "Sit somewhere high above the city and think about your future",
  "Create an alter ego and act like them for one day",
  "Spend a day pretending you’re in a noir detective film",
  "Walk around listening only to movie soundtracks",
  "Film your life like a documentary for one day",
  "Take one photo today that perfectly captures your mood",

  // CONFIDENCE
  "Compliment 10 strangers",
  "Start 5 conversations with random people",
  "Go to a café alone confidently",
  "Sit somewhere crowded without using your phone",
  "Go to karaoke even if you're embarrassed",
  "Dance in public for 15 seconds",
  "Walk into a luxury hotel confidently",
  "Wear something outside your comfort zone",
  "Ask someone for life advice",
  "Talk to a tourist",
  "Spend one day acting completely fearless",
  "Make eye contact with everyone you talk to today",
  "Introduce yourself first in every conversation",
  "Go somewhere social completely alone",
  "Smile at strangers all day",
  "Speak louder than usual all day",
  "Act confident even if you don’t feel it",
  "Say yes to every social opportunity today",
  "Perform a magic trick for strangers",
  "Pretend you are already the person you want to become",

  // SELF IMPROVEMENT
  "Wake up before sunrise",
  "Read 50 pages",
  "Delete every useless app",
  "Do 100 pushups throughout the day",
  "Walk 20,000 steps",
  "Meditate for 20 minutes",
  "Journal honestly for 30 minutes",
  "Drink only water today",
  "No social media for 24 hours",
  "Spend one hour in complete silence",
  "Clean your room like you're resetting your life",
  "Organize your entire digital life",
  "Write your goals for the next 5 years",
  "Write a letter to your future self",
  "Cook every meal yourself today",
  "Spend one full day without dopamine scrolling",
  "Sleep before midnight",
  "Spend one hour outside with no phone",
  "Track every hour of your day",
  "Build a morning routine",

  // CREATIVE
  "Write poetry at midnight",
  "Write a fake scene from a movie about your life",
  "Invent a fictional character based on someone you saw today",
  "Create an album cover photo",
  "Make a playlist that sounds like your current life",
  "Write your own sidequest",
  "Create a fake movie trailer",
  "Take black and white photos only today",
  "Write a monologue about your life",
  "Draw something even if you're bad at drawing",
  "Create a fake brand and logo",
  "Write down 50 creative ideas",
  "Take aesthetic videos around the city",
  "Record ambient sounds around Zagreb",
  "Write a story set in Zagreb",
  "Create a fake interview of yourself",
  "Make your room look cinematic",
  "Write a villain arc monologue",
  "Write a character development arc for yourself",
  "Create a vision board for your future",

  // ADVENTURE
  "Explore Zagreb without GPS",
  "Take a random tram with no destination",
  "Walk through the city during heavy rain",
  "Watch sunrise from Sljeme",
  "Watch sunset from Jarun",
  "Spend 24 hours offline",
  "Spend 24 hours with no money",
  "Sleep under the stars",
  "Walk across Zagreb overnight",
  "Take a random train trip",
  "Go hiking alone",
  "Explore hidden streets in Upper Town",
  "Visit somewhere you've avoided for years",
  "Walk through Mirogoj at night",
  "Spend an hour sitting silently in Maksimir",
  "Watch lightning over the city",
  "Go somewhere without checking maps",
  "Spend one day acting like a tourist",
  "Explore every tram line eventually",
  "Find the quietest place in Zagreb",

  // SOCIAL CHAOS
  "Let your friends choose your entire day",
  "Spend 24 hours saying yes",
  "Text someone you miss",
  "Reconnect with an old friend",
  "Host a spontaneous hangout",
  "Go out even if you don't feel like it",
  "Ask someone deep questions",
  "Talk to someone completely different from you",
  "Compliment someone genuinely",
  "Buy food for someone",
  "Leave a mysterious positive note somewhere",
  "Start a conversation in a tram",
  "Invite someone for coffee spontaneously",
  "Spend one night making memories instead of consuming content",
  "Make someone laugh today",

  // MAIN CHARACTER ENERGY
  "Become the most interesting person in the room today",
  "Romanticize your entire day",
  "Walk slower and observe everything",
  "Act like your future self",
  "Create memories intentionally today",
  "Make today feel different from every other day",
  "Do something your future self would thank you for",
  "Spend the day chasing experiences instead of comfort",
  "Build a life that feels cinematic",
  "Become someone younger you would admire",
];

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};

const generateQuests = (
  type,
  amount,
  xpMin,
  xpMax
) => {
  const shuffled = shuffleArray(questPool);

  return shuffled.slice(0, amount).map((quest, index) => ({
    id: `${type}-${Date.now()}-${index}`,
    title: quest,
    category: type,
    exp: randomInt(xpMin, xpMax),
    icon:
      icons[
        Math.floor(Math.random() * icons.length)
      ],
    completed: false,
  }));
};

function QuestCard({
  quest,
  onComplete,
  onFail,
  color,
}) {
  return (
    <div
      className={`rounded-2xl border p-4 transition ${
        quest.completed
          ? color
          : "bg-zinc-800 border-zinc-700"
      }`}
    >
      <div className="flex justify-between items-start gap-4">

        <div className="flex gap-3 flex-1">
          <div className="text-3xl">
            {quest.icon}
          </div>

          <div className="flex-1">
            <h3 className="font-semibold break-words text-lg">
              {quest.title}
            </h3>

            <p className="text-zinc-400 text-sm mt-1">
              {quest.category}
            </p>
          </div>
        </div>

        <div className="text-green-400 font-bold whitespace-nowrap">
          +{quest.exp} XP
        </div>
      </div>

      {!quest.completed && (
        <div className="flex gap-3 mt-4">

          <button
            onClick={() => onComplete(quest.id)}
            className="flex-1 bg-green-500 text-black py-2 rounded-xl font-bold"
          >
            Complete ✅
          </button>

          <button
            onClick={() => onFail(quest.id)}
            className="flex-1 bg-red-500/20 border border-red-500/40 text-red-400 py-2 rounded-xl"
          >
            Failed ❌
          </button>

        </div>
      )}
    </div>
  );
}

export default function App() {
  const [level, setLevel] = useState(1);
  const [exp, setExp] = useState(0);

  const [quote, setQuote] = useState("");

  const [dailyMultiplier, setDailyMultiplier] =
    useState(1);

  const [weeklyMultiplier, setWeeklyMultiplier] =
    useState(1);

  const [monthlyMultiplier, setMonthlyMultiplier] =
    useState(1);

  const [dailyQuests, setDailyQuests] =
    useState(() =>
      generateQuests("Daily", 5, 20, 80)
    );

  const [weeklyQuests, setWeeklyQuests] =
    useState(() =>
      generateQuests("Weekly", 3, 120, 250)
    );

  const [monthlyQuests, setMonthlyQuests] =
    useState(() =>
      generateQuests("Monthly", 2, 400, 700)
    );

  useEffect(() => {
    setQuote(
      quotes[
        Math.floor(Math.random() * quotes.length)
      ]
    );
  }, []);

  const gainExp = (
    amount,
    multiplier = 1
  ) => {
    const gained = Math.floor(
      amount * multiplier
    );

    setExp((prev) => {
      let currentExp = prev + gained;
      let currentLevel = level;

      while (currentExp >= currentLevel * 100) {
        currentExp -= currentLevel * 100;
        currentLevel++;
      }

      setLevel(currentLevel);

      return currentExp;
    });
  };

  const completeQuest = (
    id,
    quests,
    setQuests,
    multiplier
  ) => {
    setQuests((prev) =>
      prev.map((quest) => {
        if (
          quest.id === id &&
          !quest.completed
        ) {
          gainExp(quest.exp, multiplier);

          return {
            ...quest,
            completed: true,
          };
        }

        return quest;
      })
    );
  };

  const failQuest = (id, setQuests) => {
    setQuests((prev) =>
      prev.filter((q) => q.id !== id)
    );
  };

  useEffect(() => {
    const allDone =
      dailyQuests.length > 0 &&
      dailyQuests.every((q) => q.completed);

    if (allDone) {
      const timer = setTimeout(() => {
        setDailyMultiplier((prev) =>
          Number((prev * 1.01).toFixed(2))
        );

        setDailyQuests(
          generateQuests("Daily", 5, 20, 80)
        );
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [dailyQuests]);

  useEffect(() => {
    const allDone =
      weeklyQuests.length > 0 &&
      weeklyQuests.every((q) => q.completed);

    if (allDone) {
      const timer = setTimeout(() => {
        setWeeklyMultiplier((prev) =>
          Number((prev * 1.01).toFixed(2))
        );

        setWeeklyQuests(
          generateQuests(
            "Weekly",
            3,
            120,
            250
          )
        );
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [weeklyQuests]);

  useEffect(() => {
    const allDone =
      monthlyQuests.length > 0 &&
      monthlyQuests.every((q) => q.completed);

    if (allDone) {
      const timer = setTimeout(() => {
        setMonthlyMultiplier((prev) =>
          Number((prev * 1.01).toFixed(2))
        );

        setMonthlyQuests(
          generateQuests(
            "Monthly",
            2,
            400,
            700
          )
        );
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [monthlyQuests]);

  return (
    <div className="min-h-screen bg-black text-white p-4 flex justify-center">

      <div className="w-full max-w-5xl space-y-6">

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold">
                LifeQuest
              </h1>

              <p className="text-zinc-400">
                Real Life RPG
              </p>
            </div>

            <div className="text-5xl">
              ⚔️
            </div>
          </div>

          <div className="mt-6">

            <div className="flex justify-between mb-2 text-sm text-zinc-400">
              <span>Level {level}</span>

              <span>{exp} XP</span>
            </div>

            <div className="bg-zinc-800 rounded-full h-4 overflow-hidden">
              <div
                className="bg-green-500 h-full transition-all duration-300"
                style={{
                  width: `${
                    (exp / (level * 100)) * 100
                  }%`,
                }}
              />
            </div>
          </div>

          <div className="mt-5 bg-zinc-800 rounded-2xl p-4">
            <p className="text-zinc-400 text-sm">
              Daily Quote
            </p>

            <h3 className="mt-2 text-lg">
              {quote}
            </h3>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

          <h2 className="text-3xl font-bold mb-4">
            Daily Quests x
            {dailyMultiplier.toFixed(2)}
          </h2>

          <div className="space-y-3">
            {dailyQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                onComplete={(id) =>
                  completeQuest(
                    id,
                    dailyQuests,
                    setDailyQuests,
                    dailyMultiplier
                  )
                }
                onFail={(id) =>
                  failQuest(id, setDailyQuests)
                }
                color="bg-green-500/20 border-green-500"
              />
            ))}
          </div>

          <h2 className="text-3xl font-bold mt-10 mb-4">
            Weekly Quests x
            {weeklyMultiplier.toFixed(2)}
          </h2>

          <div className="space-y-3">
            {weeklyQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                onComplete={(id) =>
                  completeQuest(
                    id,
                    weeklyQuests,
                    setWeeklyQuests,
                    weeklyMultiplier
                  )
                }
                onFail={(id) =>
                  failQuest(id, setWeeklyQuests)
                }
                color="bg-blue-500/20 border-blue-500"
              />
            ))}
          </div>

          <h2 className="text-3xl font-bold mt-10 mb-4">
            Monthly Quests x
            {monthlyMultiplier.toFixed(2)}
          </h2>

          <div className="space-y-3">
            {monthlyQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                onComplete={(id) =>
                  completeQuest(
                    id,
                    monthlyQuests,
                    setMonthlyQuests,
                    monthlyMultiplier
                  )
                }
                onFail={(id) =>
                  failQuest(id, setMonthlyQuests)
                }
                color="bg-yellow-500/20 border-yellow-500"
              />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}