import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {

  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom right, #0f172a, #111827, #1e293b)",
        fontFamily: "system-ui",
        color: "white",
        overflow: "hidden",
      }}
    >

      {/* BACK BUTTON */}
      <div style={{ padding: "25px 8% 0" }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "12px 28px",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "white",
            borderRadius: "40px",
            cursor: "pointer",
            fontSize: "17px",
            fontWeight: "600",
            backdropFilter: "blur(10px)",
            transition: "0.3s",
          }}
        >
          ← Back
        </button>
      </div>

      {/* HERO SECTION */}
      <div
        style={{
          padding: "50px 8% 80px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >

        {/* LEFT */}
        <div style={{ flex: "1", minWidth: "320px" }}>

          <div
            style={{
              background: "rgba(34,197,94,0.15)",
              display: "inline-block",
              padding: "10px 20px",
              borderRadius: "30px",
              marginBottom: "20px",
              border: "1px solid #22c55e",
              color: "#4ade80",
              fontWeight: "600",
            }}
          >
            🚀 Next Generation Job Portal
          </div>

          <h1
            style={{
              fontSize: "75px",
              fontWeight: "800",
              lineHeight: "1.1",
              marginBottom: "25px",
            }}
          >
            About <br />

            <span
              style={{
                color: "#22c55e",
                textShadow: "0px 0px 20px rgba(34,197,94,0.7)",
              }}
            >
              Career Bridge
            </span>
          </h1>

          <p
            style={{
              fontSize: "20px",
              lineHeight: "1.9",
              color: "#cbd5e1",
              maxWidth: "700px",
            }}
          >
            Career Bridge helps talented students and professionals connect
            with top companies worldwide. Explore opportunities, discover your
            dream career, and build your future with confidence.
          </p>

          {/* BUTTONS */}
          <div
            style={{
              marginTop: "35px",
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <button
                onClick={() => navigate("/")}
              style={{
                padding: "15px 35px",
                background: "#22c55e",
                color: "white",
                border: "none",
                borderRadius: "40px",
                fontSize: "18px",
                fontWeight: "600",
                cursor: "pointer",
                boxShadow: "0 0 20px rgba(34,197,94,0.4)",
              }}
            >
              Explore Jobs
            </button>

            {/* <button
              style={{
                padding: "15px 35px",
                background: "transparent",
                color: "white",
                border: "2px solid #22c55e",
                borderRadius: "40px",
                fontSize: "18px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Learn More
            </button> */}
          </div>
        </div>

        {/* RIGHT */}
        <div
          style={{
            flex: "1",
            minWidth: "320px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "420px",
              height: "420px",
              borderRadius: "50%",
              background:
                "linear-gradient(135deg, #22c55e, #16a34a, #4ade80)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 60px rgba(34,197,94,0.5)",
            }}
          >
            <h1
              style={{
                fontSize: "200px",
              }}
            >
              💼
            </h1>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div
        style={{
          padding: "0 8%",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "25px",
          }}
        >
          {[
            { number: "16", label: "Active Jobs" },
            { number: "16", label: "Companies" },
            { number: "100", label: "Users" },
            { number: "95%", label: "Success Rate" },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "25px",
                padding: "40px",
                textAlign: "center",
              }}
            >
              <h1
                style={{
                  fontSize: "55px",
                  color: "#22c55e",
                  marginBottom: "10px",
                }}
              >
                {item.number}
              </h1>

              <p
                style={{
                  fontSize: "20px",
                  color: "#cbd5e1",
                }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div
        style={{
          padding: "90px 8%",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "55px",
            marginBottom: "60px",
          }}
        >
          Why Choose Us ✨
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "30px",
          }}
        >
          {[
            {
              icon: "🌍",
              title: "Global Opportunities",
              desc: "Find jobs from top companies around the world with remote and hybrid options.",
            },
            {
              icon: "⚡",
              title: "Fast & Easy",
              desc: "Simple job search experience with powerful filtering and smooth navigation.",
            },
            {
              icon: "💡",
              title: "Career Growth",
              desc: "Build your skills and connect with companies that match your passion.",
            },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "30px",
                padding: "40px",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div
                style={{
                  fontSize: "90px",
                  marginBottom: "20px",
                }}
              >
                {item.icon}
              </div>

              <h2
                style={{
                  fontSize: "32px",
                  marginBottom: "15px",
                }}
              >
                {item.title}
              </h2>

              <p
                style={{
                  color: "#cbd5e1",
                  lineHeight: "1.9",
                  fontSize: "18px",
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER CTA */}
      <div
        style={{
          padding: "20px 8% 100px",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(34,197,94,0.2), rgba(255,255,255,0.05))",
            borderRadius: "35px",
            padding: "60px",
            textAlign: "center",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <h1
            style={{
              fontSize: "55px",
              marginBottom: "20px",
            }}
          >
            Build Your Future With Us 🚀
          </h1>

          <p
            style={{
              maxWidth: "850px",
              margin: "0 auto",
              color: "#cbd5e1",
              lineHeight: "2",
              fontSize: "20px",
            }}
          >
            Whether you're a developer, designer, analyst, or engineer,
            Career Bridge helps you discover opportunities that match your
            skills and career goals.
          </p>

         <button
            onClick={() => navigate("/")}
            style={{
                marginTop: "35px",
                padding: "18px 45px",
                background: "#22c55e",
                border: "none",
                borderRadius: "50px",
                color: "white",
                fontSize: "20px",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: "0 0 30px rgba(34,197,94,0.5)",
            }}
            >
            Start Your Journey
            </button>
        </div>
      </div>

    </div>
  );
};

export default About;