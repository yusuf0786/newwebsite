"use client";

import { useEffect, useState } from "react";

export function Loader({ isLeaving = false }: { isLeaving?: boolean }) {
  return (
    <div
      className={`classic-page-loader${isLeaving ? " is-leaving" : ""}`}
      role="status"
      aria-label="Loading"
    >
      <div className="square-loader">
        <div className="square first_square" />
        <div className="square second_square" />
      </div>
    </div>
  );
}

export function PageLoader() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    let leaveTimer: number | undefined;
    let unmountTimer: number | undefined;

    const dismiss = () => {
      leaveTimer = window.setTimeout(() => {
        setIsLeaving(true);
        unmountTimer = window.setTimeout(() => {
          setIsMounted(false);
        }, 350);
      }, 250);
    };

    if (document.readyState === "complete") {
      dismiss();
    } else {
      window.addEventListener("load", dismiss, { once: true });
    }

    return () => {
      window.removeEventListener("load", dismiss);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!isMounted) {
    return null;
  }

  return <Loader isLeaving={isLeaving} />;
}
