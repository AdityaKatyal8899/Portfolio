"use client";

import React from "react";
import GameShelf from "../components/GameShelf";

export default function TouchingGrassPage() {
  return (
    <div className="page-container">
      <section className="about reveal show" id="touching-grass">
        <div className="about-inner" style={{ textAlign: "left" }}>
          <h2 className="section-title" style={{ textAlign: "center", marginBottom: "40px" }}>
            While Touching Grass
          </h2>

          <div style={{ maxWidth: "860px", margin: "0 auto" }}>
            <GameShelf hideTitle />
          </div>
        </div>
      </section>
    </div>
  );
}
