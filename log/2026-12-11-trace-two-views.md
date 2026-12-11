# 2026-12-11 Trace check: two cube views

Owner: on the phone, scrolling and turning the cube while filling in the trace is annoying; show the cube twice from two angles,
one still turnable. The 3D picture is now two cubes side by side (`.tc-two-views` in css/trace-check.css): the turnable one
(starts showing front, top, right; drag or the y / x buttons, which sit under both) and a fixed one from the opposite corner
(`setView([-1, -1, -1])`: back, bottom, left). Both update with the scramble. Find the mistake keeps one cube. Browser at 390 px:
both draw, dragging and the buttons turn only the first, no errors, no sideways scroll.
