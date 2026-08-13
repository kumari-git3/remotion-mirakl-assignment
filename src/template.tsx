import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const C = {
  navy: "#102f52",
  blue: "#397fc0",
  cyan: "#4cc8df",
  purple: "#7558c8",
  pink: "#d98cc3",
  text: "#18344f",
  muted: "#71879a",
  white: "#ffffff",
  light: "#edf5f7",
};

const ease = Easing.bezier(0.22, 1, 0.36, 1);

const lerp = (
  frame: number,
  a: number,
  b: number,
  c: number,
  d: number,
) =>
  interpolate(frame, [a, b], [c, d], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

const fade = (frame: number, start = 0, duration = 18) =>
  lerp(frame, start, start + duration, 0, 1);

const up = (frame: number, start = 0, distance = 70) =>
  lerp(frame, start, start + 22, distance, 0);

const scaleIn = (
  frame: number,
  start = 0,
  from = 0.88,
) =>
  lerp(frame, start, start + 24, from, 1);

const Glass: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      background: "rgba(255,255,255,.78)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      border: "1px solid rgba(255,255,255,.85)",
      boxShadow:
        "0 30px 80px rgba(35,70,105,.15)",
      ...style,
    }}
  >
    {children}
  </div>
);

const Orb: React.FC<{ size?: number }> = ({ size = 150 }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background:
          "radial-gradient(circle at 25% 20%,#8cf0f5 0%,#42c8df 25%,#6755c9 62%,#dc8dc4 100%)",
        boxShadow:
          "0 0 70px rgba(76,170,230,.32), inset -20px -25px 40px rgba(45,50,130,.25)",
        border: "5px solid rgba(255,255,255,.7)",
        transform: `rotate(${frame * 1.2}deg)`,
      }}
    />
  );
};

/* ---------- PRODUCTS ---------- */

const Jacket = () => (
  <div
    style={{
      width: 145,
      height: 175,
      position: "relative",
      transform: "rotate(-5deg)",
      filter: "drop-shadow(0 25px 20px rgba(80,20,20,.2))",
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 27,
        top: 12,
        width: 92,
        height: 155,
        borderRadius: "45% 45% 18% 18%",
        background:
          "linear-gradient(145deg,#ff4b4b,#d20d16 58%,#920007)",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 69,
        top: 20,
        width: 7,
        height: 137,
        background: "rgba(255,255,255,.23)",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 12,
        top: 45,
        width: 45,
        height: 100,
        borderRadius: "80% 10% 30% 50%",
        background: "#a90008",
        transform: "rotate(12deg)",
      }}
    />
    <div
      style={{
        position: "absolute",
        right: 12,
        top: 45,
        width: 45,
        height: 100,
        borderRadius: "10% 80% 50% 30%",
        background: "#a90008",
        transform: "rotate(-12deg)",
      }}
    />
  </div>
);

const Glasses = () => (
  <div
    style={{
      width: 230,
      height: 130,
      position: "relative",
    }}
  >
    {[20, 130].map((left) => (
      <div
        key={left}
        style={{
          position: "absolute",
          left,
          top: 35,
          width: 70,
          height: 48,
          border: "10px solid #172b40",
          borderRadius: "50%",
          background: "rgba(65,170,205,.18)",
        }}
      />
    ))}
    <div
      style={{
        position: "absolute",
        left: 88,
        top: 52,
        width: 55,
        height: 9,
        background: "#172b40",
      }}
    />
  </div>
);

const Shoe = () => (
  <div
    style={{
      width: 200,
      height: 120,
      position: "relative",
      transform: "rotate(-7deg)",
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 15,
        top: 20,
        width: 155,
        height: 65,
        borderRadius: "55% 25% 25% 25%",
        background:
          "linear-gradient(145deg,#4b91d2,#153f74)",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 18,
        bottom: 8,
        width: 175,
        height: 27,
        borderRadius: 18,
        background: "#fff",
        boxShadow: "0 10px 15px rgba(20,40,60,.2)",
      }}
    />
  </div>
);

const Bag = () => (
  <div
    style={{
      width: 135,
      height: 160,
      borderRadius: "22px 22px 30px 30px",
      background:
        "linear-gradient(145deg,#e7a256,#a95d20)",
      position: "relative",
      boxShadow: "0 25px 25px rgba(80,50,20,.18)",
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 26,
        top: -35,
        width: 82,
        height: 60,
        border: "11px solid #814818",
        borderBottom: 0,
        borderRadius: "50% 50% 0 0",
      }}
    />
  </div>
);

const ProductCard: React.FC<{
  product: React.ReactNode;
  title: string;
  price: string;
  index: number;
}> = ({ product, title, price, index }) => {
  const frame = useCurrentFrame();

  return (
    <Glass
      style={{
        width: 315,
        height: 390,
        borderRadius: 28,
        overflow: "hidden",
        opacity: fade(frame, index * 7),
        transform: `translateY(${up(
          frame,
          index * 7,
          55,
        )}px) rotateY(${index % 2 ? 3 : -3}deg)`,
      }}
    >
      <div
        style={{
          height: 230,
          background:
            "linear-gradient(145deg,#f8fbfc,#e3edf2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {product}
      </div>

      <div style={{ padding: 22 }}>
        <div
          style={{
            color: C.text,
            fontSize: 20,
            fontWeight: 800,
          }}
        >
          {title}
        </div>

        <div
          style={{
            marginTop: 8,
            color: C.muted,
            fontSize: 15,
          }}
        >
          AI matched · Premium quality
        </div>

        <div
          style={{
            marginTop: 13,
            color: C.navy,
            fontSize: 22,
            fontWeight: 800,
          }}
        >
          {price}
        </div>
      </div>
    </Glass>
  );
};

/* ---------- BACKGROUND ---------- */

const Background: React.FC<{ dark?: boolean }> = ({
  dark = false,
}) => {
  const frame = useCurrentFrame();

  const drift = Math.sin(frame / 28) * 25;

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: dark
          ? "linear-gradient(135deg,#07182d,#10365c 55%,#07182d)"
          : "linear-gradient(135deg,#fbfdfe,#eef6f8 55%,#e1eef3)",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          left: -250 + drift,
          top: -330,
          borderRadius: "50%",
          background: dark
            ? "radial-gradient(circle,rgba(50,200,225,.16),transparent 68%)"
            : "radial-gradient(circle,rgba(65,175,220,.15),transparent 68%)",
          filter: "blur(35px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          right: -260 - drift,
          bottom: -320,
          borderRadius: "50%",
          background: dark
            ? "radial-gradient(circle,rgba(125,85,205,.18),transparent 68%)"
            : "radial-gradient(circle,rgba(125,85,205,.11),transparent 68%)",
          filter: "blur(35px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: dark ? 0.08 : 0.035,
          backgroundImage:
            "linear-gradient(rgba(25,70,100,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(25,70,100,.6) 1px,transparent 1px)",
          backgroundSize: "75px 75px",
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- PARTICLES ---------- */

const Particles = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 28 }).map((_, i) => {
        const x =
          (i * 317) % 1920;
        const baseY =
          (i * 173) % 1080;

        const y =
          baseY -
          ((frame * (8 + (i % 5))) % 1200);

        const size = 3 + (i % 5);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background:
                i % 3 === 0
                  ? C.cyan
                  : i % 3 === 1
                    ? C.purple
                    : "#fff",
              opacity: 0.25 + (i % 4) * 0.12,
              filter: "blur(.5px)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- SCENE 1 ---------- */

const SearchScene = () => {
  const frame = useCurrentFrame();

  const cardScale = spring({
    frame,
    fps: 30,
    config: {
      damping: 14,
      stiffness: 90,
    },
  });

  return (
    <AbsoluteFill>
      <Background />
      <Particles />

      <div
        style={{
          position: "absolute",
          top: 115,
          width: "100%",
          textAlign: "center",
          color: C.navy,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 5,
          opacity: fade(frame),
        }}
      >
        THE FUTURE OF PRODUCT DISCOVERY
      </div>

      <Glass
        style={{
          position: "absolute",
          top: 245,
          left: "50%",
          transform: `translateX(-50%) scale(${cardScale})`,
          width: 1120,
          height: 130,
          borderRadius: 34,
          display: "flex",
          alignItems: "center",
          padding: "0 35px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            color: C.blue,
            fontSize: 43,
            marginRight: 25,
          }}
        >
          +
        </div>

        <div
          style={{
            flex: 1,
            fontSize: 30,
            color: C.text,
            fontWeight: 500,
          }}
        >
          Find me a red stylish ski jacket for a
          trip to Colorado with my family
        </div>

        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: "50%",
            background:
              "linear-gradient(135deg,#263d96,#7956c8)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            boxShadow:
              "0 12px 35px rgba(65,75,170,.3)",
          }}
        >
          ✦
        </div>
      </Glass>

      <div
        style={{
          position: "absolute",
          top: 455,
          left: "50%",
          transform: `translateX(-50%) translateY(${up(
            frame,
            15,
            90,
          )}px) scale(${scaleIn(frame, 15, 0.9)})`,
          opacity: fade(frame, 15, 18),
        }}
      >
        <ProductCard
          title="Red stylish ski jacket"
          price="$349.99"
          product={<Jacket />}
          index={0}
        />
      </div>

      <div
        style={{
          position: "absolute",
          right: 190,
          top: 300,
          transform: `translateY(${Math.sin(frame / 10) * 12}px) rotate(8deg)`,
          opacity: 0.85,
        }}
      >
        <Orb size={95} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 2 ---------- */

const MeetScene = () => {
  const frame = useCurrentFrame();

  const scale = spring({
    frame,
    fps: 30,
    config: {
      damping: 12,
      stiffness: 75,
    },
  });

  return (
    <AbsoluteFill>
      <Background />
      <Particles />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${scale})`,
          opacity: fade(frame),
        }}
      >
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 180,
            color: C.navy,
            letterSpacing: -8,
          }}
        >
          Meet
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 310,
          top: 240,
          transform: `rotate(${frame}deg)`,
        }}
      >
        <Orb size={165} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 3 ---------- */

const NexusScene = () => {
  const frame = useCurrentFrame();

  const scale = spring({
    frame,
    fps: 30,
    config: {
      damping: 13,
      stiffness: 80,
    },
  });

  return (
    <AbsoluteFill>
      <Background />
      <Particles />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
          transform: `scale(${scale})`,
          opacity: fade(frame),
        }}
      >
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 98,
            color: C.navy,
          }}
        >
          Mirakl
        </div>

        <Orb size={175} />

        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 98,
            color: C.navy,
          }}
        >
          Nexus
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 170,
          width: "100%",
          textAlign: "center",
          color: C.muted,
          fontSize: 24,
          letterSpacing: 2,
          opacity: fade(frame, 15),
        }}
      >
        AI-powered commerce infrastructure
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 4 ---------- */

const ProductsScene = () => {
  const frame = useCurrentFrame();

  const products = [
    ["Red ski jacket", "$349.99", <Jacket />],
    ["Premium sunglasses", "$219.00", <Glasses />],
    ["Performance sneakers", "$189.00", <Shoe />],
    ["Travel leather bag", "$299.00", <Bag />],
  ];

  return (
    <AbsoluteFill>
      <Background />
      <Particles />

      <div
        style={{
          position: "absolute",
          top: 95,
          width: "100%",
          textAlign: "center",
          color: C.navy,
          fontSize: 48,
          fontWeight: 600,
          opacity: fade(frame),
          transform: `translateY(${up(frame)}px)`,
        }}
      >
        Searchable by agents.
      </div>

      <div
        style={{
          position: "absolute",
          top: 260,
          left: 165,
          display: "flex",
          gap: 25,
          perspective: 1500,
        }}
      >
        {products.map(([title, price, product], i) => (
          <ProductCard
            key={String(title)}
            title={String(title)}
            price={String(price)}
            product={product}
            index={i}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 5 ---------- */

const AIWorkScene = () => {
  const frame = useCurrentFrame();

  const pulse =
    1 + Math.sin(frame / 7) * 0.05;

  return (
    <AbsoluteFill>
      <Background />
      <Particles />

      <div
        style={{
          position: "absolute",
          top: 100,
          width: "100%",
          textAlign: "center",
          color: C.navy,
          fontSize: 47,
          fontWeight: 600,
        }}
      >
        AI transforms manual work.
      </div>

      <Glass
        style={{
          position: "absolute",
          left: 190,
          top: 285,
          width: 520,
          height: 470,
          borderRadius: 32,
          padding: 35,
          boxSizing: "border-box",
          opacity: fade(frame),
          transform: `translateY(${up(frame)}px)`,
        }}
      >
        <div
          style={{
            fontSize: 27,
            fontWeight: 800,
            color: C.navy,
          }}
        >
          Before
        </div>

        <div
          style={{
            marginTop: 30,
            height: 110,
            borderRadius: 18,
            background: "#e8eef2",
          }}
        />

        {["Title", "Description", "Category", "Attributes"].map(
          (item, i) => (
            <div
              key={item}
              style={{
                marginTop: 18,
                height: 43,
                borderRadius: 12,
                background: "#f1f5f7",
                display: "flex",
                alignItems: "center",
                padding: "0 15px",
                color: C.muted,
              }}
            >
              {item}
            </div>
          ),
        )}
      </Glass>

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 460,
          transform: `translate(-50%,-50%) scale(${pulse})`,
          width: 135,
          height: 135,
          borderRadius: "50%",
          background:
            "linear-gradient(135deg,#42c9df,#7757c8)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 50,
          boxShadow:
            "0 0 80px rgba(70,160,220,.35)",
        }}
      >
        ✦
      </div>

      <Glass
        style={{
          position: "absolute",
          right: 190,
          top: 285,
          width: 520,
          height: 470,
          borderRadius: 32,
          padding: 35,
          boxSizing: "border-box",
          opacity: fade(frame, 15),
          transform: `translateY(${up(frame, 15)}px)`,
        }}
      >
        <div
          style={{
            fontSize: 27,
            fontWeight: 800,
            color: C.navy,
          }}
        >
          After AI
        </div>

        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            gap: 22,
          }}
        >
          <Jacket />

          <div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: C.text,
              }}
            >
              Product enriched
            </div>

            <div
              style={{
                marginTop: 12,
                color: C.muted,
              }}
            >
              Automatically matched
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 15,
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          {["Matched", "Enriched", "Categorized", "Published"].map(
            (x) => (
              <div
                key={x}
                style={{
                  padding: "10px 14px",
                  borderRadius: 18,
                  background: "#e4f7f5",
                  color: "#288b81",
                  fontSize: 14,
                }}
              >
                ✓ {x}
              </div>
            ),
          )}
        </div>
      </Glass>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 6 ---------- */

const MarketplaceScene = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <Background />
      <Particles />

      <div
        style={{
          position: "absolute",
          top: 90,
          width: "100%",
          textAlign: "center",
          color: C.navy,
          fontSize: 45,
          fontWeight: 600,
        }}
      >
        Launch your marketplace.
      </div>

      <Glass
        style={{
          position: "absolute",
          left: 155,
          top: 225,
          width: 1610,
          height: 650,
          borderRadius: 35,
          overflow: "hidden",
          opacity: fade(frame),
          transform: `scale(${scaleIn(frame, 0, 0.94)})`,
        }}
      >
        <div
          style={{
            height: 92,
            borderBottom: "1px solid #dce6eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 38px",
          }}
        >
          <div
            style={{
              color: C.navy,
              fontSize: 27,
              fontWeight: 800,
            }}
          >
            MIRAKL MARKETPLACE
          </div>

          <div
            style={{
              display: "flex",
              gap: 12,
            }}
          >
            {["Products", "Sellers", "Orders", "Analytics"].map(
              (x) => (
                <div
                  key={x}
                  style={{
                    padding: "10px 17px",
                    borderRadius: 18,
                    background: "#edf4f7",
                    color: C.muted,
                  }}
                >
                  {x}
                </div>
              ),
            )}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(4,1fr)",
            gap: 22,
            padding: 30,
          }}
        >
          {[
            <Jacket />,
            <Glasses />,
            <Shoe />,
            <Bag />,
          ].map((product, i) => (
            <div
              key={i}
              style={{
                height: 440,
                borderRadius: 24,
                background: "#f3f8fa",
                opacity: fade(frame, i * 7),
                transform: `translateY(${up(
                  frame,
                  i * 7,
                  45,
                )}px)`,
              }}
            >
              <div
                style={{
                  height: 285,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {product}
              </div>

              <div
                style={{
                  padding: 20,
                  color: C.text,
                  fontWeight: 800,
                  fontSize: 19,
                }}
              >
                Premium marketplace product
              </div>

              <div
                style={{
                  padding: "0 20px",
                  color: C.muted,
                }}
              >
                Ready to sell
              </div>
            </div>
          ))}
        </div>
      </Glass>
    </AbsoluteFill>
  );
};

/* ---------- SCENE 7 ---------- */

const GlobalScene = () => {
  const frame = useCurrentFrame();

  const points = [
    ["USA", 300, 350],
    ["Canada", 490, 230],
    ["UK", 750, 315],
    ["France", 880, 430],
    ["Germany", 1030, 320],
    ["Australia", 1310, 650],
  ];

  return (
    <AbsoluteFill>
      <Background />
      <Particles />

      <div
        style={{
          position: "absolute",
          top: 100,
          width: "100%",
          textAlign: "center",
          color: C.navy,
          fontSize: 48,
          fontWeight: 600,
        }}
      >
        Global commerce. One platform.
      </div>

      <div
        style={{
          position: "absolute",
          left: 490,
          top: 260,
          width: 950,
          height: 510,
          borderRadius: "50%",
          border:
            "2px solid rgba(70,130,170,.16)",
          transform:
            "perspective(1000px) rotateX(60deg)",
        }}
      />

      {points.map(([name, left, top], i) => {
        const local = Math.max(
          0,
          frame - i * 7,
        );

        return (
          <div
            key={String(name)}
            style={{
              position: "absolute",
              left: Number(left),
              top: Number(top),
              opacity: fade(local),
              transform: `translateY(${up(
                local,
                0,
                50,
              )}px)`,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: C.cyan,
                boxShadow:
                  "0 0 35px rgba(65,200,225,.7)",
              }}
            />

            <div
              style={{
                marginTop: 10,
                padding: "10px 17px",
                borderRadius: 16,
                background: "rgba(255,255,255,.95)",
                boxShadow:
                  "0 15px 35px rgba(35,70,100,.13)",
                color: C.text,
                fontWeight: 700,
              }}
            >
              {String(name)}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- SCENE 8 ---------- */

const ChannelsScene = () => {
  const frame = useCurrentFrame();

  const channels = [
    ["MARKETPLACE", 180, 290],
    ["RETAIL", 1350, 290],
    ["SOCIAL", 180, 690],
    ["WEB", 1350, 690],
  ];

  return (
    <AbsoluteFill>
      <Background />

      <div
        style={{
          position: "absolute",
          top: 95,
          width: "100%",
          textAlign: "center",
          color: C.navy,
          fontSize: 46,
          fontWeight: 600,
        }}
      >
        One connection.
        <br />
        Every commerce channel.
      </div>

      <Glass
        style={{
          position: "absolute",
          left: 690,
          top: 325,
          width: 440,
          height: 330,
          borderRadius: 35,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          opacity: fade(frame),
          transform: `scale(${scaleIn(frame, 0, 0.9)})`,
        }}
      >
        <Orb size={125} />

        <div
          style={{
            marginTop: 20,
            fontSize: 25,
            fontWeight: 800,
            color: C.navy,
          }}
        >
          Mirakl Nexus
        </div>
      </Glass>

      {channels.map(([name, left, top], i) => (
        <div
          key={String(name)}
          style={{
            position: "absolute",
            left: Number(left),
            top: Number(top),
            width: 330,
            height: 100,
            borderRadius: 25,
            background: "rgba(255,255,255,.95)",
            boxShadow:
              "0 20px 45px rgba(30,70,100,.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: C.text,
            fontSize: 21,
            fontWeight: 800,
            opacity: fade(frame, i * 8),
            transform: `translateY(${up(
              frame,
              i * 8,
            )}px)`,
          }}
        >
          {String(name)}
        </div>
      ))}
    </AbsoluteFill>
  );
};

/* ---------- SCENE 9 ---------- */

const RevenueScene = () => {
  const frame = useCurrentFrame();

  const progress = lerp(
    frame,
    0,
    70,
    0,
    1,
  );

  return (
    <AbsoluteFill>
      <Background />

      <div
        style={{
          position: "absolute",
          top: 115,
          width: "100%",
          textAlign: "center",
          color: C.navy,
          fontSize: 58,
          fontWeight: 600,
        }}
      >
        Turn traffic into{" "}
        <span style={{ color: C.blue }}>
          revenue.
        </span>
      </div>

      <svg
        width="1500"
        height="600"
        style={{
          position: "absolute",
          left: 210,
          top: 260,
        }}
      >
        <path
          d="M80 480 C230 450 300 360 430 410 S650 450 790 310 S1010 270 1150 180 S1330 100 1430 45"
          fill="none"
          stroke={C.cyan}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="1700"
          strokeDashoffset={
            1700 - 1700 * progress
          }
        />

        <circle
          cx="1430"
          cy="45"
          r="19"
          fill={C.purple}
        />
      </svg>

      {[
        ["Traffic", 300, 690],
        ["Discovery", 590, 610],
        ["Conversion", 900, 510],
        ["Revenue", 1260, 410],
      ].map(([name, left, top], i) => (
        <div
          key={String(name)}
          style={{
            position: "absolute",
            left: Number(left),
            top: Number(top),
            padding: "14px 23px",
            borderRadius: 20,
            background: "white",
            boxShadow:
              "0 15px 35px rgba(30,70,100,.13)",
            color: C.text,
            fontWeight: 800,
            opacity: fade(frame, i * 9),
          }}
        >
          {String(name)}
        </div>
      ))}
    </AbsoluteFill>
  );
};

/* ---------- SCENE 10 ---------- */

const CinematicLogo = () => {
  const frame = useCurrentFrame();

  const scale = spring({
    frame,
    fps: 30,
    config: {
      damping: 14,
      stiffness: 75,
      mass: 0.7,
    },
  });

  return (
    <AbsoluteFill>
      <Background dark />
      <Particles />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          transform: `scale(${scale})`,
          opacity: fade(frame),
        }}
      >
        <Orb size={190} />

        <div
          style={{
            marginTop: 45,
            color: "#fff",
            fontFamily: "Georgia, serif",
            fontSize: 105,
            letterSpacing: 8,
          }}
        >
          MIRAKL
        </div>

        <div
          style={{
            marginTop: 15,
            color: "rgba(255,255,255,.6)",
            fontSize: 20,
            letterSpacing: 5,
          }}
        >
          THE COMMERCE PLATFORM
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- FINAL ---------- */

const FinalScene = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <Background />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          opacity: fade(frame, 4, 24),
          transform: `translateY(${up(
            frame,
            4,
            45,
          )}px)`,
        }}
      >
        <div>
          <div
            style={{
              color: C.navy,
              fontFamily: "Georgia, serif",
              fontSize: 76,
              lineHeight: 1.12,
            }}
          >
            The future of commerce
          </div>

          <div
            style={{
              color: C.blue,
              fontFamily: "Georgia, serif",
              fontSize: 76,
              marginTop: 12,
            }}
          >
            is here.
          </div>

          <div
            style={{
              marginTop: 45,
              color: C.muted,
              letterSpacing: 6,
              fontSize: 20,
            }}
          >
            MIRAKL
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- TEMPLATE ---------- */

export const Template: React.FC = () => {
  const frame = useCurrentFrame();

  const scenes = [
    { start: 0, end: 150, render: <SearchScene /> },
    { start: 150, end: 225, render: <MeetScene /> },
    { start: 225, end: 330, render: <NexusScene /> },
    { start: 330, end: 660, render: <ProductsScene /> },
    { start: 660, end: 990, render: <AIWorkScene /> },
    { start: 990, end: 1290, render: <MarketplaceScene /> },
    { start: 1290, end: 1515, render: <GlobalScene /> },
    { start: 1515, end: 1695, render: <ChannelsScene /> },
    { start: 1695, end: 1815, render: <RevenueScene /> },
    { start: 1815, end: 1885, render: <CinematicLogo /> },
    { start: 1885, end: 1957, render: <FinalScene /> },
  ];

  const active = scenes.find(
    (scene) =>
      frame >= scene.start &&
      frame < scene.end,
  );

  if (!active) {
    return <AbsoluteFill />;
  }

  const localFrame = frame - active.start;
  const duration = active.end - active.start;

  const inOpacity = lerp(
    localFrame,
    0,
    18,
    0,
    1,
  );

  const outOpacity = lerp(
    localFrame,
    Math.max(0, duration - 18),
    duration,
    1,
    0,
  );

  const opacity =
    active.start === 0
      ? outOpacity
      : inOpacity * outOpacity;

  const cameraScale = lerp(
    localFrame,
    0,
    Math.min(30, duration),
    1.035,
    1,
  );

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${cameraScale})`,
      }}
    >
      {active.render}
    </AbsoluteFill>
  );
};