"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../context/AppContext";
import { GAMES, seededScores, ScoreRow } from "../data";

export default function HallOfFamePage() {
  const router = useRouter();
  const { user, scores } = useApp();
  const [tab, setTab] = useState(GAMES[0].id);

  const game = useMemo(() => GAMES.find((g) => g.id === tab), [tab]);

  // Combinar puntuaciones simuladas y locales en memoria de la sesión
  const combinedScores = useMemo(() => {
    const localScoresForGame = scores
      .filter((s) => s.game === tab)
      .map((s) => {
        const dateObj = new Date(s.at);
        const day = String(dateObj.getDate()).padStart(2, "0");
        const mon = String(dateObj.getMonth() + 1).padStart(2, "0");
        const dateStr = `${day}/${mon}/${dateObj.getFullYear()}`;
        return {
          name: s.name,
          score: s.score,
          date: dateStr,
        };
      });

    const staticScores = seededScores(tab.length * 23 + 7, 12);

    const merged = [
      ...localScoresForGame,
      ...staticScores.map((s) => ({ name: s.name, score: s.score, date: s.date })),
    ];

    // Ordenar de mayor a menor y asignar rangos
    return merged
      .sort((a, b) => b.score - a.score)
      .map((item, index) => ({
        rank: index + 1,
        name: item.name,
        score: item.score,
        date: item.date,
      }));
  }, [tab, scores]);

  // Calcular la sección "TU MEJOR MARCA"
  const userPerformance = useMemo(() => {
    if (!user) return null;

    // Buscar si el usuario tiene puntuaciones reales guardadas en esta sesión para este juego
    const userLocalScores = scores
      .filter((s) => s.game === tab && s.name === user.name)
      .sort((a, b) => b.score - a.score);

    if (userLocalScores.length > 0) {
      const bestScore = userLocalScores[0].score;
      const dateObj = new Date(userLocalScores[0].at);
      const day = String(dateObj.getDate()).padStart(2, "0");
      const mon = String(dateObj.getMonth() + 1).padStart(2, "0");
      const dateStr = `${day}/${mon}/${dateObj.getFullYear()}`;

      // Buscar su rango en la lista combinada
      const realRank = combinedScores.findIndex(
        (s) => s.name === user.name && s.score === bestScore
      );

      return {
        rank: realRank !== -1 ? realRank + 1 : 99,
        score: bestScore,
        date: dateStr,
      };
    } else {
      // Valor simulado si no hay puntuación real guardada
      const simulatedRank = Math.min(
        combinedScores.length + 1,
        Math.floor(8 + (tab.length % 4))
      );
      const simulatedScore = combinedScores[5] ? combinedScores[5].score - 2400 : 9999;
      return {
        rank: simulatedRank,
        score: Math.max(simulatedScore, 1000),
        date: "11/05/2026",
      };
    }
  }, [user, tab, scores, combinedScores]);

  // Obtener los tres mejores para el podio
  const top1 = combinedScores[0] || { rank: 1, name: "—", score: 0, date: "—" };
  const top2 = combinedScores[1] || { rank: 2, name: "—", score: 0, date: "—" };
  const top3 = combinedScores[2] || { rank: 3, name: "—", score: 0, date: "—" };

  return (
    <div className="av-hall fade-in flex-1">
      <div className="hall-head">
        <h1>SALÓN DE LA FAMA</h1>
        <p className="pixel" style={{ fontSize: 10 }}>
          LOS NOMBRES QUE NUNCA SE BORRAN DE LA PANTALLA
        </p>
      </div>

      <div className="hall-tabs">
        {GAMES.map((g) => (
          <button
            key={g.id}
            className={`chip${tab === g.id ? " active" : ""}`}
            onClick={() => setTab(g.id)}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div className="podium">
        {/* Rango 02 */}
        <div className="podium-slot silver">
          <div className="rank-num">02</div>
          <div className="name">{top2.name}</div>
          <div className="score">{top2.score.toLocaleString("es-ES")}</div>
          <div className="date">{top2.date}</div>
        </div>

        {/* Rango 01 */}
        <div className="podium-slot gold">
          <div
            className="pixel"
            style={{ fontSize: 9, color: "var(--gold)", letterSpacing: "0.18em" }}
          >
            CAMPEÓN
          </div>
          <div className="rank-num" style={{ fontSize: 36, marginTop: 4 }}>
            01
          </div>
          <div className="name">{top1.name}</div>
          <div className="score" style={{ fontSize: 20 }}>
            {top1.score.toLocaleString("es-ES")}
          </div>
          <div className="date">{top1.date}</div>
        </div>

        {/* Rango 03 */}
        <div className="podium-slot bronze">
          <div className="rank-num">03</div>
          <div className="name">{top3.name}</div>
          <div className="score">{top3.score.toLocaleString("es-ES")}</div>
          <div className="date">{top3.date}</div>
        </div>
      </div>

      <div className="hall-table">
        <div className="th">
          <div>RANGO</div>
          <div>JUGADOR</div>
          <div>PUNTUACIÓN</div>
          <div>FECHA</div>
        </div>
        {combinedScores.map((r, i) => (
          <div
            key={`${r.name}-${i}`}
            className={`tr${
              i === 0 ? " top1" : i === 1 ? " top2" : i === 2 ? " top3" : ""
            }`}
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="rk">#{String(r.rank).padStart(2, "0")}</div>
            <div className="pl">{r.name}</div>
            <div className="sc">{r.score.toLocaleString("es-ES")}</div>
            <div className="dt">{r.date}</div>
          </div>
        ))}
        
        {user && userPerformance && game && (
          <>
            <div className="tr you-label">▸ TU MEJOR MARCA EN {game.title}</div>
            <div
              className="tr you"
              style={{ animationDelay: `${combinedScores.length * 50 + 50}ms` }}
            >
              <div className="rk" style={{ color: "var(--yellow)" }}>
                #{String(userPerformance.rank).padStart(2, "0")}
              </div>
              <div className="pl" style={{ color: "var(--yellow)" }}>
                {user.name}
              </div>
              <div className="sc" style={{ color: "var(--yellow)", textShadow: "0 0 6px rgba(245,255,0,0.5)" }}>
                {userPerformance.score.toLocaleString("es-ES")}
              </div>
              <div className="dt" style={{ color: "var(--yellow)" }}>
                {userPerformance.date}
              </div>
            </div>
          </>
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: 32 }}>
        <button className="btn lg" onClick={() => router.push("/")}>
          VOLVER A LA BIBLIOTECA
        </button>
      </div>
    </div>
  );
}
