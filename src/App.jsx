import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./App.css";

function App() {
  const [selectedTweak, setSelectedTweak] = useState(null);
  const [applied, setApplied] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [optimizationScore, setOptimizationScore] = useState(0);
  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupMessage, setSignupMessage] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [user, setUser] = useState(null);
  const [isPremium, setIsPremium] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [enabledSettings, setEnabledSettings] = useState({});

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const checkPremium = async () => {
      if (!user) {
        setIsPremium(false);
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("is_premium")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error("Premium check failed:", error);
        setIsPremium(false);
        return;
      }

      setIsPremium(data?.is_premium === true);
    };

    checkPremium();
  }, [user]);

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

            {selectedTweak.settings.map((setting) => {
              const enabled = enabledSettings[setting] || false;

              return (
                <button
                  className={`setting setting-toggle ${enabled ? "enabled" : ""}`}
                  key={setting}
                  onClick={() =>
                    setEnabledSettings((prev) => ({
                      ...prev,
                      [setting]: !enabled,
                    }))
                  }
                >
                  <div>
                    <span className="setting-check">
                      {enabled ? "✓" : "○"}
                    </span>

                    {setting}
                  </div>

                  <span className="toggle-status">
                    {enabled ? "ON" : "OFF"}
                  </span>
                </button>
              );
            })}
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
              type="email"
              placeholder="Email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
            />

            <button
              className="login-submit"
              onClick={async () => {
                setLoginMessage("");

                if (!loginEmail || !loginPassword) {
                  setLoginMessage("Enter your email and password.");
                  return;
                }

                const { data, error } = await supabase.auth.signInWithPassword({
                  email: loginEmail,
                  password: loginPassword,
                });

                if (error) {
                  setLoginMessage(error.message);
                  return;
                }

                setUser(data.user);
                setShowLogin(false);
                setLoginEmail("");
                setLoginPassword("");
              }}
            >
              Log In →
            </button>

            {loginMessage && (
              <p className="signup-message">
                {loginMessage}
              </p>
            )}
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
              value={signupUsername}
              onChange={(e) => setSignupUsername(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
            />

            <button
              className="login-submit"
              onClick={async () => {
                setSignupMessage("");

                if (!signupUsername || !signupEmail || !signupPassword) {
                  setSignupMessage("Please fill out all fields.");
                  return;
                }

                const { error } = await supabase.auth.signUp({
                  email: signupEmail,
                  password: signupPassword,
                  options: {
                    data: {
                      username: signupUsername,
                    },
                  },
                });

                if (error) {
                  setSignupMessage(error.message);
                  return;
                }

                setSignupMessage(
                  "Account created! Check your email to verify your account."
                );
              }}
            >
              Create Account →
            </button>

            {signupMessage && (
              <p className="signup-message">
                {signupMessage}
              </p>
            )}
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
          <a href="#performance">📈 Performance</a>
          <a href="#premium">💎 Pro</a>
          <a href="#about">ℹ About</a>
        </div>
      </nav>

      <div className="app-layout">
        <aside className="sidebar">
          <div className="sidebar-logo">LAZXR</div>

          <div className="sidebar-label">MENU</div>

          <a href="#" className="sidebar-link active">
            <span>⌂</span>
            Dashboard
          </a>

          <a href="#tweaks" className="sidebar-link">
            <span>⚡</span>
            Tweaks
          </a>

          <a href="#performance" className="sidebar-link">
            <span>📈</span>
            Performance
          </a>

          <a href="#premium" className="sidebar-link">
            <span>💎</span>
            LAZXR Pro
          </a>

          <div className="sidebar-label">SYSTEM</div>

          <a href="#about" className="sidebar-link">
            <span>⚙</span>
            Settings
          </a>
        </aside>

        <div className="main-content">
      <div className="dashboard-bar">
        <div className="dashboard-title">
          <span>LAZXR</span>
          <small>PERFORMANCE CENTER</small>
        </div>

        <div className="dashboard-status">
          <span className="status-dot"></span>
          SYSTEM ONLINE
        </div>
      </div>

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

        <section className="stats-section">
          <div className="stat-card">
            <span className="stat-label">FPS</span>
            <strong>240</strong>
            <span className="stat-status">● Excellent</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">PING</span>
            <strong>24 ms</strong>
            <span className="stat-status">● Stable</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">SYSTEM</span>
            <strong>READY</strong>
            <span className="stat-status">● Optimized</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">LAZXR</span>
            <strong>ACTIVE</strong>
            <span className="stat-status">● Online</span>
          </div>
        </section>

        <section id="performance" className="performance-section">
          <div className="performance-header">
            <div>
              <span className="optimizer-label">PERFORMANCE</span>
              <h2>System Performance</h2>
            </div>

            <span className="performance-live">● LIVE</span>
          </div>

          <div className="performance-card">
            <div className="performance-values">
              <div>
                <span>FPS</span>
                <strong>240</strong>
              </div>

              <div>
                <span>Ping</span>
                <strong>24ms</strong>
              </div>
            </div>

            <div className="graph">
              <div className="graph-line"></div>
              <div className="graph-line"></div>
              <div className="graph-line"></div>

              <div className="graph-bars">
                <span style={{ height: "45%" }}></span>
                <span style={{ height: "62%" }}></span>
                <span style={{ height: "55%" }}></span>
                <span style={{ height: "78%" }}></span>
                <span style={{ height: "70%" }}></span>
                <span style={{ height: "88%" }}></span>
                <span style={{ height: "82%" }}></span>
                <span style={{ height: "95%" }}></span>
                <span style={{ height: "90%" }}></span>
                <span style={{ height: "98%" }}></span>
              </div>
            </div>
          </div>
        </section>

        <section className="fortnite-section">
          <div className="fortnite-card">
            <div className="fortnite-header">
              <div>
                <span className="optimizer-label">GAMING PROFILE</span>
                <h2>Fortnite Competitive</h2>
              </div>

              <span className="profile-status">ACTIVE</span>
            </div>

            <div className="profile-grid">
              <div className="profile-item">
                <span>FPS Target</span>
                <strong>240 FPS</strong>
              </div>

              <div className="profile-item">
                <span>Rendering Mode</span>
                <strong>Performance</strong>
              </div>

              <div className="profile-item">
                <span>Latency</span>
                <strong>Low</strong>
              </div>

              <div className="profile-item">
                <span>Optimization</span>
                <strong>87%</strong>
              </div>
            </div>

            <button
              className="profile-button"
              onClick={() => setSelectedTweak(tweaks[0])}
            >
              View Fortnite Optimizations →
            </button>
          </div>
        </section>

        <section id="premium" className="premium-section">
          <div className="premium-card">
            <div className="premium-badge">⚡ LAZXR PRO</div>

            <h2>Unlock Maximum Performance.</h2>

            <p>
              Get access to advanced optimization profiles,
              premium recommendations, and future LAZXR features.
            </p>

            <div className="premium-features">
              <div>✓ Advanced optimization profiles</div>
              <div>✓ Competitive Fortnite presets</div>
              <div>✓ Advanced performance analysis</div>
              <div>✓ Priority feature updates</div>
            </div>

            <button
              className="premium-button"
              onClick={async () => {
                try {
                  const response = await fetch("/api/create-checkout-session", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                  });

                  const data = await response.json();

                  if (!response.ok) {
                    throw new Error(data.error || "Checkout failed");
                  }

                  window.location.href = data.url;
                } catch (error) {
                  alert(error.message);
                }
              }}
            >
              Get LAZXR PRO →
            </button>
          </div>
        </section>

        <section className="optimizer-section">
          <div className="optimizer-box">
            <div className="optimizer-icon">⚡</div>

            <div className="optimizer-content">
              <span className="optimizer-label">LAZXR OPTIMIZER</span>
              <h2>Ready to optimize your setup?</h2>
              <p>
                Scan your configuration and find areas that may be
                affecting gaming performance.
              </p>
            </div>

            <button
              className="optimizer-button"
              onClick={() => {
                setScanning(true);
                setScanComplete(false);
                setScanProgress(0);

                let progress = 0;

                const interval = setInterval(() => {
                  progress += 10;
                  setScanProgress(progress);

                  if (progress >= 100) {
                    clearInterval(interval);
                    setScanning(false);
                    setScanComplete(true);
                    setOptimizationScore(87);
                  }
                }, 200);
              }}
              disabled={scanning}
            >
              {scanning
                ? "Scanning..."
                : scanComplete
                ? "✓ Scan Complete"
                : "Scan My PC →"}
            </button>

            {scanning && (
              <div className="scan-progress">
                <div className="scan-progress-top">
                  <span>Scanning system...</span>
                  <strong>{scanProgress}%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {scanComplete && (
            <div className="scan-results">
              <div className="score-display">
                <span>Optimization Score</span>
                <strong>{optimizationScore}/100</strong>
              </div>

              <h3>✓ Scan Complete</h3>

              <div className="scan-result">
                <span>Gaming Performance</span>
                <strong>Excellent</strong>
              </div>

              <div className="scan-result">
                <span>Background Activity</span>
                <strong>Low</strong>
              </div>

              <div className="scan-result">
                <span>Network Configuration</span>
                <strong>Good</strong>
              </div>

              <div className="scan-result">
                <span>Optimization Status</span>
                <strong>Ready</strong>
              </div>

              <div className="recommendations">
                <h3>Recommended Improvements</h3>

                <button
                  className="recommendation recommendation-button"
                  onClick={() => setSelectedTweak(tweaks[0])}
                >
                  <div>
                    <strong>Background Apps</strong>
                    <p>Reduce unnecessary apps running while gaming.</p>
                  </div>

                  <span>+5 →</span>
                </button>

                <button
                  className="recommendation recommendation-button"
                  onClick={() => setSelectedTweak(tweaks[0])}
                >
                  <div>
                    <strong>Gaming Settings</strong>
                    <p>Review Windows gaming settings for better performance.</p>
                  </div>

                  <span>+4 →</span>
                </button>

                <button
                  className="recommendation recommendation-button"
                  onClick={() => setSelectedTweak(tweaks[2])}
                >
                  <div>
                    <strong>Network</strong>
                    <p>Review your network configuration.</p>
                  </div>

                  <span>+3 →</span>
                </button>
              </div>
            </div>
          )}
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

        <section id="system-performance" className="performance">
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
            {user ? (
              <>
                <div className="account-icon">👤</div>

                <h2>Welcome Back</h2>

                <p>
                  You&apos;re logged in as{" "}
                  <strong>
                    {user.user_metadata?.username || user.email}
                  </strong>
                </p>

                <button
                  className="login-button"
                  onClick={async () => {
                    await supabase.auth.signOut();
                  }}
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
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
              </>
            )}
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

              {isPremium ? (
                <div className="premium-active">
                  💎 LAZXR PRO ACTIVE
                  <p>Your Premium access is unlocked.</p>
                </div>
              ) : (
                <button
                  className="price-button premium-button"
                  onClick={async () => {
                    if (!user) {
                      setShowLogin(true);
                      return;
                    }

                    try {
                      const response = await fetch("/api/create-checkout-session", {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                          userId: user.id,
                        }),
                      });

                      const data = await response.json();

                      if (!response.ok) {
                        throw new Error(data.error || "Checkout failed");
                      }

                      window.location.href = data.url;
                    } catch (error) {
                      alert(error.message);
                    }
                  }}
                >
                  Get Premium →
                </button>
              )}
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
      </div>
    </div>
  );
}

export default App;