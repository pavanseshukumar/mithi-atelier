/**
 * Seconds a visitor's browser may reuse cached content before asking again. Five minutes is the least
 * Next accepts for the part of a page it prefetches: anything shorter is left out, so opening a page
 * waits for the server, and dev reports "encountered URL data" though no URL data is read.
 */
export const SHELL_STALE = 300;
