"use client";
import { useState } from "react";
import styles from "./CTA.module.css";

export default function CTA() {
  const [result, setResult] = useState("");
  const [status, setStatus] = useState("idle"); // idle, sending, success, error

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    setResult("Sending....");

    const formData = new FormData(event.target);

    // Add your Web3Forms Access Key here
    formData.append("8461cdf9-7137-4445-8318-395fc1bb8bda", "");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setResult("Message sent! We'll be in touch soon.");
        event.target.reset();
      } else {
        setStatus("error");
        setResult(data.message || "Something went wrong.");
      }
    } catch (error) {
      setStatus("error");
      setResult("Could not connect to the server.");
    }
  };

  return (
    <section className={styles.ctaSection} id="contact">
      <div className={styles.ctaInner}>
        <div className={styles.ctaContent}>
          <div className={styles.ctaBadge}>
            ☕ No pressure. Just a conversation.
          </div>
          <h2 className={styles.ctaH}>
            Ready to do
            <br />
            something great
            <br />
            for <span className={styles.yellow}>RMH families</span>?
          </h2>
          <p className={styles.ctaP}>
            Let&apos;s grab a coffee — or a Teams call, if that&apos;s easier.
            We&apos;ll walk you through exactly how this partnership works.
          </p>

          <div className={styles.ctaContactList}>
            <div className={styles.ctaContactItem}>
              <div className={styles.ctaContactIcon}>📍</div>
              <div>
                <div className={styles.ctaContactName}>
                  Based in St. John&apos;s, NL
                </div>
                <div className={styles.ctaContactSub}>
                  Local. Available. Ready.
                </div>
              </div>
            </div>
            <div className={styles.ctaContactItem}>
              <div className={styles.ctaContactIcon}>📧</div>
              <div>
                <div className={styles.ctaContactName}>info@rubynex.ca</div>
                <div className={styles.ctaContactSub}>
                  We respond within 4 hours
                </div>
              </div>
            </div>
            <div className={styles.ctaContactItem}>
              <div className={styles.ctaContactIcon}>📞</div>
              <div>
                <div className={styles.ctaContactName}>+1 (709) 377-3777</div>
                <div className={styles.ctaContactSub}>
                  Direct line to project lead
                </div>
              </div>
            </div>
          </div>

          <div className={styles.ctaTrust}>
            <div className={styles.ctaTrustLabel}>Why move forward now?</div>
            <div className={styles.ctaTrustItem}>
              <span className={styles.ctaTrustCheck}>✓</span>Fixed price — zero
              financial risk
            </div>
            <div className={styles.ctaTrustItem}>
              <span className={styles.ctaTrustCheck}>✓</span>No long-term
              commitment
            </div>
            <div className={styles.ctaTrustItem}>
              <span className={styles.ctaTrustCheck}>✓</span>Cancel anytime with
              2-week notice
            </div>
            <div className={styles.ctaTrustItem}>
              <span className={styles.ctaTrustCheck}>✓</span>You own 100% of all
              creative assets
            </div>
          </div>
        </div>

        <div className={styles.formCard}>
          <div className={styles.formTitle}>Accept the Proposal</div>
          <div className={styles.formSub}>
            Fill this in and we&apos;ll reach out within one business day.
          </div>

          <form onSubmit={onSubmit}>
            {/* Honeypot for spam protection */}
            <input
              type="checkbox"
              name="botcheck"
              style={{ display: "none" }}
            />

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>First Name</label>
                <input
                  type="text"
                  name="first_name"
                  required
                  placeholder="Jennifer"
                  className={styles.formInput}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Last Name</label>
                <input
                  type="text"
                  name="last_name"
                  required
                  placeholder="Smith"
                  className={styles.formInput}
                />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Your Role at RMH NL</label>
              <input
                type="text"
                name="role"
                placeholder="Director of Development"
                className={styles.formInput}
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Email Address</label>
              <input
                type="email"
                name="email"
                required
                placeholder="jennifer@rmhnl.ca"
                className={styles.formInput}
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Best Way to Connect</label>
              <select
                name="connection_preference"
                className={styles.formSelect}
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Select a preference…
                </option>
                <option value="Office Coffee">Coffee at your office</option>
                <option value="Virtual Call">Microsoft Teams / Zoom</option>
                <option value="Phone">Phone call</option>
                <option value="Email">Email exchange first</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>
                Anything you&apos;d like us to know?
              </label>
              <textarea
                name="message"
                rows="3"
                placeholder="Questions, timeline, specific priorities…"
                className={styles.formInput}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className={styles.submitBtn}
            >
              {status === "sending" ? (
                "Sending..."
              ) : (
                <>
                  ☕ Schedule Our Coffee Chat
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ marginLeft: "8px" }}
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </>
              )}
            </button>

            {result && (
              <p
                style={{
                  marginTop: "12px",
                  textAlign: "center",
                  fontSize: "14px",
                  color: status === "success" ? "#22c55e" : "#ef4444",
                }}
              >
                {result}
              </p>
            )}

            <div className={styles.formDisclaimer}>
              No spam. No sales pressure. Just a genuine conversation.
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
