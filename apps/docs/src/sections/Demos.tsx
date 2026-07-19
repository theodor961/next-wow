import type { AnimationName } from "next-wow";
import { DemoCard } from "../components/DemoCard";

type Category = {
  title: string;
  animations: AnimationName[];
};

const CATEGORIES: Category[] = [
  {
    title: "Attention seekers",
    animations: [
      "bounce",
      "flash",
      "pulse",
      "rubberBand",
      "shakeX",
      "shakeY",
      "headShake",
      "swing",
      "tada",
      "wobble",
      "jello",
      "heartBeat",
    ],
  },
  {
    title: "Back entrances / exits",
    animations: [
      "backInDown",
      "backInLeft",
      "backInRight",
      "backInUp",
      "backOutDown",
      "backOutLeft",
      "backOutRight",
      "backOutUp",
    ],
  },
  {
    title: "Bouncing",
    animations: [
      "bounceIn",
      "bounceInDown",
      "bounceInLeft",
      "bounceInRight",
      "bounceInUp",
      "bounceOut",
      "bounceOutDown",
      "bounceOutLeft",
      "bounceOutRight",
      "bounceOutUp",
    ],
  },
  {
    title: "Fading",
    animations: [
      "fadeIn",
      "fadeInDown",
      "fadeInDownBig",
      "fadeInLeft",
      "fadeInLeftBig",
      "fadeInRight",
      "fadeInRightBig",
      "fadeInUp",
      "fadeInUpBig",
      "fadeInTopLeft",
      "fadeInTopRight",
      "fadeInBottomLeft",
      "fadeInBottomRight",
      "fadeOut",
      "fadeOutDown",
      "fadeOutDownBig",
      "fadeOutLeft",
      "fadeOutLeftBig",
      "fadeOutRight",
      "fadeOutRightBig",
      "fadeOutUp",
      "fadeOutUpBig",
      "fadeOutTopLeft",
      "fadeOutTopRight",
      "fadeOutBottomRight",
      "fadeOutBottomLeft",
    ],
  },
  {
    title: "Flippers",
    animations: ["flip", "flipInX", "flipInY", "flipOutX", "flipOutY"],
  },
  {
    title: "Light speed",
    animations: [
      "lightSpeedInRight",
      "lightSpeedInLeft",
      "lightSpeedOutRight",
      "lightSpeedOutLeft",
    ],
  },
  {
    title: "Rotating",
    animations: [
      "rotateIn",
      "rotateInDownLeft",
      "rotateInDownRight",
      "rotateInUpLeft",
      "rotateInUpRight",
      "rotateOut",
      "rotateOutDownLeft",
      "rotateOutDownRight",
      "rotateOutUpLeft",
      "rotateOutUpRight",
    ],
  },
  {
    title: "Specials",
    animations: ["hinge", "jackInTheBox", "rollIn", "rollOut"],
  },
  {
    title: "Zooming",
    animations: [
      "zoomIn",
      "zoomInDown",
      "zoomInLeft",
      "zoomInRight",
      "zoomInUp",
      "zoomOut",
      "zoomOutDown",
      "zoomOutLeft",
      "zoomOutRight",
      "zoomOutUp",
    ],
  },
  {
    title: "Sliding",
    animations: [
      "slideInDown",
      "slideInLeft",
      "slideInRight",
      "slideInUp",
      "slideOutDown",
      "slideOutLeft",
      "slideOutRight",
      "slideOutUp",
    ],
  },
];

export function Demos() {
  return (
    <section className="section">
      <div className="section-intro wow fadeInUp">
        <h1>Demos</h1>
        <p className="lede">
          Scroll through the gallery, or click any card to replay. Animations
          also replay when you scroll them fully out of view (
          <code>once: false</code>).
        </p>
      </div>

      {CATEGORIES.map((category) => (
        <div key={category.title} className="demo-category">
          <h2 className="wow fadeInUp">{category.title}</h2>
          <div className="demo-grid">
            {category.animations.map((name) => (
              <DemoCard key={name} name={name} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
