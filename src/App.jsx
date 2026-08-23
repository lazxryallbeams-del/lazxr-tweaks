import { useState } from "react";
import "./App.css";

function App() {
  const [selectedTweak, setSelectedTweak] = useState(null);
  const [applied, setApplied] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  const tweaks = [
    {
      name: "FPS Boost",
      icon: "⚡",
      description:
        "Optimize your PC and Fortnite settings for better performance.",
      settings: [
        "Disable unnecessary startup apps",
        "Optimize Windows gaming settings",
        "Adjust Fortnite performance settings",
        "Reduce background processes",
      ],
    },
    {
      name: "Input Delay",
      icon: "🎯",
      description:
        "Reduce unnecessary latency and make your controls feel more responsive.",
      settings: [
        "Optimize mouse settings",
        "Optimize keyboard settings",
        "Enable gaming-focused Windows settings",
        "Reduce unnecessary background activity",
      ],
    },
    {
      name: "Network Boost",
      icon: "🌐",
      description:
        "Optimize your network configuration for a smoother gaming connection.",
      settings: [
        "Optimize network adapter settings",
        "Reduce unnecessary network activity",
        "Check DNS configuration",
        "Optimize Windows networking settings",
      ],
    },
  ];

  if (selectedTweak) {
    return (
      <div className="app">
        <nav className="navbar">
          <div className="logo">LAZXR</div>

          <button
            className="back-button"
            onClick={() => {
              setSelectedTweak(null);
              setApplied(false);
            }}
          >
            ← Back
          </button>
        </nav>

        <main className="tweak-page">
          <div className="big-icon">{selectedTweak.icon}</div>

          <h1>{selectedTweak.name}</h1>

          <p className="tweak-description">
            {selectedTweak.description}
          </p>

          <div className="settings-box">
            <h2>Optimizations</h2>

            {selectedTweak.settings.map((setting) => (
              <div className="setting" key={setting}>
                <span>✓</span>
                {setting}
              </div>
            ))}
          </div>

          <button
            className="apply-button"
            onClick={() => setApplied(true)}
          >
            {applied
              ? "✓ Optimization Applied"
              : "Apply Optimization →"}
          </button>

          {applied && (
            <div className="success-message">
              ✓ Optimization successfully applied
            </div>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      {showLogin && (
        <div className="login-overlay">
          <div className="login-modal">
            <button
              className="close-login"
              onClick={() => setShowLogin(false)}
            >
              ×
            </button>

            <div className="login-icon">👤</div>

            <h2>Log In</h2>

            <p>Welcome back to LAZXR.</p>

            <input
              type="text"
              placeholder="Username"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <button
              className="login-submit"
              onClick={() => {
                alert("Login system coming next!");
                setShowLogin(false);
              }}
            >
              Log In →
            </button>
          </div>
        </div>
      )}

      {showSignup && (
        <div className="login-overlay">
          <div className="login-modal">
            <button
              className="close-login"
              onClick={() => setShowSignup(false)}
            >
              ×
            </button>

            <div className="login-icon">🚀</div>

            <h2>Create Account</h2>

            <p>Join the LAZXR community.</p>

            <input
              type="text"
              placeholder="Username"
            />

            <input
              type="email"
              placeholder="Email"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <button
              className="login-submit"
              onClick={() => {
                alert("Account system coming next!");
                setShowSignup(false);
              }}
            >
              Create Account →
            </button>
          </div>
        </div>
      )}

      {showCheckout && (
        <div className="login-overlay">
          <div className="login-modal checkout-modal">
            <button
              className="close-login"
              onClick={() => setShowCheckout(false)}
            >
              ×
            </button>

            <div className="login-icon">💎</div>

            <h2>LAZXR Premium</h2>

            <p>$9.99 / month</p>

            <div className="checkout-summary">
              <div>✓ Advanced Tweaks</div>
              <div>✓ Premium Settings</div>
              <div>✓ Advanced Performance Tools</div>
            </div>

            <button
              className="login-submit"
              onClick={() => {
                alert("Checkout system coming next!");
                setShowCheckout(false);
              }}
            >
              Continue to Checkout →
            </button>
          </div>
        </div>
      )}

      <nav className="navbar">
        <div className="logo">LAZXR</div>

        <div className="nav-links">
          <a href="#tweaks">⚡ Tweaks</a>
          <a href="#about">ℹ About</a>
        </div>
      </nav>

      <aside className="sidebar">
        <div className="sidebar-title">LAZXR MENU</div>

        <button
          className="sidebar-button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          🏠 Dashboard
        </button>

        <button
          className="sidebar-button"
          onClick={() =>
            document
              .getElementById("tweaks")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          ⚡ Tweaks
        </button>

        <button
          className="sidebar-button"
          onClick={() => {
            const element = document.querySelector(".card:nth-child(2)");
            element.scrollIntoView({ behavior: "smooth" });
          }}
        >
          🎯 Input Delay
        </button>

        <button
          className="sidebar-button"
          onClick={() => {
            const element = document.querySelector(".card:nth-child(3)");
            element.scrollIntoView({ behavior: "smooth" });
          }}
        >
          🌐 Network
        </button>

        <button
          className="sidebar-button"
          onClick={() =>
            document
              .querySelector(".performance")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          📊 Performance
        </button>

        <button
          className="sidebar-button"
          onClick={() =>
            document
              .getElementById("about")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          ⚙️ About
        </button>

        <button
          className="sidebar-button"
          onClick={() =>
            document
              .querySelector(".settings-section")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          ⚙️ Settings
        </button>

        <button
          className="sidebar-button"
          onClick={() =>
            document
              .querySelector(".account-section")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          👤 Account
        </button>

        <button
          className="sidebar-button"
          onClick={() =>
            document
              .querySelector(".pricing-section")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          💎 Premium
        </button>
      </aside>

      <main>
        <section className="hero">
          <div className="badge">⚡ PC OPTIMIZATION</div>

          <h1>
            BOOST YOUR
            <br />
            <span>PERFORMANCE.</span>
          </h1>

          <p>
            Optimize your PC for gaming, lower unnecessary latency,
            and get the most out of your setup.
          </p>

          <button
            className="main-button"
            onClick={() =>
              document
                .getElementById("tweaks")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Tweaks →
          </button>
        </section>

        <section className="dashboard">
          <div className="dashboard-card">
            <span>PC STATUS</span>
            <strong>READY</strong>
            <p>Your optimization tools are ready.</p>
          </div>

          <div className="dashboard-card">
            <span>OPTIMIZATIONS</span>
            <strong>3</strong>
            <p>Available performance tweaks.</p>
          </div>

          <div className="dashboard-card">
            <span>STATUS</span>
            <strong>ONLINE</strong>
            <p>Lazxr optimization system is online.</p>
          </div>

          <div className="quick-optimize">
            <div>
              <span>QUICK OPTIMIZE</span>
              <p>Run a safe optimization check.</p>
            </div>

            <button
              className="optimize-button"
              onClick={() => {
                setScanning(true);
                setScanComplete(false);

                setTimeout(() => {
                  setScanning(false);
                  setScanComplete(true);
                }, 3000);
              }}
            >
              {scanning ? "Scanning..." : scanComplete ? "✓ Complete" : "Optimize →"}
            </button>

            {scanning && (
              <div className="scanner">
                <div className="scanner-title">
                  ⚡ SCANNING SYSTEM
                </div>

                <div className="scan-line">
                  ✓ Checking Windows settings
                </div>

                <div className="scan-line">
                  ✓ Checking gaming configuration
                </div>

                <div className="scan-line">
                  ✓ Checking network settings
                </div>

                <div className="scan-line">
                  ✓ Checking background processes
                </div>
              </div>
            )}

            {scanComplete && (
              <div className="scan-complete">
                ✓ Optimization scan complete
              </div>
            )}
          </div>
        </section>

        <section className="performance">
          <div className="performance-header">
            <h2>PC Performance</h2>
            <span>LIVE</span>
          </div>

          <div className="performance-grid">
            <div className="performance-card">
              <span>CPU</span>
              <strong>READY</strong>
              <p>Processor status</p>
            </div>

            <div className="performance-card">
              <span>GPU</span>
              <strong>READY</strong>
              <p>Graphics status</p>
            </div>

            <div className="performance-card">
              <span>RAM</span>
              <strong>READY</strong>
              <p>Memory status</p>
            </div>

            <div className="performance-card">
              <span>FPS</span>
              <strong>OPTIMIZED</strong>
              <p>Gaming performance</p>
            </div>
          </div>
        </section>

        <section id="tweaks" className="tweaks-section">
          <h2>Performance Tweaks</h2>

          <p className="section-text">
            Choose an optimization to get started.
          </p>

          <div className="cards">
            {tweaks.map((tweak) => (
              <div className="card" key={tweak.name}>
                <div className="card-icon">{tweak.icon}</div>

                <h3>{tweak.name}</h3>

                <p>{tweak.description}</p>

                <button
                  className="card-button"
                  onClick={() => setSelectedTweak(tweak)}
                >
                  View Tweak →
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="settings-section">
          <div className="settings-header">
            <h2>Settings</h2>
            <span>LAZXR</span>
          </div>

          <div className="settings-card">
            <div>
              <strong>Dark Mode</strong>
              <p>Keep the Lazxr interface dark.</p>
            </div>

            <div className="toggle active">
              <div></div>
            </div>
          </div>

          <div className="settings-card">
            <div>
              <strong>Animations</strong>
              <p>Enable smooth interface animations.</p>
            </div>

            <div className="toggle active">
              <div></div>
            </div>
          </div>

          <div className="settings-card">
            <div>
              <strong>Performance Mode</strong>
              <p>Use a lightweight interface.</p>
            </div>

            <div className="toggle">
              <div></div>
            </div>
          </div>
        </section>

        <section className="account-section">
          <div className="account-box">
            <div className="account-icon">👤</div>

            <h2>Welcome to LAZXR</h2>

            <p>
              Sign in to save your optimization settings and access
              your dashboard.
            </p>

            <div className="account-buttons">
              <button
                className="login-button"
                onClick={() => setShowLogin(true)}
              >
                Log In
              </button>

              <button
                className="signup-button"
                onClick={() => setShowSignup(true)}
              >
                Create Account
              </button>
            </div>
          </div>
        </section>

        <section className="pricing-section">
          <div className="pricing-header">
            <div className="badge">💎 LAZXR PREMIUM</div>

            <h2>Choose Your Plan</h2>

            <p>
              Get access to advanced optimization tools and premium features.
            </p>
          </div>

          <div className="pricing-grid">
            <div className="price-card">
              <h3>Free</h3>

              <div className="price">
                $0<span>/forever</span>
              </div>

              <p>Basic optimization tools.</p>

              <div className="price-feature">✓ Basic Tweaks</div>
              <div className="price-feature">✓ Performance Dashboard</div>
              <div className="price-feature">✓ Optimization Scanner</div>

              <button className="price-button">
                Current Plan
              </button>
            </div>

            <div className="price-card premium">
              <div className="popular">MOST POPULAR</div>

              <h3>Premium</h3>

              <div className="price">
                $9.99<span>/month</span>
              </div>

              <p>Advanced tools for competitive gamers.</p>

              <div className="price-feature">✓ Everything in Free</div>
              <div className="price-feature">✓ Advanced Tweaks</div>
              <div className="price-feature">✓ Advanced Performance Tools</div>
              <div className="price-feature">✓ Premium Settings</div>

              <button
                className="price-button premium-button"
                onClick={() => setShowCheckout(true)}
              >
                Get Premium →
              </button>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <h2>Built For Gamers</h2>

          <p>
            Lazxr Tweaks is designed to make PC optimization simple,
            fast, and easy to understand.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;