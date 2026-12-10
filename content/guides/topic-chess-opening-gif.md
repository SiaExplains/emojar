---
slug: make-a-chess-opening-trap-gif
title: Make an Animated GIF of a Chess Opening Trap, Move by Move
description: Set up each move in a chess board editor, screenshot and crop the board, and join the frames into a looping GIF with a caption that uses chess symbols.
tags: [Chess, Images, GIF, How-to]
---

To make a GIF of a chess line, play the moves one at a time in the [Chess Board Editor (FEN)](/online-tool/reference-tools/fen-chessboard-editor) and take a screenshot after each one. Crop every screenshot to the same square with the [Image Cropper](/online-tool/image-tools/image-cropper), then load the frames into the [GIF Maker](/online-tool/image-tools/gif-maker), set the time per frame and download the animation. For the post that goes with it, the [Special Characters](/online-tool/text-tools/special-characters) page has the chess piece symbols. The cropper and the GIF maker work in your browser, so the screenshots are never uploaded.

The example here is a beginners' chess club that wants a short looping clip of Scholar's Mate for its group chat, plus a still puzzle image people can try first. The line is 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6?? 4.Qxf7#. That's seven moves, so with the starting position the GIF has eight different frames.

## How do you play the moves on the board editor?

Open the editor. The board loads in the standard starting position with **✥ Move** selected, so you can start right away. Drag a piece to its new square, or click it and then click the square it should go to. A status line under the board confirms each move, for example "Moved White pawn from e2 to e4."

Take a screenshot of the start position first, then one after every move:

1. e2 to e4
2. e7 to e5
3. f1 to c4 (the bishop)
4. b8 to c6 (the knight)
5. d1 to h5 (the queen)
6. g8 to f6 (the other knight)
7. h5 to f7 (the queen takes the pawn)

Dropping the queen on f7 removes the black pawn, and the status line says so ("capturing the Black pawn"). Name the screenshots 01 to 08 as you save them, which keeps the order straight in the next two steps. Screenshot 07, the position before the queen strikes, doubles as the puzzle image.

If you misplace a piece, drag it back. **Reset** returns the board to the starting position and turns the board the right way up again if you flipped it.

## Why doesn't the FEN change sides after each move?

The editor only edits positions, so moving a piece changes the board and nothing else. **Side to move**, the castling boxes and the move counters stay where you left them, and the editor doesn't check whether a move was legal or whether a king is in check. Play all seven moves without touching those settings and the FEN box ends up as:

```text
r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1
```

The pieces are right, but the rest of the line still says White to move on move 1. That makes no difference to the screenshots. It matters for the puzzle, because people will paste its FEN into a chess app.

Set the puzzle up on the way through. After move 6, before you touch the queen, leave **Side to move** on White and set **Halfmove clock** to 4 (four moves, counting each side separately, since the last pawn move) and **Fullmove number** to 4. The FEN now reads:

```text
r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4
```

Press **Copy FEN** and keep it for the post, then play the last move. These settings don't show on the board, so screenshot 07 doesn't change. The castling rights stay valid all the way through, because neither king nor any rook has moved. If you had moved one, the editor would list a castling warning under the FEN until you unticked that right.

## How do you crop every screenshot to the same square?

A screenshot of the page includes the palette, the buttons and the browser bar. Only the board belongs in the GIF, and every frame has to be cut in exactly the same place or the pieces will jump around when it plays.

Open screenshot 01 in the Image Cropper and set **Aspect ratio** to **1:1 (square)**, since the board is square. Drag over the board, then fine-tune the **X**, **Y**, **Width** and **Height** fields until the edges sit just outside the board. Write those four numbers down.

Each new image you open starts with a fresh selection, so for screenshots 02 to 08 type the same four numbers in before you crop. Leave **Format** on **PNG**, which keeps the edges of the pieces sharp. Screenshots are usually PNG already, and the cropper starts on the original file's format. Click **Crop image** and download each result. The cropped files keep the original name with "-cropped" added, so the numbering survives.

## How do you turn the frames into a GIF?

In the GIF Maker, choose or drop all eight cropped images. Each image becomes one frame, and the small arrows under each thumbnail move a frame earlier or later if the order came out wrong.

Then set:

- **Time per frame**: the slider runs from 0.02 s to 3 s and starts at 0.50 s. For a chess line, 1 second gives viewers time to see which piece moved.
- **Width**: 480 px is the default. 320 px (small file) is enough for a chat, and 640 px suits a club website.
- **Different sizes**: it doesn't matter here, because every frame has the same size. It only decides how frames with other shapes fit inside the first one.
- **Loop forever**: leave it ticked so the clip repeats.

The GIF Maker uses one time for every frame, so the checkmate would flash past as quickly as the first move. To hold it longer, add the last image two more times with the **+** tile. Ten frames at 1 second each give a 10-second loop with the final position showing for 3 seconds.

Click **Create GIF**, watch the preview, and use **⬇ Download GIF**. The file is saved as `animation.gif`. A GIF can only hold 256 colours per frame, which is plenty for a flat chessboard but would show banding on photographs.

## How do you add chess symbols to the caption?

Open Special Characters and type "chess" into **Search symbols**. You get eight of them: all six white pieces (♔ ♕ ♖ ♗ ♘ ♙) and the black king and queen (♚ ♛). Clicking a symbol copies it and adds it to the tray, and **Copy all** copies the whole tray at once. These are plain Unicode text, so they paste into a chat message or a post with no image involved.

The club posts the puzzle first:

```text
♔ White to move and mate in one.
FEN: r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4
```

The GIF follows a day later, with the full line as its caption: "♕ Scholar's Mate: 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6?? 4.Qxf7#".

## FAQ

### Can the chess board editor export an image of the board?

No. It gives you the FEN as text with a **Copy FEN** button. For a picture, take a screenshot of the board and crop it, as described above.

### How many frames can the GIF Maker handle?

Up to 200. A move-by-move opening needs far fewer. If you add more, the extra images are skipped and a message tells you so.

### Why is my GIF blurry or grainy?

GIF stores only 256 colours per frame. A chessboard has few colours, so blur is more likely to come from a low-resolution screenshot or a JPG crop. Keep the crops as PNG and pick a **Width** close to the size of the cropped board.

### Will the chess symbols look the same on every phone?

They're standard Unicode characters, so they paste as text everywhere. The exact shape depends on the font on the reader's device, and an app can show some symbols in emoji style.

The board editor is in [Reference Tools](/online-tool/reference-tools), the cropper and the GIF Maker are in [Image Tools](/online-tool/image-tools), and the symbol picker is in [Text Tools](/online-tool/text-tools).
