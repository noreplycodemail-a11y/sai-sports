import React, { forwardRef } from "react";
import useTailorAnimation from "../../hooks/useTailorAnimation";

const AnimatedTailor = forwardRef(({ className = "" }, forwardedRef) => {
  const internalRef = React.useRef(null);
  const svgRef = forwardedRef || internalRef;

  useTailorAnimation(svgRef);

  return (
    <div
      className={`w-full flex items-center justify-center lg:justify-start overflow-visible ${className}`}
    >
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="50 66 544 358"
        fill="none"
        role="img"
        aria-label="Master tailor crafting performance sportswear at a sewing machine"
        className="w-full max-w-[580px] h-auto max-h-[260px] sm:max-h-[295px] lg:max-h-[305px] overflow-visible select-none"
      >
        {/* Ground Baseline */}
        <g id="ground-base">
          <line
            x1="56"
            y1="416"
            x2="588"
            y2="416"
            stroke="#243B60"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.35"
          />
        </g>

        {/* Table & Chair */}
        <g id="furniture-table-chair">
          <path
            d="M90 212 C88 212 86 214 86 216 L86 290 L98 290 L98 216 C98 214 96 212 94 212 Z"
            fill="#C96A32"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect
            x="80"
            y="206"
            width="24"
            height="34"
            rx="6"
            fill="#D9783B"
            stroke="#243B60"
            strokeWidth="2.2"
          />
          <path
            d="M92 302 L82 415 L94 415 L104 302 Z"
            fill="#B85D28"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M158 302 L166 415 L178 415 L170 302 Z"
            fill="#B85D28"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect
            x="94"
            y="366"
            width="74"
            height="10"
            rx="3"
            fill="#C96A32"
            stroke="#243B60"
            strokeWidth="2.2"
          />
          <rect
            x="78"
            y="286"
            width="104"
            height="16"
            rx="5"
            fill="#D9783B"
            stroke="#243B60"
            strokeWidth="2.2"
          />

          <rect
            x="208"
            y="284"
            width="14"
            height="132"
            rx="2"
            fill="#B85D28"
            stroke="#243B60"
            strokeWidth="2.2"
          />
          <rect
            x="534"
            y="284"
            width="14"
            height="132"
            rx="2"
            fill="#B85D28"
            stroke="#243B60"
            strokeWidth="2.2"
          />
          <rect
            x="222"
            y="368"
            width="312"
            height="10"
            fill="#C96A32"
            stroke="#243B60"
            strokeWidth="2.2"
          />
          <path
            d="M236 415 L252 396 L284 402 L288 415 Z"
            fill="#384B66"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect
            x="408"
            y="284"
            width="126"
            height="48"
            rx="3"
            fill="#C96A32"
            stroke="#243B60"
            strokeWidth="2.2"
          />
          <rect
            x="420"
            y="293"
            width="102"
            height="30"
            rx="2"
            fill="#D9783B"
            stroke="#243B60"
            strokeWidth="1.8"
          />
          <line
            x1="461"
            y1="308"
            x2="481"
            y2="308"
            stroke="#243B60"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect
            x="184"
            y="266"
            width="390"
            height="18"
            rx="5"
            fill="#E08143"
            stroke="#243B60"
            strokeWidth="2.2"
          />
          <line
            x1="194"
            y1="272"
            x2="564"
            y2="272"
            stroke="#F3B486"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        {/* Lamp & Thread Spool Accessories */}
        <g id="lamp-accessories">
          <rect
            x="522"
            y="256"
            width="36"
            height="10"
            rx="4"
            fill="#243B60"
            stroke="#243B60"
            strokeWidth="2.2"
          />
          <path
            d="M540 256 C552 178 538 110 478 96"
            stroke="#243B60"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M540 256 C552 178 538 110 478 96"
            stroke="#5C7496"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M478 88 C462 84 446 94 442 110 L474 128 C486 116 490 96 478 88 Z"
            fill="#38834B"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M442 110 L474 128"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle
            cx="457"
            cy="121"
            r="6"
            fill="#F7C948"
            stroke="#243B60"
            strokeWidth="1.8"
          />
          <path
            d="M446 124 L424 148 M462 132 L450 156"
            stroke="#F2B705"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.65"
          />

          <path
            d="M486 248 L486 118 L368 118"
            stroke="#243B60"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle
            cx="486"
            cy="118"
            r="3"
            fill="#243B60"
            stroke="#243B60"
            strokeWidth="1.5"
          />
          <circle
            cx="368"
            cy="118"
            r="3"
            fill="#243B60"
            stroke="#243B60"
            strokeWidth="1.5"
          />

          <rect
            x="472"
            y="258"
            width="28"
            height="8"
            rx="2"
            fill="#243B60"
            stroke="#243B60"
            strokeWidth="1.8"
          />
          <path
            d="M475 258 L480 214 L492 214 L497 258 Z"
            fill="#E67E22"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line
            x1="478"
            y1="230"
            x2="494"
            y2="230"
            stroke="#243B60"
            strokeWidth="1.5"
            opacity="0.4"
          />
          <line
            x1="477"
            y1="244"
            x2="495"
            y2="244"
            stroke="#243B60"
            strokeWidth="1.5"
            opacity="0.4"
          />

          <path
            d="M526 266 C526 254 548 254 548 266 Z"
            fill="#C96A32"
            stroke="#243B60"
            strokeWidth="2"
          />
          <line
            x1="533"
            y1="256"
            x2="529"
            y2="246"
            stroke="#243B60"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line
            x1="541"
            y1="256"
            x2="546"
            y2="246"
            stroke="#243B60"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>

        {/* Sewing Machine Body */}
        <g id="sewing-machine">
          <rect
            x="306"
            y="248"
            width="172"
            height="18"
            rx="5"
            fill="#DDE7E1"
            stroke="#243B60"
            strokeWidth="2.2"
          />
          <path
            d="M326 154 C326 146 334 140 344 140 L444 140 C464 140 476 154 476 176 L476 248 L414 248 L414 202 C414 190 406 184 394 184 L362 184 L362 214 L326 214 Z"
            fill="#38834B"
            stroke="#243B60"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect
            x="384"
            y="153"
            width="48"
            height="13"
            rx="6"
            fill="#EAF2EC"
            stroke="#243B60"
            strokeWidth="1.8"
          />
          <rect
            x="332"
            y="148"
            width="22"
            height="66"
            rx="4"
            fill="#2F6F40"
            stroke="#243B60"
            strokeWidth="2"
          />
          <rect
            x="348"
            y="131"
            width="8"
            height="9"
            rx="2"
            fill="#DDE7E1"
            stroke="#243B60"
            strokeWidth="1.8"
          />
          <rect
            x="394"
            y="131"
            width="8"
            height="9"
            rx="2"
            fill="#DDE7E1"
            stroke="#243B60"
            strokeWidth="1.8"
          />
          <circle
            cx="336"
            cy="188"
            r="7"
            fill="#DDE7E1"
            stroke="#243B60"
            strokeWidth="2"
          />
          <circle
            cx="446"
            cy="214"
            r="11"
            fill="#DDE7E1"
            stroke="#243B60"
            strokeWidth="2"
          />
          <line
            x1="446"
            y1="214"
            x2="452"
            y2="207"
            stroke="#243B60"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* Rotating Hand Wheel */}
        <g id="sewing-wheel">
          <circle
            cx="478"
            cy="178"
            r="22"
            fill="#DDE7E1"
            stroke="#243B60"
            strokeWidth="2.4"
          />
          <circle
            cx="478"
            cy="178"
            r="15"
            fill="#FFFFFF"
            stroke="#243B60"
            strokeWidth="1.8"
          />
          <line x1="478" y1="163" x2="478" y2="193" stroke="#243B60" strokeWidth="2" />
          <line x1="463" y1="178" x2="493" y2="178" stroke="#243B60" strokeWidth="2" />
          <circle
            cx="478"
            cy="178"
            r="5.5"
            fill="#38834B"
            stroke="#243B60"
            strokeWidth="2"
          />
        </g>

        {/* Animated Sewing Needle & Presser Foot */}
        <g id="sewing-needle-group">
          <rect
            x="340"
            y="214"
            width="6"
            height="17"
            rx="2"
            fill="#DDE7E1"
            stroke="#243B60"
            strokeWidth="1.8"
          />
          <line
            x1="343"
            y1="231"
            x2="343"
            y2="246"
            stroke="#243B60"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M352 214 L352 241 L336 245 L336 241 L348 238 L348 214"
            fill="#DDE7E1"
            stroke="#243B60"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Golden Thread Path */}
        <g id="sewing-thread">
          <path
            d="M486 214 L486 118 L368 118 L352 132 L398 132 L336 188 L343 242"
            stroke="#F2B705"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>

        {/* Draped Fabric Being Stitched */}
        <g id="draped-fabric">
          <path
            d="M364 247 L224 247 C210 247 202 256 202 272 L202 344 C216 352 232 340 246 348 C262 356 274 342 288 336 L288 266 L364 266 Z"
            fill="#6BA88E"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M226 276 C228 298 224 322 224 342"
            stroke="#243B60"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M254 274 C258 298 254 320 256 344"
            stroke="#243B60"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.55"
          />
          <line
            x1="286"
            y1="255"
            x2="342"
            y2="255"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />
        </g>

        {/* Tailor Body, Clothing & Legs */}
        <g id="tailor-body-clothing">
          <path
            d="M148 272 L212 272 L242 384 L216 390 L190 296 L142 296 Z"
            fill="#1A2C48"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M126 266 L204 268 C216 268 224 276 226 288 L236 392 L206 394 L194 294 L126 292 Z"
            fill="#243B60"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M206 392 L236 390 L262 406 C264 410 262 414 256 414 L204 414 Z"
            fill="#18273E"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M220 390 L244 384 L268 398 L266 406 L220 402 Z"
            fill="#2F466B"
            stroke="#243B60"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M126 154 C146 146 174 150 186 168 L196 268 L118 268 C110 226 110 178 126 154 Z"
            fill="#3B628C"
            stroke="#243B60"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M146 149 L164 166 L176 154"
            fill="#EAF2EC"
            stroke="#243B60"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line
            x1="154"
            y1="196"
            x2="156"
            y2="266"
            stroke="#243B60"
            strokeWidth="1.8"
            opacity="0.45"
          />
        </g>

        {/* Tailor Face & Hair */}
        <g id="tailor-face-hair">
          <path
            d="M148 134 L168 136 L166 158 L146 152 Z"
            fill="#E7B190"
            stroke="#243B60"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M144 96 C144 82 158 76 174 80 C186 84 190 98 189 112 C194 118 193 122 187 124 C185 134 176 142 164 142 C152 142 144 130 144 114 Z"
            fill="#F0BC9C"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M152 122 C160 124 176 122 186 122 C185 135 176 142 164 142 C154 142 148 133 152 122 Z"
            fill="#1E2D45"
            stroke="#243B60"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M138 112 C136 92 146 72 170 72 C184 72 192 82 190 94 C178 90 166 94 156 102 C152 108 150 116 146 120 C140 118 138 115 138 112 Z"
            fill="#1E2D45"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle
            cx="154"
            cy="112"
            r="4.5"
            fill="#E7B190"
            stroke="#243B60"
            strokeWidth="1.8"
          />
          <path
            d="M174 103 L184 105"
            stroke="#243B60"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="179"
            cy="110"
            r="2"
            fill="#243B60"
            stroke="#243B60"
            strokeWidth="1"
          />
        </g>

        {/* Tailor Arms & Guiding Hands */}
        <g id="tailor-hands-arms">
          <path
            d="M174 170 L216 218 L286 236 L282 248 L206 230 L166 184 Z"
            fill="#2F5175"
            stroke="#243B60"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M284 236 L306 240 C312 241 314 246 310 248 L282 248 Z"
            fill="#E7B190"
            stroke="#243B60"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M142 172 C156 168 172 176 178 192 L196 226 L266 236 L264 252 L182 244 C172 242 164 234 158 224 L138 188 C134 180 136 174 142 172 Z"
            fill="#4D78A6"
            stroke="#243B60"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <rect
            x="258"
            y="235"
            width="10"
            height="18"
            rx="2"
            fill="#EAF2EC"
            stroke="#243B60"
            strokeWidth="2"
          />
          <path
            d="M268 236 L296 239 C304 240 308 246 302 250 L270 251 Z"
            fill="#F0BC9C"
            stroke="#243B60"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
});

AnimatedTailor.displayName = "AnimatedTailor";

export default AnimatedTailor;
