(function () {
  'use strict';

  function svg(inner, bg) {
    var backdrop = bg
      ? '<circle cx="100" cy="100" r="88" fill="' + bg + '"/>'
      : '';
    return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      backdrop + inner + '</svg>';
  }

  window.AppIllustrations = {
    gato: svg(
      // Tail
      '<path d="M148 148 Q178 135 170 108 Q166 96 156 102" fill="none" stroke="#F59E0B" stroke-width="14" stroke-linecap="round"/>' +
      // Body
      '<ellipse cx="105" cy="144" rx="44" ry="34" fill="#FBBF24" stroke="#B45309" stroke-width="4"/>' +
      '<ellipse cx="105" cy="148" rx="22" ry="20" fill="#FEF3C7"/>' +
      // Ears
      '<polygon points="58,74 52,32 88,58" fill="#FBBF24" stroke="#B45309" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="142,74 148,32 112,58" fill="#FBBF24" stroke="#B45309" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="62,68 58,44 80,60" fill="#FDA4AF"/>' +
      '<polygon points="138,68 142,44 120,60" fill="#FDA4AF"/>' +
      // Head
      '<ellipse cx="100" cy="88" rx="48" ry="40" fill="#FBBF24" stroke="#B45309" stroke-width="4"/>' +
      // Stripes
      '<path d="M92 50 L92 64 M100 48 L100 66 M108 50 L108 64" stroke="#D97706" stroke-width="5" stroke-linecap="round"/>' +
      // Cheeks
      '<circle cx="68" cy="96" r="7" fill="#FCA5A5" opacity="0.7"/>' +
      '<circle cx="132" cy="96" r="7" fill="#FCA5A5" opacity="0.7"/>' +
      // Eyes
      '<circle cx="80" cy="84" r="7.5" fill="#1F2937"/>' +
      '<circle cx="120" cy="84" r="7.5" fill="#1F2937"/>' +
      '<circle cx="82.5" cy="81.5" r="2.5" fill="#FFFFFF"/>' +
      '<circle cx="122.5" cy="81.5" r="2.5" fill="#FFFFFF"/>' +
      // Nose & Mouth
      '<polygon points="94,95 106,95 100,102" fill="#FB7185"/>' +
      '<path d="M100 102 Q93 111 86 106 M100 102 Q107 111 114 106" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>' +
      // Whiskers
      '<path d="M44 88 L68 92 M42 100 L68 98 M156 88 L132 92 M158 100 L132 98" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>' +
      // Paws
      '<ellipse cx="80" cy="172" rx="14" ry="9" fill="#FEF3C7" stroke="#B45309" stroke-width="3.5"/>' +
      '<ellipse cx="128" cy="172" rx="14" ry="9" fill="#FEF3C7" stroke="#B45309" stroke-width="3.5"/>',
      '#FFF3D6'
    ),

    pato: svg(
      // Water ripple
      '<ellipse cx="102" cy="166" rx="64" ry="12" fill="#BAE6FD"/>' +
      // Body
      '<ellipse cx="108" cy="134" rx="48" ry="34" fill="#FDE047" stroke="#CA8A04" stroke-width="4"/>' +
      // Wing
      '<path d="M90 124 Q128 114 142 138 Q118 154 88 140 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5"/>' +
      // Head & Neck
      '<circle cx="80" cy="84" r="34" fill="#FDE047" stroke="#CA8A04" stroke-width="4"/>' +
      '<path d="M62 110 Q72 128 96 124" fill="#FDE047"/>' +
      // Tuft
      '<path d="M78 50 Q84 36 92 48 Q98 38 96 53" fill="none" stroke="#CA8A04" stroke-width="4" stroke-linecap="round"/>' +
      // Bill
      '<path d="M48 84 Q24 88 30 100 Q44 106 58 96 Z" fill="#FB923C" stroke="#C2410C" stroke-width="3.5" stroke-linejoin="round"/>' +
      // Eye & Cheek
      '<circle cx="72" cy="78" r="6.5" fill="#1F2937"/>' +
      '<circle cx="74" cy="76" r="2.2" fill="#FFFFFF"/>' +
      '<circle cx="86" cy="90" r="6.5" fill="#FCA5A5" opacity="0.65"/>',
      '#E0F2FE'
    ),

    sapo: svg(
      // Lilypad
      '<ellipse cx="100" cy="166" rx="70" ry="16" fill="#86EFAC" stroke="#16A34A" stroke-width="3.5"/>' +
      // Back legs
      '<ellipse cx="54" cy="148" rx="18" ry="12" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<ellipse cx="146" cy="148" rx="18" ry="12" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      // Body
      '<ellipse cx="100" cy="134" rx="46" ry="32" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<ellipse cx="100" cy="140" rx="28" ry="20" fill="#DCFCE7"/>' +
      // Head
      '<ellipse cx="100" cy="94" rx="48" ry="30" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      // Eye bumps
      '<circle cx="74" cy="66" r="18" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<circle cx="126" cy="66" r="18" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<circle cx="74" cy="66" r="11" fill="#FFFFFF"/>' +
      '<circle cx="126" cy="66" r="11" fill="#FFFFFF"/>' +
      '<circle cx="76" cy="66" r="6" fill="#1F2937"/>' +
      '<circle cx="124" cy="66" r="6" fill="#1F2937"/>' +
      '<circle cx="78" cy="64" r="2" fill="#FFFFFF"/>' +
      '<circle cx="126" cy="64" r="2" fill="#FFFFFF"/>' +
      // Smile & Cheeks
      '<circle cx="64" cy="98" r="7" fill="#FDA4AF" opacity="0.75"/>' +
      '<circle cx="136" cy="98" r="7" fill="#FDA4AF" opacity="0.75"/>' +
      '<path d="M74 98 Q100 116 126 98" fill="none" stroke="#14532D" stroke-width="4" stroke-linecap="round"/>' +
      // Front feet
      '<ellipse cx="80" cy="162" rx="12" ry="7" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      '<ellipse cx="120" cy="162" rx="12" ry="7" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>',
      '#ECFDF5'
    ),

    vaca: svg(
      // Ears
      '<ellipse cx="46" cy="76" rx="18" ry="10" transform="rotate(-20 46 76)" fill="#FFFFFF" stroke="#374151" stroke-width="4"/>' +
      '<ellipse cx="154" cy="76" rx="18" ry="10" transform="rotate(20 154 76)" fill="#FFFFFF" stroke="#374151" stroke-width="4"/>' +
      // Horns
      '<path d="M68 58 Q56 36 68 34 Q76 42 78 54" fill="#FDE68A" stroke="#B45309" stroke-width="3.5"/>' +
      '<path d="M132 58 Q144 36 132 34 Q124 42 122 54" fill="#FDE68A" stroke="#B45309" stroke-width="3.5"/>' +
      // Body
      '<ellipse cx="100" cy="146" rx="44" ry="30" fill="#FFFFFF" stroke="#374151" stroke-width="4"/>' +
      '<circle cx="76" cy="144" r="12" fill="#374151"/>' +
      '<circle cx="124" cy="152" r="10" fill="#374151"/>' +
      // Head
      '<rect x="54" y="52" width="92" height="84" rx="40" fill="#FFFFFF" stroke="#374151" stroke-width="4"/>' +
      // Spot around eye
      '<path d="M112 56 Q142 60 142 90 Q122 96 110 82 Q104 68 112 56 Z" fill="#374151"/>' +
      // Eyes
      '<circle cx="80" cy="82" r="6.5" fill="#1F2937"/>' +
      '<circle cx="122" cy="82" r="6.5" fill="#FFFFFF"/>' +
      '<circle cx="122" cy="82" r="3.5" fill="#1F2937"/>' +
      '<circle cx="82" cy="80" r="2" fill="#FFFFFF"/>' +
      // Snout
      '<ellipse cx="100" cy="116" rx="36" ry="22" fill="#FBCFE8" stroke="#DB2777" stroke-width="3.5"/>' +
      '<circle cx="86" cy="112" r="4" fill="#BE185D"/>' +
      '<circle cx="114" cy="112" r="4" fill="#BE185D"/>' +
      '<path d="M88 124 Q100 132 112 124" fill="none" stroke="#9D174D" stroke-width="3.5" stroke-linecap="round"/>',
      '#F3E8FF'
    ),

    foca: svg(
      // Water base
      '<ellipse cx="100" cy="168" rx="68" ry="12" fill="#BAE6FD"/>' +
      // Tail fin
      '<path d="M138 148 Q170 136 174 156 Q156 164 140 158 Z" fill="#94A3B8" stroke="#475569" stroke-width="4"/>' +
      // Body
      '<path d="M58 156 Q56 96 96 76 Q134 94 148 154 Q104 170 58 156 Z" fill="#CBD5E1" stroke="#475569" stroke-width="4"/>' +
      // Belly
      '<ellipse cx="96" cy="134" rx="24" ry="24" fill="#F1F5F9"/>' +
      // Flipper
      '<path d="M74 136 Q42 148 52 162 Q76 162 88 146" fill="#94A3B8" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>' +
      // Head
      '<circle cx="94" cy="76" r="34" fill="#CBD5E1" stroke="#475569" stroke-width="4"/>' +
      // Muzzle
      '<ellipse cx="94" cy="88" rx="20" ry="13" fill="#F8FAFC"/>' +
      '<ellipse cx="94" cy="82" rx="7" ry="5" fill="#1E293B"/>' +
      '<path d="M94 87 L94 94 M86 95 Q94 100 102 95" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/>' +
      // Eyes
      '<circle cx="78" cy="70" r="6" fill="#1E293B"/>' +
      '<circle cx="110" cy="70" r="6" fill="#1E293B"/>' +
      '<circle cx="80" cy="68" r="2" fill="#FFFFFF"/>' +
      '<circle cx="112" cy="68" r="2" fill="#FFFFFF"/>' +
      // Whiskers
      '<path d="M56 84 L74 88 M54 94 L74 93 M132 84 L114 88 M134 94 L114 93" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>',
      '#E0F2FE'
    ),

    uva: svg(
      // Stem & Leaf
      '<path d="M100 32 Q102 52 100 62" fill="none" stroke="#78350F" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M102 44 Q138 24 146 50 Q124 68 102 52 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      // Grapes - back row
      '<circle cx="74" cy="78" r="20" fill="#9333EA" stroke="#581C87" stroke-width="3.5"/>' +
      '<circle cx="102" cy="74" r="20" fill="#A855F7" stroke="#581C87" stroke-width="3.5"/>' +
      '<circle cx="128" cy="78" r="20" fill="#9333EA" stroke="#581C87" stroke-width="3.5"/>' +
      // Middle row
      '<circle cx="84" cy="108" r="20" fill="#A855F7" stroke="#581C87" stroke-width="3.5"/>' +
      '<circle cx="116" cy="108" r="20" fill="#9333EA" stroke="#581C87" stroke-width="3.5"/>' +
      // Lower row
      '<circle cx="100" cy="136" r="20" fill="#A855F7" stroke="#581C87" stroke-width="3.5"/>' +
      '<circle cx="100" cy="162" r="16" fill="#9333EA" stroke="#581C87" stroke-width="3.5"/>' +
      // Highlights
      '<circle cx="68" cy="70" r="5" fill="#E9D5FF" opacity="0.8"/>' +
      '<circle cx="96" cy="66" r="5" fill="#E9D5FF" opacity="0.8"/>' +
      '<circle cx="122" cy="70" r="5" fill="#E9D5FF" opacity="0.8"/>' +
      '<circle cx="78" cy="100" r="5" fill="#E9D5FF" opacity="0.8"/>' +
      '<circle cx="110" cy="100" r="5" fill="#E9D5FF" opacity="0.8"/>' +
      '<circle cx="94" cy="128" r="5" fill="#E9D5FF" opacity="0.8"/>',
      '#F3E8FF'
    ),

    bolo: svg(
      // Plate
      '<ellipse cx="100" cy="164" rx="68" ry="14" fill="#E2E8F0" stroke="#94A3B8" stroke-width="3.5"/>' +
      // Cake body
      '<rect x="48" y="96" width="104" height="62" rx="14" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>' +
      // Strawberry filling stripe
      '<rect x="50" y="128" width="100" height="10" fill="#FB7185"/>' +
      // Frosting drip
      '<path d="M46 98 Q46 84 62 84 L138 84 Q154 84 154 98 L154 112 Q142 122 132 110 Q120 124 108 110 Q96 124 84 110 Q72 124 60 110 Q50 118 46 112 Z" fill="#F472B6" stroke="#DB2777" stroke-width="3.5"/>' +
      // Sprinkles
      '<circle cx="72" cy="96" r="3.5" fill="#FEF08A"/>' +
      '<circle cx="100" cy="98" r="3.5" fill="#67E8F9"/>' +
      '<circle cx="128" cy="96" r="3.5" fill="#A7F3D0"/>' +
      // Candle
      '<rect x="93" y="54" width="14" height="32" rx="4" fill="#60A5FA" stroke="#2563EB" stroke-width="3"/>' +
      // Flame
      '<path d="M100 28 Q112 42 100 52 Q88 42 100 28 Z" fill="#FACC15" stroke="#EA580C" stroke-width="2.5"/>',
      '#FCE7F3'
    ),

    pera: svg(
      // Stem & Leaf
      '<path d="M100 32 Q104 46 100 58" fill="none" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M102 42 Q132 28 138 48 Q120 60 102 48 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
      // Pear body
      '<path d="M100 54 C122 54 130 82 142 104 C156 128 148 168 100 168 C52 168 44 128 58 104 C70 82 78 54 100 54 Z" fill="#A3E635" stroke="#4D7C0F" stroke-width="4"/>' +
      // Shine
      '<path d="M74 114 Q70 134 80 148" fill="none" stroke="#ECFCCB" stroke-width="6" stroke-linecap="round"/>' +
      // Cute face
      '<circle cx="86" cy="116" r="4.5" fill="#365314"/>' +
      '<circle cx="114" cy="116" r="4.5" fill="#365314"/>' +
      '<path d="M92 128 Q100 135 108 128" fill="none" stroke="#365314" stroke-width="3" stroke-linecap="round"/>',
      '#ECFCCB'
    ),

    banana: svg(
      // Back banana
      '<path d="M58 58 Q114 48 148 122 Q154 138 142 146 Q118 118 60 80 Q50 70 58 58 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>' +
      // Front banana
      '<path d="M50 74 Q102 80 132 146 Q136 162 118 164 Q82 148 44 96 Q38 82 50 74 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>' +
      // Top stem
      '<rect x="44" y="48" width="18" height="22" rx="6" transform="rotate(-24 53 59)" fill="#A16207" stroke="#713F12" stroke-width="3"/>' +
      // Tip
      '<circle cx="126" cy="158" r="5" fill="#713F12"/>' +
      // Highlight
      '<path d="M68 96 Q94 114 110 142" fill="none" stroke="#FEF9C3" stroke-width="5" stroke-linecap="round"/>',
      '#FEF9C3'
    ),

    bola: svg(
      '<circle cx="100" cy="100" r="64" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>' +
      '<clipPath id="ballClip"><circle cx="100" cy="100" r="62"/></clipPath>' +
      '<g clip-path="url(#ballClip)">' +
      '<path d="M100 36 Q130 68 124 100 Q130 132 100 164 L36 164 L36 36 Z" fill="#EF4444"/>' +
      '<path d="M100 36 Q142 66 138 100 Q142 134 100 164 Q74 134 78 100 Q74 66 100 36 Z" fill="#FACC15"/>' +
      '<path d="M100 36 Q142 66 138 100 Q142 134 100 164 L164 164 L164 36 Z" fill="#3B82F6"/>' +
      '<path d="M100 36 Q74 66 78 100 Q74 134 100 164" fill="none" stroke="#1E293B" stroke-width="3.5"/>' +
      '<path d="M100 36 Q136 66 132 100 Q136 134 100 164" fill="none" stroke="#1E293B" stroke-width="3.5"/>' +
      '</g>' +
      '<circle cx="100" cy="100" r="64" fill="none" stroke="#1E293B" stroke-width="4"/>' +
      '<circle cx="100" cy="100" r="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5"/>',
      '#E0F2FE'
    ),

    casa: svg(
      // Chimney
      '<rect x="128" y="42" width="20" height="36" rx="4" fill="#FB7185" stroke="#9F1239" stroke-width="3.5"/>' +
      // Walls
      '<rect x="48" y="94" width="104" height="74" rx="6" fill="#FEF3C7" stroke="#B45309" stroke-width="4"/>' +
      // Roof
      '<polygon points="34,98 100,38 166,98" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>' +
      // Door
      '<rect x="84" y="120" width="32" height="48" rx="6" fill="#A16207" stroke="#713F12" stroke-width="3.5"/>' +
      '<circle cx="109" cy="145" r="3.5" fill="#FDE047"/>' +
      // Windows
      '<rect x="58" y="114" width="18" height="22" rx="4" fill="#7DD3FC" stroke="#0369A1" stroke-width="3"/>' +
      '<rect x="124" y="114" width="18" height="22" rx="4" fill="#7DD3FC" stroke="#0369A1" stroke-width="3"/>' +
      // Grass base
      '<path d="M36 168 L164 168" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>',
      '#DCFCE7'
    ),

    dado: svg(
      '<rect x="44" y="44" width="112" height="112" rx="22" fill="#FFFFFF" stroke="#334155" stroke-width="5"/>' +
      '<rect x="52" y="52" width="96" height="96" rx="16" fill="#F8FAFC"/>' +
      // Five pips
      '<circle cx="74" cy="74" r="10" fill="#EF4444"/>' +
      '<circle cx="126" cy="74" r="10" fill="#EF4444"/>' +
      '<circle cx="100" cy="100" r="10" fill="#1E293B"/>' +
      '<circle cx="74" cy="126" r="10" fill="#EF4444"/>' +
      '<circle cx="126" cy="126" r="10" fill="#EF4444"/>',
      '#FFE4E6'
    ),

    mala: svg(
      // Handle
      '<path d="M78 66 L78 48 Q78 38 88 38 L112 38 Q122 38 122 48 L122 66" fill="none" stroke="#78350F" stroke-width="8" stroke-linecap="round"/>' +
      // Main suitcase
      '<rect x="38" y="66" width="124" height="92" rx="18" fill="#F59E0B" stroke="#92400E" stroke-width="4"/>' +
      // Straps
      '<rect x="64" y="66" width="14" height="92" fill="#78350F"/>' +
      '<rect x="122" y="66" width="14" height="92" fill="#78350F"/>' +
      // Buckles
      '<rect x="61" y="106" width="20" height="14" rx="3" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/>' +
      '<rect x="119" y="106" width="20" height="14" rx="3" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/>' +
      // Travel sticker
      '<circle cx="100" cy="112" r="14" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3"/>' +
      '<polygon points="100,102 103,109 110,109 104,113 106,120 100,116 94,120 96,113 90,109 97,109" fill="#FDE047"/>',
      '#FEF3C7'
    ),

    cama: svg(
      // Headboard & footboard
      '<rect x="34" y="68" width="14" height="92" rx="6" fill="#A16207" stroke="#713F12" stroke-width="3.5"/>' +
      '<rect x="152" y="96" width="14" height="64" rx="6" fill="#A16207" stroke="#713F12" stroke-width="3.5"/>' +
      // Mattress
      '<rect x="46" y="112" width="108" height="34" rx="6" fill="#FFFFFF" stroke="#64748B" stroke-width="3.5"/>' +
      // Pillow
      '<rect x="52" y="94" width="38" height="22" rx="10" fill="#FEF08A" stroke="#CA8A04" stroke-width="3"/>' +
      // Blanket
      '<path d="M84 110 L152 110 Q156 110 156 118 L156 144 L84 144 Z" fill="#60A5FA" stroke="#1D4ED8" stroke-width="3.5"/>' +
      // Frame bar
      '<rect x="44" y="136" width="112" height="14" rx="4" fill="#B45309" stroke="#713F12" stroke-width="3"/>',
      '#DBEAFE'
    ),

    lua: svg(
      // Night circle
      '<circle cx="100" cy="100" r="88" fill="#1E293B"/>' +
      // Stars
      '<polygon points="142,48 145,56 153,56 147,61 149,69 142,64 135,69 137,61 131,56 139,56" fill="#FEF08A"/>' +
      '<circle cx="152" cy="108" r="4" fill="#FEF08A"/>' +
      '<circle cx="56" cy="54" r="3.5" fill="#FEF08A"/>' +
      // Crescent moon
      '<path d="M114 42 A56 56 0 1 0 152 134 A42 42 0 1 1 114 42 Z" fill="#FDE047" stroke="#EAB308" stroke-width="3.5" stroke-linejoin="round"/>' +
      // Cute sleeping/smiling face
      '<circle cx="84" cy="96" r="4.5" fill="#854D0E"/>' +
      '<path d="M84 114 Q94 122 104 114" fill="none" stroke="#854D0E" stroke-width="3.5" stroke-linecap="round"/>',
      null
    ),

    nuvem: svg(
      '<path d="M56 140 Q32 140 32 116 Q32 94 54 90 Q58 60 88 56 Q116 52 130 76 Q164 78 166 108 Q168 140 138 140 Z" fill="#FFFFFF" stroke="#60A5FA" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<circle cx="82" cy="106" r="4.5" fill="#1E3A8A"/>' +
      '<circle cx="118" cy="106" r="4.5" fill="#1E3A8A"/>' +
      '<circle cx="72" cy="116" r="6" fill="#FBCFE8"/>' +
      '<circle cx="128" cy="116" r="6" fill="#FBCFE8"/>' +
      '<path d="M92 116 Q100 124 108 116" fill="none" stroke="#1E3A8A" stroke-width="3.5" stroke-linecap="round"/>',
      '#BAE6FD'
    ),

    sol: svg(
      // Rays
      '<g stroke="#F59E0B" stroke-width="8" stroke-linecap="round">' +
      '<line x1="100" y1="24" x2="100" y2="42"/>' +
      '<line x1="100" y1="158" x2="100" y2="176"/>' +
      '<line x1="24" y1="100" x2="42" y2="100"/>' +
      '<line x1="158" y1="100" x2="176" y2="100"/>' +
      '<line x1="46" y1="46" x2="59" y2="59"/>' +
      '<line x1="141" y1="141" x2="154" y2="154"/>' +
      '<line x1="154" y1="46" x2="141" y2="59"/>' +
      '<line x1="59" y1="141" x2="46" y2="154"/>' +
      '</g>' +
      '<circle cx="100" cy="100" r="46" fill="#FDE047" stroke="#F59E0B" stroke-width="4.5"/>' +
      '<circle cx="84" cy="94" r="5" fill="#78350F"/>' +
      '<circle cx="116" cy="94" r="5" fill="#78350F"/>' +
      '<circle cx="74" cy="104" r="6" fill="#FCA5A5" opacity="0.7"/>' +
      '<circle cx="126" cy="104" r="6" fill="#FCA5A5" opacity="0.7"/>' +
      '<path d="M88 110 Q100 122 112 110" fill="none" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>',
      '#E0F2FE'
    ),

    flor: svg(
      // Stem & leaves
      '<path d="M100 100 L100 172" stroke="#16A34A" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M100 144 Q70 126 66 146 Q82 162 100 150 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      '<path d="M100 134 Q130 116 134 136 Q118 152 100 140 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      // Petals
      '<circle cx="100" cy="48" r="20" fill="#FB7185" stroke="#BE123C" stroke-width="3.5"/>' +
      '<circle cx="132" cy="70" r="20" fill="#FB7185" stroke="#BE123C" stroke-width="3.5"/>' +
      '<circle cx="120" cy="106" r="20" fill="#FB7185" stroke="#BE123C" stroke-width="3.5"/>' +
      '<circle cx="80" cy="106" r="20" fill="#FB7185" stroke="#BE123C" stroke-width="3.5"/>' +
      '<circle cx="68" cy="70" r="20" fill="#FB7185" stroke="#BE123C" stroke-width="3.5"/>' +
      // Center
      '<circle cx="100" cy="80" r="22" fill="#FDE047" stroke="#CA8A04" stroke-width="4"/>' +
      '<circle cx="92" cy="76" r="3.5" fill="#78350F"/>' +
      '<circle cx="108" cy="76" r="3.5" fill="#78350F"/>' +
      '<path d="M93 86 Q100 92 107 86" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>',
      '#DCFCE7'
    ),

    rato: svg(
      // Curly tail
      '<path d="M136 154 Q174 150 172 124 Q170 106 154 114" fill="none" stroke="#F472B6" stroke-width="6" stroke-linecap="round"/>' +
      // Body
      '<ellipse cx="100" cy="142" rx="40" ry="30" fill="#94A3B8" stroke="#475569" stroke-width="4"/>' +
      '<ellipse cx="100" cy="146" rx="22" ry="18" fill="#E2E8F0"/>' +
      // Big round ears
      '<circle cx="62" cy="60" r="24" fill="#94A3B8" stroke="#475569" stroke-width="4"/>' +
      '<circle cx="138" cy="60" r="24" fill="#94A3B8" stroke="#475569" stroke-width="4"/>' +
      '<circle cx="62" cy="60" r="14" fill="#FBCFE8"/>' +
      '<circle cx="138" cy="60" r="14" fill="#FBCFE8"/>' +
      // Head
      '<ellipse cx="100" cy="96" rx="42" ry="34" fill="#CBD5E1" stroke="#475569" stroke-width="4"/>' +
      // Eyes
      '<circle cx="84" cy="88" r="6" fill="#1E293B"/>' +
      '<circle cx="116" cy="88" r="6" fill="#1E293B"/>' +
      '<circle cx="86" cy="86" r="2" fill="#FFFFFF"/>' +
      '<circle cx="118" cy="86" r="2" fill="#FFFFFF"/>' +
      // Pink nose & smile
      '<ellipse cx="100" cy="104" rx="8" ry="6" fill="#FB7185" stroke="#BE123C" stroke-width="2.5"/>' +
      '<path d="M90 114 Q100 120 110 114" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>' +
      // Whiskers
      '<path d="M46 98 L72 102 M44 108 L72 108 M154 98 L128 102 M156 108 L128 108" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>' +
      // Paws
      '<ellipse cx="78" cy="168" rx="12" ry="7" fill="#FBCFE8" stroke="#475569" stroke-width="3"/>' +
      '<ellipse cx="122" cy="168" rx="12" ry="7" fill="#FBCFE8" stroke="#475569" stroke-width="3"/>',
      '#F1F5F9'
    ),

    lobo: svg(
      // Pointed ears
      '<polygon points="54,82 48,30 88,58" fill="#64748B" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="146,82 152,30 112,58" fill="#64748B" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="60,72 56,44 80,60" fill="#CBD5E1"/>' +
      '<polygon points="140,72 144,44 120,60" fill="#CBD5E1"/>' +
      // Fluffy head
      '<path d="M48 98 Q46 56 100 54 Q154 56 152 98 L160 112 L144 122 Q134 152 100 156 Q66 152 56 122 L40 112 Z" fill="#64748B" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
      // Light face mask & snout
      '<path d="M62 102 Q78 86 100 100 Q122 86 138 102 Q140 144 100 152 Q60 144 62 102 Z" fill="#F1F5F9"/>' +
      // Eyes
      '<circle cx="80" cy="92" r="6.5" fill="#1E293B"/>' +
      '<circle cx="120" cy="92" r="6.5" fill="#1E293B"/>' +
      '<circle cx="82" cy="90" r="2.2" fill="#FFFFFF"/>' +
      '<circle cx="122" cy="90" r="2.2" fill="#FFFFFF"/>' +
      // Nose & friendly smile
      '<polygon points="91,112 109,112 100,122" fill="#1E293B"/>' +
      '<path d="M100 122 L100 130 M88 132 Q100 140 112 132" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>',
      '#E2E8F0'
    ),

    urso: svg(
      // Round ears
      '<circle cx="58" cy="58" r="20" fill="#A16207" stroke="#713F12" stroke-width="4"/>' +
      '<circle cx="142" cy="58" r="20" fill="#A16207" stroke="#713F12" stroke-width="4"/>' +
      '<circle cx="58" cy="58" r="10" fill="#FDE68A"/>' +
      '<circle cx="142" cy="58" r="10" fill="#FDE68A"/>' +
      // Body
      '<ellipse cx="100" cy="148" rx="44" ry="30" fill="#A16207" stroke="#713F12" stroke-width="4"/>' +
      '<ellipse cx="100" cy="150" rx="24" ry="18" fill="#FDE68A"/>' +
      // Head
      '<circle cx="100" cy="94" r="46" fill="#B45309" stroke="#713F12" stroke-width="4"/>' +
      // Muzzle
      '<ellipse cx="100" cy="108" rx="24" ry="18" fill="#FEF3C7"/>' +
      '<ellipse cx="100" cy="100" rx="9" ry="6.5" fill="#451A03"/>' +
      '<path d="M100 106 L100 114 M88 115 Q100 123 112 115" fill="none" stroke="#451A03" stroke-width="3.5" stroke-linecap="round"/>' +
      // Eyes & cheeks
      '<circle cx="78" cy="84" r="6" fill="#1F2937"/>' +
      '<circle cx="122" cy="84" r="6" fill="#1F2937"/>' +
      '<circle cx="80" cy="82" r="2" fill="#FFFFFF"/>' +
      '<circle cx="124" cy="82" r="2" fill="#FFFFFF"/>' +
      '<circle cx="66" cy="98" r="7" fill="#FCA5A5" opacity="0.7"/>' +
      '<circle cx="134" cy="98" r="7" fill="#FCA5A5" opacity="0.7"/>',
      '#FEF3C7'
    ),

    tucano: svg(
      // Branch
      '<path d="M28 158 L172 158" stroke="#78350F" stroke-width="10" stroke-linecap="round"/>' +
      // Tail
      '<polygon points="44,124 24,150 56,144" fill="#1E293B" stroke="#0F172A" stroke-width="3"/>' +
      // Body
      '<ellipse cx="76" cy="114" rx="34" ry="44" fill="#1E293B" stroke="#0F172A" stroke-width="4"/>' +
      // Yellow chest
      '<ellipse cx="86" cy="102" rx="22" ry="26" fill="#FDE047"/>' +
      // Wing
      '<ellipse cx="64" cy="122" rx="18" ry="26" fill="#334155" stroke="#0F172A" stroke-width="3"/>' +
      // Blue eye ring & eye
      '<circle cx="84" cy="80" r="11" fill="#38BDF8"/>' +
      '<circle cx="84" cy="80" r="5.5" fill="#0F172A"/>' +
      '<circle cx="86" cy="78" r="2" fill="#FFFFFF"/>' +
      // Big vibrant beak
      '<path d="M96 66 Q168 62 174 92 Q156 104 96 102 Z" fill="#FB923C" stroke="#C2410C" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M96 66 Q134 64 148 74 Q124 82 96 82 Z" fill="#FACC15"/>' +
      '<path d="M156 75 Q172 80 174 92 Q162 98 152 94 Z" fill="#1E293B"/>' +
      // Claws on branch
      '<path d="M70 154 L70 162 M84 154 L84 162" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>',
      '#DCFCE7'
    ),

    ovo: svg(
      // Plate
      '<circle cx="100" cy="104" r="68" fill="#FFFFFF" stroke="#93C5FD" stroke-width="5"/>' +
      '<circle cx="100" cy="104" r="54" fill="#EFF6FF"/>' +
      // Egg white
      '<path d="M68 74 Q88 54 118 64 Q146 74 144 106 Q142 138 110 144 Q74 150 58 124 Q46 96 68 74 Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="4"/>' +
      // Golden yolk
      '<circle cx="100" cy="104" r="26" fill="#FACC15" stroke="#EAB308" stroke-width="3.5"/>' +
      '<path d="M88 92 Q96 84 108 88" fill="none" stroke="#FEF9C3" stroke-width="5" stroke-linecap="round"/>',
      '#DBEAFE'
    ),

    sopa: svg(
      // Steam
      '<path d="M74 58 Q66 44 76 32 M100 52 Q92 38 102 26 M126 58 Q118 44 128 32" fill="none" stroke="#94A3B8" stroke-width="4.5" stroke-linecap="round"/>' +
      // Spoon
      '<path d="M132 84 L164 52" stroke="#CBD5E1" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M132 84 L164 52" stroke="#64748B" stroke-width="3" stroke-linecap="round"/>' +
      // Bowl base & rim
      '<path d="M40 94 Q42 160 100 160 Q158 160 160 94 Z" fill="#F97316" stroke="#C2410C" stroke-width="4"/>' +
      '<rect x="74" y="156" width="52" height="10" rx="5" fill="#EA580C" stroke="#C2410C" stroke-width="3.5"/>' +
      '<ellipse cx="100" cy="94" rx="60" ry="18" fill="#FEF3C7" stroke="#C2410C" stroke-width="4"/>' +
      // Soup surface
      '<ellipse cx="100" cy="96" rx="50" ry="13" fill="#FACC15"/>' +
      // Veggie bits
      '<circle cx="80" cy="96" r="5" fill="#EF4444"/>' +
      '<circle cx="104" cy="92" r="4.5" fill="#22C55E"/>' +
      '<circle cx="122" cy="98" r="5" fill="#FB923C"/>' +
      '<circle cx="94" cy="102" r="4" fill="#22C55E"/>',
      '#FFF7ED'
    ),

    suco: svg(
      // Orange slice on rim
      '<circle cx="134" cy="64" r="20" fill="#FB923C" stroke="#EA580C" stroke-width="3.5"/>' +
      '<circle cx="134" cy="64" r="14" fill="#FDBA74"/>' +
      // Straw
      '<path d="M108 110 L118 44 L144 36" fill="none" stroke="#EF4444" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
      // Glass body
      '<polygon points="62,64 138,64 126,166 74,166" fill="#E0F2FE" stroke="#0284C7" stroke-width="4" stroke-linejoin="round"/>' +
      // Orange juice inside
      '<polygon points="67,92 133,92 123,160 77,160" fill="#FB923C"/>' +
      '<ellipse cx="100" cy="92" rx="33" ry="6" fill="#FDBA74"/>' +
      // Glass shine
      '<path d="M76 76 L82 148" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.75"/>',
      '#FEF9C3'
    ),

    pipoca: svg(
      // Popcorn puffs on top
      '<circle cx="72" cy="66" r="15" fill="#FEF9C3" stroke="#D97706" stroke-width="3"/>' +
      '<circle cx="94" cy="54" r="17" fill="#FFFFFF" stroke="#D97706" stroke-width="3"/>' +
      '<circle cx="118" cy="58" r="16" fill="#FEF08A" stroke="#D97706" stroke-width="3"/>' +
      '<circle cx="134" cy="72" r="14" fill="#FFFFFF" stroke="#D97706" stroke-width="3"/>' +
      '<circle cx="84" cy="76" r="15" fill="#FEF08A" stroke="#D97706" stroke-width="3"/>' +
      '<circle cx="108" cy="74" r="16" fill="#FFFFFF" stroke="#D97706" stroke-width="3"/>' +
      // Striped bucket
      '<polygon points="56,78 144,78 130,168 70,168" fill="#FFFFFF" stroke="#DC2626" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="68,78 86,78 82,168 72,168" fill="#EF4444"/>' +
      '<polygon points="104,78 122,78 114,168 100,168" fill="#EF4444"/>' +
      '<polygon points="56,78 144,78 142,92 58,92" fill="#FACC15" stroke="#DC2626" stroke-width="3"/>',
      '#FFE4E6'
    ),

    tomate: svg(
      // Plump red tomato
      '<ellipse cx="100" cy="112" rx="58" ry="50" fill="#EF4444" stroke="#B91C1C" stroke-width="4"/>' +
      // Green calyx & stem
      '<path d="M100 40 L100 62" stroke="#15803D" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M100 64 Q76 50 64 68 Q84 74 100 68 Q116 74 136 68 Q124 50 100 64 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M100 64 Q92 84 100 88 Q108 84 100 64 Z" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
      // Highlight
      '<path d="M62 96 Q58 114 68 128" fill="none" stroke="#FCA5A5" stroke-width="6" stroke-linecap="round"/>' +
      // Cute face
      '<circle cx="84" cy="112" r="5" fill="#450A0A"/>' +
      '<circle cx="116" cy="112" r="5" fill="#450A0A"/>' +
      '<path d="M90 124 Q100 132 110 124" fill="none" stroke="#450A0A" stroke-width="3.5" stroke-linecap="round"/>',
      '#DCFCE7'
    ),

    vela: svg(
      // Saucer
      '<ellipse cx="100" cy="166" rx="54" ry="12" fill="#E2E8F0" stroke="#64748B" stroke-width="3.5"/>' +
      // Candle body
      '<rect x="76" y="76" width="48" height="86" rx="8" fill="#FEF08A" stroke="#CA8A04" stroke-width="4"/>' +
      // Melted wax drips
      '<path d="M76 84 Q86 102 94 86 Q102 108 110 88 Q118 98 124 84 L124 76 L76 76 Z" fill="#FFFFFF" stroke="#CA8A04" stroke-width="2.5"/>' +
      // Wick
      '<path d="M100 62 L100 76" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
      // Glowing halo & flame
      '<circle cx="100" cy="46" r="24" fill="#FEF08A" opacity="0.55"/>' +
      '<path d="M100 22 Q116 44 100 62 Q84 44 100 22 Z" fill="#F97316" stroke="#C2410C" stroke-width="3"/>' +
      '<path d="M100 34 Q108 46 100 56 Q92 46 100 34 Z" fill="#FDE047"/>',
      '#EDE9FE'
    ),

    pipa: svg(
      // Tail string & bows
      '<path d="M100 134 Q112 154 90 166 Q72 174 86 184" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>' +
      '<polygon points="94,152 104,148 102,158" fill="#EF4444"/>' +
      '<polygon points="82,170 72,166 76,176" fill="#3B82F6"/>' +
      // Diamond kite quadrants
      '<polygon points="100,26 148,78 100,78" fill="#EF4444"/>' +
      '<polygon points="100,26 52,78 100,78" fill="#FACC15"/>' +
      '<polygon points="52,78 100,78 100,136" fill="#3B82F6"/>' +
      '<polygon points="148,78 100,78 100,136" fill="#22C55E"/>' +
      // Outline & cross sticks
      '<polygon points="100,26 148,78 100,136 52,78" fill="none" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>' +
      '<line x1="100" y1="26" x2="100" y2="136" stroke="#1E293B" stroke-width="3.5"/>' +
      '<line x1="52" y1="78" x2="148" y2="78" stroke="#1E293B" stroke-width="3.5"/>',
      '#E0F2FE'
    ),

    bota: svg(
      // Boot body
      '<path d="M64 44 L112 44 L112 116 Q112 126 126 126 L142 126 Q158 126 158 144 L158 156 L58 156 L58 134 L64 44 Z" fill="#FACC15" stroke="#A16207" stroke-width="4" stroke-linejoin="round"/>' +
      // Top cuff stripe
      '<rect x="61" y="44" width="54" height="16" rx="4" fill="#FB923C" stroke="#A16207" stroke-width="3.5"/>' +
      // Sole
      '<rect x="54" y="152" width="108" height="14" rx="6" fill="#475569" stroke="#1E293B" stroke-width="3.5"/>' +
      // Shine
      '<path d="M74 72 L74 114" stroke="#FEF9C3" stroke-width="6" stroke-linecap="round"/>',
      '#E0F2FE'
    ),

    boneca: svg(
      // Pigtails
      '<circle cx="54" cy="76" r="18" fill="#78350F" stroke="#451A03" stroke-width="3.5"/>' +
      '<circle cx="146" cy="76" r="18" fill="#78350F" stroke="#451A03" stroke-width="3.5"/>' +
      // Bows
      '<circle cx="68" cy="58" r="7" fill="#FB7185" stroke="#BE123C" stroke-width="2.5"/>' +
      '<circle cx="132" cy="58" r="7" fill="#FB7185" stroke="#BE123C" stroke-width="2.5"/>' +
      // Dress
      '<polygon points="74,112 126,112 142,168 58,168" fill="#F472B6" stroke="#BE185D" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="90" cy="138" r="5" fill="#FEF08A"/>' +
      '<circle cx="112" cy="148" r="5" fill="#FEF08A"/>' +
      '<circle cx="82" cy="156" r="4" fill="#FEF08A"/>' +
      // Head & hair bangs
      '<circle cx="100" cy="78" r="34" fill="#FDE68A" stroke="#B45309" stroke-width="4"/>' +
      '<path d="M68 72 Q84 44 100 56 Q116 44 132 72 Q114 60 100 64 Q86 60 68 72 Z" fill="#78350F" stroke="#451A03" stroke-width="3"/>' +
      // Eyes, cheeks & smile
      '<circle cx="86" cy="78" r="4.5" fill="#1F2937"/>' +
      '<circle cx="114" cy="78" r="4.5" fill="#1F2937"/>' +
      '<circle cx="76" cy="88" r="6" fill="#FCA5A5" opacity="0.8"/>' +
      '<circle cx="124" cy="88" r="6" fill="#FCA5A5" opacity="0.8"/>' +
      '<path d="M90 92 Q100 100 110 92" fill="none" stroke="#92400E" stroke-width="3.5" stroke-linecap="round"/>',
      '#FCE7F3'
    ),

    fogo: svg(
      // Crossed logs
      '<rect x="46" y="142" width="108" height="16" rx="8" transform="rotate(-14 100 150)" fill="#92400E" stroke="#451A03" stroke-width="3.5"/>' +
      '<rect x="46" y="142" width="108" height="16" rx="8" transform="rotate(14 100 150)" fill="#B45309" stroke="#451A03" stroke-width="3.5"/>' +
      // Outer orange flame
      '<path d="M100 32 Q132 68 134 106 Q136 142 100 144 Q64 142 66 106 Q68 68 100 32 Z" fill="#F97316" stroke="#C2410C" stroke-width="4" stroke-linejoin="round"/>' +
      // Side flame licks
      '<path d="M66 112 Q48 92 64 74 Q70 90 76 98" fill="#F97316" stroke="#C2410C" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M134 112 Q152 92 136 74 Q130 90 124 98" fill="#F97316" stroke="#C2410C" stroke-width="3.5" stroke-linejoin="round"/>' +
      // Inner yellow flame
      '<path d="M100 68 Q120 96 116 122 Q112 138 100 138 Q88 138 84 122 Q80 96 100 68 Z" fill="#FDE047"/>',
      '#FFEDD5'
    ),

    gota: svg(
      // Tiny side droplets
      '<path d="M48 118 Q56 130 48 136 Q40 130 48 118 Z" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2.5"/>' +
      '<path d="M154 110 Q162 122 154 128 Q146 122 154 110 Z" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2.5"/>' +
      // Main water drop
      '<path d="M100 32 C126 72 148 98 148 124 C148 152 126 168 100 168 C74 168 52 152 52 124 C52 98 74 72 100 32 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="4.5" stroke-linejoin="round"/>' +
      // Glossy highlight
      '<path d="M76 104 Q70 124 80 140" fill="none" stroke="#E0F2FE" stroke-width="6" stroke-linecap="round"/>' +
      // Cute face
      '<circle cx="86" cy="120" r="5" fill="#0F172A"/>' +
      '<circle cx="114" cy="120" r="5" fill="#0F172A"/>' +
      '<path d="M92 134 Q100 142 108 134" fill="none" stroke="#0F172A" stroke-width="3.5" stroke-linecap="round"/>',
      '#E0F2FE'
    ),

    raio: svg(
      // Sparkle accents
      '<polygon points="52,58 55,66 63,67 57,72 58,80 52,76 46,80 47,72 41,67 49,66" fill="#FDE047" stroke="#D97706" stroke-width="1.5"/>' +
      '<polygon points="148,120 151,127 158,128 152,133 154,140 148,136 142,140 144,133 138,128 145,127" fill="#FDE047" stroke="#D97706" stroke-width="1.5"/>' +
      // Bold lightning bolt
      '<polygon points="114,28 60,104 96,104 82,172 142,88 104,88" fill="#FACC15" stroke="#B45309" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<polyline points="108,44 76,94 100,94" fill="none" stroke="#FEF9C3" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
      '#334155'
    ),

    pedra: svg(
      // Grass tufts behind/under
      '<path d="M36 156 L164 156" stroke="#22C55E" stroke-width="10" stroke-linecap="round"/>' +
      // Back rock
      '<path d="M84 148 Q78 90 120 84 Q158 84 162 148 Z" fill="#94A3B8" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>' +
      // Main front rock
      '<path d="M38 152 Q38 102 78 96 Q122 92 130 152 Z" fill="#CBD5E1" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M56 116 Q72 104 96 108" fill="none" stroke="#F8FAFC" stroke-width="5" stroke-linecap="round"/>' +
      // Little pebbles
      '<ellipse cx="144" cy="150" rx="16" ry="11" fill="#E2E8F0" stroke="#475569" stroke-width="3.5"/>' +
      '<circle cx="62" cy="144" r="4" fill="#64748B"/>' +
      '<circle cx="104" cy="136" r="5" fill="#94A3B8"/>',
      '#DCFCE7'
    ),

    estrela: svg(
      // Deep sky circle & twinkle dots
      '<circle cx="100" cy="100" r="88" fill="#312E81"/>' +
      '<circle cx="46" cy="54" r="4" fill="#FEF08A"/>' +
      '<circle cx="154" cy="56" r="4.5" fill="#FEF08A"/>' +
      '<circle cx="44" cy="140" r="3.5" fill="#FEF08A"/>' +
      '<circle cx="156" cy="142" r="4" fill="#FEF08A"/>' +
      // Big golden 5-pointed star
      '<polygon points="100,28 120,72 168,78 132,110 142,158 100,134 58,158 68,110 32,78 80,72" fill="#FACC15" stroke="#CA8A04" stroke-width="4.5" stroke-linejoin="round"/>' +
      // Cute face
      '<circle cx="86" cy="96" r="5" fill="#78350F"/>' +
      '<circle cx="114" cy="96" r="5" fill="#78350F"/>' +
      '<circle cx="76" cy="106" r="5.5" fill="#FCA5A5" opacity="0.75"/>' +
      '<circle cx="124" cy="106" r="5.5" fill="#FCA5A5" opacity="0.75"/>' +
      '<path d="M90 110 Q100 120 110 110" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>',
      null
    ),

    zebra: svg(
      // Ears
      '<ellipse cx="64" cy="56" rx="12" ry="18" transform="rotate(-18 64 56)" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>' +
      '<ellipse cx="136" cy="56" rx="12" ry="18" transform="rotate(18 136 56)" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>' +
      // Mane
      '<rect x="92" y="34" width="16" height="26" rx="6" fill="#1E293B"/>' +
      // Head
      '<ellipse cx="100" cy="96" rx="42" ry="48" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>' +
      // Zebra stripes
      '<path d="M62 82 L82 88 M60 98 L80 102 M138 82 L118 88 M140 98 L120 102 M100 48 L100 68" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>' +
      // Muzzle
      '<ellipse cx="100" cy="126" rx="28" ry="18" fill="#E2E8F0" stroke="#1E293B" stroke-width="3.5"/>' +
      '<circle cx="90" cy="122" r="3.5" fill="#1E293B"/>' +
      '<circle cx="110" cy="122" r="3.5" fill="#1E293B"/>' +
      '<path d="M90 132 Q100 139 110 132" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>' +
      // Eyes
      '<circle cx="80" cy="92" r="6" fill="#1E293B"/>' +
      '<circle cx="120" cy="92" r="6" fill="#1E293B"/>' +
      '<circle cx="82" cy="90" r="2" fill="#FFFFFF"/>' +
      '<circle cx="122" cy="90" r="2" fill="#FFFFFF"/>',
      '#DCFCE7'
    ),

    coruja: svg(
      // Branch
      '<path d="M36 164 L164 164" stroke="#78350F" stroke-width="9" stroke-linecap="round"/>' +
      // Ear tufts
      '<polygon points="56,64 48,38 76,52" fill="#92400E" stroke="#451A03" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="144,64 152,38 124,52" fill="#92400E" stroke="#451A03" stroke-width="3.5" stroke-linejoin="round"/>' +
      // Body
      '<ellipse cx="100" cy="112" rx="48" ry="50" fill="#B45309" stroke="#451A03" stroke-width="4"/>' +
      // Belly
      '<ellipse cx="100" cy="128" rx="30" ry="28" fill="#FEF3C7"/>' +
      '<path d="M88 122 Q94 128 100 122 Q106 128 112 122 M86 136 Q93 142 100 136 Q107 142 114 136" fill="none" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>' +
      // Big owl eyes
      '<circle cx="78" cy="84" r="20" fill="#FFFFFF" stroke="#451A03" stroke-width="3.5"/>' +
      '<circle cx="122" cy="84" r="20" fill="#FFFFFF" stroke="#451A03" stroke-width="3.5"/>' +
      '<circle cx="80" cy="84" r="9" fill="#1E293B"/>' +
      '<circle cx="120" cy="84" r="9" fill="#1E293B"/>' +
      '<circle cx="83" cy="81" r="3" fill="#FFFFFF"/>' +
      '<circle cx="123" cy="81" r="3" fill="#FFFFFF"/>' +
      // Beak
      '<polygon points="93,96 107,96 100,110" fill="#FACC15" stroke="#CA8A04" stroke-width="3" stroke-linejoin="round"/>' +
      // Feet
      '<path d="M82 158 L82 166 M118 158 L118 166" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/>',
      '#EDE9FE'
    ),

    macaco: svg(
      // Curly tail
      '<path d="M138 148 Q174 140 166 108 Q160 92 148 102" fill="none" stroke="#92400E" stroke-width="10" stroke-linecap="round"/>' +
      // Ears
      '<circle cx="48" cy="84" r="18" fill="#B45309" stroke="#451A03" stroke-width="4"/>' +
      '<circle cx="152" cy="84" r="18" fill="#B45309" stroke="#451A03" stroke-width="4"/>' +
      '<circle cx="48" cy="84" r="10" fill="#FDE68A"/>' +
      '<circle cx="152" cy="84" r="10" fill="#FDE68A"/>' +
      // Body
      '<ellipse cx="100" cy="144" rx="38" ry="30" fill="#92400E" stroke="#451A03" stroke-width="4"/>' +
      '<ellipse cx="100" cy="146" rx="22" ry="18" fill="#FDE68A"/>' +
      // Head
      '<circle cx="100" cy="84" r="42" fill="#B45309" stroke="#451A03" stroke-width="4"/>' +
      // Tan face mask
      '<circle cx="84" cy="78" r="18" fill="#FEF3C7"/>' +
      '<circle cx="116" cy="78" r="18" fill="#FEF3C7"/>' +
      '<ellipse cx="100" cy="100" rx="32" ry="22" fill="#FEF3C7"/>' +
      // Eyes & nostrils
      '<circle cx="84" cy="78" r="6" fill="#1F2937"/>' +
      '<circle cx="116" cy="78" r="6" fill="#1F2937"/>' +
      '<circle cx="86" cy="76" r="2" fill="#FFFFFF"/>' +
      '<circle cx="118" cy="76" r="2" fill="#FFFFFF"/>' +
      '<circle cx="94" cy="96" r="3" fill="#78350F"/>' +
      '<circle cx="106" cy="96" r="3" fill="#78350F"/>' +
      '<path d="M84 106 Q100 118 116 106" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>',
      '#FEF9C3'
    ),

    peixe: svg(
      // Bubbles
      '<circle cx="38" cy="70" r="6" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2.5"/>' +
      '<circle cx="46" cy="50" r="4.5" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2"/>' +
      // Tail fin
      '<polygon points="134,100 172,68 172,132" fill="#FB923C" stroke="#C2410C" stroke-width="4" stroke-linejoin="round"/>' +
      // Top & bottom fins
      '<path d="M86 64 Q102 42 122 66 Z" fill="#FACC15" stroke="#C2410C" stroke-width="3.5"/>' +
      '<path d="M90 136 Q104 156 120 136 Z" fill="#FACC15" stroke="#C2410C" stroke-width="3.5"/>' +
      // Body
      '<ellipse cx="94" cy="100" rx="50" ry="38" fill="#FB923C" stroke="#C2410C" stroke-width="4"/>' +
      // Stripes
      '<path d="M92 66 Q102 100 92 134 M114 70 Q122 100 114 130" fill="none" stroke="#FDE047" stroke-width="7" stroke-linecap="round"/>' +
      // Eye & smile
      '<circle cx="68" cy="92" r="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>' +
      '<circle cx="66" cy="92" r="4" fill="#1E293B"/>' +
      '<path d="M48 106 Q58 114 66 108" fill="none" stroke="#7C2D12" stroke-width="3.5" stroke-linecap="round"/>',
      '#BAE6FD'
    ),

    pizza: svg(
      // Crust arc
      '<path d="M40 60 Q100 32 160 60 L150 76 Q100 54 50 76 Z" fill="#D97706" stroke="#92400E" stroke-width="4" stroke-linejoin="round"/>' +
      // Cheese triangle
      '<polygon points="50,74 150,74 100,168" fill="#FDE047" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>' +
      // Pepperoni slices
      '<circle cx="88" cy="96" r="11" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>' +
      '<circle cx="116" cy="102" r="10" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>' +
      '<circle cx="100" cy="132" r="10" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>' +
      // Basil leaves
      '<ellipse cx="76" cy="112" rx="6" ry="3.5" transform="rotate(-25 76 112)" fill="#22C55E"/>' +
      '<ellipse cx="114" cy="84" rx="6" ry="3.5" transform="rotate(20 114 84)" fill="#22C55E"/>',
      '#FFEDD5'
    ),

    queijo: svg(
      // Top wedge face
      '<polygon points="36,96 122,52 164,86 60,126" fill="#FEF08A" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>' +
      // Front side face
      '<polygon points="36,96 60,126 164,86 164,136 60,164 36,136" fill="#FACC15" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>' +
      // Cheese holes
      '<circle cx="82" cy="134" r="10" fill="#EAB308" stroke="#CA8A04" stroke-width="2.5"/>' +
      '<circle cx="122" cy="122" r="12" fill="#EAB308" stroke="#CA8A04" stroke-width="2.5"/>' +
      '<circle cx="146" cy="110" r="7" fill="#EAB308" stroke="#CA8A04" stroke-width="2"/>' +
      '<ellipse cx="104" cy="84" rx="10" ry="6" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>',
      '#FEF9C3'
    ),

    morango: svg(
      // Green leaves on top
      '<path d="M100 54 Q76 34 62 54 Q82 64 100 58 Q118 64 138 54 Q124 34 100 54 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M100 32 L100 52" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>' +
      // Strawberry body
      '<path d="M54 74 Q54 56 100 56 Q146 56 146 74 Q146 134 100 164 Q54 134 54 74 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="4"/>' +
      // Seeds
      '<circle cx="76" cy="86" r="3" fill="#FEF08A"/>' +
      '<circle cx="100" cy="82" r="3" fill="#FEF08A"/>' +
      '<circle cx="124" cy="86" r="3" fill="#FEF08A"/>' +
      '<circle cx="86" cy="110" r="3" fill="#FEF08A"/>' +
      '<circle cx="114" cy="110" r="3" fill="#FEF08A"/>' +
      '<circle cx="100" cy="134" r="3" fill="#FEF08A"/>' +
      // Cute smile
      '<circle cx="86" cy="96" r="4.5" fill="#450A0A"/>' +
      '<circle cx="114" cy="96" r="4.5" fill="#450A0A"/>' +
      '<path d="M92 106 Q100 113 108 106" fill="none" stroke="#450A0A" stroke-width="3" stroke-linecap="round"/>',
      '#FFE4E6'
    ),

    cenoura: svg(
      // Leafy green tops
      '<path d="M126 62 Q144 26 160 40 Q148 58 132 66" fill="#22C55E" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M122 58 Q122 24 140 30 Q138 50 128 64" fill="#4ADE80" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M132 68 Q166 56 168 74 Q150 82 130 74" fill="#4ADE80" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>' +
      // Orange carrot body (diagonal)
      '<path d="M114 54 Q142 64 134 92 L58 164 Q44 170 40 154 Z" fill="#FB923C" stroke="#C2410C" stroke-width="4" stroke-linejoin="round"/>' +
      // Carrot lines
      '<path d="M94 84 L106 96 M76 108 L86 118 M60 132 L68 140" stroke="#C2410C" stroke-width="3.5" stroke-linecap="round"/>',
      '#ECFCCB'
    ),

    carro: svg(
      // Road line
      '<path d="M28 152 L172 152" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>' +
      // Cabin
      '<path d="M60 94 L76 62 L128 62 L144 94 Z" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>' +
      // Windows
      '<polygon points="72,90 82,70 100,70 100,90" fill="#BAE6FD" stroke="#0369A1" stroke-width="3"/>' +
      '<polygon points="106,90 106,70 124,70 134,90" fill="#BAE6FD" stroke="#0369A1" stroke-width="3"/>' +
      // Car body
      '<rect x="34" y="92" width="132" height="42" rx="16" fill="#EF4444" stroke="#991B1B" stroke-width="4"/>' +
      // Headlight
      '<circle cx="156" cy="112" r="7" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5"/>' +
      // Wheels
      '<circle cx="66" cy="136" r="18" fill="#334155" stroke="#0F172A" stroke-width="4"/>' +
      '<circle cx="66" cy="136" r="8" fill="#E2E8F0"/>' +
      '<circle cx="134" cy="136" r="18" fill="#334155" stroke="#0F172A" stroke-width="4"/>' +
      '<circle cx="134" cy="136" r="8" fill="#E2E8F0"/>',
      '#E0F2FE'
    ),

    barco: svg(
      // Water
      '<path d="M26 148 Q50 138 74 148 Q98 158 122 148 Q146 138 174 148" fill="none" stroke="#0284C7" stroke-width="6" stroke-linecap="round"/>' +
      // Mast
      '<line x1="98" y1="38" x2="98" y2="118" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>' +
      // Sails
      '<polygon points="94,44 94,110 52,110" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="102,52 102,110 144,110" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5" stroke-linejoin="round"/>' +
      // Hull
      '<polygon points="42,118 158,118 140,148 60,148" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>',
      '#BAE6FD'
    ),

    livro: svg(
      // Book back cover
      '<rect x="34" y="54" width="132" height="98" rx="10" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>' +
      // Left & right open pages
      '<path d="M44 50 Q72 44 100 58 L100 146 Q72 134 44 142 Z" fill="#FFFFFF" stroke="#64748B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M156 50 Q128 44 100 58 L100 146 Q128 134 156 142 Z" fill="#F8FAFC" stroke="#64748B" stroke-width="3.5" stroke-linejoin="round"/>' +
      // Text lines & star
      '<path d="M56 76 L86 76 M56 92 L86 92 M56 108 L80 108" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>' +
      '<polygon points="128,76 132,85 142,86 134,92 136,102 128,97 120,102 122,92 114,86 124,85" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>' +
      '<path d="M114 116 L144 116" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>',
      '#DBEAFE'
    ),

    coroa: svg(
      // Crown body
      '<polygon points="36,144 36,68 68,100 100,48 132,100 164,68 164,144" fill="#FACC15" stroke="#B45309" stroke-width="4.5" stroke-linejoin="round"/>' +
      // Base band
      '<rect x="36" y="132" width="128" height="20" rx="6" fill="#F59E0B" stroke="#B45309" stroke-width="4"/>' +
      // Top pearls
      '<circle cx="36" cy="64" r="8" fill="#FEF08A" stroke="#B45309" stroke-width="3"/>' +
      '<circle cx="100" cy="44" r="9" fill="#FEF08A" stroke="#B45309" stroke-width="3"/>' +
      '<circle cx="164" cy="64" r="8" fill="#FEF08A" stroke="#B45309" stroke-width="3"/>' +
      // Jewels
      '<circle cx="68" cy="142" r="5" fill="#38BDF8"/>' +
      '<circle cx="100" cy="142" r="6" fill="#EF4444"/>' +
      '<circle cx="132" cy="142" r="5" fill="#22C55E"/>',
      '#F3E8FF'
    ),

    folha: svg(
      // Leaf shape
      '<path d="M48 148 Q46 60 152 44 Q144 150 48 148 Z" fill="#4ADE80" stroke="#15803D" stroke-width="4.5" stroke-linejoin="round"/>' +
      // Stem & veins
      '<path d="M34 162 Q88 112 138 60" fill="none" stroke="#15803D" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M74 122 L70 96 M98 98 L94 74 M82 114 L112 116 M106 90 L128 92" stroke="#15803D" stroke-width="3.5" stroke-linecap="round"/>',
      '#ECFCCB'
    ),

    onda: svg(
      // Big curled wave
      '<path d="M26 138 Q48 64 112 62 Q144 62 144 88 Q144 106 122 104 Q110 102 114 90 Q100 84 86 102 Q76 116 96 136 L174 136 L174 162 L26 162 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="4" stroke-linejoin="round"/>' +
      // White foam curl
      '<path d="M112 62 Q144 62 144 88 Q134 94 126 86 Q128 74 112 72" fill="#FFFFFF" stroke="#0369A1" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="156" cy="76" r="5" fill="#FFFFFF"/>' +
      '<circle cx="164" cy="96" r="4" fill="#FFFFFF"/>',
      '#E0F2FE'
    ),

    ilha: svg(
      // Ocean water
      '<rect x="26" y="136" width="148" height="32" rx="14" fill="#38BDF8" stroke="#0284C7" stroke-width="3.5"/>' +
      // Sand mound
      '<path d="M44 142 Q100 100 156 142 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>' +
      // Palm trunk
      '<path d="M98 122 Q92 86 108 62" fill="none" stroke="#92400E" stroke-width="10" stroke-linecap="round"/>' +
      // Palm fronds
      '<path d="M108 62 Q76 44 62 66 Q84 68 108 62 Z" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
      '<path d="M108 62 Q140 44 154 66 Q132 68 108 62 Z" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
      '<path d="M108 62 Q104 32 126 36 Q122 52 108 62 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>',
      '#E0F2FE'
    ),

    cacto: svg(
      // Terracotta pot
      '<polygon points="68,128 132,128 124,168 76,168" fill="#FB923C" stroke="#9A3412" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="62" y="120" width="76" height="14" rx="5" fill="#F97316" stroke="#9A3412" stroke-width="3.5"/>' +
      // Left & right cactus arms
      '<path d="M84 96 L64 96 Q54 96 54 84 L54 68 Q54 58 64 58 Q74 58 74 68 L74 82 L84 82" fill="#4ADE80" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M116 104 L136 104 Q146 104 146 92 L146 74 Q146 64 136 64 Q126 64 126 74 L126 90 L116 90" fill="#4ADE80" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>' +
      // Main cactus trunk
      '<rect x="82" y="46" width="36" height="74" rx="18" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      // Flower on top
      '<circle cx="100" cy="40" r="8" fill="#FB7185" stroke="#BE123C" stroke-width="2.5"/>' +
      // Cute face
      '<circle cx="92" cy="76" r="3.5" fill="#14532D"/>' +
      '<circle cx="108" cy="76" r="3.5" fill="#14532D"/>' +
      '<path d="M95 85 Q100 90 105 85" fill="none" stroke="#14532D" stroke-width="2.5" stroke-linecap="round"/>',
      '#FEF3C7'
    ),

    leao: svg(
      // Mane
      '<circle cx="100" cy="96" r="56" fill="#D97706" stroke="#92400E" stroke-width="4"/>' +
      '<circle cx="56" cy="64" r="14" fill="#D97706"/>' +
      '<circle cx="144" cy="64" r="14" fill="#D97706"/>' +
      '<circle cx="100" cy="42" r="14" fill="#D97706"/>' +
      '<circle cx="56" cy="128" r="14" fill="#D97706"/>' +
      '<circle cx="144" cy="128" r="14" fill="#D97706"/>' +
      // Ears
      '<circle cx="66" cy="56" r="13" fill="#FBBF24" stroke="#92400E" stroke-width="3.5"/>' +
      '<circle cx="134" cy="56" r="13" fill="#FBBF24" stroke="#92400E" stroke-width="3.5"/>' +
      // Face
      '<circle cx="100" cy="98" r="38" fill="#FCD34D" stroke="#B45309" stroke-width="3.5"/>' +
      '<ellipse cx="100" cy="112" rx="18" ry="13" fill="#FEF3C7"/>' +
      // Eyes
      '<circle cx="84" cy="88" r="6" fill="#1F2937"/>' +
      '<circle cx="116" cy="88" r="6" fill="#1F2937"/>' +
      '<circle cx="86" cy="86" r="2" fill="#FFFFFF"/>' +
      '<circle cx="118" cy="86" r="2" fill="#FFFFFF"/>' +
      // Nose & Smile
      '<polygon points="93,102 107,102 100,110" fill="#92400E"/>' +
      '<path d="M100 110 Q93 118 87 114 M100 110 Q107 118 113 114" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>',
      '#FEF3C7'
    ),

    coelho: svg(
      // Long ears
      '<ellipse cx="76" cy="54" rx="14" ry="38" transform="rotate(-10 76 54)" fill="#F8FAFC" stroke="#64748B" stroke-width="4"/>' +
      '<ellipse cx="124" cy="54" rx="14" ry="38" transform="rotate(10 124 54)" fill="#F8FAFC" stroke="#64748B" stroke-width="4"/>' +
      '<ellipse cx="76" cy="56" rx="7" ry="26" transform="rotate(-10 76 56)" fill="#FDA4AF"/>' +
      '<ellipse cx="124" cy="56" rx="7" ry="26" transform="rotate(10 124 56)" fill="#FDA4AF"/>' +
      // Body & Head
      '<ellipse cx="100" cy="148" rx="36" ry="26" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>' +
      '<circle cx="100" cy="108" r="38" fill="#FFFFFF" stroke="#64748B" stroke-width="4"/>' +
      // Eyes & Cheeks
      '<circle cx="84" cy="102" r="6" fill="#1F2937"/>' +
      '<circle cx="116" cy="102" r="6" fill="#1F2937"/>' +
      '<circle cx="86" cy="100" r="2" fill="#FFFFFF"/>' +
      '<circle cx="118" cy="100" r="2" fill="#FFFFFF"/>' +
      '<circle cx="70" cy="114" r="6" fill="#FCA5A5" opacity="0.7"/>' +
      '<circle cx="130" cy="114" r="6" fill="#FCA5A5" opacity="0.7"/>' +
      // Nose & Whiskers
      '<polygon points="94,114 106,114 100,120" fill="#FB7185"/>' +
      '<path d="M100 120 Q94 127 89 124 M100 120 Q106 127 111 124" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>',
      '#FCE7F3'
    ),

    galinha: svg(
      // Comb
      '<path d="M84 54 Q88 34 100 44 Q108 30 118 46 Q128 38 126 56 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>' +
      // Body & Tail
      '<path d="M52 118 Q40 94 58 88 Q64 106 72 114 Z" fill="#FDE68A" stroke="#B45309" stroke-width="3.5"/>' +
      '<ellipse cx="102" cy="126" rx="46" ry="38" fill="#FFFBEB" stroke="#B45309" stroke-width="4"/>' +
      // Head
      '<circle cx="106" cy="82" r="28" fill="#FFFBEB" stroke="#B45309" stroke-width="4"/>' +
      // Wing
      '<path d="M86 120 Q116 112 126 134 Q106 148 84 134 Z" fill="#FDE68A" stroke="#B45309" stroke-width="3.5"/>' +
      // Beak & Wattle
      '<polygon points="130,78 152,85 130,92" fill="#F97316" stroke="#9A3412" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="128" cy="96" r="6" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>' +
      // Eye
      '<circle cx="114" cy="76" r="5.5" fill="#1F2937"/>' +
      '<circle cx="115.5" cy="74.5" r="2" fill="#FFFFFF"/>' +
      // Feet
      '<path d="M90 164 L90 176 M82 176 L98 176 M114 164 L114 176 M106 176 L122 176" stroke="#EA580C" stroke-width="4" stroke-linecap="round"/>',
      '#FEF3C7'
    ),

    passaro: svg(
      // Branch
      '<path d="M28 158 Q100 148 172 156" fill="none" stroke="#92400E" stroke-width="10" stroke-linecap="round"/>' +
      // Tail
      '<polygon points="64,126 32,140 44,114" fill="#0284C7" stroke="#075985" stroke-width="3.5" stroke-linejoin="round"/>' +
      // Body
      '<ellipse cx="102" cy="116" rx="42" ry="32" fill="#38BDF8" stroke="#0369A1" stroke-width="4"/>' +
      // Belly
      '<ellipse cx="112" cy="126" rx="24" ry="18" fill="#E0F2FE"/>' +
      // Wing
      '<path d="M74 108 Q106 94 114 120 Q90 132 72 120 Z" fill="#0EA5E9" stroke="#0369A1" stroke-width="3.5"/>' +
      // Head
      '<circle cx="126" cy="82" r="26" fill="#38BDF8" stroke="#0369A1" stroke-width="4"/>' +
      // Beak
      '<polygon points="150,78 172,84 150,92" fill="#FACC15" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>' +
      // Eye
      '<circle cx="134" cy="76" r="5.5" fill="#1F2937"/>' +
      '<circle cx="135.5" cy="74.5" r="2" fill="#FFFFFF"/>' +
      // Legs
      '<path d="M96 146 L96 154 M112 146 L112 154" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>',
      '#E0F2FE'
    ),

    maca: svg(
      // Stem & Leaf
      '<path d="M100 58 Q100 38 110 30" fill="none" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M104 48 Q128 32 140 46 Q124 62 104 48 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      // Apple body
      '<path d="M100 62 C72 52 42 74 44 112 C46 146 72 170 92 166 C98 164 102 164 108 166 C128 170 154 146 156 112 C158 74 128 52 100 62 Z" fill="#EF4444" stroke="#991B1B" stroke-width="4.5"/>' +
      // Shine
      '<path d="M64 84 Q58 102 64 118" fill="none" stroke="#FCA5A5" stroke-width="6" stroke-linecap="round"/>',
      '#FEE2E2'
    ),

    cafe: svg(
      // Steam
      '<path d="M74 56 Q68 42 78 30 M96 52 Q90 38 100 26 M118 56 Q112 42 122 30" fill="none" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>' +
      // Saucer
      '<ellipse cx="96" cy="156" rx="58" ry="14" fill="#F8FAFC" stroke="#475569" stroke-width="4"/>' +
      // Handle
      '<path d="M138 84 Q166 84 166 108 Q166 130 136 130" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M138 84 Q166 84 166 108 Q166 130 136 130" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>' +
      // Cup
      '<path d="M52 72 L140 72 L132 138 Q128 152 96 152 Q64 152 60 138 Z" fill="#FFFFFF" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>' +
      // Coffee top
      '<ellipse cx="96" cy="72" rx="44" ry="11" fill="#78350F" stroke="#451A03" stroke-width="3.5"/>',
      '#FEF3C7'
    ),

    pessego: svg(
      // Stem & Leaf
      '<path d="M100 56 L100 36" fill="none" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M100 48 Q126 30 142 46 Q124 64 100 48 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      // Peach body
      '<path d="M100 62 C68 54 44 82 48 118 C52 150 80 168 100 168 C120 168 148 150 152 118 C156 82 132 54 100 62 Z" fill="#FB923C" stroke="#C2410C" stroke-width="4.5"/>' +
      '<path d="M100 64 Q88 110 100 166" fill="none" stroke="#EA580C" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="74" cy="96" r="12" fill="#FDBA74" opacity="0.7"/>',
      '#FFEDD5'
    ),

    milho: svg(
      // Cob
      '<ellipse cx="100" cy="88" rx="30" ry="56" fill="#FACC15" stroke="#B45309" stroke-width="4"/>' +
      // Kernel grid lines
      '<path d="M84 46 L84 128 M100 34 L100 136 M116 46 L116 128 M74 68 L126 68 M72 90 L128 90 M74 112 L126 112" stroke="#D97706" stroke-width="2.5" opacity="0.65"/>' +
      // Husks
      '<path d="M72 86 Q44 124 88 168 Q78 134 86 106 Z" fill="#4ADE80" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M128 86 Q156 124 112 168 Q122 134 114 106 Z" fill="#22C55E" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M84 124 Q100 144 116 124 L108 168 L92 168 Z" fill="#86EFAC" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>',
      '#FEF9C3'
    ),

    chave: svg(
      '<g transform="rotate(-30 100 100)">' +
      // Key bow
      '<circle cx="66" cy="100" r="28" fill="#FACC15" stroke="#B45309" stroke-width="4.5"/>' +
      '<circle cx="66" cy="100" r="11" fill="#FEF9C3" stroke="#B45309" stroke-width="3.5"/>' +
      // Blade & teeth
      '<rect x="92" y="92" width="68" height="16" rx="6" fill="#FACC15" stroke="#B45309" stroke-width="4"/>' +
      '<rect x="128" y="108" width="12" height="16" rx="3" fill="#FACC15" stroke="#B45309" stroke-width="3.5"/>' +
      '<rect x="146" y="108" width="12" height="22" rx="3" fill="#FACC15" stroke="#B45309" stroke-width="3.5"/>' +
      '</g>',
      '#FEF3C7'
    ),

    chapeu: svg(
      // Brim
      '<ellipse cx="100" cy="134" rx="74" ry="22" fill="#FDE047" stroke="#B45309" stroke-width="4.5"/>' +
      // Crown
      '<path d="M58 130 L68 68 Q100 54 132 68 L142 130 Q100 142 58 130 Z" fill="#FACC15" stroke="#B45309" stroke-width="4.5" stroke-linejoin="round"/>' +
      // Ribbon
      '<path d="M61 114 Q100 124 139 114 L141 128 Q100 138 59 128 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>',
      '#FEF9C3'
    ),

    oculos: svg(
      // Temples
      '<path d="M40 94 L56 70 Q64 62 72 68 M160 94 L144 70 Q136 62 128 68" fill="none" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>' +
      // Bridge
      '<path d="M88 104 Q100 94 112 104" fill="none" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>' +
      // Left & Right frames
      '<circle cx="64" cy="108" r="28" fill="#BAE6FD" stroke="#1D4ED8" stroke-width="7"/>' +
      '<circle cx="136" cy="108" r="28" fill="#BAE6FD" stroke="#1D4ED8" stroke-width="7"/>' +
      // Glare
      '<path d="M50 96 L64 88 M122 96 L136 88" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
      '#E0F2FE'
    ),

    torre: svg(
      // Flag
      '<line x1="100" y1="26" x2="100" y2="54" stroke="#475569" stroke-width="4" stroke-linecap="round"/>' +
      '<polygon points="100,26 130,36 100,46" fill="#EF4444" stroke="#991B1B" stroke-width="2.5" stroke-linejoin="round"/>' +
      // Roof
      '<polygon points="62,80 100,48 138,80" fill="#FB7185" stroke="#9F1239" stroke-width="4" stroke-linejoin="round"/>' +
      // Tower body
      '<rect x="68" y="80" width="64" height="86" rx="4" fill="#E2E8F0" stroke="#475569" stroke-width="4"/>' +
      // Battlements
      '<rect x="62" y="76" width="18" height="14" rx="2" fill="#CBD5E1" stroke="#475569" stroke-width="3"/>' +
      '<rect x="91" y="76" width="18" height="14" rx="2" fill="#CBD5E1" stroke="#475569" stroke-width="3"/>' +
      '<rect x="120" y="76" width="18" height="14" rx="2" fill="#CBD5E1" stroke="#475569" stroke-width="3"/>' +
      // Window & Door
      '<path d="M88 166 L88 136 Q100 124 112 136 L112 166 Z" fill="#92400E" stroke="#451A03" stroke-width="3.5"/>' +
      '<rect x="92" y="100" width="16" height="20" rx="8" fill="#38BDF8" stroke="#475569" stroke-width="3"/>',
      '#F1F5F9'
    ),

    chuva: svg(
      // Cloud
      '<path d="M54 106 C36 106 30 84 46 74 C48 52 76 42 96 54 C112 40 144 48 148 74 C166 78 164 106 144 106 Z" fill="#CBD5E1" stroke="#475569" stroke-width="4.5" stroke-linejoin="round"/>' +
      // Raindrops
      '<path d="M66 120 Q56 138 66 144 Q76 138 66 120 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>' +
      '<path d="M100 126 Q90 144 100 150 Q110 144 100 126 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>' +
      '<path d="M134 120 Q124 138 134 144 Q144 138 134 120 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>' +
      '<path d="M82 148 Q74 162 82 168 Q90 162 82 148 Z" fill="#60A5FA" stroke="#0284C7" stroke-width="2.5"/>' +
      '<path d="M118 148 Q110 162 118 168 Q126 162 118 148 Z" fill="#60A5FA" stroke="#0284C7" stroke-width="2.5"/>',
      '#E0F2FE'
    ),

    arvore: svg(
      // Trunk
      '<path d="M86 168 L90 112 L110 112 L114 168 Z" fill="#A16207" stroke="#713F12" stroke-width="4" stroke-linejoin="round"/>' +
      // Foliage
      '<circle cx="72" cy="96" r="30" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<circle cx="128" cy="96" r="30" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<circle cx="100" cy="64" r="34" fill="#22C55E" stroke="#15803D" stroke-width="4"/>' +
      '<circle cx="100" cy="92" r="30" fill="#4ADE80"/>' +
      // Little fruits
      '<circle cx="84" cy="76" r="6" fill="#EF4444"/>' +
      '<circle cx="118" cy="90" r="6" fill="#EF4444"/>' +
      '<circle cx="96" cy="104" r="6" fill="#EF4444"/>',
      '#DCFCE7'
    ),

    ninho: svg(
      // Eggs
      '<ellipse cx="82" cy="100" rx="16" ry="22" transform="rotate(-12 82 100)" fill="#BAE6FD" stroke="#0284C7" stroke-width="3.5"/>' +
      '<ellipse cx="118" cy="100" rx="16" ry="22" transform="rotate(12 118 100)" fill="#BAE6FD" stroke="#0284C7" stroke-width="3.5"/>' +
      '<ellipse cx="100" cy="96" rx="16" ry="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="3.5"/>' +
      // Nest bowl
      '<path d="M40 110 Q44 160 100 160 Q156 160 160 110 Q130 124 100 124 Q70 124 40 110 Z" fill="#B45309" stroke="#78350F" stroke-width="4" stroke-linejoin="round"/>' +
      // Twigs texture
      '<path d="M52 126 Q100 142 148 126 M58 140 Q100 154 142 140" fill="none" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>',
      '#FEF3C7'
    ),

    terra: svg(
      // Ocean globe
      '<circle cx="100" cy="100" r="64" fill="#38BDF8" stroke="#0369A1" stroke-width="4.5"/>' +
      // Continents
      '<path d="M56 76 Q74 58 96 66 Q104 82 88 94 Q98 112 82 132 Q62 128 54 104 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M118 60 Q144 68 148 92 Q132 106 116 96 Q110 78 118 60 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M116 116 Q136 112 142 134 Q126 150 110 138 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>',
      '#E0F2FE'
    ),

    tatu: svg(
      '<ellipse cx="100" cy="158" rx="64" ry="12" fill="#E7E5E4"/>' +
      '<path d="M44 134 Q42 74 100 72 Q150 74 152 134 Z" fill="#A8A29E" stroke="#57534E" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M74 75 Q74 105 74 134 M96 72 Q96 105 96 134 M118 74 Q118 105 118 134" stroke="#57534E" stroke-width="3.5"/>' +
      '<path d="M142 108 L174 120 Q176 134 150 134 L138 134 Z" fill="#D6D3D1" stroke="#57534E" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="136" cy="94" rx="8" ry="14" transform="rotate(15 136 94)" fill="#D6D3D1" stroke="#57534E" stroke-width="3.5"/>' +
      '<circle cx="154" cy="116" r="4" fill="#1F2937"/>' +
      '<rect x="66" y="134" width="14" height="20" rx="5" fill="#78716C" stroke="#57534E" stroke-width="3"/>' +
      '<rect x="114" y="134" width="14" height="20" rx="5" fill="#78716C" stroke="#57534E" stroke-width="3"/>',
      '#F5F5F4'
    ),

    girafa: svg(
      '<path d="M84 166 L94 74 L114 74 L124 166 Z" fill="#FDE047" stroke="#B45309" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="104" cy="108" r="7" fill="#D97706"/>' +
      '<circle cx="96" cy="134" r="8" fill="#D97706"/>' +
      '<circle cx="112" cy="148" r="6" fill="#D97706"/>' +
      '<line x1="92" y1="48" x2="88" y2="30" stroke="#B45309" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="116" y1="48" x2="120" y2="30" stroke="#B45309" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="88" cy="28" r="5" fill="#B45309"/>' +
      '<circle cx="120" cy="28" r="5" fill="#B45309"/>' +
      '<ellipse cx="76" cy="54" rx="14" ry="8" transform="rotate(-20 76 54)" fill="#FDE047" stroke="#B45309" stroke-width="3.5"/>' +
      '<ellipse cx="132" cy="54" rx="14" ry="8" transform="rotate(20 132 54)" fill="#FDE047" stroke="#B45309" stroke-width="3.5"/>' +
      '<ellipse cx="104" cy="64" rx="28" ry="26" fill="#FDE047" stroke="#B45309" stroke-width="4"/>' +
      '<ellipse cx="104" cy="76" rx="22" ry="14" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/>' +
      '<circle cx="92" cy="58" r="4.5" fill="#1F2937"/>' +
      '<circle cx="116" cy="58" r="4.5" fill="#1F2937"/>' +
      '<circle cx="96" cy="74" r="2.5" fill="#92400E"/>' +
      '<circle cx="112" cy="74" r="2.5" fill="#92400E"/>',
      '#FEF9C3'
    ),

    baleia: svg(
      '<path d="M100 58 Q88 40 74 48 M104 58 Q116 40 130 48" fill="none" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M36 122 C36 78 134 74 146 112 C154 114 166 96 172 104 C174 118 158 124 150 124 C158 134 170 140 162 148 C150 152 142 134 136 132 C120 150 40 152 36 122 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M44 130 Q84 146 126 134 Q102 148 54 142 Z" fill="#E0F2FE"/>' +
      '<circle cx="64" cy="110" r="5.5" fill="#1F2937"/>' +
      '<circle cx="65.5" cy="108.5" r="2" fill="#FFFFFF"/>' +
      '<path d="M50 124 Q64 132 78 124" fill="none" stroke="#0369A1" stroke-width="3" stroke-linecap="round"/>',
      '#E0F2FE'
    ),

    tigre: svg(
      '<circle cx="60" cy="60" r="15" fill="#FB923C" stroke="#9A3412" stroke-width="4"/>' +
      '<circle cx="140" cy="60" r="15" fill="#FB923C" stroke="#9A3412" stroke-width="4"/>' +
      '<circle cx="100" cy="102" r="46" fill="#FB923C" stroke="#9A3412" stroke-width="4"/>' +
      '<ellipse cx="100" cy="116" rx="22" ry="15" fill="#FFF7ED"/>' +
      '<path d="M92 58 L92 72 M100 56 L100 74 M108 58 L108 72 M56 96 L72 98 M58 110 L74 108 M144 96 L128 98 M142 110 L126 108" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="82" cy="96" r="6" fill="#1F2937"/>' +
      '<circle cx="118" cy="96" r="6" fill="#1F2937"/>' +
      '<circle cx="84" cy="94" r="2" fill="#FFFFFF"/>' +
      '<circle cx="120" cy="94" r="2" fill="#FFFFFF"/>' +
      '<polygon points="93,108 107,108 100,115" fill="#1E293B"/>' +
      '<path d="M100 115 Q93 123 87 119 M100 115 Q107 123 113 119" fill="none" stroke="#7C2D12" stroke-width="3" stroke-linecap="round"/>',
      '#FFEDD5'
    ),

    abelha: svg(
      '<ellipse cx="82" cy="70" rx="20" ry="26" transform="rotate(-24 82 70)" fill="#E0F2FE" stroke="#0284C7" stroke-width="3.5"/>' +
      '<ellipse cx="118" cy="70" rx="20" ry="26" transform="rotate(24 118 70)" fill="#E0F2FE" stroke="#0284C7" stroke-width="3.5"/>' +
      '<ellipse cx="100" cy="114" rx="44" ry="32" fill="#FACC15" stroke="#854D0E" stroke-width="4"/>' +
      '<path d="M84 84 L84 144 M104 82 L104 146 M124 88 L124 140" stroke="#1E293B" stroke-width="9"/>' +
      '<polygon points="142,110 162,114 142,118" fill="#1E293B"/>' +
      '<path d="M58 92 Q48 76 40 80 M66 86 Q60 70 52 72" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="66" cy="108" r="5" fill="#1E293B"/>' +
      '<path d="M58 122 Q68 128 76 122" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>',
      '#FEF9C3'
    ),

    aranha: svg(
      '<line x1="100" y1="24" x2="100" y2="74" stroke="#94A3B8" stroke-width="3"/>' +
      '<path d="M74 96 L40 74 L30 92 M72 106 L34 102 L26 122 M74 116 L38 128 L34 148 M80 124 L52 146 L52 164" fill="none" stroke="#334155" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M126 96 L160 74 L170 92 M128 106 L166 102 L174 122 M126 116 L162 128 L166 148 M120 124 L148 146 L148 164" fill="none" stroke="#334155" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="106" r="32" fill="#475569" stroke="#1E293B" stroke-width="4"/>' +
      '<circle cx="88" cy="104" r="8" fill="#FFFFFF"/>' +
      '<circle cx="112" cy="104" r="8" fill="#FFFFFF"/>' +
      '<circle cx="89" cy="105" r="4" fill="#1F2937"/>' +
      '<circle cx="111" cy="105" r="4" fill="#1F2937"/>' +
      '<path d="M90 122 Q100 130 110 122" fill="none" stroke="#E2E8F0" stroke-width="3" stroke-linecap="round"/>',
      '#F1F5F9'
    ),

    jacare: svg(
      '<path d="M30 136 Q66 154 114 140 L166 128 Q174 114 156 108 L112 106 Q98 84 78 88 Q62 92 60 108 Q36 116 30 136 Z" fill="#22C55E" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M56 108 L64 98 L72 106 M76 102 L84 92 L92 102" fill="#4ADE80" stroke="#15803D" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="104" cy="96" r="10" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
      '<circle cx="105" cy="95" r="4.5" fill="#1F2937"/>' +
      '<polygon points="122,126 127,134 132,126 138,134 144,126 150,134 156,126" fill="#FFFFFF"/>' +
      '<path d="M116 126 L162 124" stroke="#14532D" stroke-width="3" stroke-linecap="round"/>',
      '#DCFCE7'
    ),

    tubarao: svg(
      '<polygon points="94,76 112,40 124,78" fill="#64748B" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M36 114 C44 76 128 74 144 108 C154 112 168 92 174 98 C174 114 160 120 152 120 C160 128 172 136 164 144 C152 146 144 128 138 128 C118 148 42 146 36 114 Z" fill="#94A3B8" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M44 124 Q84 142 126 130 Q98 144 52 136 Z" fill="#F8FAFC"/>' +
      '<circle cx="62" cy="106" r="5.5" fill="#1F2937"/>' +
      '<circle cx="63.5" cy="104.5" r="1.8" fill="#FFFFFF"/>' +
      '<path d="M90 106 L90 122 M98 106 L98 122" stroke="#475569" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M46 124 L68 126" stroke="#334155" stroke-width="3" stroke-linecap="round"/>',
      '#E0F2FE'
    ),

    coco: svg(
      '<circle cx="100" cy="108" r="52" fill="#78350F" stroke="#451A03" stroke-width="4.5"/>' +
      '<path d="M62 78 Q100 104 138 78 L128 64 Q100 76 72 64 Z" fill="#FFFFFF" stroke="#451A03" stroke-width="3.5"/>' +
      '<ellipse cx="100" cy="70" rx="32" ry="12" fill="#E0F2FE" stroke="#451A03" stroke-width="3"/>' +
      '<path d="M108 72 L134 32 L152 38" fill="none" stroke="#EF4444" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="82" cy="122" r="5" fill="#451A03"/>' +
      '<circle cx="96" cy="134" r="5" fill="#451A03"/>',
      '#FEF3C7'
    ),

    caju: svg(
      '<path d="M88 52 Q112 36 132 54 Q114 70 88 52 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      '<path d="M74 64 C56 64 52 104 66 134 C76 154 124 154 134 134 C148 104 144 64 126 64 C112 64 88 64 74 64 Z" fill="#FB923C" stroke="#C2410C" stroke-width="4"/>' +
      '<path d="M98 148 Q98 172 118 172 Q130 172 126 158 Q116 148 98 148 Z" fill="#A16207" stroke="#713F12" stroke-width="3.5"/>',
      '#FFEDD5'
    ),

    abacate: svg(
      '<path d="M100 36 C78 36 62 72 56 104 C50 142 72 168 100 168 C128 168 150 142 144 104 C138 72 122 36 100 36 Z" fill="#15803D" stroke="#14532D" stroke-width="4.5"/>' +
      '<path d="M100 46 C84 46 70 76 65 104 C60 136 78 158 100 158 C122 158 140 136 135 104 C130 76 116 46 100 46 Z" fill="#BEF264"/>' +
      '<circle cx="100" cy="122" r="24" fill="#92400E" stroke="#78350F" stroke-width="3.5"/>' +
      '<circle cx="92" cy="114" r="6" fill="#B45309" opacity="0.7"/>',
      '#ECFCCB'
    ),

    manga: svg(
      '<path d="M104 50 L104 34" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M104 46 Q128 30 144 46 Q124 62 104 46 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      '<path d="M84 54 C54 60 44 104 58 140 C72 170 116 172 138 142 C156 116 146 74 124 58 C110 48 98 50 84 54 Z" fill="#FACC15" stroke="#B45309" stroke-width="4.5"/>' +
      '<path d="M62 82 Q58 112 74 134" fill="none" stroke="#FB7185" stroke-width="10" stroke-linecap="round" opacity="0.55"/>',
      '#FEF3C7'
    ),

    limao: svg(
      '<path d="M104 54 Q124 34 142 48 Q126 66 104 54 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      '<circle cx="98" cy="108" r="52" fill="#22C55E" stroke="#15803D" stroke-width="4.5"/>' +
      '<circle cx="82" cy="90" r="8" fill="#86EFAC" opacity="0.7"/>' +
      '<circle cx="118" cy="126" r="4" fill="#15803D" opacity="0.4"/>' +
      '<circle cx="84" cy="130" r="3" fill="#15803D" opacity="0.4"/>',
      '#DCFCE7'
    ),

    picole: svg(
      '<rect x="90" y="122" width="20" height="48" rx="9" fill="#FDE68A" stroke="#B45309" stroke-width="4"/>' +
      '<path d="M66 128 L66 72 Q66 36 100 36 Q134 36 134 72 L134 128 Z" fill="#FB7185" stroke="#BE123C" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M68 94 L132 94 L132 126 L68 126 Z" fill="#FACC15"/>' +
      '<path d="M66 128 L134 128" stroke="#BE123C" stroke-width="4"/>' +
      '<line x1="84" y1="58" x2="84" y2="112" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.55"/>',
      '#FFE4E6'
    ),

    bolacha: svg(
      '<circle cx="100" cy="100" r="54" fill="#FBBF24" stroke="#92400E" stroke-width="4.5"/>' +
      '<circle cx="100" cy="100" r="44" fill="none" stroke="#D97706" stroke-width="2.5" stroke-dasharray="6 6"/>' +
      '<circle cx="82" cy="80" r="6.5" fill="#78350F"/>' +
      '<circle cx="118" cy="84" r="7" fill="#78350F"/>' +
      '<circle cx="96" cy="106" r="6" fill="#78350F"/>' +
      '<circle cx="76" cy="118" r="6.5" fill="#78350F"/>' +
      '<circle cx="120" cy="118" r="6" fill="#78350F"/>',
      '#FEF3C7'
    ),

    acai: svg(
      '<ellipse cx="100" cy="80" rx="54" ry="20" fill="#6D28D9" stroke="#4C1D95" stroke-width="4"/>' +
      '<path d="M46 80 Q50 154 100 154 Q150 154 154 80 Q124 94 100 94 Q76 94 46 80 Z" fill="#F97316" stroke="#9A3412" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="82" cy="76" r="7" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>' +
      '<circle cx="98" cy="74" r="7" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>' +
      '<circle cx="114" cy="76" r="7" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>' +
      '<circle cx="106" cy="64" r="6" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>',
      '#F3E8FF'
    ),

    caneta: svg(
      '<g transform="rotate(-35 100 100)">' +
      '<rect x="44" y="88" width="96" height="24" rx="8" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>' +
      '<rect x="44" y="88" width="32" height="24" rx="6" fill="#1D4ED8"/>' +
      '<path d="M52 84 L82 84" stroke="#93C5FD" stroke-width="5" stroke-linecap="round"/>' +
      '<polygon points="140,88 164,100 140,112" fill="#E2E8F0" stroke="#334155" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="156,96 164,100 156,104" fill="#1E293B"/>' +
      '</g>',
      '#DBEAFE'
    ),

    sapato: svg(
      '<path d="M44 138 L44 96 Q44 82 58 84 L86 92 Q96 110 120 112 L152 118 Q166 122 164 138 Z" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="40" y="138" width="128" height="16" rx="7" fill="#FFFFFF" stroke="#475569" stroke-width="4"/>' +
      '<path d="M98 98 L108 106 M110 102 L120 110" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>',
      '#FEE2E2'
    ),

    panela: svg(
      '<rect x="26" y="96" width="24" height="12" rx="5" fill="#475569"/>' +
      '<rect x="150" y="96" width="24" height="12" rx="5" fill="#475569"/>' +
      '<path d="M48 92 L152 92 L144 148 Q140 160 100 160 Q60 160 56 148 Z" fill="#94A3B8" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M44 86 Q100 58 156 86 Z" fill="#CBD5E1" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="64" r="8" fill="#475569" stroke="#1E293B" stroke-width="3"/>',
      '#F1F5F9'
    ),

    foguete: svg(
      '<polygon points="84,142 100,174 116,142" fill="#F97316" stroke="#C2410C" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="72,118 48,144 74,140" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="128,118 152,144 126,140" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M100 32 C126 56 130 104 122 142 L78 142 C70 104 74 56 100 32 Z" fill="#F8FAFC" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M84 54 Q100 44 116 54 L110 40 Q100 30 90 40 Z" fill="#EF4444"/>' +
      '<circle cx="100" cy="90" r="16" fill="#38BDF8" stroke="#0369A1" stroke-width="4"/>',
      '#E0E7FF'
    ),

    lapis: svg(
      '<g transform="rotate(-35 100 100)">' +
      '<rect x="38" y="88" width="18" height="24" rx="5" fill="#FB7185" stroke="#9F1239" stroke-width="3.5"/>' +
      '<rect x="54" y="88" width="12" height="24" fill="#CBD5E1" stroke="#475569" stroke-width="3.5"/>' +
      '<rect x="66" y="88" width="72" height="24" fill="#FACC15" stroke="#B45309" stroke-width="4"/>' +
      '<polygon points="138,88 164,100 138,112" fill="#FDE68A" stroke="#B45309" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="154,95 164,100 154,105" fill="#1E293B"/>' +
      '</g>',
      '#FEF9C3'
    ),

    relogio: svg(
      '<rect x="82" y="28" width="36" height="32" rx="8" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>' +
      '<rect x="82" y="140" width="36" height="32" rx="8" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>' +
      '<circle cx="100" cy="100" r="48" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="6"/>' +
      '<line x1="100" y1="100" x2="100" y2="70" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="100" y1="100" x2="124" y2="106" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="100" cy="100" r="5" fill="#1E293B"/>',
      '#DBEAFE'
    ),

    balao: svg(
      '<path d="M100 132 Q94 152 104 174" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="82" rx="44" ry="52" fill="#EC4899" stroke="#9D174D" stroke-width="4.5"/>' +
      '<polygon points="94,133 106,133 100,124" fill="#EC4899" stroke="#9D174D" stroke-width="3"/>' +
      '<path d="M74 62 Q68 78 74 92" fill="none" stroke="#FBCFE8" stroke-width="6" stroke-linecap="round"/>',
      '#FCE7F3'
    ),

    laco: svg(
      '<path d="M94 108 L68 154 L84 148 L96 158 L100 112 Z" fill="#FB7185" stroke="#BE123C" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M106 108 L132 154 L116 148 L104 158 L100 112 Z" fill="#FB7185" stroke="#BE123C" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M96 96 C54 60 36 86 44 108 C52 128 84 114 96 104 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M104 96 C146 60 164 86 156 108 C148 128 116 114 104 104 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="100" r="14" fill="#FDA4AF" stroke="#BE123C" stroke-width="4"/>',
      '#FFE4E6'
    ),

    rio: svg(
      '<path d="M26 164 L66 74 L104 134 L138 66 L174 164 Z" fill="#86EFAC" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M96 106 Q78 124 106 138 Q128 150 90 168 L132 168 Q154 148 128 134 Q102 120 114 106 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="3.5" stroke-linejoin="round"/>',
      '#E0F2FE'
    ),

    neve: svg(
      '<path d="M100 34 L100 166 M34 100 L166 100 M54 54 L146 146 M146 54 L54 146" stroke="#38BDF8" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M88 48 L100 60 L112 48 M88 152 L100 140 L112 152 M48 88 L60 100 L48 112 M152 88 L140 100 L152 112" fill="none" stroke="#0284C7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="100" r="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="4"/>',
      '#EFF6FF'
    ),

    lago: svg(
      '<ellipse cx="100" cy="134" rx="68" ry="30" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>' +
      '<path d="M36 124 Q64 96 96 110 Q128 90 164 122" fill="none" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M74 134 Q96 128 118 134 M88 148 Q108 144 126 148" fill="none" stroke="#BAE6FD" stroke-width="4" stroke-linecap="round"/>',
      '#DCFCE7'
    ),

    praia: svg(
      '<rect x="26" y="106" width="148" height="32" rx="8" fill="#38BDF8"/>' +
      '<path d="M26 132 Q100 116 174 132 L174 166 L26 166 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="3.5"/>' +
      '<circle cx="146" cy="58" r="18" fill="#FACC15" stroke="#EA580C" stroke-width="3"/>' +
      '<line x1="78" y1="84" x2="78" y2="146" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M40 88 Q78 52 116 88 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M64 88 Q78 52 92 88 Z" fill="#FFFFFF"/>',
      '#E0F2FE'
    ),

    vulcao: svg(
      '<path d="M92 66 Q82 40 96 30 M108 66 Q118 44 106 32" fill="none" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>' +
      '<polygon points="36,162 80,74 120,74 164,162" fill="#78716C" stroke="#44403C" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M76 80 Q100 94 124 80 L114 114 Q104 98 96 118 Q88 96 76 106 Z" fill="#F97316" stroke="#C2410C" stroke-width="3" stroke-linejoin="round"/>',
      '#FFEDD5'
    ),

    concha: svg(
      '<path d="M40 124 C32 76 66 44 100 44 C134 44 168 76 160 124 L126 154 L74 154 Z" fill="#FDBA74" stroke="#C2410C" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M100 46 L100 152 M72 54 L88 152 M128 54 L112 152 M50 78 L78 150 M150 78 L122 150" stroke="#EA580C" stroke-width="3" stroke-linecap="round"/>',
      '#FFEDD5'
    ),

    pinha: svg(
      '<path d="M100 40 C72 46 58 84 64 120 C70 152 86 166 100 166 C114 166 130 152 136 120 C142 84 128 46 100 40 Z" fill="#92400E" stroke="#451A03" stroke-width="4.5"/>' +
      '<path d="M72 78 Q100 94 128 78 M64 106 Q100 124 136 106 M70 134 Q100 150 130 134" fill="none" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M84 54 L100 68 L116 54" fill="none" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>',
      '#FEF3C7'
    ),

    poco: svg(
      '<polygon points="44,80 100,40 156,80" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="54" y="80" width="8" height="44" fill="#78350F"/>' +
      '<rect x="138" y="80" width="8" height="44" fill="#78350F"/>' +
      '<rect x="46" y="122" width="108" height="44" rx="8" fill="#94A3B8" stroke="#475569" stroke-width="4"/>' +
      '<path d="M48 144 L152 144 M82 122 L82 144 M118 122 L118 144 M66 144 L66 166 M100 144 L100 166 M134 144 L134 166" stroke="#475569" stroke-width="3"/>',
      '#E2E8F0'
    ),

    // Expansão para 150 palavras (+50 ilustrações)
    // Animais (+13)
    galo: svg(
      '<path d="M126 118 Q166 96 164 134 Q150 132 136 144" fill="#16A34A" stroke="#14532D" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M132 110 Q168 78 152 118" fill="#0284C7" stroke="#0C4A6E" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M84 150 L84 170 M114 150 L114 170" stroke="#EA580C" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="104" cy="126" rx="40" ry="30" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>' +
      '<path d="M84 114 Q114 110 124 132 Q104 144 82 130 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>' +
      '<path d="M62 60 Q68 38 82 50 Q92 34 100 50 Q110 42 108 58" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="80" cy="78" r="26" fill="#FFFFFF" stroke="#94A3B8" stroke-width="4"/>' +
      '<polygon points="56,78 36,84 56,92" fill="#F59E0B" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="64" cy="98" rx="7" ry="10" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>' +
      '<circle cx="72" cy="74" r="5" fill="#1E293B"/>' +
      '<circle cx="73.5" cy="72.5" r="1.8" fill="#FFFFFF"/>',
      '#FEF3C7'
    ),

    bode: svg(
      '<path d="M76 58 Q56 32 42 50" fill="none" stroke="#92400E" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M124 58 Q144 32 158 50" fill="none" stroke="#92400E" stroke-width="8" stroke-linecap="round"/>' +
      '<ellipse cx="52" cy="78" rx="14" ry="8" transform="rotate(-25 52 78)" fill="#E2E8F0" stroke="#475569" stroke-width="3.5"/>' +
      '<ellipse cx="148" cy="78" rx="14" ry="8" transform="rotate(25 148 78)" fill="#E2E8F0" stroke="#475569" stroke-width="3.5"/>' +
      '<ellipse cx="100" cy="146" rx="38" ry="26" fill="#CBD5E1" stroke="#475569" stroke-width="4"/>' +
      '<path d="M88 134 L100 168 L112 134 Z" fill="#FFFFFF" stroke="#64748B" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="64" y="56" width="72" height="76" rx="34" fill="#F8FAFC" stroke="#475569" stroke-width="4"/>' +
      '<circle cx="82" cy="88" r="6" fill="#1E293B"/>' +
      '<circle cx="118" cy="88" r="6" fill="#1E293B"/>' +
      '<circle cx="83.5" cy="86.5" r="2" fill="#FFFFFF"/>' +
      '<circle cx="119.5" cy="86.5" r="2" fill="#FFFFFF"/>' +
      '<ellipse cx="100" cy="112" rx="18" ry="12" fill="#FBCFE8"/>' +
      '<circle cx="93" cy="110" r="3" fill="#9D174D"/>' +
      '<circle cx="107" cy="110" r="3" fill="#9D174D"/>' +
      '<path d="M92 120 Q100 126 108 120" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>',
      '#DCFCE7'
    ),

    peru: svg(
      '<path d="M40 120 C34 62 72 34 100 34 C128 34 166 62 160 120 Z" fill="#D97706" stroke="#78350F" stroke-width="4"/>' +
      '<path d="M54 120 C50 74 78 52 100 52 C122 52 150 74 146 120 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>' +
      '<path d="M68 120 C66 86 84 68 100 68 C116 68 134 86 132 120 Z" fill="#FACC15"/>' +
      '<ellipse cx="100" cy="134" rx="40" ry="30" fill="#78350F" stroke="#451A03" stroke-width="4"/>' +
      '<circle cx="100" cy="96" r="24" fill="#92400E" stroke="#451A03" stroke-width="4"/>' +
      '<polygon points="94,102 106,102 100,116" fill="#FBBF24" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M104 106 Q116 114 108 126 Q98 126 100 112" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>' +
      '<circle cx="90" cy="92" r="4.5" fill="#1F2937"/>' +
      '<circle cx="110" cy="92" r="4.5" fill="#1F2937"/>' +
      '<circle cx="91.5" cy="90.5" r="1.5" fill="#FFFFFF"/>' +
      '<circle cx="111.5" cy="90.5" r="1.5" fill="#FFFFFF"/>',
      '#FFEDD5'
    ),

    siri: svg(
      '<ellipse cx="100" cy="162" rx="66" ry="14" fill="#FDE68A"/>' +
      '<path d="M60 116 L36 126 M62 128 L38 142 M66 138 L46 154" stroke="#DC2626" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M140 116 L164 126 M138 128 L162 142 M134 138 L154 154" stroke="#DC2626" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M68 102 Q48 76 52 56" fill="none" stroke="#DC2626" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M132 102 Q152 76 148 56" fill="none" stroke="#DC2626" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M52 58 C36 48 38 30 56 36 L52 52 L66 40 C74 52 64 64 52 58 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M148 58 C164 48 162 30 144 36 L148 52 L134 40 C126 52 136 64 148 58 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="122" rx="46" ry="32" fill="#EF4444" stroke="#991B1B" stroke-width="4"/>' +
      '<line x1="84" y1="94" x2="84" y2="78" stroke="#991B1B" stroke-width="4.5" stroke-linecap="round"/>' +
      '<line x1="116" y1="94" x2="116" y2="78" stroke="#991B1B" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="84" cy="76" r="8" fill="#FFFFFF" stroke="#991B1B" stroke-width="3"/>' +
      '<circle cx="116" cy="76" r="8" fill="#FFFFFF" stroke="#991B1B" stroke-width="3"/>' +
      '<circle cx="84" cy="76" r="4" fill="#1E293B"/>' +
      '<circle cx="116" cy="76" r="4" fill="#1E293B"/>' +
      '<path d="M84 124 Q100 136 116 124" fill="none" stroke="#7F1D1D" stroke-width="3.5" stroke-linecap="round"/>',
      '#E0F2FE'
    ),

    cavalo: svg(
      '<polygon points="62,64 56,30 84,52" fill="#B45309" stroke="#713F12" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="138,64 144,30 116,52" fill="#B45309" stroke="#713F12" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M86 38 Q100 28 114 38 L112 66 L88 66 Z" fill="#451A03"/>' +
      '<ellipse cx="100" cy="146" rx="38" ry="26" fill="#B45309" stroke="#713F12" stroke-width="4"/>' +
      '<path d="M62 84 Q62 50 100 50 Q138 50 138 84 L132 132 Q100 144 68 132 Z" fill="#D97706" stroke="#713F12" stroke-width="4"/>' +
      '<ellipse cx="100" cy="116" rx="28" ry="20" fill="#FDE68A" stroke="#92400E" stroke-width="3.5"/>' +
      '<path d="M95 54 L105 54 L102 90 L98 90 Z" fill="#FEF3C7"/>' +
      '<circle cx="80" cy="82" r="6" fill="#1E293B"/>' +
      '<circle cx="120" cy="82" r="6" fill="#1E293B"/>' +
      '<circle cx="81.5" cy="80.5" r="2" fill="#FFFFFF"/>' +
      '<circle cx="121.5" cy="80.5" r="2" fill="#FFFFFF"/>' +
      '<circle cx="88" cy="112" r="4" fill="#78350F"/>' +
      '<circle cx="112" cy="112" r="4" fill="#78350F"/>' +
      '<path d="M90 124 Q100 132 110 124" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>',
      '#FEF3C7'
    ),

    porco: svg(
      '<polygon points="56,74 44,40 82,58" fill="#F472B6" stroke="#BE185D" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="144,74 156,40 118,58" fill="#F472B6" stroke="#BE185D" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="146" rx="44" ry="28" fill="#F9A8D4" stroke="#BE185D" stroke-width="4"/>' +
      '<circle cx="100" cy="96" r="46" fill="#FBCFE8" stroke="#BE185D" stroke-width="4"/>' +
      '<circle cx="78" cy="84" r="6" fill="#1E293B"/>' +
      '<circle cx="122" cy="84" r="6" fill="#1E293B"/>' +
      '<circle cx="80" cy="82" r="2" fill="#FFFFFF"/>' +
      '<circle cx="124" cy="82" r="2" fill="#FFFFFF"/>' +
      '<ellipse cx="100" cy="108" rx="24" ry="17" fill="#F472B6" stroke="#BE185D" stroke-width="3.5"/>' +
      '<ellipse cx="91" cy="108" rx="4.5" ry="6" fill="#9D174D"/>' +
      '<ellipse cx="109" cy="108" rx="4.5" ry="6" fill="#9D174D"/>' +
      '<path d="M88 128 Q100 136 112 128" fill="none" stroke="#9D174D" stroke-width="3.5" stroke-linecap="round"/>',
      '#FCE7F3'
    ),

    cobra: svg(
      '<path d="M44 154 C32 140 52 122 100 124 C148 126 168 140 156 154 C144 168 56 168 44 154 Z" fill="#22C55E" stroke="#15803D" stroke-width="4"/>' +
      '<path d="M60 132 C56 114 82 102 114 106 C140 110 148 128 134 140" fill="#4ADE80" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M100 110 Q74 84 96 66" fill="none" stroke="#22C55E" stroke-width="22" stroke-linecap="round"/>' +
      '<ellipse cx="106" cy="64" rx="28" ry="22" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<path d="M132 68 L150 64 M144 65 L154 58 M144 65 L154 72" fill="none" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="96" cy="58" r="5" fill="#1E293B"/>' +
      '<circle cx="116" cy="58" r="5" fill="#1E293B"/>' +
      '<circle cx="97.5" cy="56.5" r="1.8" fill="#FFFFFF"/>' +
      '<circle cx="117.5" cy="56.5" r="1.8" fill="#FFFFFF"/>' +
      '<path d="M98 74 Q108 80 118 74" fill="none" stroke="#14532D" stroke-width="3" stroke-linecap="round"/>',
      '#ECFDF5'
    ),

    polvo: svg(
      '<path d="M72 118 Q40 134 44 156 Q48 166 60 158 Q68 146 78 134" fill="#A855F7" stroke="#6B21A8" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M84 124 Q72 152 78 166 Q88 170 94 156 Q96 142 96 126" fill="#A855F7" stroke="#6B21A8" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M116 124 Q128 152 122 166 Q112 170 106 156 Q104 142 104 126" fill="#A855F7" stroke="#6B21A8" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M128 118 Q160 134 156 156 Q152 166 140 158 Q132 146 122 134" fill="#A855F7" stroke="#6B21A8" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="84" r="44" fill="#C084FC" stroke="#6B21A8" stroke-width="4"/>' +
      '<circle cx="78" cy="58" r="7" fill="#E9D5FF" opacity="0.7"/>' +
      '<circle cx="82" cy="86" r="7" fill="#1E293B"/>' +
      '<circle cx="118" cy="86" r="7" fill="#1E293B"/>' +
      '<circle cx="84" cy="84" r="2.5" fill="#FFFFFF"/>' +
      '<circle cx="120" cy="84" r="2.5" fill="#FFFFFF"/>' +
      '<circle cx="70" cy="98" r="6" fill="#F9A8D4" opacity="0.75"/>' +
      '<circle cx="130" cy="98" r="6" fill="#F9A8D4" opacity="0.75"/>' +
      '<path d="M90 102 Q100 112 110 102" fill="none" stroke="#581C87" stroke-width="3.5" stroke-linecap="round"/>',
      '#E0F2FE'
    ),

    camelo: svg(
      '<path d="M56 146 Q58 106 80 104 Q100 102 102 122 Q108 102 128 104 Q146 106 146 146 Z" fill="#F59E0B" stroke="#92400E" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M74 146 L74 170 M90 146 L90 170 M116 146 L116 170 M132 146 L132 170" stroke="#D97706" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M58 134 Q36 124 40 94 Q42 74 52 74" fill="none" stroke="#F59E0B" stroke-width="20" stroke-linecap="round"/>' +
      '<ellipse cx="50" cy="72" rx="22" ry="16" fill="#FBBF24" stroke="#92400E" stroke-width="4"/>' +
      '<circle cx="62" cy="56" r="7" fill="#FBBF24" stroke="#92400E" stroke-width="3"/>' +
      '<circle cx="46" cy="68" r="4" fill="#1E293B"/>' +
      '<path d="M32 76 Q38 82 46 78" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>',
      '#FEF3C7'
    ),

    ovelha: svg(
      '<path d="M74 146 L74 168 M90 146 L90 168 M110 146 L110 168 M126 146 L126 168" stroke="#334155" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="64" cy="116" r="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3.5"/>' +
      '<circle cx="136" cy="116" r="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3.5"/>' +
      '<circle cx="76" cy="84" r="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3.5"/>' +
      '<circle cx="124" cy="84" r="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3.5"/>' +
      '<circle cx="100" cy="74" r="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3.5"/>' +
      '<circle cx="84" cy="136" r="22" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3.5"/>' +
      '<circle cx="116" cy="136" r="22" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3.5"/>' +
      '<ellipse cx="58" cy="96" rx="14" ry="8" transform="rotate(-25 58 96)" fill="#FDE68A" stroke="#78350F" stroke-width="3"/>' +
      '<ellipse cx="142" cy="96" rx="14" ry="8" transform="rotate(25 142 96)" fill="#FDE68A" stroke="#78350F" stroke-width="3"/>' +
      '<ellipse cx="100" cy="106" rx="28" ry="26" fill="#FEF3C7" stroke="#92400E" stroke-width="3.5"/>' +
      '<circle cx="100" cy="82" r="14" fill="#FFFFFF"/>' +
      '<circle cx="88" cy="104" r="4.5" fill="#1E293B"/>' +
      '<circle cx="112" cy="104" r="4.5" fill="#1E293B"/>' +
      '<path d="M94 118 Q100 124 106 118" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>',
      '#DCFCE7'
    ),

    minhoca: svg(
      '<path d="M36 154 L164 154" stroke="#854D0E" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M44 142 Q66 142 78 118 Q92 92 108 118 Q122 142 144 134" fill="none" stroke="#FB7185" stroke-width="26" stroke-linecap="round"/>' +
      '<path d="M44 142 Q66 142 78 118 Q92 92 108 118 Q122 142 144 134" fill="none" stroke="#F43F5E" stroke-width="4" stroke-dasharray="10 14" stroke-linecap="round"/>' +
      '<circle cx="148" cy="116" r="22" fill="#FDA4AF" stroke="#BE123C" stroke-width="3.5"/>' +
      '<circle cx="142" cy="112" r="4.5" fill="#1E293B"/>' +
      '<circle cx="156" cy="112" r="4.5" fill="#1E293B"/>' +
      '<path d="M142 124 Q149 130 156 124" fill="none" stroke="#881337" stroke-width="3" stroke-linecap="round"/>',
      '#FEF9C3'
    ),

    onca: svg(
      '<circle cx="58" cy="60" r="17" fill="#FBBF24" stroke="#92400E" stroke-width="4"/>' +
      '<circle cx="142" cy="60" r="17" fill="#FBBF24" stroke="#92400E" stroke-width="4"/>' +
      '<ellipse cx="100" cy="146" rx="40" ry="28" fill="#FBBF24" stroke="#92400E" stroke-width="4"/>' +
      '<circle cx="100" cy="96" r="46" fill="#FBBF24" stroke="#92400E" stroke-width="4"/>' +
      '<circle cx="72" cy="70" r="6" fill="none" stroke="#78350F" stroke-width="4"/>' +
      '<circle cx="128" cy="70" r="6" fill="none" stroke="#78350F" stroke-width="4"/>' +
      '<circle cx="100" cy="62" r="5" fill="#78350F"/>' +
      '<circle cx="72" cy="142" r="6" fill="none" stroke="#78350F" stroke-width="3.5"/>' +
      '<circle cx="128" cy="142" r="6" fill="none" stroke="#78350F" stroke-width="3.5"/>' +
      '<ellipse cx="100" cy="112" rx="24" ry="18" fill="#FEF3C7"/>' +
      '<circle cx="80" cy="88" r="6" fill="#1E293B"/>' +
      '<circle cx="120" cy="88" r="6" fill="#1E293B"/>' +
      '<circle cx="82" cy="86" r="2" fill="#FFFFFF"/>' +
      '<circle cx="122" cy="86" r="2" fill="#FFFFFF"/>' +
      '<polygon points="94,104 106,104 100,112" fill="#9D174D"/>' +
      '<path d="M90 118 Q100 124 110 118" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>',
      '#DCFCE7'
    ),

    pavao: svg(
      '<circle cx="100" cy="100" r="70" fill="#10B981" stroke="#065F46" stroke-width="4"/>' +
      '<circle cx="52" cy="86" r="13" fill="#3B82F6" stroke="#FACC15" stroke-width="3"/>' +
      '<circle cx="68" cy="54" r="13" fill="#EC4899" stroke="#FACC15" stroke-width="3"/>' +
      '<circle cx="100" cy="42" r="13" fill="#A855F7" stroke="#FACC15" stroke-width="3"/>' +
      '<circle cx="132" cy="54" r="13" fill="#EC4899" stroke="#FACC15" stroke-width="3"/>' +
      '<circle cx="148" cy="86" r="13" fill="#3B82F6" stroke="#FACC15" stroke-width="3"/>' +
      '<ellipse cx="100" cy="134" rx="28" ry="34" fill="#2563EB" stroke="#1E3A8A" stroke-width="4"/>' +
      '<circle cx="100" cy="88" r="20" fill="#2563EB" stroke="#1E3A8A" stroke-width="4"/>' +
      '<path d="M92 68 L90 54 M100 68 L100 50 M108 68 L110 54" stroke="#FACC15" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="92" cy="86" r="4" fill="#FFFFFF"/>' +
      '<circle cx="108" cy="86" r="4" fill="#FFFFFF"/>' +
      '<circle cx="92" cy="86" r="2" fill="#0F172A"/>' +
      '<circle cx="108" cy="86" r="2" fill="#0F172A"/>' +
      '<polygon points="95,94 105,94 100,104" fill="#FACC15" stroke="#B45309" stroke-width="2" stroke-linejoin="round"/>',
      '#FEF9C3'
    ),

    // Comidas (+13)
    bala: svg(
      '<g transform="rotate(-25 100 100)">' +
      '<polygon points="60,100 32,76 32,124" fill="#F472B6" stroke="#BE185D" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="140,100 168,76 168,124" fill="#F472B6" stroke="#BE185D" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="58" y="68" width="84" height="64" rx="32" fill="#FB7185" stroke="#BE185D" stroke-width="4"/>' +
      '<path d="M84 68 L74 132 M106 68 L96 132 M126 68 L116 132" stroke="#FEF08A" stroke-width="8"/>' +
      '<rect x="58" y="68" width="84" height="64" rx="32" fill="none" stroke="#BE185D" stroke-width="4"/>' +
      '</g>',
      '#FCE7F3'
    ),

    jaca: svg(
      '<path d="M100 32 L100 52" stroke="#78350F" stroke-width="8" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="112" rx="48" ry="60" fill="#84CC16" stroke="#3F6212" stroke-width="4"/>' +
      '<path d="M74 78 L80 84 M100 72 L106 78 M124 80 L130 86 M68 106 L74 112 M96 102 L102 108 M124 108 L130 114 M76 136 L82 142 M104 132 L110 138 M124 136 L130 142" stroke="#3F6212" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M72 88 Q66 112 74 136" fill="none" stroke="#ECFCCB" stroke-width="5" stroke-linecap="round" opacity="0.7"/>',
      '#ECFCCB'
    ),

    figo: svg(
      '<path d="M100 34 L100 50" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M100 46 C120 46 126 70 140 94 C154 118 144 164 100 164 C56 164 46 118 60 94 C74 70 80 46 100 46 Z" fill="#7E22CE" stroke="#4C1D95" stroke-width="4"/>' +
      '<path d="M74 106 Q68 128 80 146" fill="none" stroke="#D8B4FE" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="116" cy="126" r="18" fill="#FB7185" stroke="#4C1D95" stroke-width="3.5"/>' +
      '<circle cx="116" cy="126" r="8" fill="#FDA4AF"/>',
      '#F3E8FF'
    ),

    batata: svg(
      '<ellipse cx="86" cy="96" rx="46" ry="30" transform="rotate(-18 86 96)" fill="#D97706" stroke="#78350F" stroke-width="4"/>' +
      '<ellipse cx="116" cy="124" rx="44" ry="28" transform="rotate(14 116 124)" fill="#F59E0B" stroke="#78350F" stroke-width="4"/>' +
      '<circle cx="72" cy="90" r="3.5" fill="#78350F"/>' +
      '<circle cx="98" cy="84" r="3" fill="#78350F"/>' +
      '<circle cx="112" cy="120" r="3.5" fill="#78350F"/>' +
      '<circle cx="134" cy="130" r="3" fill="#78350F"/>',
      '#FEF3C7'
    ),

    pudim: svg(
      '<ellipse cx="100" cy="162" rx="68" ry="14" fill="#E2E8F0" stroke="#64748B" stroke-width="3.5"/>' +
      '<polygon points="50,156 68,78 132,78 150,156" fill="#FDE047" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M66 84 Q66 72 80 72 L120 72 Q134 72 134 84 L138 98 Q126 112 114 96 Q100 116 86 96 Q74 112 62 98 Z" fill="#92400E" stroke="#451A03" stroke-width="3"/>' +
      '<ellipse cx="100" cy="76" rx="34" ry="8" fill="#B45309"/>',
      '#FEF9C3'
    ),

    torta: svg(
      '<ellipse cx="100" cy="158" rx="68" ry="14" fill="#E2E8F0" stroke="#64748B" stroke-width="3.5"/>' +
      '<polygon points="44,148 52,108 148,108 156,148" fill="#F59E0B" stroke="#92400E" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M44 108 Q58 94 72 108 Q86 94 100 108 Q114 94 128 108 Q142 94 156 108" fill="#FBBF24" stroke="#92400E" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="86" r="14" fill="#EF4444" stroke="#991B1B" stroke-width="3.5"/>' +
      '<path d="M100 72 Q108 58 116 62" fill="none" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>',
      '#FFEDD5'
    ),

    goiaba: svg(
      '<path d="M100 38 L100 54" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M100 48 Q128 32 136 52 Q116 64 100 52 Z" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
      '<circle cx="88" cy="108" r="46" fill="#84CC16" stroke="#3F6212" stroke-width="4"/>' +
      '<circle cx="122" cy="122" r="36" fill="#A3E635" stroke="#3F6212" stroke-width="4"/>' +
      '<circle cx="122" cy="122" r="26" fill="#FB7185"/>' +
      '<circle cx="114" cy="116" r="2.5" fill="#FEF08A"/>' +
      '<circle cx="128" cy="118" r="2.5" fill="#FEF08A"/>' +
      '<circle cx="120" cy="130" r="2.5" fill="#FEF08A"/>',
      '#DCFCE7'
    ),

    sorvete: svg(
      '<polygon points="74,98 126,98 100,174" fill="#F59E0B" stroke="#92400E" stroke-width="4" stroke-linejoin="round"/>' +
      '<line x1="82" y1="116" x2="118" y2="116" stroke="#B45309" stroke-width="2.5"/>' +
      '<line x1="88" y1="134" x2="112" y2="134" stroke="#B45309" stroke-width="2.5"/>' +
      '<circle cx="80" cy="86" r="24" fill="#F472B6" stroke="#BE185D" stroke-width="3.5"/>' +
      '<circle cx="120" cy="86" r="24" fill="#FEF08A" stroke="#CA8A04" stroke-width="3.5"/>' +
      '<circle cx="100" cy="60" r="24" fill="#93C5FD" stroke="#1D4ED8" stroke-width="3.5"/>' +
      '<circle cx="100" cy="34" r="9" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>',
      '#FCE7F3'
    ),

    mamao: svg(
      '<path d="M56 122 C54 78 76 46 100 46 C124 46 146 78 144 122 C142 156 124 168 100 168 C76 168 58 156 56 122 Z" fill="#F97316" stroke="#9A3412" stroke-width="4"/>' +
      '<path d="M72 122 C70 90 84 64 100 64 C116 64 130 90 128 122 C126 148 114 154 100 154 C86 154 74 148 72 122 Z" fill="#FB923C"/>' +
      '<ellipse cx="100" cy="116" rx="16" ry="28" fill="#FEF3C7"/>' +
      '<circle cx="96" cy="102" r="4" fill="#1E293B"/>' +
      '<circle cx="105" cy="108" r="4" fill="#1E293B"/>' +
      '<circle cx="95" cy="118" r="4" fill="#1E293B"/>' +
      '<circle cx="104" cy="126" r="4" fill="#1E293B"/>' +
      '<circle cx="98" cy="134" r="4" fill="#1E293B"/>',
      '#FFEDD5'
    ),

    coxinha: svg(
      '<ellipse cx="100" cy="158" rx="60" ry="12" fill="#E2E8F0" stroke="#64748B" stroke-width="3"/>' +
      '<path d="M100 42 C116 74 146 102 146 128 C146 152 126 162 100 162 C74 162 54 152 54 128 C54 102 84 74 100 42 Z" fill="#F59E0B" stroke="#92400E" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M76 116 Q72 134 82 144" fill="none" stroke="#FEF3C7" stroke-width="5" stroke-linecap="round"/>',
      '#FEF3C7'
    ),

    pacoca: svg(
      '<ellipse cx="100" cy="160" rx="64" ry="14" fill="#E2E8F0" stroke="#64748B" stroke-width="3"/>' +
      '<rect x="52" y="76" width="52" height="72" rx="10" fill="#D97706" stroke="#78350F" stroke-width="4"/>' +
      '<ellipse cx="78" cy="76" rx="26" ry="9" fill="#F59E0B" stroke="#78350F" stroke-width="3.5"/>' +
      '<rect x="96" y="88" width="52" height="68" rx="10" fill="#B45309" stroke="#78350F" stroke-width="4"/>' +
      '<ellipse cx="122" cy="88" rx="26" ry="9" fill="#D97706" stroke="#78350F" stroke-width="3.5"/>' +
      '<circle cx="70" cy="112" r="2.5" fill="#FEF3C7"/>' +
      '<circle cx="84" cy="126" r="2.5" fill="#FEF3C7"/>' +
      '<circle cx="118" cy="118" r="2.5" fill="#FEF3C7"/>',
      '#FFEDD5'
    ),

    torrada: svg(
      '<path d="M52 84 Q42 54 74 52 Q100 46 126 52 Q158 54 148 84 L144 152 Q144 162 134 162 L66 162 Q56 162 56 152 Z" fill="#D97706" stroke="#78350F" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M64 88 Q56 66 80 64 Q100 60 120 64 Q144 66 136 88 L132 148 L68 148 Z" fill="#FDE68A"/>' +
      '<rect x="82" y="92" width="36" height="28" rx="6" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>',
      '#FEF9C3'
    ),

    ervilha: svg(
      '<path d="M34 114 Q100 170 166 96 Q142 138 100 138 Q56 138 34 114 Z" fill="#16A34A" stroke="#14532D" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="70" cy="108" r="18" fill="#84CC16" stroke="#3F6212" stroke-width="3.5"/>' +
      '<circle cx="102" cy="110" r="19" fill="#A3E635" stroke="#3F6212" stroke-width="3.5"/>' +
      '<circle cx="134" cy="104" r="18" fill="#84CC16" stroke="#3F6212" stroke-width="3.5"/>' +
      '<circle cx="64" cy="102" r="4" fill="#ECFCCB"/>' +
      '<circle cx="96" cy="104" r="4" fill="#ECFCCB"/>' +
      '<circle cx="128" cy="98" r="4" fill="#ECFCCB"/>',
      '#DCFCE7'
    ),

    // Objetos (+12)
    luva: svg(
      '<path d="M64 134 L64 82 Q64 50 100 50 Q136 50 136 82 L136 102 Q154 94 158 108 Q160 122 136 132 L136 144 L64 144 Z" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="58" y="138" width="84" height="24" rx="8" fill="#FFFFFF" stroke="#991B1B" stroke-width="4"/>' +
      '<circle cx="100" cy="94" r="10" fill="#FEF08A"/>',
      '#FFE4E6'
    ),

    mesa: svg(
      '<rect x="44" y="100" width="12" height="66" rx="4" fill="#92400E" stroke="#451A03" stroke-width="3.5"/>' +
      '<rect x="144" y="100" width="12" height="66" rx="4" fill="#92400E" stroke="#451A03" stroke-width="3.5"/>' +
      '<rect x="64" y="100" width="10" height="52" rx="4" fill="#78350F"/>' +
      '<rect x="126" y="100" width="10" height="52" rx="4" fill="#78350F"/>' +
      '<polygon points="32,82 168,82 154,104 46,104" fill="#D97706" stroke="#78350F" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="34" y="96" width="132" height="12" rx="4" fill="#B45309" stroke="#78350F" stroke-width="3.5"/>',
      '#FEF3C7'
    ),

    sino: svg(
      '<circle cx="100" cy="40" r="10" fill="#F59E0B" stroke="#92400E" stroke-width="3.5"/>' +
      '<circle cx="100" cy="154" r="14" fill="#D97706" stroke="#78350F" stroke-width="3.5"/>' +
      '<path d="M100 48 C70 48 60 80 56 122 L42 146 L158 146 L144 122 C140 80 130 48 100 48 Z" fill="#FACC15" stroke="#B45309" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M74 84 Q70 108 64 126" fill="none" stroke="#FEF9C3" stroke-width="6" stroke-linecap="round"/>',
      '#EDE9FE'
    ),

    porta: svg(
      '<rect x="52" y="32" width="96" height="136" rx="8" fill="#78350F" stroke="#451A03" stroke-width="4"/>' +
      '<rect x="62" y="42" width="76" height="126" rx="4" fill="#D97706" stroke="#451A03" stroke-width="3.5"/>' +
      '<rect x="74" y="54" width="52" height="40" rx="4" fill="#B45309" stroke="#78350F" stroke-width="3"/>' +
      '<rect x="74" y="110" width="52" height="44" rx="4" fill="#B45309" stroke="#78350F" stroke-width="3"/>' +
      '<circle cx="126" cy="104" r="6" fill="#FACC15" stroke="#92400E" stroke-width="2.5"/>',
      '#FEF3C7'
    ),

    tapete: svg(
      '<path d="M40 72 L40 128 M160 72 L160 128" stroke="#F59E0B" stroke-width="6" stroke-dasharray="4 7" stroke-linecap="round"/>' +
      '<rect x="44" y="64" width="112" height="72" rx="10" fill="#EF4444" stroke="#991B1B" stroke-width="4"/>' +
      '<rect x="58" y="76" width="84" height="48" rx="6" fill="#3B82F6" stroke="#FEF08A" stroke-width="3.5"/>' +
      '<polygon points="100,84 118,100 100,116 82,100" fill="#FACC15" stroke="#92400E" stroke-width="2.5"/>',
      '#DBEAFE'
    ),

    castelo: svg(
      '<polygon points="44,68 58,40 72,68" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="128,68 142,40 156,68" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="84,54 100,26 116,54" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<rect x="46" y="68" width="24" height="96" fill="#CBD5E1" stroke="#475569" stroke-width="3.5"/>' +
      '<rect x="130" y="68" width="24" height="96" fill="#CBD5E1" stroke="#475569" stroke-width="3.5"/>' +
      '<rect x="70" y="54" width="60" height="110" fill="#E2E8F0" stroke="#475569" stroke-width="4"/>' +
      '<path d="M84 164 L84 128 Q84 112 100 112 Q116 112 116 128 L116 164 Z" fill="#92400E" stroke="#451A03" stroke-width="3.5"/>' +
      '<rect x="92" y="74" width="16" height="22" rx="8" fill="#38BDF8" stroke="#0369A1" stroke-width="3"/>',
      '#E0F2FE'
    ),

    martelo: svg(
      '<g transform="rotate(-35 100 100)">' +
      '<rect x="92" y="76" width="16" height="92" rx="7" fill="#D97706" stroke="#78350F" stroke-width="4"/>' +
      '<path d="M58 50 L132 50 Q144 50 144 62 Q144 74 132 74 L58 74 Z" fill="#64748B" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="46" y="46" width="18" height="32" rx="4" fill="#94A3B8" stroke="#1E293B" stroke-width="4"/>' +
      '</g>',
      '#FEF3C7'
    ),

    tambor: svg(
      '<ellipse cx="100" cy="144" rx="58" ry="18" fill="#EF4444" stroke="#991B1B" stroke-width="4"/>' +
      '<rect x="42" y="74" width="116" height="70" fill="#EF4444" stroke="#991B1B" stroke-width="4"/>' +
      '<path d="M44 92 L70 140 L100 92 L130 140 L156 92" fill="none" stroke="#FDE047" stroke-width="5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="74" rx="58" ry="18" fill="#FEF9C3" stroke="#92400E" stroke-width="4"/>' +
      '<line x1="56" y1="42" x2="94" y2="74" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="144" y1="42" x2="106" y2="74" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="94" cy="74" r="6" fill="#F59E0B"/>' +
      '<circle cx="106" cy="74" r="6" fill="#F59E0B"/>',
      '#FEF9C3'
    ),

    aviao: svg(
      '<g transform="rotate(-15 100 100)">' +
      '<polygon points="74,90 106,42 124,42 102,90" fill="#38BDF8" stroke="#0369A1" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="38,94 26,64 46,64 62,94" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M36 96 L142 86 Q172 96 142 114 L36 110 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="74,106 106,154 124,154 102,106" fill="#38BDF8" stroke="#0369A1" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="80" cy="99" r="5" fill="#38BDF8"/>' +
      '<circle cx="100" cy="99" r="5" fill="#38BDF8"/>' +
      '<circle cx="120" cy="99" r="5" fill="#38BDF8"/>' +
      '</g>',
      '#E0F2FE'
    ),

    espelho: svg(
      '<rect x="92" y="130" width="16" height="44" rx="8" fill="#F59E0B" stroke="#92400E" stroke-width="4"/>' +
      '<ellipse cx="100" cy="84" rx="44" ry="52" fill="#FBBF24" stroke="#92400E" stroke-width="4"/>' +
      '<ellipse cx="100" cy="84" rx="33" ry="41" fill="#BAE6FD" stroke="#0284C7" stroke-width="3"/>' +
      '<path d="M78 68 L96 50 M76 92 L114 54" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.8"/>',
      '#F3E8FF'
    ),

    mochila: svg(
      '<path d="M82 54 L82 40 Q82 32 90 32 L110 32 Q118 32 118 40 L118 54" fill="none" stroke="#1E3A8A" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="44" y="84" width="14" height="58" rx="7" fill="#60A5FA" stroke="#1E3A8A" stroke-width="3.5"/>' +
      '<rect x="142" y="84" width="14" height="58" rx="7" fill="#60A5FA" stroke="#1E3A8A" stroke-width="3.5"/>' +
      '<rect x="54" y="52" width="92" height="108" rx="26" fill="#3B82F6" stroke="#1E3A8A" stroke-width="4.5"/>' +
      '<rect x="68" y="106" width="64" height="40" rx="12" fill="#60A5FA" stroke="#1E3A8A" stroke-width="3.5"/>' +
      '<line x1="78" y1="118" x2="122" y2="118" stroke="#FACC15" stroke-width="4" stroke-linecap="round"/>',
      '#DBEAFE'
    ),

    onibus: svg(
      '<rect x="30" y="64" width="140" height="76" rx="16" fill="#FACC15" stroke="#92400E" stroke-width="4.5"/>' +
      '<rect x="32" y="106" width="136" height="10" fill="#EF4444"/>' +
      '<rect x="44" y="76" width="26" height="24" rx="4" fill="#BAE6FD" stroke="#0369A1" stroke-width="3"/>' +
      '<rect x="78" y="76" width="26" height="24" rx="4" fill="#BAE6FD" stroke="#0369A1" stroke-width="3"/>' +
      '<rect x="112" y="76" width="26" height="24" rx="4" fill="#BAE6FD" stroke="#0369A1" stroke-width="3"/>' +
      '<rect x="144" y="76" width="18" height="36" rx="4" fill="#BAE6FD" stroke="#0369A1" stroke-width="3"/>' +
      '<circle cx="62" cy="144" r="16" fill="#334155" stroke="#0F172A" stroke-width="4"/>' +
      '<circle cx="62" cy="144" r="7" fill="#CBD5E1"/>' +
      '<circle cx="138" cy="144" r="16" fill="#334155" stroke="#0F172A" stroke-width="4"/>' +
      '<circle cx="138" cy="144" r="7" fill="#CBD5E1"/>',
      '#E0F2FE'
    ),

    // Natureza (+12)
    gelo: svg(
      '<rect x="44" y="64" width="74" height="74" rx="14" fill="#7DD3FC" stroke="#0284C7" stroke-width="4"/>' +
      '<rect x="82" y="78" width="74" height="74" rx="14" fill="#BAE6FD" stroke="#0284C7" stroke-width="4" opacity="0.92"/>' +
      '<path d="M96 94 L116 94 M96 94 L96 114" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="134" cy="128" r="5" fill="#FFFFFF"/>',
      '#EFF6FF'
    ),

    lama: svg(
      '<ellipse cx="100" cy="136" rx="68" ry="26" fill="#78350F" stroke="#451A03" stroke-width="4.5"/>' +
      '<ellipse cx="88" cy="132" rx="40" ry="12" fill="#92400E"/>' +
      '<circle cx="62" cy="134" r="7" fill="#A16207" stroke="#451A03" stroke-width="2.5"/>' +
      '<circle cx="128" cy="140" r="9" fill="#A16207" stroke="#451A03" stroke-width="2.5"/>' +
      '<path d="M74 96 Q82 110 74 116 Q66 110 74 96 Z" fill="#78350F" stroke="#451A03" stroke-width="2.5"/>' +
      '<path d="M122 86 Q130 100 122 106 Q114 100 122 86 Z" fill="#78350F" stroke="#451A03" stroke-width="2.5"/>',
      '#FEF3C7'
    ),

    mata: svg(
      '<path d="M32 162 L168 162" stroke="#15803D" stroke-width="10" stroke-linecap="round"/>' +
      '<rect x="52" y="114" width="12" height="46" fill="#78350F"/>' +
      '<rect x="94" y="102" width="14" height="58" fill="#78350F"/>' +
      '<rect x="138" y="116" width="12" height="44" fill="#78350F"/>' +
      '<circle cx="58" cy="96" r="28" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
      '<circle cx="144" cy="98" r="26" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
      '<circle cx="100" cy="80" r="34" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<circle cx="44" cy="152" r="14" fill="#16A34A"/>' +
      '<circle cx="156" cy="152" r="14" fill="#16A34A"/>',
      '#DCFCE7'
    ),

    vento: svg(
      '<path d="M34 80 L122 80 Q144 80 144 64 Q144 48 128 48 Q114 48 114 62" fill="none" stroke="#0284C7" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M28 106 L146 106 Q168 106 168 122 Q168 138 152 138 Q138 138 138 124" fill="none" stroke="#38BDF8" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M52 134 L108 134 Q124 134 124 148 Q124 160 112 160" fill="none" stroke="#0284C7" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M150 66 Q166 56 164 74 Q152 80 150 66 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2.5"/>',
      '#E0F2FE'
    ),

    trigo: svg(
      '<path d="M100 168 L100 44" stroke="#CA8A04" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="84" cy="64" rx="14" ry="8" transform="rotate(-35 84 64)" fill="#FACC15" stroke="#A16207" stroke-width="3"/>' +
      '<ellipse cx="116" cy="64" rx="14" ry="8" transform="rotate(35 116 64)" fill="#FACC15" stroke="#A16207" stroke-width="3"/>' +
      '<ellipse cx="82" cy="92" rx="15" ry="9" transform="rotate(-35 82 92)" fill="#FDE047" stroke="#A16207" stroke-width="3"/>' +
      '<ellipse cx="118" cy="92" rx="15" ry="9" transform="rotate(35 118 92)" fill="#FDE047" stroke="#A16207" stroke-width="3"/>' +
      '<ellipse cx="82" cy="120" rx="15" ry="9" transform="rotate(-35 82 120)" fill="#FACC15" stroke="#A16207" stroke-width="3"/>' +
      '<ellipse cx="118" cy="120" rx="15" ry="9" transform="rotate(35 118 120)" fill="#FACC15" stroke="#A16207" stroke-width="3"/>' +
      '<ellipse cx="100" cy="40" rx="8" ry="14" fill="#FDE047" stroke="#A16207" stroke-width="3"/>',
      '#FEF9C3'
    ),

    bambu: svg(
      '<rect x="72" y="36" width="18" height="128" rx="5" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<rect x="110" y="50" width="18" height="114" rx="5" fill="#22C55E" stroke="#15803D" stroke-width="4"/>' +
      '<path d="M70 76 L92 76 M70 118 L92 118 M108 90 L130 90 M108 130 L130 130" stroke="#14532D" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M72 68 Q46 54 42 74 Q58 84 72 74 Z" fill="#84CC16" stroke="#15803D" stroke-width="3"/>' +
      '<path d="M128 84 Q156 70 160 90 Q144 100 128 90 Z" fill="#84CC16" stroke="#15803D" stroke-width="3"/>',
      '#ECFDF5'
    ),

    planeta: svg(
      '<circle cx="100" cy="100" r="88" fill="#1E1B4B"/>' +
      '<circle cx="48" cy="54" r="3.5" fill="#FEF08A"/>' +
      '<circle cx="152" cy="52" r="3" fill="#FEF08A"/>' +
      '<circle cx="148" cy="148" r="3.5" fill="#FEF08A"/>' +
      '<circle cx="100" cy="100" r="42" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>' +
      '<path d="M76 74 Q94 70 96 86 Q82 96 70 86 Z" fill="#4ADE80"/>' +
      '<path d="M108 102 Q128 96 130 114 Q114 126 104 112 Z" fill="#4ADE80"/>' +
      '<ellipse cx="100" cy="102" rx="70" ry="18" transform="rotate(-18 100 102)" fill="none" stroke="#FACC15" stroke-width="8"/>',
      null
    ),

    galho: svg(
      '<path d="M34 128 Q94 114 166 76" fill="none" stroke="#78350F" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M98 108 Q112 78 134 62" fill="none" stroke="#78350F" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M132 62 Q160 34 170 62 Q150 82 132 62 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      '<path d="M76 118 Q54 88 74 74 Q92 92 78 116 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
      '<path d="M122 100 Q132 128 152 120 Q150 98 122 100 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>',
      '#DCFCE7'
    ),

    serra: svg(
      '<polygon points="24,158 68,66 112,158" fill="#64748B" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="88,158 134,54 176,158" fill="#94A3B8" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="62,158 100,82 138,158" fill="#4ADE80" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="122,82 134,54 146,82 134,76" fill="#FFFFFF"/>',
      '#E0F2FE'
    ),

    cipo: svg(
      '<path d="M44 36 Q78 86 58 128 Q46 154 64 168" fill="none" stroke="#15803D" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M104 32 Q84 84 114 120 Q134 144 114 168" fill="none" stroke="#16A34A" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M150 38 Q128 94 156 138" fill="none" stroke="#15803D" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M64 80 Q86 68 88 86 Q72 96 64 80 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>' +
      '<path d="M114 120 Q138 108 140 126 Q124 136 114 120 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>',
      '#DCFCE7'
    ),

    fumaca: svg(
      '<rect x="76" y="128" width="48" height="40" rx="6" fill="#EF4444" stroke="#991B1B" stroke-width="4"/>' +
      '<rect x="70" y="118" width="60" height="14" rx="4" fill="#CBD5E1" stroke="#475569" stroke-width="3.5"/>' +
      '<circle cx="100" cy="100" r="18" fill="#E2E8F0" stroke="#64748B" stroke-width="3.5"/>' +
      '<circle cx="116" cy="78" r="22" fill="#F1F5F9" stroke="#64748B" stroke-width="3.5"/>' +
      '<circle cx="92" cy="54" r="24" fill="#FFFFFF" stroke="#64748B" stroke-width="3.5"/>',
      '#E2E8F0'
    ),

    fossil: svg(
      '<ellipse cx="100" cy="104" rx="62" ry="52" fill="#D6D3D1" stroke="#57534E" stroke-width="4.5"/>' +
      '<path d="M100 104 C100 94 112 94 112 104 C112 118 92 122 86 108 C78 88 104 72 124 84 C144 96 142 134 112 142 C78 150 56 120 66 86 C76 56 118 52 136 72" fill="none" stroke="#78716C" stroke-width="7" stroke-linecap="round"/>',
      '#FEF3C7'
    ),

    // Avatares extras desbloqueáveis (exclusivos de perfil)
    raposa: svg(
      '<path d="M138 142 Q178 134 172 96 Q156 108 140 120 Z" fill="#F97316" stroke="#9A3412" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M168 102 Q176 92 162 96 Q158 106 166 108 Z" fill="#FFF7ED"/>' +
      '<ellipse cx="100" cy="144" rx="40" ry="30" fill="#F97316" stroke="#9A3412" stroke-width="4"/>' +
      '<ellipse cx="100" cy="148" rx="20" ry="20" fill="#FFF7ED"/>' +
      '<polygon points="56,74 50,30 88,54" fill="#F97316" stroke="#9A3412" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="144,74 150,30 112,54" fill="#F97316" stroke="#9A3412" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="60,68 56,44 78,56" fill="#7C2D12"/>' +
      '<polygon points="140,68 144,44 122,56" fill="#7C2D12"/>' +
      '<path d="M52 88 Q54 48 100 48 Q146 48 148 88 Q140 120 100 126 Q60 120 52 88 Z" fill="#F97316" stroke="#9A3412" stroke-width="4"/>' +
      '<path d="M54 92 Q78 92 100 124 Q64 120 54 92 Z" fill="#FFF7ED"/>' +
      '<path d="M146 92 Q122 92 100 124 Q136 120 146 92 Z" fill="#FFF7ED"/>' +
      '<circle cx="80" cy="84" r="7" fill="#1F2937"/>' +
      '<circle cx="120" cy="84" r="7" fill="#1F2937"/>' +
      '<circle cx="82" cy="82" r="2.5" fill="#FFFFFF"/>' +
      '<circle cx="122" cy="82" r="2.5" fill="#FFFFFF"/>' +
      '<circle cx="68" cy="96" r="6" fill="#FCA5A5" opacity="0.7"/>' +
      '<circle cx="132" cy="96" r="6" fill="#FCA5A5" opacity="0.7"/>' +
      '<circle cx="100" cy="112" r="6" fill="#1F2937"/>',
      '#FFEDD5'
    ),

    panda: svg(
      '<circle cx="62" cy="54" r="18" fill="#1E293B"/>' +
      '<circle cx="138" cy="54" r="18" fill="#1E293B"/>' +
      '<ellipse cx="100" cy="148" rx="44" ry="30" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>' +
      '<path d="M62 128 Q100 142 138 128 L134 148 Q100 158 66 148 Z" fill="#1E293B"/>' +
      '<circle cx="100" cy="90" r="46" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>' +
      '<ellipse cx="78" cy="86" rx="14" ry="17" transform="rotate(-14 78 86)" fill="#1E293B"/>' +
      '<ellipse cx="122" cy="86" rx="14" ry="17" transform="rotate(14 122 86)" fill="#1E293B"/>' +
      '<circle cx="80" cy="85" r="5.5" fill="#FFFFFF"/>' +
      '<circle cx="120" cy="85" r="5.5" fill="#FFFFFF"/>' +
      '<circle cx="81" cy="85" r="2.8" fill="#0F172A"/>' +
      '<circle cx="119" cy="85" r="2.8" fill="#0F172A"/>' +
      '<circle cx="66" cy="102" r="7" fill="#FDA4AF" opacity="0.75"/>' +
      '<circle cx="134" cy="102" r="7" fill="#FDA4AF" opacity="0.75"/>' +
      '<ellipse cx="100" cy="100" rx="7" ry="5" fill="#1E293B"/>' +
      '<path d="M92 110 Q100 116 108 110" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>',
      '#E2E8F0'
    ),

    unicornio: svg(
      '<path d="M124 64 Q156 68 158 106 Q140 100 132 120 Q154 124 148 150 Q126 144 118 120 Z" fill="#F472B6" stroke="#BE185D" stroke-width="3"/>' +
      '<path d="M74 52 Q96 34 122 50 Q114 66 84 64 Z" fill="#A78BFA"/>' +
      '<polygon points="94,50 102,16 112,50" fill="#FACC15" stroke="#B45309" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<line x1="97" y1="38" x2="108" y2="35" stroke="#B45309" stroke-width="2.5"/>' +
      '<polygon points="62,62 52,36 80,54" fill="#FFFFFF" stroke="#6D28D9" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="138,62 148,36 120,54" fill="#FFFFFF" stroke="#6D28D9" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="148" rx="40" ry="28" fill="#FFFFFF" stroke="#6D28D9" stroke-width="4"/>' +
      '<circle cx="100" cy="92" r="42" fill="#FFFFFF" stroke="#6D28D9" stroke-width="4"/>' +
      '<ellipse cx="100" cy="112" rx="30" ry="20" fill="#FCE7F3" stroke="#EC4899" stroke-width="3"/>' +
      '<circle cx="80" cy="84" r="6.5" fill="#1E293B"/>' +
      '<circle cx="120" cy="84" r="6.5" fill="#1E293B"/>' +
      '<circle cx="82" cy="82" r="2.2" fill="#FFFFFF"/>' +
      '<circle cx="122" cy="82" r="2.2" fill="#FFFFFF"/>' +
      '<circle cx="68" cy="98" r="6" fill="#F9A8D4" opacity="0.8"/>' +
      '<circle cx="132" cy="98" r="6" fill="#F9A8D4" opacity="0.8"/>' +
      '<path d="M90 116 Q100 124 110 116" fill="none" stroke="#BE185D" stroke-width="3.5" stroke-linecap="round"/>',
      '#F3E8FF'
    )
  };

  window.AppIcons = {
    star: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2l2.9 6.2 6.8.9-5 4.7 1.3 6.8L12 17.3 6 20.6l1.3-6.8-5-4.7 6.8-.9z" fill="#FACC15" stroke="#CA8A04" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    album: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3" fill="#FDE047" stroke="#92400E" stroke-width="2"/><path d="M8 3v18" stroke="#92400E" stroke-width="2"/><path d="M14 8l1.2 2.4 2.6.4-1.9 1.8.5 2.6L14 14l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z" fill="#F97316"/></svg>',
    hint: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1.1 2.5h5.8c.1-1.1.5-1.9 1.1-2.5A6 6 0 0 0 12 3z" fill="#FEF08A" stroke="#B45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z" fill="#38BDF8" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    speakerMuted: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z" fill="#CBD5E1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trophy: '<svg viewBox="0 0 120 120" width="108" height="108" aria-hidden="true"><path d="M32 28h56v24c0 18-12 30-28 30s-28-12-28-30V28z" fill="#FACC15" stroke="#B45309" stroke-width="4"/><path d="M32 36H18c0 14 6 22 14 24M88 36h14c0 14-6 22-14 24" fill="none" stroke="#B45309" stroke-width="4" stroke-linecap="round"/><rect x="52" y="82" width="16" height="16" fill="#EAB308" stroke="#B45309" stroke-width="3.5"/><rect x="38" y="96" width="44" height="12" rx="5" fill="#F59E0B" stroke="#B45309" stroke-width="3.5"/><polygon points="60,40 64,49 74,50 66,56 68,66 60,61 52,66 54,56 46,50 56,49" fill="#FEF9C3"/></svg>',
    modeMissing: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><rect x="6" y="16" width="24" height="32" rx="7" fill="#FFFFFF" stroke="#0284C7" stroke-width="3" stroke-dasharray="5 3"/><text x="18" y="39" text-anchor="middle" font-size="20" font-weight="800" fill="#0284C7">?</text><rect x="34" y="16" width="24" height="32" rx="7" fill="#FEF08A" stroke="#CA8A04" stroke-width="3"/><text x="46" y="39" text-anchor="middle" font-size="20" font-weight="800" fill="#854D0E">A</text></svg>',
    modeWord: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><rect x="4" y="18" width="17" height="28" rx="5" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/><text x="12.5" y="38" text-anchor="middle" font-size="16" font-weight="800" fill="#1E40AF">B</text><rect x="23.5" y="18" width="17" height="28" rx="5" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.5"/><text x="32" y="38" text-anchor="middle" font-size="16" font-weight="800" fill="#9D174D">O</text><rect x="43" y="18" width="17" height="28" rx="5" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/><text x="51.5" y="38" text-anchor="middle" font-size="16" font-weight="800" fill="#1E40AF">L</text></svg>',
    modeSyllable: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><rect x="4" y="18" width="26" height="28" rx="7" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/><text x="17" y="37" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">GA</text><rect x="34" y="18" width="26" height="28" rx="7" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/><text x="47" y="37" text-anchor="middle" font-size="13" font-weight="800" fill="#92400E">TO</text></svg>',
    modeRead: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><rect x="6" y="10" width="52" height="20" rx="6" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2.5"/><text x="32" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#5B21B6">SOL</text><circle cx="20" cy="46" r="10" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5"/><circle cx="44" cy="46" r="10" fill="#E2E8F0" stroke="#64748B" stroke-width="2.5"/></svg>',
    modeDictation: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><path d="M22 18L13 26H7v12h6l9 8V18z" fill="#A78BFA" stroke="#5B21B6" stroke-width="2.5" stroke-linejoin="round"/><path d="M28 24a8 8 0 0 1 0 16M33 19a14 14 0 0 1 0 26" fill="none" stroke="#7C3AED" stroke-width="2.8" stroke-linecap="round"/><rect x="40" y="18" width="19" height="28" rx="6" fill="#FDE047" stroke="#B45309" stroke-width="2.5"/><text x="49.5" y="38" text-anchor="middle" font-size="17" font-weight="900" fill="#92400E">?</text></svg>',
    modeMissingSyllable: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><rect x="4" y="18" width="26" height="28" rx="7" fill="#FFFFFF" stroke="#0D9488" stroke-width="2.8" stroke-dasharray="5 3"/><text x="17" y="37" text-anchor="middle" font-size="16" font-weight="900" fill="#0F766E">?</text><rect x="34" y="18" width="26" height="28" rx="7" fill="#CCFBF1" stroke="#0D9488" stroke-width="2.5"/><text x="47" y="37" text-anchor="middle" font-size="13" font-weight="900" fill="#115E59">TO</text></svg>',
    modeSoundHunt: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><circle cx="24" cy="36" r="16" fill="#FFE4E6" stroke="#E11D48" stroke-width="2.5"/><path d="M21 28L15 33h-4v6h4l6 5V28z" fill="#FB7185" stroke="#9F1239" stroke-width="2" stroke-linejoin="round"/><path d="M26 32a5 5 0 0 1 0 8M30 29a9 9 0 0 1 0 14" fill="none" stroke="#E11D48" stroke-width="2.4" stroke-linecap="round"/><circle cx="48" cy="22" r="10" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.2"/><text x="48" y="26" text-anchor="middle" font-size="12" font-weight="900" fill="#854D0E">♪</text><circle cx="48" cy="46" r="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/><text x="48" y="50" text-anchor="middle" font-size="12" font-weight="900" fill="#1E40AF">♪</text></svg>',
    modeMiniPhrases: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><rect x="4" y="20" width="13" height="24" rx="5" fill="#E0E7FF" stroke="#4F46E5" stroke-width="2.2"/><text x="10.5" y="36" text-anchor="middle" font-size="11" font-weight="900" fill="#3730A3">O</text><rect x="20" y="20" width="22" height="24" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/><text x="31" y="35" text-anchor="middle" font-size="8.5" font-weight="900" fill="#92400E">GATO</text><rect x="45" y="20" width="16" height="24" rx="5" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.2"/><text x="53" y="35" text-anchor="middle" font-size="8" font-weight="900" fill="#166534">VAI</text></svg>',
    mysteryBox: '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="100" cy="100" r="88" fill="#EDE9FE"/><rect x="46" y="64" width="108" height="92" rx="22" fill="#A78BFA" stroke="#5B21B6" stroke-width="4.5"/><rect x="46" y="64" width="108" height="28" rx="12" fill="#8B5CF6" stroke="#5B21B6" stroke-width="4"/><polygon points="100,28 105,40 118,41 108,49 111,62 100,55 89,62 92,49 82,41 95,40" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5"/><text x="100" y="140" text-anchor="middle" font-size="56" font-weight="900" fill="#FFFFFF">?</text></svg>',
    lock: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3" fill="#FDE047" stroke="#B45309" stroke-width="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#B45309" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.5" fill="#92400E"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    switchUser: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M16 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 7H9a4 4 0 0 0-4 4v1" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M8 21l-4-4 4-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 17h11a4 4 0 0 0 4-4v-1" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z" fill="#FEF08A" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13.5 7.5l3 3" stroke="currentColor" stroke-width="2"/></svg>',
    medal: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 2h4l1 5H8L7 2z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.4" stroke-linejoin="round"/><path d="M13 2h4l-1 5h-4l1-5z" fill="#EF4444" stroke="#B91C1C" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12" cy="14" r="6.5" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/><path d="M12 10.5l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" fill="#FEF9C3"/></svg>',
    palette: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18c1.5 0 2.2-.9 2.2-2 0-.6-.2-1.1-.2-1.6 0-1 .8-1.7 1.8-1.7h2.1A4.1 4.1 0 0 0 21 11.5C21 6.8 17 3 12 3z" fill="#FDE68A" stroke="#92400E" stroke-width="1.8"/><circle cx="8" cy="10" r="1.4" fill="#EF4444"/><circle cx="11.5" cy="7.5" r="1.4" fill="#3B82F6"/><circle cx="15.5" cy="9" r="1.4" fill="#22C55E"/><circle cx="8.5" cy="14" r="1.4" fill="#A855F7"/></svg>',
    crown: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18z" fill="#FACC15" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round"/><rect x="4" y="18" width="16" height="2.5" rx="1" fill="#F59E0B" stroke="#B45309" stroke-width="1.2"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" fill="#FACC15" stroke="#CA8A04" stroke-width="1.4" stroke-linejoin="round"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" fill="#FDE047"/></svg>'
  };
})();
