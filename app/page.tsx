import Image from "next/image";
import zorvixLogo from "./public/zorvix-logo.png";

export default function Home() {
  const services = [
    {
      icon: "🤖",
      title: "AI Automation",
      text: "Automate operations, customer communication, and repetitive workflows with intelligent systems.",
    },
    {
      icon: "⚡",
      title: "AI Assistants",
      text: "Deploy AI chat and support assistants that work 24/7 for your business.",
    },
    {
      icon: "🧠",
      title: "Custom AI Solutions",
      text: "We build tailored AI systems designed specifically for your company and industry.",
    },
  ];

  const benefits = [
    "Modern AI-first design",
    "Built for growth",
    "Cleaner digital presence",
    "Practical business value",
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, #0f2747 0%, #08111f 35%, #030712 100%)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-120px",
          left: "-120px",
          width: "420px",
          height: "420px",
          borderRadius: "999px",
          background: "rgba(56,189,248,0.18)",
          filter: "blur(90px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "180px",
          right: "-140px",
          width: "360px",
          height: "360px",
          borderRadius: "999px",
          background: "rgba(37,99,235,0.18)",
          filter: "blur(90px)",
          pointerEvents: "none",
        }}
      />

      <section
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "24px 20px 80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "8px 0 30px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <Image
            src={zorvixLogo}
            alt="Zorvix AI"
            width={200}
            height={70}
            style={{ objectFit: "contain", width: "auto", height: "60px" }}
          />

          <nav
            style={{
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
              fontSize: "15px",
            }}
          >
            <a href="#services" style={{ color: "#cbd5e1", textDecoration: "none" }}>
              Services
            </a>
            <a href="#pricing" style={{ color: "#cbd5e1", textDecoration: "none" }}>
              Pricing
            </a>
            <a href="#contact" style={{ color: "#cbd5e1", textDecoration: "none" }}>
              Contact
            </a>
          </nav>
        </header>

        <div
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
            borderRadius: "18px",
            padding: "10px 16px",
            display: "inline-block",
            color: "#7dd3fc",
            fontSize: "14px",
            marginBottom: "24px",
          }}
        >
          Built for founders, startups, and growth-minded businesses
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "28px",
            alignItems: "center",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "60px",
                lineHeight: "1.05",
                margin: "0 0 18px",
                fontWeight: 800,
              }}
            >
              AI systems and automation for{" "}
              <span style={{ color: "#38bdf8" }}>modern businesses</span>
            </h1>

            <p
              style={{
                marginTop: "18px",
                fontSize: "20px",
                color: "#cbd5e1",
                maxWidth: "720px",
                lineHeight: "1.7",
              }}
            >
              Zorvix.ai builds intelligent automation, AI assistants, and custom
              digital systems that help businesses scale faster and operate smarter.
            </p>

            <div
              style={{
                display: "flex",
                gap: "16px",
                marginTop: "26px",
                flexWrap: "wrap",
              }}
            >
              <a
                href="#contact"
                style={{
                  background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
                  color: "#03111f",
                  padding: "16px 28px",
                  borderRadius: "16px",
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: "18px",
                }}
              >
                Start Your AI Project
              </a>

              <a
                href="#services"
                style={{
                  padding: "16px 28px",
                  borderRadius: "16px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  textDecoration: "none",
                  color: "white",
                  fontWeight: 600,
                  fontSize: "18px",
                }}
              >
                View Services
              </a>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "24px",
              }}
            >
              {["AI Automation", "AI Assistants", "Custom Systems", "Business Growth"].map(
                (item) => (
                  <div
                    key={item}
                    style={{
                      padding: "10px 14px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255,255,255,0.1)",
                      backgroundColor: "rgba(255,255,255,0.04)",
                      color: "#cbd5e1",
                      fontSize: "14px",
                    }}
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </div>

          <div>
            <div
              style={{
                borderRadius: "28px",
                padding: "28px",
                background:
                  "linear-gradient(180deg, rgba(15,23,42,0.96), rgba(8,15,28,0.96))",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                }}
              >
                <div>
                  <div style={{ color: "#94a3b8", fontSize: "14px" }}>
                    AI Performance
                  </div>
                  <div style={{ fontSize: "26px", fontWeight: 700, marginTop: "6px" }}>
                    Growth Dashboard
                  </div>
                </div>

                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "18px",
                    background: "linear-gradient(135deg, #38bdf8, #2563eb)",
                  }}
                />
              </div>

              <div
                style={{
                  padding: "18px",
                  borderRadius: "18px",
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  marginBottom: "16px",
                }}
              >
                <div style={{ color: "#94a3b8", fontSize: "14px" }}>
                  Automation Efficiency
                </div>
                <div
                  style={{
                    fontSize: "42px",
                    fontWeight: 800,
                    color: "#67e8f9",
                    marginTop: "6px",
                  }}
                >
                  +68%
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    padding: "18px",
                    borderRadius: "18px",
                    backgroundColor: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div style={{ color: "#94a3b8", fontSize: "14px" }}>
                    Lead Response
                  </div>
                  <div style={{ fontSize: "18px", fontWeight: 700, marginTop: "8px" }}>
                    Faster follow-up
                  </div>
                </div>

                <div
                  style={{
                    padding: "18px",
                    borderRadius: "18px",
                    backgroundColor: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div style={{ color: "#94a3b8", fontSize: "14px" }}>Systems</div>
                  <div style={{ fontSize: "18px", fontWeight: 700, marginTop: "8px" }}>
                    Smarter workflows
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "0 20px 80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ marginBottom: "26px" }}>
          <div
            style={{
              color: "#38bdf8",
              textTransform: "uppercase",
              fontSize: "13px",
              letterSpacing: "1.5px",
              marginBottom: "10px",
            }}
          >
            Services
          </div>
          <h2 style={{ fontSize: "40px", margin: "0 0 12px" }}>
            What Zorvix.ai can build for you
          </h2>
          <p
            style={{
              color: "#cbd5e1",
              fontSize: "18px",
              lineHeight: "1.8",
              maxWidth: "760px",
            }}
          >
            Designed for founders, startups, and growth-minded businesses that want
            stronger systems and a smarter digital presence.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                borderRadius: "24px",
                padding: "26px",
                background:
                  "linear-gradient(180deg, rgba(15,23,42,0.9), rgba(10,16,28,0.95))",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: "0 14px 30px rgba(0,0,0,0.22)",
              }}
            >
              <h3 style={{ fontSize: "24px", marginBottom: "10px" }}>
                {service.icon} {service.title}
              </h3>
              <p style={{ color: "#cbd5e1", lineHeight: "1.8" }}>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="pricing"
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "0 20px 80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ marginBottom: "26px" }}>
          <div
            style={{
              color: "#38bdf8",
              textTransform: "uppercase",
              fontSize: "13px",
              letterSpacing: "1.5px",
              marginBottom: "10px",
            }}
          >
            Pricing
          </div>
          <h2 style={{ fontSize: "40px", margin: "0 0 12px" }}>
            Simple plans for growing businesses
          </h2>
          <p
            style={{
              color: "#cbd5e1",
              fontSize: "18px",
              lineHeight: "1.8",
              maxWidth: "760px",
            }}
          >
            Choose the level of AI support and automation that fits your business goals.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          <div
            style={{
              borderRadius: "24px",
              padding: "28px",
              background: "linear-gradient(180deg, rgba(15,23,42,0.9), rgba(10,16,28,0.95))",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <h3 style={{ fontSize: "26px", marginBottom: "10px" }}>Starter</h3>
            <div style={{ fontSize: "42px", fontWeight: 800, marginBottom: "14px" }}>$499</div>
            <p style={{ color: "#cbd5e1", lineHeight: "1.8" }}>
              Great for businesses getting started with AI strategy and automation ideas.
            </p>
          </div>

          <div
            style={{
              borderRadius: "24px",
              padding: "28px",
              background: "linear-gradient(180deg, rgba(14,165,233,0.18), rgba(10,16,28,0.95))",
              border: "1px solid rgba(56,189,248,0.35)",
            }}
          >
            <h3 style={{ fontSize: "26px", marginBottom: "10px" }}>Growth</h3>
            <div style={{ fontSize: "42px", fontWeight: 800, marginBottom: "14px" }}>$1,500</div>
            <p style={{ color: "#cbd5e1", lineHeight: "1.8" }}>
              Best for companies ready to implement AI tools, systems, and workflow automation.
            </p>
          </div>

          <div
            style={{
              borderRadius: "24px",
              padding: "28px",
              background: "linear-gradient(180deg, rgba(15,23,42,0.9), rgba(10,16,28,0.95))",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <h3 style={{ fontSize: "26px", marginBottom: "10px" }}>Enterprise</h3>
            <div style={{ fontSize: "42px", fontWeight: 800, marginBottom: "14px" }}>Custom</div>
            <p style={{ color: "#cbd5e1", lineHeight: "1.8" }}>
              For businesses that need custom AI systems, deeper integration, and tailored solutions.
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "0 20px 90px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            borderRadius: "28px",
            padding: "34px",
            background:
              "linear-gradient(135deg, rgba(14,165,233,0.16), rgba(37,99,235,0.10))",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2 style={{ fontSize: "38px", margin: "0 0 12px" }}>
            Let’s build your AI advantage
          </h2>

          <p
            style={{
              color: "#dbeafe",
              fontSize: "18px",
              lineHeight: "1.8",
              maxWidth: "720px",
              marginBottom: "20px",
            }}
          >
            Whether you need AI automation, smart business systems, or custom AI tools,
            Zorvix.ai helps you move faster with a premium digital presence.
          </p>

          <a
            href="mailto:contact@zorvix.ai"
            style={{
              display: "inline-block",
              marginTop: "18px",
              marginBottom: "24px",
              background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
              color: "#03111f",
              padding: "14px 22px",
              borderRadius: "14px",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Email Zorvix.ai
          </a>

          <div
            style={{
              marginTop: "28px",
              display: "grid",
              gap: "14px",
              maxWidth: "520px",
            }}
          >
            <input
              type="text"
              placeholder="Your name"
              style={{
                padding: "14px 16px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.12)",
                backgroundColor: "rgba(255,255,255,0.04)",
                color: "white",
                fontSize: "16px",
                outline: "none",
              }}
            />

            <input
              type="email"
              placeholder="Your email"
              style={{
                padding: "14px 16px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.12)",
                backgroundColor: "rgba(255,255,255,0.04)",
                color: "white",
                fontSize: "16px",
                outline: "none",
              }}
            />

            <textarea
              placeholder="Tell us what you need help with"
              rows={5}
              style={{
                padding: "14px 16px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.12)",
                backgroundColor: "rgba(255,255,255,0.04)",
                color: "white",
                fontSize: "16px",
                outline: "none",
                resize: "vertical",
              }}
            />

            <button
              style={{
                background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
                color: "#03111f",
                padding: "14px 22px",
                borderRadius: "14px",
                border: "none",
                fontWeight: 700,
                fontSize: "16px",
                cursor: "pointer",
                width: "fit-content",
              }}
            >
              Send Inquiry
            </button>
          </div>

          <div style={{ color: "white", lineHeight: "2", fontSize: "17px", marginTop: "24px" }}>
            <div>Email: contact@zorvix.ai</div>
            <div>Phone: (732) 486-6163</div>
            <div>Location: New Jersey,USA</div>
          </div>
        </div>
      </section>
    </main>
  );
}