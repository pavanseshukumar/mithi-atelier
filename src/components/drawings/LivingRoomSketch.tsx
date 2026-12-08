/**
 * A perspective sketch of the living room in the quote's photograph
 * (living-modern.jpg, cropped to 4:3), traced on the same 1200 × 900 sheet so
 * every line lands on the room it becomes: the beam, the balcony door between
 * its curtains, the sofa, the low table and the timber media wall.
 */
export function LivingRoomSketch({ className, title = "A perspective sketch of a living room" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 1200 900" className={`drawing room-sketch ${className ?? ""}`} role="img" aria-label={title}>
      {/* the shell: ceiling edges, beam, corners and floor line */}
      <path className="ln ln-wall" d="M150 0 L245 95 H908 L1012 0" />
      <path className="ln" d="M245 95 V148 H905 V95" />
      <path className="ln ln-fine" d="M262 148 V520" />
      <path className="ln ln-fine" d="M862 150 V560" />
      <path className="ln ln-wall" d="M410 566 H872" />

      {/* curtain rod and the balcony door */}
      <path className="ln ln-fine" d="M298 155 L850 162" />
      <circle className="ln ln-dim" cx="582" cy="168" r="5" />
      <path className="ln" d="M487 200 H667 V548 H487 Z" />
      <path className="ln ln-fine" d="M496 210 V540 M574 202 V546 M592 202 V546" />
      <path className="ln ln-fine" d="M500 258 H666" />
      {/* balcony railing beyond */}
      <path className="ln ln-dim" d="M486 405 H686 M486 486 H686 M486 520 H686" />
      <path className="ln ln-dim" d="M486 430 H686 M486 455 H686" />

      {/* curtains, tied back */}
      <path className="ln" d="M342 156 C350 280 360 380 372 468 C382 510 396 535 410 552" />
      <path className="ln" d="M512 158 C506 250 494 330 446 420 C424 470 414 515 412 552" />
      <path className="ln ln-fine" d="M392 158 C398 260 410 340 420 418 M455 158 C455 250 448 330 436 410" />
      <path className="ln" d="M667 160 C672 260 682 330 700 390 C722 440 740 490 744 560" />
      <path className="ln" d="M828 162 C822 260 820 340 820 420 C821 480 824 520 826 560" />
      <path className="ln ln-fine" d="M720 162 C724 250 735 320 760 400 M780 162 C778 250 776 330 778 410" />
      {/* sheers */}
      <path className="ln ln-dim" d="M486 362 C470 440 450 500 420 556 M688 360 C694 440 712 500 736 556" />

      {/* sofa */}
      <path className="ln ln-wall" d="M0 458 C80 446 160 436 215 438 C238 470 254 508 264 546" />
      <path className="ln" d="M256 520 C320 516 372 514 398 518 C408 522 411 532 411 546 V666 L392 682" />
      <path className="ln" d="M0 686 C90 650 220 600 390 568" />
      <path className="ln ln-fine" d="M0 704 C80 690 160 690 232 700 C300 676 350 664 390 650" />
      <path className="ln" d="M0 832 C90 790 170 752 232 728 C300 704 350 690 392 676" />
      <path className="ln ln-fine" d="M232 700 V900" />

      {/* low table, book and cups */}
      <path className="ln ln-wall" d="M515 620 H740 L896 860 H425 Z" />
      <path className="ln" d="M425 860 V896 M896 860 V896" />
      <path className="ln ln-fine" d="M520 662 L586 642 L632 668 L632 692 L566 712 L520 688 Z M520 662 L566 686 L632 668 M566 686 V712" />
      <ellipse className="ln ln-fine" cx="702" cy="642" rx="18" ry="7" />
      <path className="ln ln-fine" d="M684 642 V664 C690 676 714 676 720 664 V642 M646 662 L700 696 L768 686 L716 652" />
      <ellipse className="ln ln-fine" cx="677" cy="712" rx="24" ry="9" />
      <path className="ln ln-fine" d="M653 712 V744 C662 760 692 760 701 744 V712 M598 742 L690 780 L760 764 L714 730" />

      {/* media wall: timber panel, dark inlay, shelves, screen */}
      <path className="ln" d="M1020 182 L1200 88" />
      <path className="ln" d="M1020 182 V560" />
      <path className="ln ln-fine" d="M968 196 L1090 116 M968 196 V522" />
      <path className="ln ln-fine" d="M920 300 L1028 282 M918 382 L1026 372 M915 455 L1046 466" />
      <path className="ln" d="M1032 228 L1200 168 M1032 228 V388 L1200 382" />
      {/* frame, plants and clock on the shelves */}
      <path className="ln ln-dim" d="M958 232 L1006 220 V280 L958 290 Z" />
      <path className="ln ln-dim" d="M968 372 C962 340 952 330 950 318 M976 372 C980 344 994 330 1002 322" />
      <circle className="ln ln-dim" cx="978" cy="430" r="18" />

      {/* sideboard */}
      <path className="ln ln-wall" d="M872 522 L1200 600" />
      <path className="ln" d="M872 536 L1200 652" />
      <path className="ln ln-fine" d="M872 572 L1200 732" />
      <path className="ln" d="M872 620 L1200 862" />
      <path className="ln ln-fine" d="M872 522 V620 M950 600 V662 M1085 680 V800 M1034 590 V632" />
      <ellipse className="ln ln-fine" cx="1150" cy="596" rx="44" ry="12" />
      <path className="ln ln-dim" d="M1134 562 V588 M1174 562 V588 M1134 562 C1140 556 1168 556 1174 562" />
      {/* floor plant */}
      <path className="ln ln-dim" d="M864 580 C850 540 836 508 824 478 M866 580 C870 530 880 480 896 444 M866 580 C860 520 866 470 878 432 M866 580 C884 540 900 512 914 498" />

      {/* annotation */}
      <g className="txt">
        <text x="24" y="40">Sketch A · Living Room</text>
        <text x="1176" y="40" textAnchor="end">Not to scale</text>
      </g>
    </svg>
  );
}
