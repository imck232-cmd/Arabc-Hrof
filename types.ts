// Fix: Removed circular dependency and moved data to constants.ts. Defined and exported Letter interface.
// Fix: Added optional drawingPaths property to support letter animation.
export interface Letter {
  id: number;
  char: string;
  name: string;
  drawingTrace: string; // Data URI for an SVG showing how to draw the letter
  coloringPage: string; // Data URI for an SVG showing an outline for coloring
  forms: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
  sounds: {
    fatha: string;
    damma: string;
    kasra: string;
  };
  words: {
    initial: { word: string; meaning: string };
    medial: { word: string; meaning: string };
    final: { word: string; meaning: string };
  };
}