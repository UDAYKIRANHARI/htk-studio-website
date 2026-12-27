import type { AvatarState, ScrollDirection } from "./types";

interface HtkBotAvatarProps {
  state: AvatarState;
  scrollDir?: ScrollDirection;
  size?: "sm" | "lg";
}

export function HtkBotAvatar({
  state,
  scrollDir = "none",
  size = "lg",
}: HtkBotAvatarProps) {
  const dimension = size === "lg" ? 64 : 40;

  // Dynamic eye look direction per state
  const eyeOffset =
    state === "typing"
      ? { x: 2.5, y: 1.5 }
      : state === "asking"
        ? { x: -1.5, y: -2.2 }
        : state === "scrolling"
          ? { x: 0, y: scrollDir === "up" ? -3 : 3 }
          : state === "answering"
            ? { x: 0, y: -0.5 }
            : { x: 0, y: 0 };

  const scrollTransform =
    state === "scrolling"
      ? scrollDir === "up"
        ? "translateY(-3px) rotate(-6deg)"
        : "translateY(3px) rotate(6deg)"
      : undefined;

  const glowColor =
    state === "answering"
      ? "#A7D8D6"
      : state === "asking"
        ? "#2E9491"
        : state === "typing"
          ? "#A7D8D6"
          : "#2E9491";

  const statusLabel: Record<AvatarState, string> = {
    idle: "Online",
    scrolling: scrollDir === "up" ? "Scrolling up" : "Reading along",
    typing: "Listening…",
    asking: "Thinking…",
    answering: "Replying",
  };

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: dimension, height: dimension }}
      aria-label={`HTK Studios assistant avatar (${statusLabel[state]})`}
    >
      {/* Dynamic Aura Glow */}
      <span
        className="pointer-events-none absolute inset-1 rounded-full blur-md transition-all duration-300"
        style={{
          backgroundColor: glowColor,
          opacity: state === "answering" ? 0.55 : state === "asking" ? 0.45 : 0.28,
        }}
      />

      <svg
        viewBox="0 0 96 96"
        className={`relative h-full w-full drop-shadow-md htk-avatar-${state}`}
        style={{ transform: scrollTransform }}
      >
        <defs>
          {/* 3D Spherical Head Gradient — Deep Blue in light mode, Crisp White in dark mode */}
          <radialGradient id={`htkHead-${size}`} cx="34%" cy="28%" r="72%">
            <stop offset="0%" style={{ stopColor: "var(--bot-head-1)" }} />
            <stop offset="52%" style={{ stopColor: "var(--bot-head-2)" }} />
            <stop offset="100%" style={{ stopColor: "var(--bot-head-3)" }} />
          </radialGradient>

          <linearGradient id={`htkRim-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A7D8D6" />
            <stop offset="55%" stopColor="#2E9491" />
            <stop offset="100%" stopColor="#156663" />
          </linearGradient>

          <linearGradient id={`htkVisor-${size}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#071822" />
            <stop offset="100%" stopColor="#0E3449" />
          </linearGradient>
        </defs>

        {/* Orbital Ring when asking/thinking or scrolling */}
        {(state === "asking" || state === "scrolling" || state === "answering") && (
          <g className={state === "asking" ? "htk-orbit-spin" : ""}>
            <ellipse
              cx="48"
              cy="48"
              rx="42"
              ry={state === "scrolling" ? "14" : "18"}
              fill="none"
              stroke={state === "answering" ? "#A7D8D6" : "#2E9491"}
              strokeWidth="2"
              strokeDasharray={state === "asking" ? "10 8" : "none"}
              opacity={state === "answering" ? 0.85 : 0.7}
            />
            <circle cx="90" cy="48" r="3.5" fill="#A7D8D6" />
          </g>
        )}

        {/* Antenna */}
        <line
          x1="48"
          y1="14"
          x2="48"
          y2="23"
          stroke={`url(#htkRim-${size})`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle
          cx="48"
          cy="11"
          r={state === "answering" || state === "typing" ? "5" : "4"}
          fill={state === "asking" || state === "answering" ? "#A7D8D6" : "#2E9491"}
        />

        {/* Side 3D Ear Pods */}
        <rect
          x="13"
          y="40"
          width="8"
          height="18"
          rx="4"
          style={{ fill: "var(--bot-ear)", stroke: "var(--bot-ear-stroke)" }}
          strokeWidth="1.2"
        />
        <rect
          x="75"
          y="40"
          width="8"
          height="18"
          rx="4"
          style={{ fill: "var(--bot-ear)", stroke: "var(--bot-ear-stroke)" }}
          strokeWidth="1.2"
        />

        {/* Main 3D Rounded Head */}
        <rect
          x="19"
          y="22"
          width="58"
          height="52"
          rx="20"
          fill={`url(#htkHead-${size})`}
          stroke={`url(#htkRim-${size})`}
          strokeWidth="2.5"
        />

        {/* Specular 3D Highlight */}
        <ellipse
          cx="38"
          cy="31"
          rx="12"
          ry="4.5"
          style={{ fill: "var(--bot-specular)", opacity: "var(--bot-specular-op)" }}
        />

        {/* Dark Glass Visor */}
        <rect
          x="26"
          y="33"
          width="44"
          height="30"
          rx="12"
          fill={`url(#htkVisor-${size})`}
          stroke="#2E9491"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />

        {/* Dynamic Eyes */}
        <g
          style={{
            transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
            transition: "transform 160ms ease-out",
          }}
        >
          <g className={state === "idle" ? "htk-eye-blink" : ""}>
            {state === "answering" ? (
              <>
                <path
                  d="M34 47 Q38 42 42 47"
                  fill="none"
                  stroke="#A7D8D6"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M54 47 Q58 42 62 47"
                  fill="none"
                  stroke="#A7D8D6"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <rect
                  x="34"
                  y={state === "typing" ? "43" : "42"}
                  width="7.5"
                  height={state === "typing" ? "8" : "9.5"}
                  rx="3.75"
                  fill="#A7D8D6"
                />
                <rect
                  x="54.5"
                  y={state === "typing" ? "43" : "42"}
                  width="7.5"
                  height={state === "typing" ? "8" : "9.5"}
                  rx="3.75"
                  fill="#A7D8D6"
                />
                <circle cx="36.2" cy="44.5" r="1.4" fill="#FFFFFF" opacity="0.85" />
                <circle cx="56.7" cy="44.5" r="1.4" fill="#FFFFFF" opacity="0.85" />
              </>
            )}
          </g>
        </g>

        {/* Dynamic Mouth / Equalizer */}
        {state === "answering" ? (
          <g>
            <rect className="htk-voice-bar" x="40" y="52" width="3" height="6" rx="1.5" fill="#2E9491" style={{ animationDelay: "0ms" }} />
            <rect className="htk-voice-bar" x="46.5" y="51" width="3" height="8" rx="1.5" fill="#A7D8D6" style={{ animationDelay: "90ms" }} />
            <rect className="htk-voice-bar" x="53" y="52" width="3" height="6" rx="1.5" fill="#2E9491" style={{ animationDelay: "180ms" }} />
          </g>
        ) : state === "asking" ? (
          <g>
            <circle cx="42" cy="56" r="1.8" fill="#A7D8D6" />
            <circle cx="48" cy="56" r="1.8" fill="#2E9491" />
            <circle cx="54" cy="56" r="1.8" fill="#A7D8D6" />
          </g>
        ) : state === "typing" ? (
          <rect x="42" y="55" width="12" height="2.6" rx="1.3" fill="#A7D8D6" opacity="0.9" />
        ) : (
          <path
            d="M42 54.5 Q48 58 54 54.5"
            fill="none"
            stroke="#2E9491"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}

        {/* Small 3D Collar / Base */}
        <path
          d="M36 74 Q48 80 60 74 L58 80 Q48 85 38 80 Z"
          style={{ fill: "var(--bot-collar)" }}
          opacity="0.95"
        />
      </svg>

      {/* Live Status Dot (only on large launcher) */}
      {size === "lg" && (
        <span
          className="absolute right-0.5 bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#E4E4E3] transition-colors"
          style={{
            backgroundColor:
              state === "asking"
                ? "#F59E0B"
                : state === "answering"
                  ? "#A7D8D6"
                  : "#2E9491",
          }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
