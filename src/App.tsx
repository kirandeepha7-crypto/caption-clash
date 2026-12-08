import { useState, useEffect } from "react";
import "./App.css";

type Caption = {
  id: number;
  name: string;
  text: string;
  votes: number;
};

type Challenge = {
  title: string;
  image: string;
  category: string;
};

  const challenges: Challenge[] = [
  {
    title: "Thinking Cat",
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=1000",
    category: "REACTION MEME",
  },
  {
    title: "POV: Monday Morning",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=1000",
    category: "POV MEME",
  },
  {
    title: "Main Character Energy",
    image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=1000",
    category: "MOOD",
  },
  {
    title: "Caught Staring",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1000",
    category: "CAT MEME",
  },
  {
    title: "No Thoughts. Just Vibes.",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=1000",
    category: "REACTION",
  },
  {
    title: "The Drama Queen",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=1000",
    category: "DOG MEME",
  },
  {
    title: "Expectation vs Reality",
    image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=1000",
    category: "RELATABLE",
  },
  {
    title: "Zero Braincells",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1000",
    category: "FUNNY PETS",
  },
  {
    title: "Food Is My Personality",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000",
    category: "FOOD MEME",
  },
  {
    title: "Unbothered Legend",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1000",
    category: "VIBES",
  },
  {
    title: "Suspicious Behaviour",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000",
    category: "RANDOM",
  },
  {
    title: "The Ultimate Side Eye",
    image: "https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=1000",
    category: "REACTION MEME",
  },
];

function App() {
  const [memes, setMemes] = useState<any[]>([]);
  const [selectedMeme, setSelectedMeme] = useState<any>(null);
const [loadingMemes, setLoadingMemes] = useState(true);

useEffect(() => {
  fetch("https://api.imgflip.com/get_memes")
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        setMemes(data.data.memes);
      }
    })
    .catch((error) => {
      console.error("Could not load memes:", error);
    })
    .finally(() => setLoadingMemes(false));
}, []);
  const [screen, setScreen] = useState("welcome");
  const [activeChallenge] = useState(0);
  const [caption, setCaption] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [voted, setVoted] = useState<number | null>(null);

  const [captions, setCaptions] = useState<Caption[]>([
    { id: 1, name: "FunnyFox", text: "When you hear your name in a conversation you weren't part of.", votes: 12 },
    { id: 2, name: "PixelPanda", text: "Me pretending I understand the assignment.", votes: 9 },
    { id: 3, name: "SleepyCat", text: "Monday morning has entered the chat.", votes: 7 },
  ]);

  const current = challenges[activeChallenge];

  const submitCaption = () => {
    if (!caption.trim() || submitted) return;

    setCaptions((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: "Player One",
        text: caption,
        votes: 0,
      },
    ]);

    setCaption("");
    setSubmitted(true);
  };

  const voteCaption = (id: number) => {
    if (voted !== null) return;

    setCaptions((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, votes: item.votes + 1 } : item
      )
    );

    setVoted(id);
  };
  const sortedCaptions = [...captions].sort(
    (a, b) => b.votes - a.votes
  );

const openDailyChallenge = () => {
  if (memes.length === 0) {
    alert("Memes are still loading. Try again!");
    return;
  }

  const availableMemes = memes.filter(
    (meme) => meme.id !== selectedMeme?.id
  );

  const randomMeme =
    availableMemes[Math.floor(Math.random() * availableMemes.length)] || memes[0];

  setSelectedMeme(randomMeme);
  setCaption("");
  setSubmitted(false);
  setScreen("challenge");
};
  return (
    <div className="app">

      {/* NAVIGATION */}

      {screen !== "welcome" && (
        <header className="navbar">
          <div className="logo" onClick={() => setScreen("lobby")}>
            <span>✦</span> CAPTION<span className="orange">CLASH</span>
          </div>

          <nav>
            <button onClick={() => setScreen("lobby")}>HOME</button>
            <button onClick={() => setScreen("explore")}>EXPLORE</button>
            <button onClick={() => setScreen("challenge")}>PLAY</button>
            <button onClick={() => setScreen("voting")}>VOTE</button>
            <button onClick={() => setScreen("leaderboard")}>RANKS</button>
          </nav>

          <div className="player-tag">🟢 PLAYER 01</div>
        </header>
      )}

      <main>

        {/* WELCOME SCREEN */}

        {screen === "welcome" && (
          <section className="welcome-screen">

            <div className="pixel-decoration decoration-one">✦</div>
            <div className="pixel-decoration decoration-two">★</div>

            <div className="welcome-content">

              <div className="arcade-label">
                ✦ THE INTERNET'S FUNNIEST ARENA ✦
              </div>

              <h1 className="welcome-title">
                CAPTION
                <br />
                <span>CLASH!</span>
              </h1>

              <p className="welcome-description">
                One picture. Thousands of possibilities.
                <br />
                Only one caption takes the crown.
              </p>

              <div className="pixel-character">👾</div>

              <button
                className="start-button"
                onClick={() => setScreen("lobby")}
              >
                INSERT COIN ▶
              </button>

              <p className="welcome-footer">
                [ PRESS START TO ENTER THE CHAOS ]
              </p>

            </div>

            <div className="welcome-bottom">
              <span>PLAYER 01</span>
              <span>8-BIT HUMOUR UNIVERSE</span>
              <span>EST. 2026</span>
            </div>

          </section>
        )}

        {/* GAME LOBBY */}

        {screen === "lobby" && (
          <section className="lobby">

            <div className="lobby-top">
              <div>
                <span className="eyebrow">WELCOME TO THE ARENA</span>
                <h1>Ready to make<br /><span>some chaos?</span></h1>
                <p>Pick your game. Drop your funniest caption. Become legendary.</p>
              </div>

              <div className="lobby-avatar">👾</div>
            </div>

            <div className="lobby-stats">
              <div><strong>01</strong><small>DAILY CHALLENGE</small></div>
              <div><strong>∞</strong><small>FUNNY POSSIBILITIES</small></div>
              <div><strong>🏆</strong><small>ONE CHAMPION</small></div>
            </div>

            <div className="section-title">
              <span>✦ YOUR PLAYGROUND</span>
              <small>CHOOSE YOUR MODE</small>
            </div>
            <div className="mode-grid">

  {/* DAILY CHALLENGE */}
  <div className="mode-card orange-card" onClick={openDailyChallenge}>
    <span className="pixel-art pixel-target">
      <svg viewBox="0 0 120 120">
        <g shapeRendering="crispEdges">
          <rect x="30" y="15" width="60" height="60" fill="#ffb347"/>
          <rect x="40" y="25" width="40" height="40" fill="#ff6848"/>
          <rect x="50" y="35" width="20" height="20" fill="#fff"/>
          <rect x="56" y="41" width="8" height="8" fill="#ff6848"/>
          <rect x="75" y="5" width="8" height="45" fill="#45c7ff" transform="rotate(45 79 27)"/>
          <rect x="80" y="5" width="8" height="15" fill="#fff"/>
          <rect x="25" y="80" width="70" height="8" fill="#ffb347"/>
          <rect x="40" y="88" width="40" height="8" fill="#ffb347"/>
        </g>
      </svg>
    </span>

    <span className="mode-icon">🎯</span>
    <span className="mode-number">MODE 01</span>
    <h2>DAILY<br />CHALLENGE</h2>
    <p>One picture. Your funniest caption.</p>
    <button>PLAY NOW →</button>
  </div>


  {/* EXPLORE */}
  <div className="mode-card purple-card" onClick={() => setScreen("explore")}>
    <span className="pixel-art pixel-gallery">
      <svg viewBox="0 0 120 120">
        <g shapeRendering="crispEdges">
          <rect x="15" y="15" width="90" height="75" fill="#e6b76c"/>
          <rect x="25" y="25" width="70" height="55" fill="#72c9ef"/>
          <rect x="68" y="32" width="15" height="15" fill="#ffe17a"/>
          <rect x="25" y="65" width="25" height="15" fill="#43a66d"/>
          <rect x="50" y="48" width="45" height="32" fill="#389b70"/>
          <rect x="35" y="90" width="50" height="8" fill="#e6b76c"/>
        </g>
      </svg>
    </span>

    <span className="mode-icon">🖼️</span>
    <span className="mode-number">MODE 02</span>
    <h2>EXPLORE<br />GALLERY</h2>
    <p>Discover pictures waiting for captions.</p>
    <button>EXPLORE →</button>
  </div>


  {/* VOTING */}
  <div className="mode-card green-card" onClick={() => setScreen("voting")}>
    <span className="pixel-art pixel-vote">
      <svg viewBox="0 0 120 120">
        <g shapeRendering="crispEdges">
          <rect x="35" y="12" width="50" height="45" fill="#fff"/>
          <rect x="43" y="22" width="10" height="10" fill="#54cf91"/>
          <rect x="60" y="25" width="17" height="5" fill="#777"/>
          <rect x="43" y="40" width="34" height="5" fill="#777"/>
          <rect x="18" y="60" width="84" height="38" fill="#7b91a4"/>
          <rect x="30" y="53" width="60" height="8" fill="#d3e2e8"/>
          <rect x="40" y="73" width="40" height="5" fill="#293c50"/>
          <rect x="50" y="85" width="20" height="5" fill="#293c50"/>
        </g>
      </svg>
    </span>

    <span className="mode-icon">🗳️</span>
    <span className="mode-number">MODE 03</span>
    <h2>VOTING<br />ARENA</h2>
    <p>Decide who deserves the crown.</p>
    <button>CAST VOTE →</button>
  </div>


  {/* HALL OF FAME */}
  <div className="mode-card pink-card" onClick={() => setScreen("leaderboard")}>
    <span className="pixel-art pixel-trophy">
      <svg viewBox="0 0 120 120">
        <g shapeRendering="crispEdges">
          <rect x="35" y="15" width="50" height="10" fill="#ffe16b"/>
          <rect x="25" y="25" width="70" height="30" fill="#ffc43d"/>
          <rect x="15" y="30" width="15" height="25" fill="#ffc43d"/>
          <rect x="90" y="30" width="15" height="25" fill="#ffc43d"/>
          <rect x="40" y="55" width="40" height="10" fill="#ffc43d"/>
          <rect x="50" y="65" width="20" height="15" fill="#e89a35"/>
          <rect x="35" y="80" width="50" height="10" fill="#ffe16b"/>
          <rect x="25" y="90" width="70" height="10" fill="#d98a45"/>
        </g>
      </svg>
    </span>

    <span className="mode-icon">🏆</span>
    <span className="mode-number">MODE 04</span>
    <h2>HALL OF<br />FAME</h2>
    <p>Meet the legends of Caption Clash.</p>
    <button>VIEW RANKS →</button>
  </div>

</div>
<div className="thank-you-link">
  <button onClick={() => setScreen("thanks")}>
    THANKS FOR PLAYING
  </button>
</div>            
          </section>
        )}

        {/* EXPLORE GALLERY */}

        {screen === "explore" && (
          <section className="explore-screen">

            <span className="eyebrow">DISCOVER SOMETHING FUNNY</span>
            <h1>THE <span>EXPLORE</span> ZONE</h1>
            <p className="muted">Every picture has a story. Give it a hilarious one.</p>

              {loadingMemes ? (
  <p>Loading meme templates...</p>
) : (
  <div className="gallery-grid">
    {memes.map((meme) => (
      <div className="gallery-card" key={meme.id}>
        <img src={meme.url} alt={meme.name} />

        <div className="gallery-overlay">
          <span>🔥 TRENDING TEMPLATE</span>
          <h3>{meme.name}</h3>

          <button onClick={() => {
            setSelectedMeme(meme);
            setCaption("");
            setSubmitted(false);
            setScreen("challenge");
          }}>
            CAPTION THIS →
          </button>
        </div>
      </div>
    ))}
  </div>
)}

          </section>
        )}

        {/* DAILY CHALLENGE */}

        {screen === "challenge" && (
          <section className="game-section">

            <div className="section-heading">
              <div>
                <span className="eyebrow">CHALLENGE #001</span>
                <h1>CAPTION THIS! 🎯</h1>
              </div>
              <span className="live-badge">● LIVE</span>
            </div>

            <div className="image-card">
              <img
               src={selectedMeme ? selectedMeme.url : current.image}
               alt={selectedMeme ? selectedMeme.name : current.title}
              />
              <div className="image-label">{current.category}</div>
            </div>

            <div className="caption-box">
              <h2>What's going through its mind?</h2>
              <p>Think outside the box. Make the internet laugh.</p>

              <textarea
                placeholder="Enter your legendary caption..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                maxLength={150}
                disabled={submitted}
              />

              <div className="caption-footer">
                <span>{caption.length}/150 CHARACTERS</span>

                <button
                  className="submit-btn"
                  onClick={submitCaption}
                  disabled={submitted || !caption.trim()}
                >
                  {submitted ? "SUBMITTED ✓" : "SUBMIT CAPTION →"}
                </button>
              </div>

              {submitted && (
                <p className="success">🎉 YOUR CAPTION HAS ENTERED THE ARENA!</p>
              )}
            </div>

            <button className="back-button" onClick={() => setScreen("explore")}>
              ← BACK TO EXPLORE
            </button>

          </section>
        )}

        {/* VOTING ARENA */}

        {screen === "voting" && (
          <section className="game-section">

            <span className="eyebrow">COMMUNITY ARENA</span>
            <h1>CAST YOUR <span>VOTE!</span></h1>
            <p className="muted">Choose the caption that deserves to win.</p>

            {sortedCaptions.map((item, index) => (
              <div className="vote-card" key={item.id}>
                <div>
                  <small>ENTRY #{index + 1} · {item.name}</small>
                  <p>{item.text}</p>
                </div>

                <button
                  className={voted === item.id ? "voted" : "vote-btn"}
                  onClick={() => voteCaption(item.id)}
                  disabled={voted !== null}
                >
                  {voted === item.id ? "VOTED ✓" : `▲ ${item.votes}`}
                </button>
              </div>
            ))}

            {voted !== null && (
              <p className="success">YOUR VOTE HAS BEEN COUNTED! 🎉</p>
            )}

          </section>
        )}

        {/* LEADERBOARD */}

        {screen === "leaderboard" && (
          <section className="game-section">

            <span className="eyebrow">THE LEGENDS LIVE HERE</span>
            <h1>HALL OF <span>FAME 🏆</span></h1>
            <p className="muted">The funniest players in the arena.</p>

            <div className="podium">
              <div className="podium-player second">
                <span>🥈</span>
                <strong>PixelPanda</strong>
                <small>95 PTS</small>
                <div>02</div>
              </div>

              <div className="podium-player first">
                <span>👑</span>
                <strong>FunnyFox</strong>
                <small>120 PTS</small>
                <div>01</div>
              </div>

              <div className="podium-player third">
                <span>🥉</span>
                <strong>SleepyCat</strong>
                <small>80 PTS</small>
                <div>03</div>
              </div>
            </div>

            {[
              ["04", "MemeMaster", "65 PTS"],
              ["05", "LaughingLion", "50 PTS"],
            ].map((player) => (
              <div className="leader-card" key={player[0]}>
                <strong>{player[0]}</strong>
                <span>{player[1]}</span>
                <small>{player[2]}</small>
              </div>
            ))}

          </section>
        )}
{/* THANK YOU SCREEN */}
{screen === "thanks" && (
  <section className="thanks-screen">
    <h1>THANKS FOR PLAYING!</h1>
    <p>Hope you had fun.</p>

    <div className="thanks-actions">
      <button onClick={() => setScreen("lobby")}>
        BACK TO LOBBY
      </button>

      <button onClick={openDailyChallenge}>
        PLAY AGAIN
      </button>
    </div>
  </section>
)}
      </main>

      {screen !== "welcome" && (
        <footer>
          <div className="logo">✦ CAPTION<span className="orange">CLASH</span></div>
          <p>YOUR CAPTION. THEIR VOTES. ONE LEGENDARY WINNER.</p>
          <small>INSERT COIN. MAKE CHAOS. © 2026</small>
        </footer>
      )}

    </div>
  );
}
export default App;