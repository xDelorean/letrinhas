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
    mysteryBox: '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="100" cy="100" r="88" fill="#EDE9FE"/><rect x="46" y="64" width="108" height="92" rx="22" fill="#A78BFA" stroke="#5B21B6" stroke-width="4.5"/><rect x="46" y="64" width="108" height="28" rx="12" fill="#8B5CF6" stroke="#5B21B6" stroke-width="4"/><polygon points="100,28 105,40 118,41 108,49 111,62 100,55 89,62 92,49 82,41 95,40" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5"/><text x="100" y="140" text-anchor="middle" font-size="56" font-weight="900" fill="#FFFFFF">?</text></svg>',
    lock: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3" fill="#FDE047" stroke="#B45309" stroke-width="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#B45309" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.5" fill="#92400E"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    switchUser: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M16 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 7H9a4 4 0 0 0-4 4v1" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M8 21l-4-4 4-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 17h11a4 4 0 0 0 4-4v-1" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z" fill="#FEF08A" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13.5 7.5l3 3" stroke="currentColor" stroke-width="2"/></svg>'
  };
})();
