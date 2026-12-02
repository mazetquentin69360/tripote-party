/* Mode Aventure : petits dessins animés par décor (36 dessins, 3 par famille). S'ajoute à la carte sans rien retirer.
   Chaque dessin défile (traverse, vole, saute, flotte) dans la carte du chapitre ; TPDeco.preview() les montre tous. */
(function () {
  const S = (b) => '<svg viewBox="0 0 64 48" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  /* motion : cross (traverse), fly (vole en vague), hop (saute), bob (flotte), spin (tourne), rise (monte) */
  const D = {
    mer: [
      ['Voilier', 'cross', S('<path d="M8 34h48l-8 9H16z" fill="#7c4a1e"/><path d="M32 8v26" stroke="#3b2410" stroke-width="2"/><path d="M33 9c14 6 16 16 16 22H33z" fill="#fff7e0"/><path d="M31 14c-9 4-11 11-11 17h11z" fill="#fde68a"/><path d="M0 44q8-5 16 0t16 0 16 0 16 0" stroke="#7dd3fc" stroke-width="3" fill="none"/>')],
      ['Poisson sauteur', 'hop', S('<path d="M10 28c10-14 28-14 38 0-10 14-28 14-38 0z" fill="#38bdf8"/><path d="M48 28l12-10v20z" fill="#0ea5e9"/><circle cx="20" cy="25" r="2.5" fill="#fff"/><circle cx="20" cy="25" r="1" fill="#0c4a6e"/><path d="M26 22q4 6 0 12" stroke="#bae6fd" fill="none"/><circle class="bub" cx="6" cy="30" r="2" fill="#e0f2fe"/><circle class="bub b2" cx="2" cy="24" r="1.5" fill="#e0f2fe"/>')],
      ['Mouette', 'fly', S('<path d="M4 26q14-18 28 0 14-18 28 0" stroke="#f8fafc" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="32" cy="27" r="4" fill="#f8fafc"/><path d="M35 27l7 2-7 2z" fill="#fbbf24"/>')],
      ['Baleine', 'bob', S('<path d="M4 34c2-14 22-18 40-10 8 2 14 6 18 0-1 8-4 12-10 12-6 6-34 8-48-2z" fill="#3b82f6"/><path d="M10 34c10 6 30 6 44-2" stroke="#bfdbfe" stroke-width="3" fill="none"/><circle cx="14" cy="30" r="1.6" fill="#0f172a"/><g class="jet"><path d="M26 24v-12M26 14q-6-6-10-2M26 14q6-6 10-2" stroke="#bae6fd" stroke-width="3" fill="none" stroke-linecap="round"/></g>')],
    ],
    foret: [
      ['Papillon', 'fly', S('<path d="M32 24c-14-16-26-6-18 6 4 6 14 2 18-6zm0 0c14-16 26-6 18 6-4 6-14 2-18-6z" fill="#f472b6"/><path d="M32 22v14" stroke="#3b2410" stroke-width="2"/><circle cx="22" cy="24" r="3" fill="#fde68a"/><circle cx="42" cy="24" r="3" fill="#fde68a"/>')],
      ['Renard', 'cross', S('<path d="M10 34c6-14 20-16 30-8l12-6-4 12c4 4 4 8 0 10H16z" fill="#f97316"/><path d="M52 20l6-6-1 10z" fill="#f97316"/><path d="M44 34h8l-4 8z" fill="#fff7ed"/><circle cx="46" cy="26" r="1.6" fill="#1c1917"/><path d="M6 36c-6 0-6-8 2-8" fill="#f97316"/><path d="M4 34h6" stroke="#fff7ed" stroke-width="3"/>')],
      ['Champignon', 'bob', S('<path d="M10 28c0-14 44-14 44 0z" fill="#ef4444"/><circle cx="22" cy="22" r="3" fill="#fff"/><circle cx="36" cy="18" r="3.5" fill="#fff"/><circle cx="46" cy="25" r="2.5" fill="#fff"/><path d="M26 28h12v14q-6 4-12 0z" fill="#fde7c3"/>')],
      ['Luciole', 'fly', S('<ellipse cx="32" cy="28" rx="8" ry="5" fill="#3f3f46"/><circle cx="22" cy="28" r="4" fill="#27272a"/><circle class="pu" cx="40" cy="28" r="11" fill="#fde04755"/><circle cx="40" cy="28" r="5" fill="#fde047"/><path class="fl" d="M28 24q-2-12 10-12-2 8-6 12z" fill="#e5e7eb" opacity=".8"/>')],
    ],
    grotte: [
      ['Chauve-souris', 'fly', S('<path d="M32 22c-6-10-14-10-28-6 6 2 8 6 8 10 4-4 8-4 10 0 2-4 6-4 10 0z" fill="#4c1d95"/><path d="M32 22c6-10 14-10 28-6-6 2-8 6-8 10-4-4-8-4-10 0z" fill="#5b21b6"/><circle cx="32" cy="24" r="6" fill="#3b0764"/><circle cx="30" cy="23" r="1.3" fill="#fde047"/><circle cx="34" cy="23" r="1.3" fill="#fde047"/>')],
      ['Cristal', 'bob', S('<path d="M32 4l10 16-4 24H26l-4-24z" fill="#67e8f9"/><path d="M32 4l-4 40" stroke="#a5f3fc" stroke-width="2"/><path d="M14 44l6-16 6 16zm24 0l6-12 6 12z" fill="#22d3ee" opacity=".7"/><path class="tw" d="M50 8l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#fff"/>')],
      ['Araignée', 'rise', S('<path d="M32 0v18" stroke="#e5e7eb" stroke-width="1.5"/><ellipse cx="32" cy="26" rx="8" ry="7" fill="#1f2937"/><circle cx="32" cy="19" r="4" fill="#111827"/><path d="M24 24l-12-8m12 12l-14 2m16 4l-10 10m26-18l12-8m-12 12l14 2m-16 4l10 10" stroke="#1f2937" stroke-width="2" fill="none"/><circle cx="30" cy="18" r="1" fill="#f87171"/><circle cx="34" cy="18" r="1" fill="#f87171"/>')],
      ['Torche', 'bob', S('<path d="M30 24h4l2 22h-8z" fill="#7c4a1e"/><path d="M26 24h12l-2 4H28z" fill="#57534e"/><path class="fk" d="M32 4c10 8 10 16 0 20-10-4-10-12 0-20z" fill="#f97316"/><path class="fk" d="M32 12c5 4 5 8 0 11-5-3-5-7 0-11z" fill="#fde047"/>')],
    ],
    neige: [
      ['Bonhomme de neige', 'bob', S('<circle cx="32" cy="36" r="10" fill="#f8fafc"/><circle cx="32" cy="22" r="7.5" fill="#fff"/><path d="M24 17h16l-2-9H26z" fill="#1e293b"/><path d="M22 17h20" stroke="#1e293b" stroke-width="3"/><circle cx="29.5" cy="21" r="1" fill="#0f172a"/><circle cx="34.5" cy="21" r="1" fill="#0f172a"/><path d="M32 23l7 2-7 1z" fill="#f97316"/><path d="M23 30l-9-6m27 6l10-8" stroke="#7c4a1e" stroke-width="2"/>')],
      ['Pingouin glisseur', 'cross', S('<ellipse cx="30" cy="26" rx="12" ry="15" fill="#1e293b" transform="rotate(-70 30 26)"/><ellipse cx="34" cy="26" rx="8" ry="11" fill="#f8fafc" transform="rotate(-70 34 26)"/><path d="M44 22l8 2-8 3z" fill="#f59e0b"/><circle cx="41" cy="20" r="1.4" fill="#fff"/><path d="M2 40h60" stroke="#bae6fd" stroke-width="3"/>')],
      ['Flocon géant', 'spin', S('<g stroke="#e0f2fe" stroke-width="3" stroke-linecap="round"><path d="M32 6v36M14 15l36 18M50 15L14 33"/></g><g fill="#bae6fd"><circle cx="32" cy="6" r="2.5"/><circle cx="32" cy="42" r="2.5"/><circle cx="14" cy="15" r="2.5"/><circle cx="50" cy="33" r="2.5"/><circle cx="50" cy="15" r="2.5"/><circle cx="14" cy="33" r="2.5"/></g>')],
      ['Lapin des neiges', 'hop', S('<ellipse cx="30" cy="34" rx="14" ry="9" fill="#f8fafc"/><circle cx="44" cy="28" r="8" fill="#fff"/><path class="ear" d="M40 22q-2-16 4-14 4 6 0 14zm8 0q2-14 8-10 0 8-6 12z" fill="#f1f5f9"/><circle cx="47" cy="27" r="1.4" fill="#1e293b"/><circle cx="16" cy="34" r="4" fill="#fff"/>')],
    ],
    desert: [
      ['Chameau', 'cross', S('<path d="M12 22c4-6 8-6 10 2 4-12 12-12 14-2 4-2 10 2 12 8l6-6-2 6-4 6v10h-4V32H24v12h-4V32c-6 0-10-4-8-10z" fill="#d6a45a"/><path d="M48 24l8-6-2 8z" fill="#d6a45a"/><circle cx="50" cy="22" r="1.4" fill="#3b2410"/>')],
      ['Scorpion', 'cross', S('<ellipse cx="28" cy="32" rx="12" ry="7" fill="#b45309"/><path d="M38 30q16 0 14-16 6 4 4 10" stroke="#b45309" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 12l5 2-3 5z" fill="#7c2d12"/><path d="M14 28l-10-6m12 12l-12 2m26 4l-4 8m10-8l4 8" stroke="#92400e" stroke-width="3" fill="none"/>')],
      ['Vautour', 'fly', S('<path d="M2 24q12-14 30 0 18-14 30 0-14-2-30 8-16-10-30-8z" fill="#44403c"/><circle cx="32" cy="26" r="5" fill="#292524"/><path d="M34 27l7 3-7 1z" fill="#f59e0b"/>')],
      ['Cactus fleuri', 'bob', S('<path d="M26 46V14q0-8 6-8t6 8v32z" fill="#16a34a"/><path d="M26 30h-8q-4 0-4-6v-6m24 14h8q4 0 4-6v-8" stroke="#16a34a" stroke-width="6" fill="none" stroke-linecap="round"/><circle class="tw" cx="32" cy="6" r="4" fill="#f472b6"/><path d="M32 14v28" stroke="#15803d" stroke-width="1.5"/>')],
    ],
    taverne: [
      ['Chope', 'bob', S('<path d="M14 18h26v24H14z" fill="#f59e0b"/><path d="M40 22h8q6 0 6 8t-6 8h-8" stroke="#d97706" stroke-width="4" fill="none"/><path d="M12 18q4-10 10-6 4-6 10-2 6-2 8 8z" fill="#fff7ed"/><path d="M20 24v14m8-14v14m8-14v14" stroke="#fde68a" stroke-width="2"/>')],
      ['Chat', 'cross', S('<path d="M10 40c0-14 8-16 18-16s16 2 18 8c4-2 8 0 8 6z" fill="#78716c"/><circle cx="46" cy="24" r="8" fill="#78716c"/><path d="M40 18l2-8 5 6zm10 0l4-6 1 8z" fill="#78716c"/><circle cx="43" cy="24" r="1.5" fill="#fde047"/><circle cx="49" cy="24" r="1.5" fill="#fde047"/><path d="M10 38q-8-2-6-14" stroke="#78716c" stroke-width="4" fill="none"/>')],
      ['Note de musique', 'rise', S('<path d="M26 36V10l22-5v26" stroke="#fde68a" stroke-width="3" fill="none"/><ellipse cx="20" cy="38" rx="7" ry="5" fill="#fde68a"/><ellipse cx="42" cy="33" rx="7" ry="5" fill="#fde68a"/>')],
      ['Dés', 'spin', S('<rect x="10" y="12" width="26" height="26" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><circle cx="18" cy="20" r="2.4" fill="#0f172a"/><circle cx="28" cy="30" r="2.4" fill="#0f172a"/><circle cx="23" cy="25" r="2.4" fill="#0f172a"/><rect x="34" y="24" width="22" height="22" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/><circle cx="41" cy="31" r="2" fill="#fff"/><circle cx="49" cy="39" r="2" fill="#fff"/>')],
    ],
    chateau: [
      ['Chevalier', 'cross', S('<path d="M8 34c2-10 16-12 26-8l8-8 6 4-4 10c2 4 2 8 0 12H12z" fill="#e2e8f0"/><circle cx="46" cy="14" r="6" fill="#94a3b8"/><path d="M46 8v-6" stroke="#ef4444" stroke-width="3"/><path d="M12 38v8m10-8v8m14-8v8m8-8v8" stroke="#cbd5e1" stroke-width="3"/><path d="M52 18l10-8" stroke="#94a3b8" stroke-width="2"/>')],
      ['Dragon', 'fly', S('<path d="M14 30c10-6 22-6 30 0l12-8-4 14c-8 6-26 6-38 0z" fill="#22c55e"/><path d="M26 26l8-14 6 16z" fill="#16a34a"/><circle cx="52" cy="24" r="1.6" fill="#fde047"/><path class="fk" d="M56 26q10 0 8 8-4-4-8-2z" fill="#f97316"/><path class="fk" d="M57 27q5 0 5 4-3-2-5-1z" fill="#fde047"/><path d="M14 30q-10 0-12 10" stroke="#22c55e" stroke-width="4" fill="none"/>')],
      ['Bannière', 'bob', S('<path d="M12 4v42" stroke="#7c4a1e" stroke-width="3"/><path d="M14 6h36l-8 10 8 10H14z" fill="#dc2626"/><path d="M24 12l4 8-8-3 9-2z" fill="#fde68a"/>')],
      ['Couronne', 'bob', S('<path d="M8 38l4-22 12 12 8-16 8 16 12-12 4 22z" fill="#fbbf24" stroke="#b45309" stroke-width="2"/><rect x="8" y="38" width="48" height="6" rx="2" fill="#f59e0b"/><circle cx="20" cy="41" r="2" fill="#ef4444"/><circle cx="32" cy="41" r="2" fill="#38bdf8"/><circle cx="44" cy="41" r="2" fill="#22c55e"/><path class="tw" d="M50 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>')],
    ],
    nuit: [
      ['Hibou', 'bob', S('<ellipse cx="32" cy="28" rx="14" ry="16" fill="#78716c"/><circle cx="25" cy="22" r="6" fill="#fde68a"/><circle cx="39" cy="22" r="6" fill="#fde68a"/><circle class="bl" cx="25" cy="22" r="2.5" fill="#1c1917"/><circle class="bl" cx="39" cy="22" r="2.5" fill="#1c1917"/><path d="M30 26l2 4 2-4z" fill="#f59e0b"/><path d="M20 12l5 6m19-6l-5 6" stroke="#57534e" stroke-width="3"/>')],
      ['Étoile filante', 'cross', S('<path d="M60 4L8 32" stroke="#fde68a" stroke-width="3" opacity=".5"/><path d="M62 4L24 24" stroke="#fff" stroke-width="2"/><path d="M10 28l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#fde047"/>')],
      ['Lune', 'bob', S('<path d="M40 6a20 20 0 1 0 8 34 16 16 0 0 1-8-34z" fill="#fef9c3"/><circle cx="26" cy="20" r="3" fill="#fde68a"/><circle cx="30" cy="32" r="2" fill="#fde68a"/><path class="tw" d="M52 10l1.5 3 3 1.5-3 1.5L52 19l-1.5-3-3-1.5 3-1.5z" fill="#fff"/><path class="tw t2" d="M12 30l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#fde68a"/>')],
      ['Loup hurlant', 'bob', S('<path d="M14 44c0-14 6-18 12-20l-4-14 10 10c6 0 12 4 12 12 0 6-2 10-4 12z" fill="#64748b"/><path d="M26 24l12-6 6 4-8 6z" fill="#94a3b8"/><circle cx="34" cy="20" r="1.4" fill="#fde047"/><path class="tw" d="M52 6a8 8 0 1 0 4 12 6 6 0 0 1-4-12z" fill="#fef9c3"/>')],
    ],
    cosmos: [
      ['Fusée', 'cross', S('<path d="M10 24h30q14 0 20 6-6 6-20 6H10z" fill="#e2e8f0"/><path d="M40 24q14 0 20 6-6 6-20 6z" fill="#ef4444"/><circle cx="30" cy="30" r="5" fill="#38bdf8"/><path d="M10 24l-6-6v24l6-6z" fill="#f97316"/><path class="fk" d="M10 26q-12 4-10 4t10 4z" fill="#fde047"/><path class="fk" d="M10 28q-6 2-5 2t5 2z" fill="#f97316"/>')],
      ['Soucoupe', 'bob', S('<ellipse cx="32" cy="28" rx="26" ry="9" fill="#94a3b8"/><path d="M20 26c0-14 24-14 24 0z" fill="#67e8f9"/><circle cx="14" cy="30" r="2" fill="#fde047"/><circle cx="32" cy="34" r="2" fill="#fde047"/><circle cx="50" cy="30" r="2" fill="#fde047"/><path d="M24 36l-6 10h28l-6-10z" fill="#fde04755"/>')],
      ['Comète', 'cross', S('<path d="M52 20L2 8l8 14L0 36l52-8z" fill="#a5f3fc" opacity=".55"/><circle cx="54" cy="24" r="8" fill="#e0f2fe"/><circle cx="52" cy="22" r="2" fill="#bae6fd"/>')],
      ['Planète à anneau', 'spin', S('<circle cx="32" cy="24" r="13" fill="#fb923c"/><path d="M22 20q10 4 20-2m-22 10q12 4 24-2" stroke="#fdba74" stroke-width="3" fill="none"/><ellipse cx="32" cy="26" rx="28" ry="7" stroke="#fde68a" stroke-width="3" fill="none" transform="rotate(-14 32 26)"/><circle class="tw" cx="56" cy="8" r="2" fill="#fff"/>')],
    ],
    vapeur: [
      ['Engrenages', 'spin', S('<g fill="#b45309" stroke="#78350f" stroke-width="2"><circle cx="24" cy="26" r="13"/><circle cx="46" cy="18" r="8"/></g><g stroke="#b45309" stroke-width="5"><path d="M24 8v6m0 24v6M6 26h6m24 0h6M11 13l4 4m18 18l4 4M37 13l-4 4M11 39l4-4"/><path d="M46 6v4m0 16v4M34 18h4m16 0h4"/></g><circle cx="24" cy="26" r="5" fill="#fde68a"/><circle cx="46" cy="18" r="3" fill="#fde68a"/>')],
      ['Ballon', 'bob', S('<path d="M32 2c16 0 22 16 12 28l-4 4H24l-4-4C10 18 16 2 32 2z" fill="#f97316"/><path d="M32 2c-6 6-6 24 0 32m0-32c6 6 6 24 0 32" stroke="#fde68a" stroke-width="2" fill="none"/><path d="M26 34l-2 8m14-8l2 8" stroke="#7c4a1e"/><rect x="24" y="42" width="16" height="6" rx="1" fill="#7c4a1e"/>')],
      ['Locomotive', 'cross', S('<path d="M6 18h30v20H6z" fill="#475569"/><path d="M36 24h22v14H36z" fill="#dc2626"/><path d="M42 12h8v12h-8z" fill="#1e293b"/><rect x="8" y="12" width="12" height="6" fill="#1e293b"/><g class="wh"><circle cx="16" cy="40" r="6" fill="#fde68a" stroke="#78350f" stroke-width="2"/><path d="M16 34v12M10 40h12" stroke="#78350f" stroke-width="2"/></g><g class="wh"><circle cx="46" cy="40" r="6" fill="#fde68a" stroke="#78350f" stroke-width="2"/><path d="M46 34v12M40 40h12" stroke="#78350f" stroke-width="2"/></g><circle class="sm" cx="8" cy="8" r="4" fill="#e2e8f0" opacity=".8"/><circle class="sm s2" cx="14" cy="4" r="3" fill="#e2e8f0" opacity=".7"/>')],
      ['Dirigeable', 'cross', S('<ellipse cx="32" cy="20" rx="26" ry="12" fill="#b45309"/><path d="M10 18q22 6 44 0" stroke="#fde68a" stroke-width="2" fill="none"/><rect x="24" y="32" width="16" height="8" rx="2" fill="#78350f"/><path d="M28 32v-2m8 2v-2" stroke="#78350f"/><path d="M58 14l6-4v20l-6-4z" fill="#92400e"/><g class="wh"><path d="M2 20h6M5 17v6" stroke="#fde68a" stroke-width="2"/></g>')],
    ],
    bonbon: [
      ['Bonbon qui rebondit', 'hop', S('<ellipse cx="32" cy="28" rx="12" ry="10" fill="#f472b6"/><path d="M20 28l-12-8v16zm24 0l12-8v16z" fill="#f9a8d4"/><path d="M26 22q6 6 0 12" stroke="#fff" stroke-width="2" fill="none"/>')],
      ['Sucette', 'spin', S('<circle cx="32" cy="20" r="14" fill="#fb7185"/><path d="M32 20m-3 0a3 3 0 1 1 6 0 6 6 0 1 1-12 0 9 9 0 1 1 18 0" stroke="#fff" stroke-width="3" fill="none"/><path d="M32 34v14" stroke="#fde68a" stroke-width="3"/>')],
      ['Nuage de barbe à papa', 'cross', S('<path d="M10 36c-6 0-8-8 0-10 0-10 12-12 18-6 6-8 20-4 18 6 8 0 10 10 0 10z" fill="#f9a8d4"/><path d="M18 30q4 4 8 0m10 0q4 4 8 0" stroke="#fff" stroke-width="2" fill="none"/>')],
      ['Cupcake', 'hop', S('<path d="M16 28h32l-4 16H20z" fill="#fbbf24"/><path d="M20 28q-8-2-4-10 4-10 16-10t16 10q4 8-4 10z" fill="#f9a8d4"/><path d="M24 20q8-6 16 0" stroke="#fff" stroke-width="2" fill="none"/><circle class="tw" cx="32" cy="6" r="4" fill="#ef4444"/>')],
    ],
    abysses: [
      ['Méduse', 'rise', S('<path d="M12 26c0-20 40-20 40 0z" fill="#c084fc" opacity=".85"/><path d="M18 26q-2 10 2 18m10-18q-2 12 2 20m10-20q-2 10 2 18m8-18q-2 8 0 14" stroke="#e9d5ff" stroke-width="2" fill="none"/><circle cx="26" cy="18" r="2" fill="#fff"/><circle cx="38" cy="18" r="2" fill="#fff"/>')],
      ['Poisson-lanterne', 'cross', S('<path d="M10 30c10-14 30-14 40 0-10 12-30 12-40 0z" fill="#334155"/><path d="M50 30l10-8v16z" fill="#1e293b"/><path d="M24 18q-6-10 4-12" stroke="#334155" stroke-width="2" fill="none"/><circle cx="29" cy="6" r="4" fill="#fde047"/><circle class="pu" cx="29" cy="6" r="9" fill="#fde04755"/><path d="M16 30l4 2 4-2 4 2 4-2" stroke="#fff" stroke-width="1.5" fill="none"/><circle cx="18" cy="26" r="2" fill="#fde047"/>')],
      ['Sous-marin', 'cross', S('<ellipse cx="30" cy="30" rx="24" ry="11" fill="#fbbf24"/><path d="M26 19h12v6H26z" fill="#d97706"/><path d="M32 19v-8h8" stroke="#d97706" stroke-width="3" fill="none"/><circle cx="20" cy="30" r="4" fill="#bae6fd"/><circle cx="32" cy="30" r="4" fill="#bae6fd"/><circle cx="44" cy="30" r="4" fill="#bae6fd"/><path d="M6 30l-6-6v12z" fill="#d97706"/>')],
      ['Hippocampe', 'bob', S('<path d="M30 6q10 0 10 10 0 6-6 8 6 4 4 12-2 8-10 6 6-4 2-10-8-2-8-10 0-8 8-10z" fill="#f59e0b"/><path d="M40 12h10" stroke="#f59e0b" stroke-width="4"/><circle cx="34" cy="12" r="1.6" fill="#fff"/><path class="fl" d="M28 22q-10 0-10 8 8 0 12-6z" fill="#fbbf24" opacity=".8"/><circle class="pu" cx="32" cy="26" r="14" fill="#fde04722"/>')],
    ],
  };
  const calm = () => (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (window.TPSet && TPSet.get('noAnim')) || document.documentElement.classList.contains('noanim');
  const lite = () => document.documentElement.classList.contains('lite');
  const seed = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const item = (d, i, R, W, H) => {
    const sz = Math.round(48 + R() * 26), top = Math.round(80 + R() * (H - 200)), del = (R() * 18).toFixed(1), dur = (16 + R() * 14).toFixed(0), rev = R() < .5 ? ' rev' : '';
    return '<span class="av-dec m-' + d[1] + rev + '" style="top:' + top + 'px;width:' + sz + 'px;--x:' + Math.round(W * (.1 + R() * .7)) + 'px;--W:' + (W - sz) + 'px;--d:' + dur + 's;animation-delay:-' + del + 's" title="' + d[0] + '">' + d[2] + '</span>';
  };
  function enhance(root, ch, fam) {
    if (!root || !ch || !fam || !D[fam] || calm()) return;
    const land = root.querySelector('.av-land'); if (!land || land.querySelector('.av-decos')) return;
    const R = seed(ch.id * 211 + 5), H = land.clientHeight || 1400, W = land.clientWidth || 360, list = D[fam];
    const n = lite() ? 1 : 4; let h = '';
    for (let i = 0; i < n; i++) h += item(list[(i + ch.id) % list.length], i, R, W, H);
    land.insertAdjacentHTML('beforeend', '<div class="av-decos" aria-hidden="true">' + h + '</div>');
  }
  /* aperçu : toutes les familles, tous les dessins, avec leur mouvement */
  function preview(host, still) {
    const names = { mer: 'Mer', foret: 'Forêt', grotte: 'Grotte', neige: 'Neige', desert: 'Désert', taverne: 'Taverne', chateau: 'Château', nuit: 'Nuit', cosmos: 'Cosmos', vapeur: 'Vapeur', bonbon: 'Bonbons', abysses: 'Abysses' };
    const mv = { cross: 'traverse', fly: 'vole en vague', hop: 'saute', bob: 'flotte', spin: 'tourne', rise: 'monte et descend' };
    host.innerHTML = Object.keys(D).map((f) => '<section class="dp-fam"><h3>' + names[f] + '</h3><div class="dp-row">' + D[f].map((d) => '<figure><div class="dp-box"><span class="av-dec m-' + d[1] + '" style="' + (still ? 'animation:none;' : '') + 'top:30px;left:50%;margin-left:-28px;width:56px;--x:calc(50% - 28px);--W:60px;--d:5s">' + d[2] + '</span></div><figcaption>' + d[0] + '<br><i>' + mv[d[1]] + '</i></figcaption></figure>').join('') + '</div></section>').join('');
  }
  window.TPDeco = { enhance, preview, D };
})();
