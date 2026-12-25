import {coarticulate14} from './model-v14.js';
/** Conservative acoustic-only geometry. Longer temporal kernel reduces chunk-seam jerk.
 * Exact timed phonemes retain V40's short-closure preservation instead. */
export function coarticulateAcoustic47(meta,track,t){return coarticulate14(meta,track,t,{radius:.14,baseShare:.04,lockStrength:.94,lockStart:.60});}
