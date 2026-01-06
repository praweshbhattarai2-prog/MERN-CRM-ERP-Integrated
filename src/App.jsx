import { useState } from "react";
import voidLogo from "./assets/void-logo.svg";
import getStarted from "./assets/getStarted.png";
import "./App.css";

function NavBar() {
  return (
    <>
      {/* NAVBAR OUTER */}
      <div className="navout">
        {/*Nav inner*/}
        <div className="navin">
          {/* navigation bar */}
          <div className="navbar">
            <img src={voidLogo} alt="void logo" className="logo" />
            <span className="brand">CRM-ERP-System</span>
          </div>
          <div className="nav-items">
            <span className="item">Home</span>
            <span className="item">About Us</span>
            <span className="item">Features</span>
            <span>
              <button className="button">Login</button>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

function Hero() {
  return (
    <>
      {/*   get started content   */}
      <div className="content">
        {/* LEFT SIDE  */}
        <div className="content-left">
          <h1>All in one CRM and ERP integrated system.</h1>
          <p>
            Manage customers, inventory, finance,and teams from a single
            powerful dashboard.
          </p>
          <div className="content-left-btn-edit">
            <Button variant="slateBlueBtn">Get Started</Button>
            <Button variant="whiteBtn">Learn More</Button>
          </div>
        </div>
        {/*  RIGHT SIDE */}
        <div style={{ overflow: "hidden" }}>
          <img
            src={getStarted}
            alt="getStartedimg"
            className="content-right-img"
          />
        </div>
      </div>
    </>
  );
}

function Button({ variant, children }) {
  const cssMap = {
    whiteBtn: "white-content-button",
    slateBlueBtn: "content-button",
    messageBtn: "message-btn",
  };

  return <button className={cssMap[variant]}>{children}</button>;
}

function SubButton() {
  return (
    <>
      {/* FOOTER or BUTTON PART */}
      <div className="plan-card-footer">
        <button className="subscribe-btn">Subscribe</button>
      </div>
    </>
  );
}

function PlanCard({ title, description, price, features }) {
  return (
    <>
      <div className="plan-card">
        <div className="plan-card-header">{title}</div>
        <div style={{ flexGrow: 1 }}>
          <p className="plan-card-plandesc">{description}</p>
          <p className="plan-card-price">{price}</p>
          <ul className="plan-card-features">
            {features.map((feature, index) => (
              <li key={index}>
                <span className="tick">✔</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <SubButton />
      </div>
    </>
  );
}

function Subscription() {
  const plans = [
    {
      title: "Basic Level Plan",
      description: "Suitable for all types of Small scale businesses.",
      price: "$0 / month",
      features: ["15 users", "Basic CRM features", "Basic reports"],
    },
    {
      title: "Premium Level Plan",
      description: "Suitable for all types of Medium scale businesses.",
      price: "$0 / month",
      features: [
        "50 users",
        "All CRM and ERP features",
        "Comprehensive reports",
      ],
    },
    {
      title: "Enterprise Level Plan",
      description: "Suitable for all types of Large scale enterprises.",
      price: "$0 / month",
      features: [
        "Unlimited users",
        "All ERP and CRM features",
        "Comprehensive Reports",
        "Role based access",
      ],
    },
  ];
  return (
    <>
      {/* SUBSCRIPTION PART */}
      <div className="subcard-shadow">
        <div
          style={{
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontWeight: 600,
              fontSize: 24,
              fontFamily: "arial,sans-serif",
              padding: "30px 0px",
            }}
          >
            Available Subscriptions
          </h1>
        </div>
        {/*  Plan card positioning */}
        <div className="plan-card-position">
          {plans.map((plan, index) => {
            return <PlanCard key={index} {...plan} />;
          })}
        </div>
      </div>
    </>
  );
}

function OptimizeSection() {
  return (
    <>
      {/* Optimize options */}
      <div className="optimize-box">
        <h1>Would you like to optimize your business?</h1>
        <p>
          Manage all CRM and ERP activities using our powerful tools and system
          that we have made available for you.
        </p>
        <div className="optimize-box-btn">
          <Button variant="slateBlueBtn">Get Started</Button>
          <Button variant="whiteBtn"> Login </Button>
        </div>
      </div>
    </>
  );
}

function Footer() {
  return (
    <>
      <div className="footer">
        <div className="footer-content">
          <span className="brand-footer">CRM-ERP-System</span>
          <span className="address">Biratnagar</span>
          <span className="address">Email: crmerpsystem@gmail.com</span>
          <span className="address">Contact no: +9779842000000</span>
          <span className="address">Or</span>
          <span className="address"><Button variant="messageBtn" >MessageUs</Button></span>
        </div>
        <div></div>
      </div>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <NavBar />
      <Hero />
      <Subscription />
      <OptimizeSection />
      <Footer />
    </div>
  );
}

export default App;
