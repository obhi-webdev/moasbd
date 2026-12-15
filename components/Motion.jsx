'use client';
import { useEffect } from 'react';
import { initMotion } from '../lib/motion';

/**
 * Site-wide motion, added once in the page shell:
 *  - .reveal elements fade / rise in as they scroll into view (children of [data-stagger] one after another)
 *  - [data-count] numbers count up when they appear
 *  - [data-parallax] elements drift with the scroll (speed = the attribute value)
 *  - [data-proof="/proof/x.webp"] opens the screenshot in a pop-up (proof of results)
 * Everything is skipped for people who prefer reduced motion.
 */
export default function Motion() {
  useEffect(() => initMotion(), []);
  return null;
}
