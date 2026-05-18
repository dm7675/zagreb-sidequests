export default function LifeQuestApp() {
  const { useState, useEffect } = React;

  const defaultQuests = [
    {
      id: 1,
      title: "Drink 2L of Water",
      category: "Health",
      exp: 20,
      completed: false,
      icon: "💧",
    },
    {
      id: 2,
      title: "30 Minutes of Exercise",
      category: "Fitness",
      exp: 40,
      completed: false,
      icon: "🏃",
    },
    {
      id: 3,
      title: "Read 10 Pages",
      category: "Learning",
      exp: 25,
      completed: false,
      icon: "📚",
    },
    {
      id: 4,
      title: "Sleep Before Midnight",
      category: "Discipline",
      exp: 35,
      completed: false,
      icon: "🌙",
    },
  ];

  const [quests, setQuests] = useState(() => {
    const saved = localStorage.getItem("lifequest-quests");
    return saved ? JSON.parse(saved) : defaultQuests;
  });

  const [level, setLevel] = useState(() => {
    return Number(localStorage.getItem("lifequest-level")) || 1;
  });

  const [exp, setExp] = useState(() => {
    return Number(localStorage.getItem("lifequest-exp")) || 0;
  });

  const [newQuest, setNewQuest] = useState("");
  const [quote, setQuote] = useState("");

  const motivationalQuotes = [
    "Small daily improvements create massive long-term results.",
    "Discipline beats motivation.",
    "Your future is built by what you do today.",
    "Consistency is the real superpower.",
    "Level up your life one quest at a time.",
  ];

  useEffect(() => {
    const todayQuote =
      motivationalQuotes[
        Math.floor(Math.random() * motivationalQuotes.length)
      ];

    setQuote(todayQuote);
  }, []);

  useEffect(() => {
    localStorage.setItem("lifequest-quests", JSON.stringify(quests));
    localStorage.setItem("lifequest-level", level);
    localStorage.setItem("lifequest-exp", exp);
  }, [quests, level, exp]);

  const requiredExp = level * 100;

  const toggleQuest = (id) => {
    setQuests((prev) =>
      prev.map((quest) => {
        if (quest.id === id && !quest.completed) {
          gainExp(quest.exp);
          return { ...quest, completed: true };
        }

        return quest;
      })
    );
  };

  const gainExp = (amount) => {
    let updatedExp = exp + amount;
    let updatedLevel = level;

    while (updatedExp >= updatedLevel * 100) {
      updatedExp -= updatedLevel * 100;
      updatedLevel += 1;
    }

    setExp(updatedExp);
    setLevel(updatedLevel);
  };

  const addQuest = () => {
    if (!newQuest.trim()) return;

    const quest = {
      id: Date.now(),
      title: newQuest,
      category: "Custom",
      exp: 30,
      completed: false,
      icon: "⭐",
    };

    setQuests((prev) => [...prev, quest]);
    setNewQuest("");
  };

  const resetDailyQuests = () => {
    const reset = quests.map((q) => ({ ...q, completed: false }));
    setQuests(reset);
  };

  const completedCount = quests.filter((q) => q.completed).length;
  const progressPercent = (exp / requiredExp) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-white p-4 flex justify-center">
      <div className="w-full max-w-md space-y-5">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">LifeQuest</h1>
              <p className="text-zinc-400 mt-1">Build your best lifestyle</p>
            </div>
            <div className="text-5xl">⚔️</div>
          </div>

          <div className="mt-5">
            <div className="flex justify-between mb-2 text-sm text-zinc-300">
              <span>Level {level}</span>
              <span>
                {exp} / {requiredExp} XP
              </span>
            </div>

            <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="mt-5 bg-zinc-800/60 rounded-2xl p-4 border border-zinc-700">
            <p className="text-sm text-zinc-300">Daily Motivation</p>
            <p className="mt-2 font-medium leading-relaxed">“{quote}”</p>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Today's Quests</h2>
            <div className="text-sm text-zinc-400">
              {completedCount}/{quests.length}
            </div>
          </div>

          <div className="space-y-3">
            {quests.map((quest) => (
              <button
                key={quest.id}
                onClick={() => toggleQuest(quest.id)}
                className={`w-full rounded-2xl p-4 text-left transition-all border ${
                  quest.completed
                    ? "bg-green-500/20 border-green-500"
                    : "bg-zinc-800 border-zinc-700 hover:border-zinc-500"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{quest.icon}</div>
                    <div>
                      <h3 className="font-semibold text-base">
                        {quest.title}
                      </h3>
                      <p className="text-sm text-zinc-400">
                        {quest.category}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-bold text-green-400">
                      +{quest.exp} XP
                    </div>
                    <div className="text-sm">
                      {quest.completed ? "✅ Done" : "Pending"}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-xl space-y-4">
          <h2 className="text-xl font-semibold">Add Custom Quest</h2>

          <div className="flex gap-2">
            <input
              value={newQuest}
              onChange={(e) => setNewQuest(e.target.value)}
              placeholder="Meditate 10 minutes..."
              className="flex-1 bg-zinc-800 border border-zinc-700 rounded-2xl px-4 py-3 outline-none focus:border-green-500"
            />

            <button
              onClick={addQuest}
              className="bg-green-500 hover:bg-green-400 transition px-5 rounded-2xl font-semibold text-black"
            >
              Add
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4">
            <div className="text-3xl mb-2">🔥</div>
            <p className="text-zinc-400 text-sm">Consistency</p>
            <h3 className="text-2xl font-bold">7 Days</h3>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4">
            <div className="text-3xl mb-2">🏆</div>
            <p className="text-zinc-400 text-sm">Completed</p>
            <h3 className="text-2xl font-bold">{completedCount}</h3>
          </div>
        </div>

        <button
          onClick={resetDailyQuests}
          className="w-full py-4 rounded-2xl bg-red-500/90 hover:bg-red-500 transition font-semibold"
        >
          Reset Daily Quests
        </button>

        <div className="text-center text-zinc-500 text-sm pb-10">
          Become stronger mentally, physically, and financially every day.
        </div>
      </div>
    </div>
  );
}
