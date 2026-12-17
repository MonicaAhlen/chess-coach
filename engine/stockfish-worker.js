/* Stockfish 19 lite, single-threaded browser worker loader.
   The engine and its WASM are fetched from the pinned jsDelivr package. */
self.Module = {
  locateFile: function (path) {
    return "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/" + path;
  }
};
importScripts("https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-lite-single.js");
