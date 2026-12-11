# Island 1 native demo

An independently hosted native browser version of the first Island 1 word game. The previous site is not a dependency and is not modified.

Click Play to enable audio, listen to the word and choose the matching bush. The speaker area in the upper right repeats the word. Arrow keys or numpad 2, 4, 6, and 8 navigate; Enter or Space chooses a bush. After ten rounds, claim the nuggets to see the report; Play again starts a new round. Results and nuggets are stored in this browser only.

Serve this directory over HTTP, for example `python -m http.server 8842`, and open `http://127.0.0.1:8842/`. Run the game-model and rewards checks with `node --test tests/*.test.cjs`.

The word recordings and animal animation sheets originate from the existing local game. The illustrated island, cave, and bush were generated with the built-in image-generation tool using the existing scene and cat sprite as composition and style references. Prompts requested a bright tropical clearing with complete, smaller palm trees and a broad unobstructed play area, a friendly gem mine, and a transparent pair of leafy bushes, each with rounded outlines and children’s picture-book styling. The three outputs are stored in `assets/scene/island-trees-v2.webp`, `assets/scene/cave-illustrated.webp`, and `assets/animals/bush-illustrated.webp`.
