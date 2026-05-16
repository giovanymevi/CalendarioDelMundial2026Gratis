// App.jsx
import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// --- Flag URLs from flagcdn.com (CDN) ---
// Note: When you extract flags from calendario.jpeg, uncomment the local imports above
// and comment out this CDN section
const COUNTRY_FLAGS = {
  'Argentina': 'ar.svg', 'México': 'mx.svg', 'Arabia Saudita': 'sa.svg',
  'Francia': 'fr.svg', 'Túnez': 'tn.svg', 'Australia': 'au.svg',
  'España': 'es.svg', 'Alemania': 'de.svg', 'Japón': 'jp.svg',
  'Inglaterra': 'gb-eng.svg', 'USA': 'us.svg', 'Irán': 'ir.svg',
  'Brasil': 'br.svg', 'Suiza': 'ch.svg', 'Bélgica': 'be.svg',
  'Croacia': 'hr.svg', 'Marruecos': 'ma.svg', 'Canadá': 'ca.svg',
  'Portugal': 'pt.svg', 'Uruguay': 'uy.svg', 'Corea del Sur': 'kr.svg',
  'Ghana': 'gh.svg', 'Países Bajos': 'nl.svg', 'Senegal': 'sn.svg',
  'Ecuador': 'ec.svg', 'Qatar': 'qa.svg', 'Escocia': 'gb-sct.svg',
  'Panamá': 'pa.svg', 'Colombia': 'co.svg', 'Nueva Zelanda': 'nz.svg',
  'Suecia': 'se.svg', 'Austria': 'at.svg', 'Argelia': 'dz.svg',
  'República Checa': 'cz.svg', 'Egipto': 'eg.svg', 'Irak': 'iq.svg',
  'Sudáfrica': 'za.svg', 'Bosnia y Herzegovina': 'ba.svg', 'Haití': 'ht.svg',
  'Paraguay': 'py.svg', 'Turquía': 'tr.svg', 'Curazao': 'cw.svg',
  'Costa de Marfil': 'ci.svg', 'Cabo Verde': 'cv.svg', 'Noruega': 'no.svg',
  'Jordania': 'jo.svg', 'RD Congo': 'cd.svg', 'Uzbekistán': 'uz.svg'
};

const getFlagUrl = (country, width = 80) => {
  const code = COUNTRY_FLAGS[country]?.replace('.svg', '') || 'un';
  return `https://flagcdn.com/w${width}/${code.toLowerCase()}.png`;
};

// --- Data: 12 Groups with 4 teams each ---
const GROUPS_DATA = {
  A: ['México', 'Sudáfrica', 'Corea del Sur', 'República Checa'],
  B: ['Canadá', 'Bosnia y Herzegovina', 'Qatar', 'Suiza'],
  C: ['Brasil', 'Marruecos', 'Haití', 'Escocia'],
  D: ['USA', 'Paraguay', 'Australia', 'Turquía'],
  E: ['Alemania', 'Curazao', 'Costa de Marfil', 'Ecuador'],
  F: ['Países Bajos', 'Japón', 'Suecia', 'Túnez'],
  G: ['Bélgica', 'Egipto', 'Irán', 'Nueva Zelanda'],
  H: ['España', 'Cabo Verde', 'Arabia Saudita', 'Uruguay'],
  I: ['Francia', 'Senegal', 'Irak', 'Noruega'],
  J: ['Argentina', 'Argelia', 'Austria', 'Jordania'],
  K: ['Portugal', 'RD Congo', 'Uzbekistán', 'Colombia'],
  L: ['Inglaterra', 'Croacia', 'Ghana', 'Panamá']
};

const GROUP_NAMES = Object.keys(GROUPS_DATA);

const GROUP_A_SCHEDULE = [
  { date: 'Jueves 11 de junio', time: '16:00', stadium: 'Estadio Azteca, Ciudad de México' },
  { date: 'Jueves 11 de junio', time: '23:00', stadium: 'Estadio Akron, Guadalajara' },
  { date: 'Martes 16 de junio', time: '19:00', stadium: 'Estadio Azteca, Ciudad de México' },
  { date: 'Martes 16 de junio', time: '22:00', stadium: 'Estadio Akron, Guadalajara' },
  { date: 'Sábado 20 de junio', time: '16:00', stadium: 'Estadio Azteca, Ciudad de México' },
  { date: 'Sábado 20 de junio', time: '19:00', stadium: 'Estadio Akron, Guadalajara' }
];

const GROUP_B_SCHEDULE = [
  { date: 'Viernes 12 de junio', time: '16:00', stadium: 'BMO Field, Toronto' },
  { date: 'Sábado 13 de junio', time: '16:00', stadium: "Levi's Stadium, San Francisco" },
  { date: 'Miércoles 17 de junio', time: '19:00', stadium: 'BMO Field, Toronto' },
  { date: 'Miércoles 17 de junio', time: '22:00', stadium: "Levi's Stadium, San Francisco" },
  { date: 'Domingo 21 de junio', time: '16:00', stadium: 'BMO Field, Toronto' },
  { date: 'Domingo 21 de junio', time: '19:00', stadium: "Levi's Stadium, San Francisco" }
];

const GROUP_C_SCHEDULE = [
  { date: 'Sábado 13 de junio', time: '19:00', stadium: 'MetLife Stadium, New Jersey' },
  { date: 'Sábado 13 de junio', time: '22:00', stadium: 'Gillette Stadium, Boston' },
  { date: 'Miércoles 17 de junio', time: '16:00', stadium: 'MetLife Stadium, New Jersey' },
  { date: 'Jueves 18 de junio', time: '16:00', stadium: 'Gillette Stadium, Boston' },
  { date: 'Lunes 22 de junio', time: '22:00', stadium: 'MetLife Stadium, New Jersey' },
  { date: 'Lunes 22 de junio', time: '22:00', stadium: 'Gillette Stadium, Boston' }
];

const GROUP_D_SCHEDULE = [
  { date: 'Viernes 12 de junio', time: '22:00', stadium: 'SoFi Stadium, Los Ángeles' },
  { date: 'Sábado 13 de junio', time: '01:00', stadium: 'BC Place, Vancouver' },
  { date: 'Miércoles 17 de junio', time: '22:00', stadium: 'SoFi Stadium, Los Ángeles' },
  { date: 'Jueves 18 de junio', time: '01:00', stadium: 'BC Place, Vancouver' },
  { date: 'Lunes 22 de junio', time: '16:00', stadium: 'SoFi Stadium, Los Ángeles' },
  { date: 'Lunes 22 de junio', time: '16:00', stadium: 'BC Place, Vancouver' }
];

const GROUP_E_SCHEDULE = [
  { date: 'Domingo 14 de junio', time: '13:00', stadium: 'Houston Stadium' },
  { date: 'Domingo 14 de junio', time: '17:00', stadium: 'Philadelphia Stadium' },
  { date: 'Jueves 18 de junio', time: '16:00', stadium: 'Houston Stadium' },
  { date: 'Jueves 18 de junio', time: '19:00', stadium: 'Philadelphia Stadium' },
  { date: 'Lunes 22 de junio', time: '13:00', stadium: 'Houston Stadium' },
  { date: 'Lunes 22 de junio', time: '16:00', stadium: 'Philadelphia Stadium' }
];

const GROUP_F_SCHEDULE = [
  { date: 'Domingo 14 de junio', time: '14:00', stadium: 'Dallas Stadium' },
  { date: 'Domingo 14 de junio', time: '20:00', stadium: 'Estadio Monterrey' },
  { date: 'Viernes 19 de junio', time: '19:00', stadium: 'Dallas Stadium' },
  { date: 'Viernes 19 de junio', time: '22:00', stadium: 'Estadio Monterrey' },
  { date: 'Miércoles 24 de junio', time: '16:00', stadium: 'Dallas Stadium' },
  { date: 'Miércoles 24 de junio', time: '19:00', stadium: 'Estadio Monterrey' }
];

const GROUP_G_SCHEDULE = [
  { date: 'Lunes 15 de junio', time: '16:00', stadium: 'Mercedes-Benz Stadium, Atlanta' },
  { date: 'Lunes 15 de junio', time: '22:00', stadium: 'Hard Rock Stadium, Miami' },
  { date: 'Viernes 19 de junio', time: '16:00', stadium: 'Mercedes-Benz Stadium, Atlanta' },
  { date: 'Viernes 19 de junio', time: '19:00', stadium: 'Hard Rock Stadium, Miami' },
  { date: 'Miércoles 24 de junio', time: '22:00', stadium: 'Mercedes-Benz Stadium, Atlanta' },
  { date: 'Miércoles 24 de junio', time: '22:00', stadium: 'Hard Rock Stadium, Miami' }
];

const GROUP_H_SCHEDULE = [
  { date: 'Lunes 15 de junio', time: '19:00', stadium: 'Arrowhead Stadium, Kansas City' },
  { date: 'Martes 16 de junio', time: '13:00', stadium: 'Gillette Stadium, Boston' },
  { date: 'Sábado 20 de junio', time: '22:00', stadium: 'Arrowhead Stadium, Kansas City' },
  { date: 'Domingo 21 de junio', time: '13:00', stadium: 'Gillette Stadium, Boston' },
  { date: 'Jueves 25 de junio', time: '16:00', stadium: 'Arrowhead Stadium, Kansas City' },
  { date: 'Jueves 25 de junio', time: '19:00', stadium: 'Gillette Stadium, Boston' }
];

const GROUP_I_SCHEDULE = [
  { date: 'Martes 16 de junio', time: '16:00', stadium: 'SoFi Stadium, Los Ángeles' },
  { date: 'Martes 16 de junio', time: '22:00', stadium: 'BC Place, Vancouver' },
  { date: 'Sábado 20 de junio', time: '19:00', stadium: 'SoFi Stadium, Los Ángeles' },
  { date: 'Sábado 20 de junio', time: '22:00', stadium: 'BC Place, Vancouver' },
  { date: 'Viernes 26 de junio', time: '16:00', stadium: 'SoFi Stadium, Los Ángeles' },
  { date: 'Viernes 26 de junio', time: '19:00', stadium: 'BC Place, Vancouver' }
];

const GROUP_J_SCHEDULE = [
  { date: 'Martes 16 de junio', time: '22:00', stadium: 'Arrowhead Stadium, Kansas City' },
  { date: 'Miércoles 17 de junio', time: '13:00', stadium: 'AT&T Stadium, Arlington' },
  { date: 'Lunes 22 de junio', time: '22:00', stadium: 'Arrowhead Stadium, Kansas City' },
  { date: 'Martes 23 de junio', time: '13:00', stadium: 'AT&T Stadium, Arlington' },
  { date: 'Sábado 27 de junio', time: '22:00', stadium: 'AT&T Stadium, Arlington' },
  { date: 'Sábado 27 de junio', time: '22:00', stadium: 'Arrowhead Stadium, Kansas City' }
];

const GROUP_K_SCHEDULE = [
  { date: 'Miércoles 17 de junio', time: '16:00', stadium: 'Hard Rock Stadium, Miami' },
  { date: 'Miércoles 17 de junio', time: '19:00', stadium: 'Mercedes-Benz Stadium, Atlanta' },
  { date: 'Domingo 21 de junio', time: '22:00', stadium: 'Hard Rock Stadium, Miami' },
  { date: 'Lunes 22 de junio', time: '13:00', stadium: 'Mercedes-Benz Stadium, Atlanta' },
  { date: 'Sábado 27 de junio', time: '19:30', stadium: 'Hard Rock Stadium, Miami' },
  { date: 'Sábado 27 de junio', time: '19:30', stadium: 'Mercedes-Benz Stadium, Atlanta' }
];

const GROUP_L_SCHEDULE = [
  { date: 'Martes 23 de junio', time: '22:00', stadium: 'SoFi Stadium, Los Ángeles' },
  { date: 'Martes 23 de junio', time: '22:00', stadium: 'BMO Field, Toronto' },
  { date: 'Jueves 18 de junio', time: '19:00', stadium: 'MetLife Stadium, New Jersey' },
  { date: 'Jueves 18 de junio', time: '22:00', stadium: 'Lincoln Financial Field, Philadelphia' },
  { date: 'Sábado 13 de junio', time: '22:00', stadium: 'MetLife Stadium, New Jersey' },
  { date: 'Domingo 14 de junio', time: '13:00', stadium: 'Lincoln Financial Field, Philadelphia' }
];

// Helper: generate 6 matches per group (round-robin)
const generateGroupMatches = () => {
  const matches = [];
  for (const group of GROUP_NAMES) {
    const teams = GROUPS_DATA[group];
    const schedule = [
      [0, 1], [2, 3],
      [0, 2], [1, 3],
      [0, 3], [1, 2]
    ];
    schedule.forEach(([h, a], idx) => {
      const schedules = {
        'A': GROUP_A_SCHEDULE,
        'B': GROUP_B_SCHEDULE,
        'C': GROUP_C_SCHEDULE,
        'D': GROUP_D_SCHEDULE,
        'E': GROUP_E_SCHEDULE,
        'F': GROUP_F_SCHEDULE,
        'G': GROUP_G_SCHEDULE,
        'H': GROUP_H_SCHEDULE,
        'I': GROUP_I_SCHEDULE,
        'J': GROUP_J_SCHEDULE,
        'K': GROUP_K_SCHEDULE,
        'L': GROUP_L_SCHEDULE
      };
      const matchDetails = schedules[group] ? schedules[group][idx] : {};
      matches.push({
        id: `${group}-${idx}`,
        group,
        homeTeam: teams[h],
        awayTeam: teams[a],
        homeScore: null,
        awayScore: null,
        played: false,
        ...matchDetails
      });
    });
  }
  return matches;
};

// Compute group standings from matches
const computeGroupStandings = (groupMatches) => {
  const standings = {};
  GROUP_NAMES.forEach(grp => {
    standings[grp] = {};
    const teams = GROUPS_DATA[grp];
    teams.forEach(team => {
      standings[grp][team] = { wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0 };
    });
  });

  groupMatches.forEach(match => {
    if (match.homeScore !== null && match.awayScore !== null) {
      const { group, homeTeam, awayTeam, homeScore, awayScore } = match;
      const home = standings[group][homeTeam];
      const away = standings[group][awayTeam];
      home.goalsFor += homeScore;
      home.goalsAgainst += awayScore;
      away.goalsFor += awayScore;
      away.goalsAgainst += homeScore;
      if (homeScore > awayScore) {
        home.wins += 1;
        away.losses += 1;
        home.points += 3;
      } else if (homeScore < awayScore) {
        away.wins += 1;
        home.losses += 1;
        away.points += 3;
      } else {
        home.draws += 1;
        away.draws += 1;
        home.points += 1;
        away.points += 1;
      }
    }
  });

  const result = {};
  for (const grp of GROUP_NAMES) {
    const teamsArray = Object.keys(standings[grp]).map(team => {
      const stats = standings[grp][team];
      const goalDiff = stats.goalsFor - stats.goalsAgainst;
      return { team, points: stats.points, goalDiff, goalsFor: stats.goalsFor, stats };
    });
    teamsArray.sort((a, b) => {
      if (a.points !== b.points) return b.points - a.points;
      if (a.goalDiff !== b.goalDiff) return b.goalDiff - a.goalDiff;
      return b.goalsFor - a.goalsFor;
    });
    result[grp] = teamsArray;
  }
  return result;
};

// Check if all group matches have scores
const allGroupMatchesFinished = (matches) => {
  return matches.every(m => m.homeScore !== null && m.awayScore !== null);
};

// Get qualified teams (12 winners + 12 runners-up + 8 best 3rd)
const getQualifiedTeams = (standings) => {
  const winners = {};
  const runnersUp = {};
  const thirdPlaced = [];
  
  for (const grp of GROUP_NAMES) {
    const [first, second, third] = standings[grp];
    winners[grp] = first.team;
    runnersUp[grp] = second.team;
    thirdPlaced.push({ ...third, group: grp });
  }
  
  thirdPlaced.sort((a,b) => {
    if (a.points !== b.points) return b.points - a.points;
    if (a.goalDiff !== b.goalDiff) return b.goalDiff - a.goalDiff;
    return b.goalsFor - a.goalsFor;
  });
  
  const bestThirds = thirdPlaced.slice(0, 8).map(t => t.team);
  return { winners, runnersUp, bestThirds };
};

// Create knockout round of 32 matches (sorted best vs worst)
const createRoundOf32 = (qualified) => {
  const { winners, runnersUp, bestThirds } = qualified;
  const r32Schedule = [
    { date: 'Sábado 28 de junio', time: '16:00', h: winners['A'], a: runnersUp['B'] },
    { date: 'Sábado 28 de junio', time: '19:00', h: winners['C'], a: runnersUp['D'] },
    { date: 'Sábado 28 de junio', time: '22:00', h: winners['E'], a: runnersUp['F'] },
    { date: 'Domingo 29 de junio', time: '13:00', h: winners['G'], a: runnersUp['H'] },
    { date: 'Domingo 29 de junio', time: '16:00', h: winners['B'], a: runnersUp['A'] },
    { date: 'Domingo 29 de junio', time: '22:00', h: winners['D'], a: runnersUp['C'] },
    { date: 'Lunes 30 de junio', time: '16:00', h: winners['F'], a: runnersUp['E'] },
    { date: 'Lunes 30 de junio', time: '22:00', h: winners['H'], a: runnersUp['G'] },
    { date: 'Martes 1 de julio', time: '16:00', h: winners['I'], a: runnersUp['J'] },
    { date: 'Martes 1 de julio', time: '22:00', h: winners['K'], a: runnersUp['L'] },
    { date: 'Miércoles 2 de julio', time: '16:00', h: winners['J'], a: runnersUp['I'] },
    { date: 'Miércoles 2 de julio', time: '22:00', h: winners['L'], a: runnersUp['K'] },
    { date: 'Jueves 3 de julio', time: '16:00', h: bestThirds[0], a: bestThirds[1] },
    { date: 'Jueves 3 de julio', time: '19:00', h: bestThirds[2], a: bestThirds[3] },
    { date: 'Jueves 3 de julio', time: '22:00', h: bestThirds[4], a: bestThirds[5] },
    { date: 'Jueves 3 de julio', time: '01:00', h: bestThirds[6], a: bestThirds[7] }
  ];

  return r32Schedule.map((m, idx) => ({
    id: `r32-${idx}`,
    date: m.date,
    time: m.time,
    homeTeam: m.h,
    awayTeam: m.a,
    homeScore: null,
    awayScore: null,
    played: false
  }));
};

// Compute next round from previous round matches
const computeNextRound = (currentRoundMatches) => {
  const winners = [];
  for (const match of currentRoundMatches) {
    if (match.homeScore !== null && match.awayScore !== null) {
      if (match.homeScore > match.awayScore) winners.push(match.homeTeam);
      else if (match.awayScore > match.homeScore) winners.push(match.awayTeam);
      else winners.push(null);
    }
  }
  if (winners.some(w => w === null)) return null;
  const nextMatches = [];
  for (let i = 0; i < winners.length; i += 2) {
    if (winners[i] && winners[i+1]) {
      nextMatches.push({
        id: `ko-${Date.now()}-${i}`,
        homeTeam: winners[i],
        awayTeam: winners[i+1],
        homeScore: null,
        awayScore: null,
        played: false
      });
    }
  }
  return nextMatches;
};

// Flag Component
const Flag = ({ country, size = 'medium' }) => {
  const sizeClass = size === 'small' ? 'flag-small' : size === 'large' ? 'flag-large' : 'flag-medium';
  const flagWidth = size === 'large' ? 320 : 80;
  const flagSrc = getFlagUrl(country, flagWidth);
  
  if (!flagSrc) {
    return <div className={`flag ${sizeClass} flag-placeholder`}>?</div>;
  }
  
  return (
    <img 
      src={flagSrc} 
      alt={`${country} flag`} 
      className={`flag ${sizeClass}`}
      loading="lazy"
    />
  );
};

// Team with Flag Component
const TeamWithFlag = ({ country, align = 'left' }) => (
  <div className={`team-display align-${align}`}>
    <Flag country={country} size="small" />
    <span className="team-name">{country}</span>
  </div>
);

const App = () => {
  const [groupMatches, setGroupMatches] = useState(() => {
    const saved = localStorage.getItem('wc2026_groupMatches');
    return saved ? JSON.parse(saved) : generateGroupMatches();
  });

  const [standings, setStandings] = useState(() => computeGroupStandings(groupMatches));

  const [knockoutStage, setKnockoutStage] = useState(() => {
    const saved = localStorage.getItem('wc2026_knockoutStage');
    return saved ? JSON.parse(saved) : {
      roundOf32: [],
      roundOf16: [],
      quarterFinals: [],
      semiFinals: [],
      final: null
    };
  });

  const [activeKnockoutRound, setActiveKnockoutRound] = useState(() => {
    const saved = localStorage.getItem('wc2026_activeKnockoutRound');
    return saved ? JSON.parse(saved) : 0;
  });

  const [tournamentWinner, setTournamentWinner] = useState(() => {
    const saved = localStorage.getItem('wc2026_tournamentWinner');
    return saved ? JSON.parse(saved) : null;
  });

  const [groupStageComplete, setGroupStageComplete] = useState(() => {
    const saved = localStorage.getItem('wc2026_groupStageComplete');
    return saved ? JSON.parse(saved) : allGroupMatchesFinished(groupMatches);
  });

  const [activeTab, setActiveTab] = useState(() => {
    const saved = localStorage.getItem('wc2026_activeTab');
    return saved ? JSON.parse(saved) : 'groups';
  });

  const firstRender = useRef(true);

  useEffect(() => {
    const newStandings = computeGroupStandings(groupMatches);
    setStandings(newStandings);
    const completed = allGroupMatchesFinished(groupMatches);
    setGroupStageComplete(completed);
    if (completed) {
      if (!firstRender.current) {
        const qualified = getQualifiedTeams(newStandings);
        const r32 = createRoundOf32(qualified);
        setKnockoutStage({
          roundOf32: r32,
          roundOf16: [],
          quarterFinals: [],
          semiFinals: [],
          final: null
        });
        setActiveKnockoutRound(0);
        setTournamentWinner(null);
      }
    }
    firstRender.current = false;
  }, [groupMatches]);

  useEffect(() => {
    localStorage.setItem('wc2026_groupMatches', JSON.stringify(groupMatches));
    localStorage.setItem('wc2026_knockoutStage', JSON.stringify(knockoutStage));
    localStorage.setItem('wc2026_activeKnockoutRound', JSON.stringify(activeKnockoutRound));
    localStorage.setItem('wc2026_tournamentWinner', JSON.stringify(tournamentWinner));
    localStorage.setItem('wc2026_groupStageComplete', JSON.stringify(groupStageComplete));
    localStorage.setItem('wc2026_activeTab', JSON.stringify(activeTab));
  }, [groupMatches, knockoutStage, activeKnockoutRound, tournamentWinner, groupStageComplete, activeTab]);

  useEffect(() => {
    if (!groupStageComplete) return;
    const { roundOf32, roundOf16, quarterFinals, semiFinals, final } = knockoutStage;
    if (activeKnockoutRound === 0 && roundOf32.length && roundOf32.every(m => m.homeScore !== null && m.awayScore !== null)) {
      const next = computeNextRound(roundOf32);
      if (next) {
        setKnockoutStage(prev => ({ ...prev, roundOf16: next }));
        setActiveKnockoutRound(1);
      }
    }
    else if (activeKnockoutRound === 1 && roundOf16.length && roundOf16.every(m => m.homeScore !== null && m.awayScore !== null)) {
      const next = computeNextRound(roundOf16);
      if (next) {
        setKnockoutStage(prev => ({ ...prev, quarterFinals: next }));
        setActiveKnockoutRound(2);
      }
    }
    else if (activeKnockoutRound === 2 && quarterFinals.length && quarterFinals.every(m => m.homeScore !== null && m.awayScore !== null)) {
      const next = computeNextRound(quarterFinals);
      if (next) {
        setKnockoutStage(prev => ({ ...prev, semiFinals: next }));
        setActiveKnockoutRound(3);
      }
    }
    else if (activeKnockoutRound === 3 && semiFinals.length && semiFinals.every(m => m.homeScore !== null && m.awayScore !== null)) {
      const next = computeNextRound(semiFinals);
      if (next && next.length === 1) {
        setKnockoutStage(prev => ({ ...prev, final: next[0] }));
        setActiveKnockoutRound(4);
      }
    }
    else if (activeKnockoutRound === 4 && final && final.homeScore !== null && final.awayScore !== null) {
      let winner = null;
      if (final.homeScore > final.awayScore) winner = final.homeTeam;
      else if (final.awayScore > final.homeScore) winner = final.awayTeam;
      if (winner) setTournamentWinner(winner);
    }
  }, [knockoutStage, activeKnockoutRound, groupStageComplete]);

  const handleGroupScoreChange = (matchId, field, value) => {
    const newMatches = groupMatches.map(m => {
      if (m.id === matchId) {
        const num = value === '' ? null : parseInt(value, 10);
        const updated = { ...m, [field]: num };
        updated.played = (updated.homeScore !== null && updated.awayScore !== null);
        return updated;
      }
      return m;
    });
    setGroupMatches(newMatches);
  };

  const handleKnockoutScoreChange = (roundKey, matchId, field, value) => {
    const num = value === '' ? null : parseInt(value, 10);
    if (num !== null && num < 0) return;
    setKnockoutStage(prev => {
      const roundMatches = [...prev[roundKey]];
      const matchIndex = roundMatches.findIndex(m => m.id === matchId);
      if (matchIndex === -1) return prev;
      const updatedMatch = { ...roundMatches[matchIndex], [field]: num, played: (field === 'homeScore' ? (num !== null && roundMatches[matchIndex].awayScore !== null) : (roundMatches[matchIndex].homeScore !== null && num !== null)) };
      roundMatches[matchIndex] = updatedMatch;
      return { ...prev, [roundKey]: roundMatches };
    });
  };

  const resetTournament = () => {
    localStorage.removeItem('wc2026_groupMatches');
    localStorage.removeItem('wc2026_knockoutStage');
    localStorage.removeItem('wc2026_activeKnockoutRound');
    localStorage.removeItem('wc2026_tournamentWinner');
    localStorage.removeItem('wc2026_groupStageComplete');
    localStorage.removeItem('wc2026_activeTab');

    setGroupMatches(generateGroupMatches());
    setKnockoutStage({ roundOf32: [], roundOf16: [], quarterFinals: [], semiFinals: [], final: null });
    setActiveKnockoutRound(0);
    setTournamentWinner(null);
    setGroupStageComplete(false);
    setActiveTab('groups');
  };

  const currentKnockoutMatches = () => {
    if (activeKnockoutRound === 0) return knockoutStage.roundOf32;
    if (activeKnockoutRound === 1) return knockoutStage.roundOf16;
    if (activeKnockoutRound === 2) return knockoutStage.quarterFinals;
    if (activeKnockoutRound === 3) return knockoutStage.semiFinals;
    if (activeKnockoutRound === 4 && knockoutStage.final) return [knockoutStage.final];
    return [];
  };

  const roundName = () => {
    if (activeKnockoutRound === 0) return 'Dieciseisavos (Ronda de 32)';
    if (activeKnockoutRound === 1) return 'Octavos de Final';
    if (activeKnockoutRound === 2) return 'Cuartos de Final';
    if (activeKnockoutRound === 3) return 'Semifinales';
    if (activeKnockoutRound === 4) return 'Final';
    return '';
  };

  const completedMatchesCount = groupMatches.filter(m => m.played).length;
  const totalGroupMatches = groupMatches.length;

  return (
    <div className="app-container">
      {/* Animated background */}
      <div className="bg-animation"></div>
      
      <div className="main-content">
        {/* Header */}
        <header className="app-header">
          <div className="header-content">
            <div className="logo-section">
              <div className="trophy-icon">🏆</div>
              <h1 className="main-title">Mundial 2026</h1>
              <p className="subtitle">72 Partidos - 48 Selecciones</p>
            </div>
            <button onClick={resetTournament} className="btn-reset">
              <span className="btn-icon">🔄</span>
              Reiniciar Torneo
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="progress-container">
            <div className="progress-info">
              <span>Progreso: {completedMatchesCount}/{totalGroupMatches} partidos</span>
              <span>{Math.round((completedMatchesCount/totalGroupMatches)*100)}%</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${(completedMatchesCount/totalGroupMatches)*100}%` }}
              ></div>
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav className="tab-navigation">
          <button 
            className={`tab-btn ${activeTab === 'groups' ? 'active' : ''}`}
            onClick={() => setActiveTab('groups')}
          >
            <span className="tab-icon">📋</span>
            Fase de Grupos
          </button>
          <button 
            className={`tab-btn ${activeTab === 'knockout' ? 'active' : ''}`}
            onClick={() => setActiveTab('knockout')}
            disabled={!groupStageComplete}
          >
            <span className="tab-icon">🏅</span>
            Eliminatorias
            {groupStageComplete && <span className="tab-badge">!</span>}
          </button>
        </nav>

        {/* Group Stage */}
        {activeTab === 'groups' && (
          <div className="section groups-section">
            <div className="section-header">
              <h2 className="section-title">
                <span className="title-icon">🌍</span>
                Fase de Grupos
                {groupStageComplete && <span className="complete-badge">✅ Completada</span>}
              </h2>
            </div>
            
            <div className="groups-grid">
              {GROUP_NAMES.map(group => (
                <div key={group} className="group-card">
                  <div className="group-header">
                    <h3 className="group-name">Grupo {group}</h3>
                  </div>
                  
                  {/* Standings Table */}
                  <div className="standings-table-wrapper">
                    <table className="standings-table">
                      <thead>
                        <tr>
                          <th>Equipo</th>
                          <th title="Partidos Jugados">PJ</th>
                          <th title="Ganados">G</th>
                          <th title="Empatados">E</th>
                          <th title="Perdidos">P</th>
                          <th title="Goles a Favor">GF</th>
                          <th title="Goles en Contra">GC</th>
                          <th title="Diferencia de Goles">DG</th>
                          <th title="Puntos">Pts</th>
                        </tr>
                      </thead>
                      <tbody>
                        {standings[group]?.map((teamStat, idx) => {
                          const s = teamStat.stats;
                          const played = s.wins + s.draws + s.losses;
                          const qualificationClass = idx < 2 ? 'qualified' : idx === 2 ? 'possible' : '';
                          return (
                            <tr key={teamStat.team} className={qualificationClass}>
                              <td className="team-cell">
                                <Flag country={teamStat.team} size="small" />
                                <span>{teamStat.team}</span>
                              </td>
                              <td>{played}</td>
                              <td>{s.wins}</td>
                              <td>{s.draws}</td>
                              <td>{s.losses}</td>
                              <td>{s.goalsFor}</td>
                              <td>{s.goalsAgainst}</td>
                              <td className={teamStat.goalDiff > 0 ? 'positive' : teamStat.goalDiff < 0 ? 'negative' : ''}>
                                {teamStat.goalDiff > 0 ? `+${teamStat.goalDiff}` : teamStat.goalDiff}
                              </td>
                              <td className="points-cell">{teamStat.points}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Matches */}
                  <div className="matches-list">
                    {groupMatches.filter(m => m.group === group).map(m => (
                      <div key={m.id} className="match-container">
                        {m.date && (
                          <div className="match-meta">
                            <span className="match-datetime">{m.date} | {m.time}</span>
                            <span className="match-venue">{m.stadium}</span>
                          </div>
                        )}
                        <div className="match-row">
                          <TeamWithFlag country={m.homeTeam} align="left" />
                          <div className="score-inputs">
                            <input 
                              type="number" 
                              className="score-input"
                              value={m.homeScore ?? ''} 
                              onChange={(e) => handleGroupScoreChange(m.id, 'homeScore', e.target.value)} 
                              placeholder="-" 
                              min="0"
                            />
                            <span className="score-separator">-</span>
                            <input 
                              type="number" 
                              className="score-input"
                              value={m.awayScore ?? ''} 
                              onChange={(e) => handleGroupScoreChange(m.id, 'awayScore', e.target.value)} 
                              placeholder="-" 
                              min="0"
                            />
                          </div>
                          <TeamWithFlag country={m.awayTeam} align="right" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Knockout Stage */}
        {activeTab === 'knockout' && groupStageComplete && (
          <div className="section knockout-section">
            <div className="section-header">
              <h2 className="section-title">
                <span className="title-icon">⚡</span>
                {tournamentWinner ? '¡Torneo Finalizado!' : `Eliminatorias - ${roundName()}`}
              </h2>
            </div>

            {tournamentWinner ? (
              <div className="champion-display">
                <div className="champion-card">
                  <div className="champion-trophy">🏆</div>
                  <Flag country={tournamentWinner} size="large" />
                  <h2 className="champion-name">{tournamentWinner}</h2>
                  <p className="champion-label">CAMPEÓN DEL MUNDIAL 2026</p>
                  <div className="confetti"></div>
                </div>
              </div>
            ) : (
              <>
                <div className="knockout-info">
                  <p>Completa todos los partidos para avanzar a la siguiente ronda</p>
                </div>
                
                <div className="knockout-matches-grid">
                  {currentKnockoutMatches().map(match => (
                    <div key={match.id} className="knockout-match-card">
                      {match.date && (
                        <div className="match-meta">
                          <span className="match-datetime">{match.date} | {match.time}</span>
                          <span className="match-venue">Eliminatoria Directa</span>
                        </div>
                      )}
                      <div className="knockout-team">
                        <TeamWithFlag country={match.homeTeam} align="left" />
                      </div>
                      <div className="knockout-score">
                        <input 
                          type="number" 
                          className="knockout-score-input"
                          value={match.homeScore ?? ''} 
                          onChange={(e) => handleKnockoutScoreChange(
                            activeKnockoutRound === 0 ? 'roundOf32' : 
                            activeKnockoutRound === 1 ? 'roundOf16' : 
                            activeKnockoutRound === 2 ? 'quarterFinals' : 
                            activeKnockoutRound === 3 ? 'semiFinals' : 'final', 
                            match.id, 'homeScore', e.target.value
                          )} 
                          placeholder="0" 
                          min="0"
                        />
                        <span className="knockout-separator">:</span>
                        <input 
                          type="number" 
                          className="knockout-score-input"
                          value={match.awayScore ?? ''} 
                          onChange={(e) => handleKnockoutScoreChange(
                            activeKnockoutRound === 0 ? 'roundOf32' : 
                            activeKnockoutRound === 1 ? 'roundOf16' : 
                            activeKnockoutRound === 2 ? 'quarterFinals' : 
                            activeKnockoutRound === 3 ? 'semiFinals' : 'final', 
                            match.id, 'awayScore', e.target.value
                          )} 
                          placeholder="0" 
                          min="0"
                        />
                      </div>
                      <div className="knockout-team">
                        <TeamWithFlag country={match.awayTeam} align="right" />
                      </div>
                      {match.homeScore !== null && match.awayScore !== null && match.homeScore === match.awayScore && (
                        <div className="draw-warning">⚠️ Empate - Define un ganador</div>
                      )}
                    </div>
                  ))}
                </div>
                
                {currentKnockoutMatches().length === 0 && !tournamentWinner && activeKnockoutRound < 4 && (
                  <div className="waiting-message">
                    <div className="waiting-icon">⏳</div>
                    <p>Esperando resultados de la ronda anterior...</p>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Message when group stage not complete */}
        {activeTab === 'knockout' && !groupStageComplete && (
          <div className="section">
            <div className="info-card">
              <div className="info-icon">🔒</div>
              <h3>Eliminatorias Bloqueadas</h3>
              <p>Completa todos los {totalGroupMatches} partidos de la fase de grupos para desbloquear las eliminatorias.</p>
              <div className="info-progress">
                <div className="info-progress-bar">
                  <div 
                    className="info-progress-fill" 
                    style={{ width: `${(completedMatchesCount/totalGroupMatches)*100}%` }}
                  ></div>
                </div>
                <span>{completedMatchesCount}/{totalGroupMatches}</span>
              </div>
              <button onClick={() => setActiveTab('groups')} className="btn-primary">
                Ir a Fase de Grupos
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="app-footer">
          <p>Mundial 2026 Simulator • Hecho con ⚡ para los fans del fútbol</p>
        </footer>
      </div>
    </div>
  );
};

export default App;