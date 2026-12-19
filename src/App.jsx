import React, { useState } from "react";

const CARD_DATA = {
  companyAr: "فرع شركة تي يو في اوستريا شانغهاي المحدودة",
  companyEn: "BRANCH OF TUV AUSTRIA SHANGHAI CO. LTD",
  cardNo: "2026-011-8361-572/030",
  name: "SAFED ULLAH KHAN",
  iqamaId: "2589044540",
  issueDate: "03-Oct-2026",
  expiryDate: "02-Oct-2027",
  company: "PRIVATE",
  model: "N/A",
  refJobNo: "2026-011-8361-572",
  issuanceNo: "01",
  certification: "FLAGMAN",
  assessor: "MOHAMMAD UMAIR HAMEED",
  crNumber: "1010665690",
  // Replace with local import if needed: import safedPhoto from "./assets/awais2_2.png";
  photoUrl: "/awais2_2.png",
};

function TuvLogo({ scale = 1 }) {
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1,
        transform: `scale(${scale})`,
        transformOrigin: "center",
        userSelect: "none",
      }}
    >
      <svg
        width="104"
        height="48"
        viewBox="0 0 120 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="TUV AUSTRIA"
      >
        {/* Overbar above TÜ */}
        <line
          x1="7"
          y1="6"
          x2="58"
          y2="6"
          stroke="#111111"
          strokeWidth="2.8"
        />
        {/* T */}
        <path
          d="M6 12H36V19.5H25V41H17V19.5H6V12Z"
          fill="#111111"
        />
        {/* U */}
        <path
          d="M40 12H48V29.5C48 33.4 50.1 35.4 53.7 35.4C57.3 35.4 59.4 33.4 59.4 29.5V12H67.4V30.1C67.4 37.6 62.2 42 53.7 42C45.2 42 40 37.6 40 30.1V12Z"
          fill="#111111"
        />
        {/* Red diagonal V */}
        <polygon points="69,12 79,12 87.5,31.5 96,12 106,12 91.5,42 83.5,42" fill="#e10613" />
        <polygon points="103,2 115,2 101,27 94,27" fill="#e10613" />
        {/* AUSTRIA */}
        <text
          x="60"
          y="53"
          textAnchor="middle"
          fill="#111111"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="3.4"
        >
          AUSTRIA
        </text>
      </svg>
    </div>
  );
}

function RocketIcon({ size = 16, color = "#cfd4d8" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M14.5 3.5C17.8 3.5 20.5 6.2 20.5 9.5C20.5 12.6 17.7 15.6 14.3 17.8L11.2 14.7C13.4 11.3 16.4 8.5 19.5 8.5"
        fill={color}
      />
      <path
        d="M14.8 4.2C11.9 4.5 9.1 6.4 7.2 9.4L14.6 16.8C17.6 14.9 19.5 12.1 19.8 9.2L14.8 4.2Z"
        fill={color}
      />
      <path
        d="M7.5 12.8L4.5 13.8L7.2 16.5L6.2 19.5L10.2 16.8L7.5 12.8Z"
        fill={color}
      />
    </svg>
  );
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(
    typeof window !== "undefined" ? window.innerWidth > 768 : true
  );
  const [imgError, setImgError] = useState(false);

  return (
    <div className="tv-app">
      <style>{`
        *, *::before, *::after {
          box-sizing: border-box;
        }
        html, body, #root {
          margin: 0;
          padding: 0;
          width: 100%;
          min-height: 100vh;
          font-family: "Segoe UI", Arial, Helvetica, sans-serif;
          background: #eaeaea;
          color: #111827;
        }

        .tv-app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Top Bar */
        .tv-topbar {
          height: 54px;
          background: #ffffff;
          border-bottom: 1px solid #d4d4d4;
          display: flex;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 30;
        }

        .tv-topbar-brand {
          width: 215px;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          border-right: 1px solid #e5e7eb;
          flex-shrink: 0;
        }

        .tv-topbar-main {
          flex: 1;
          padding: 0 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .tv-hamburger {
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 6px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          border-radius: 4px;
        }

        .tv-hamburger:focus-visible {
          outline: 2px solid #38bdf8;
        }

        .tv-hamburger span {
          width: 24px;
          height: 3.5px;
          background: #000000;
          display: block;
          border-radius: 1px;
        }

        .tv-mobile-toggle {
          display: none;
          background: #333333;
          color: #ffffff;
          border: none;
          width: 46px;
          height: 40px;
          border-radius: 4px;
          cursor: pointer;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .tv-logout-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Body & Sidebar */
        .tv-body {
          flex: 1;
          display: flex;
          min-height: calc(100vh - 54px);
          position: relative;
        }

        .tv-sidebar {
          width: 215px;
          background: #222222;
          color: #ffffff;
          flex-shrink: 0;
          transition: width 0.18s ease;
          overflow: hidden;
        }

        .tv-sidebar.closed {
          width: 56px;
        }

        .tv-nav-heading {
          padding: 15px 18px;
          font-size: 12px;
          letter-spacing: 0.4px;
          color: #4f7770;
          font-weight: 700;
          background: #1b2223;
          border-bottom: 1px solid #2c2c2c;
          white-space: nowrap;
        }

        .tv-sidebar.closed .tv-nav-heading {
          opacity: 0;
          padding: 15px 0;
          height: 47px;
        }

        .tv-nav-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 18px;
          color: #d1d5db;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          white-space: nowrap;
        }

        .tv-sidebar.closed .tv-nav-item {
          justify-content: center;
          padding: 14px 0;
        }

        .tv-sidebar.closed .tv-nav-label {
          display: none;
        }

        .tv-nav-item:hover {
          background: #2d2d2d;
          color: #ffffff;
        }

        /* Content */
        .tv-content {
          flex: 1;
          padding: 14px 18px 24px;
          background: #ececec;
          min-width: 0;
        }

        .tv-page-title {
          margin: 0 0 10px;
          font-size: 24px;
          font-weight: 500;
          color: #111827;
        }

        .tv-card {
          background: #ffffff;
          width: 100%;
          max-width: 1118px;
          padding: 16px 26px 32px;
          position: relative;
          overflow: hidden;
          border: 1px solid #e2e2e2;
        }

        .tv-watermark {
          position: absolute;
          left: 35.5%;
          top: 53%;
          transform: translate(-50%, -50%) rotate(-37deg);
          font-size: 92px;
          font-weight: 600;
          color: rgba(110, 214, 118, 0.46);
          letter-spacing: 1px;
          pointer-events: none;
          user-select: none;
          z-index: 1;
          white-space: nowrap;
        }

        .tv-card-inner {
          position: relative;
          z-index: 2;
        }

        .tv-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 2px;
        }

        .tv-company-title {
          display: flex;
          flex-direction: column;
          gap: 1px;
          padding-top: 6px;
        }

        .tv-company-ar {
          color: #ef4444;
          font-size: 15.5px;
          font-weight: 700;
          direction: rtl;
          text-align: left;
        }

        .tv-company-en {
          color: #ef4444;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.2px;
        }

        .tv-logo-slot {
          margin-right: 176px;
          padding-top: 2px;
        }

        .tv-card-no {
          text-align: center;
          margin: 4px 0 8px;
          padding-left: 112px;
          font-size: 18px;
          letter-spacing: 0.15px;
        }

        .tv-card-no strong {
          color: #8b8b8b;
          font-weight: 700;
          margin-right: 4px;
        }

        .tv-card-no span {
          color: #a6a6a6;
          font-weight: 500;
        }

        .tv-details-wrap {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
        }

        .tv-upper-col {
          width: 650px;
          flex-shrink: 0;
          padding-left: 44px;
        }

        .tv-upper-row {
          display: grid;
          grid-template-columns: 270px 1fr;
          align-items: center;
          padding: 2px 0;
          font-size: 15px;
          line-height: 1.42;
        }

        .tv-lower-col {
          margin-top: 2px;
        }

        .tv-lower-row {
          display: grid;
          grid-template-columns: 446px 1fr;
          align-items: center;
          padding: 2px 0;
          font-size: 15px;
          line-height: 1.42;
        }

        .tv-label {
          font-weight: 700;
          color: #111111;
        }

        .tv-value {
          font-weight: 400;
          color: #222222;
          word-break: break-word;
        }

        .tv-photo-box {
          width: 132px;
          height: 164px;
          margin-right: 118px;
          flex-shrink: 0;
          overflow: hidden;
          background: #f3f4f6;
          border: 1px solid #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tv-photo-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }

        .tv-photo-fallback {
          font-size: 11px;
          color: #6b7280;
          text-align: center;
          padding: 8px;
        }

        /* Mobile / Responsive */
        @media (max-width: 768px) {
          .tv-topbar {
            padding: 0 10px;
            justify-content: space-between;
          }
          .tv-topbar-brand,
          .tv-logout-btn,
          .tv-hamburger {
            display: none;
          }
          .tv-topbar-main {
            padding: 0;
            width: 100%;
          }
          .tv-mobile-toggle {
            display: inline-flex;
          }

          .tv-sidebar {
            position: fixed;
            top: 54px;
            left: 0;
            bottom: 0;
            width: 215px;
            z-index: 40;
          }
          .tv-sidebar.closed {
            width: 0;
          }

          .tv-content {
            padding: 12px 10px 24px;
          }
          .tv-page-title {
            font-size: 20px;
            margin-bottom: 10px;
          }

          .tv-card {
            max-width: 100%;
            padding: 10px 10px 20px;
          }

          .tv-card-header {
            align-items: center;
            gap: 8px;
            margin-bottom: 8px;
          }
          .tv-company-title {
            padding-top: 0;
            flex: 1;
            min-width: 0;
          }
          .tv-company-ar {
            font-size: 11px;
            line-height: 1.25;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .tv-company-en {
            font-size: 9.5px;
            line-height: 1.2;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .tv-logo-slot {
            margin-right: 0;
            padding-top: 0;
            flex-shrink: 0;
          }

          .tv-details-wrap {
            display: grid;
            grid-template-columns: 1fr 104px;
            gap: 8px;
            align-items: start;
          }

          .tv-card-no {
            padding-left: 0;
            margin: 0 0 8px;
            font-size: 13px;
            line-height: 1.25;
            text-align: center;
            word-break: break-word;
          }
          .tv-card-no strong {
            color: #6b7280;
            font-size: 13px;
          }
          .tv-card-no span {
            color: #9ca3af;
            font-size: 13px;
          }

          .tv-upper-col {
            width: auto;
            padding-left: 0;
          }
          .tv-upper-row,
          .tv-lower-row {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 1px;
            padding: 3px 0;
            font-size: 12.5px;
            line-height: 1.28;
          }
          .tv-label {
            font-size: 12px;
            font-weight: 700;
          }
          .tv-value {
            font-size: 12.5px;
            color: #374151;
          }

          .tv-photo-box {
            width: 104px;
            height: 128px;
            margin-right: 0;
            margin-top: 18px;
          }

          .tv-lower-col {
            margin-top: 2px;
          }

          .tv-watermark {
            font-size: 46px;
            left: 55%;
            top: 50%;
            transform: translate(-50%, -50%) rotate(-42deg);
            color: rgba(110, 214, 118, 0.42);
          }
        }
      `}</style>

      <header className="tv-topbar">
        <div className="tv-topbar-brand">
          <TuvLogo scale={0.78} />
        </div>
        <div className="tv-topbar-main">
          <button
            type="button"
            className="tv-hamburger"
            aria-label="Toggle navigation"
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <button
            type="button"
            className="tv-mobile-toggle"
            aria-label="Toggle sidebar"
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 6H20M4 12H20M4 18H20"
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className="tv-logout-btn"
            aria-label="Logout"
            title="Logout"
            onClick={() => alert("Logged out")}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2.5V11.5"
                stroke="#dc0000"
                strokeWidth="3.2"
                strokeLinecap="butt"
              />
              <path
                d="M6.3 6.2A8.2 8.2 0 1 0 17.7 6.2"
                stroke="#dc0000"
                strokeWidth="3.2"
                strokeLinecap="butt"
              />
            </svg>
          </button>
        </div>
      </header>

      <div className="tv-body">
        <aside className={`tv-sidebar ${sidebarOpen ? "" : "closed"}`}>
          <div className="tv-nav-heading">MAIN NAVIGATION</div>
          <a href="#dashboard" className="tv-nav-item" title="Dashboard">
            <RocketIcon size={16} color="#cfd4d8" />
            <span className="tv-nav-label">Dashboard</span>
          </a>
        </aside>

        <main id="dashboard" className="tv-content">
          <h1 className="tv-page-title">Verify Card/Certificate</h1>

          <section className="tv-card">
            <div className="tv-watermark">Verified</div>

            <div className="tv-card-inner">
              <div className="tv-card-header">
                <div className="tv-company-title">
                  <div className="tv-company-ar">{CARD_DATA.companyAr}</div>
                  <div className="tv-company-en">{CARD_DATA.companyEn}</div>
                </div>
                <div className="tv-logo-slot">
                  <TuvLogo scale={1.12} />
                </div>
              </div>

              <div className="tv-details-wrap">
                <div className="tv-upper-col">
                  <div className="tv-card-no">
                    <strong>CARD NO:</strong>
                    <span>{CARD_DATA.cardNo}</span>
                  </div>

                  <div className="tv-upper-row">
                    <span className="tv-label">NAME:</span>
                    <span className="tv-value">{CARD_DATA.name}</span>
                  </div>
                  <div className="tv-upper-row">
                    <span className="tv-label">IQAMA / ID NO:</span>
                    <span className="tv-value">{CARD_DATA.iqamaId}</span>
                  </div>
                  <div className="tv-upper-row">
                    <span className="tv-label">ISSUE DATE:</span>
                    <span className="tv-value">{CARD_DATA.issueDate}</span>
                  </div>
                  <div className="tv-upper-row">
                    <span className="tv-label">EXPIRY DATE:</span>
                    <span className="tv-value">{CARD_DATA.expiryDate}</span>
                  </div>
                  <div className="tv-upper-row">
                    <span className="tv-label">COMPANY:</span>
                    <span className="tv-value">{CARD_DATA.company}</span>
                  </div>
                </div>

                <div className="tv-photo-box">
                  {!imgError ? (
                    <img
                      src={CARD_DATA.photoUrl}
                      alt={CARD_DATA.name}
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="tv-photo-fallback">
                      public/awais2_2.png
                      <br />
                      missing
                    </div>
                  )}
                </div>
              </div>

              <div className="tv-lower-col">
                <div className="tv-lower-row">
                  <span className="tv-label">MODEL:</span>
                  <span className="tv-value">{CARD_DATA.model}</span>
                </div>
                <div className="tv-lower-row">
                  <span className="tv-label">REF / JOB NO:</span>
                  <span className="tv-value">{CARD_DATA.refJobNo}</span>
                </div>
                <div className="tv-lower-row">
                  <span className="tv-label">ISSUANCE NO:</span>
                  <span className="tv-value">{CARD_DATA.issuanceNo}</span>
                </div>
                <div className="tv-lower-row">
                  <span className="tv-label">CERTIFICATION:</span>
                  <span className="tv-value">{CARD_DATA.certification}</span>
                </div>
                <div className="tv-lower-row">
                  <span className="tv-label">ASSESSOR:</span>
                  <span className="tv-value">{CARD_DATA.assessor}</span>
                </div>
                <div className="tv-lower-row">
                  <span className="tv-label">CR NUMBER:</span>
                  <span className="tv-value">{CARD_DATA.crNumber}</span>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}