# J Perm's two Yau videos (pasted by the owner, 2026-12-10)

Source for the Yau page. Not our work: J Perm's videos, as the owner pasted them. Do not publish these texts on the site; use them to build and check the page.

- Part 1 is a **summary of the video written by a tool**, not a transcript (it says "from the video description" for the algorithms).
- Part 2 is the **automatic transcript** of the second video: words are sometimes wrong, and algorithms shown on screen are not in the text.

## Part 1: "Learn How to Solve a 4x4 in 10 Minutes (Full Yau Method Tutorial)" (http://www.youtube.com/watch?v=KWOZHbDdOeo), summary

1. First Two Centers (White & Yellow)
   - White center: Locate white center pieces (the 2x2 inner block), join two into a bar, pair two more into a second bar without breaking the first, and connect the bars to complete the white center [00:07].
   - Opposite (yellow) center: Build yellow bars and move them to the opposite face while using temporary turns and spin moves to protect the completed white center [00:28].
2. First Three White Edges (Cross)
   - Place the white center on the left side [01:05].
   - Match pairs of white edge pieces using vertical middle slices so one matching piece sits on the right and the other on the left, then turn the middle slice to pair them [01:16].
   - Insert each paired edge into the white side following the standard color scheme around white (blue, orange, green, red when white is on the left) [01:42].
   - Rotate the cube so the three solved white edges sit on the bottom [03:17].
3. Last Four Centers
   - Keep the unsolved white edge slot at the top so you do not break the three solved white edges [03:26].
   - Form bars and align them vertically into their respective centers (orange, green, red) while respecting the color scheme and using triple-layer turns rather than full cube rotations to inspect other faces [03:32].
4. Remaining Edge Pairing
   - J Perm notes that 3-2-3 edge pairing is faster for advanced solvers, while showing a beginner one-by-one approach first [05:01]:
   - Finish the last white edge: Move pieces out of the bottom/white center, bring top-layer edge pieces into the middle layer, align pieces across horizontal slices to pair them, swap with an unsolved edge, restore centers, and move the completed white edge to the bottom [05:22].
   - Pair remaining edges: Use the same slice-alignment and swapping steps for individual pairs [07:18]. If a piece is oriented incorrectly, apply the edge-flipping algorithm (R U R' F R' F' R from the video description) [06:58].
   - Last two edge pairs: When no unsolved edges remain to swap out, align the final four pieces across from each other (using the flipping algorithm if needed) and pair them together before restoring centers [07:22].
5. 3x3 Stage & Parity Cases
   - Once centers and edges are paired, solve the cube like a standard 3x3 [08:08].
   - OLL Parity: If a single edge appears flipped on its own (impossible on a 3x3), place it at the front and apply the OLL parity algorithm (r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r' from the video description) [08:21].
   - PLL Parity: If two pieces are swapped in a way that cannot happen on a 3x3, use the PLL parity algorithm (2R2 U2 2R2 u2 2R2 u2 from the video description) to swap the front and back pieces and finish the 3x3 solve [09:04].

## Part 2: "4x4 Yau Method: 3-2-3 Edge Pairing (+ special cases)" (http://www.youtube.com/watch?v=XfNVsSl30LQ), transcript

[00:00:00] hey guys this tutorial will be for the popular 323 Edge pairing method for the Yao method on 4x4 so
[00:00:06] this video will be a series of examples the first one will be the most straightforward 323 example and then
[00:00:11] I will have examples for every different type of exception case so even if you already know 323 Edge pairing
[00:00:16] and you're not sure how to handle some of the exception cases then just keep watching the examples until you
[00:00:21] get to the one with the Yao method once you finish your cross and finish all of the centers then
[00:00:26] the next step is to pair up all of the edges so the first thing you do is slice like
[00:00:30] this with u and then the next thing you want to do is identify an edge at the top it
[00:00:35] could be any of these edges but I'm going to pick this one and find its corresponding Edge which is
[00:00:40] over here and then place it down here so that when you slice back it will pair up so we're
[00:00:46] going to take this one and move it in like this all right so before we slice back we want
[00:00:51] to pair up as many edges as we can we're going to pair up three right now so we look
[00:00:56] at this one and the next one it's going to pair up with is whatever is over here when we
[00:01:00] slice back so we're going to put its corresponding piece over here like that so now you can see if
[00:01:07] you slice back you paired up two edges but we can do one more so we're going to find the
[00:01:11] one that goes with the blue red one here and that's this one so we can insert it in here
[00:01:16] like this and then now when we slice back three edges have been paired so now all you have left
[00:01:23] is four edges at the top and one Edge over here so what you do is check the top Edge
[00:01:28] for this one and find the corresponding piece which is this one over here also blue orange so we insert
[00:01:33] it into here to pair them up so like this and then we can pair them up with u but
[00:01:40] before we pair them up check what piece is here because when we slice back we want to pair up
[00:01:44] this one as well so that will be two edges so you pair up these two then you want to
[00:01:49] put yellow orange back into here so which is over here so slice then put yellow orange in like this
[00:01:57] uh while taking out this Edge so we preserve the edge and we have a new edge here that will
[00:02:02] be paired when we slice back so for the last three edges typically you do the exact same thing you
[00:02:07] see this one is yellow and red so we want to place yellow and red here and that's over here
[00:02:12] so we can insert it like this and now pair them up but before we pair them up check what
[00:02:18] piece this is which is green and red and we want to put green and red into here afterwards so
[00:02:23] pair them up put green and red into here and then slice back so so we also did the same
[00:02:31] thing as what we did for two edges but this last edge here will end up solving itself and now
[00:02:35] I'm going to go over some examples where we'll find exception cases because typically you will not get exactly 323
[00:02:41] some edges will happen to pair by themselves and then you'll have to do something different in this first example
[00:02:47] what we have after of course solving the cross and all centers is this Edge is already done in this
[00:02:53] case we don't have to preserve the Edge by taking it out into the top layer instead what we can
[00:02:57] just do is do our slice anyway and and uh we have yellow orange here yellow orange here so our
[00:03:03] first pair of edges is already done then we can just move on to the next one so yellow green
[00:03:08] here and it's not anywhere here it's all the way back here so we can just take this out and
[00:03:13] move it into here like that then we have yellow and blue so our third Edge we want to put
[00:03:20] the matching one over here and it is back here so like this and then now we can just slice
[00:03:26] and that pairs up three edges oh actually Four edges because we happen to skip an extra Edge so we
[00:03:33] can't do 3 2 three here exactly because we've already done four edges just cuz one of the edges happen
[00:03:38] to also get solved so this is very common and you should be able to deal with whatever you get
[00:03:42] in this case so what we should do now is just take any Edge that's unsolved in the top and
[00:03:46] put it over here then we can start doing what we normally do but we have fewer edges to go
[00:03:51] with all right so in this particular case what you'll notice is we have a swap here between these two
[00:03:57] edges as in uh red blue red blue blue red green red green and then these two also need to
[00:04:03] swap so this is one of those tricky cases where what you might do is place them in like this
[00:04:09] and solve it how you normally would which is to slice on top of each other and then do a
[00:04:14] flipping algorithm and then slice back and then do the same thing for the other two okay so instead of
[00:04:19] doing the edges one pair at a time instead we can insert this one into here like we normally do
[00:04:25] so that the red blue here and the red blue here are ready to be paired up now you notice
[00:04:29] if we pair them up and then later we can do a U2 to pair up these two so that's
[00:04:35] an idea we're going to use here so when we pair them up we can insert a random Edge that's
[00:04:40] unsolved so like this one then we're going to do a U2 to pair up these two and notice that
[00:04:48] this orange blue edge stays in here and so after we do the U2 we want to slice back afterwards
[00:04:55] to align the centers but we want to also solve this edge here so we'll insert the orange glue like
[00:05:02] that and slice back so that solves all four edges at once without having to do two separate steps so
[00:05:07] in this example of course we just slice as usual and then now we have orange and blue and we
[00:05:12] have orange and blue here so we can insert it down into here so one thing I notice here is
[00:05:16] red and green happens to be in both of these Edge pairs so what happens is when I try to
[00:05:21] get red and green into the next spot it's stuck in here so I can't do it and we can't
[00:05:25] just take this one out because this is the first Edge pair that we made so instead what we can
[00:05:32] do is pair up red and green and then just insert some other Edge in and then go back so
[00:05:37] now we're back to the same step but we've solved one extra Edge which is this one and we're just
[00:05:42] going to continue as usual so now instead we have a different Edge which is green and yellow and then
[00:05:47] we need to put green and yellow here oh it's already there so our last Edge is red and yellow
[00:05:52] which is this one and we need to put red and yellow here so like that and then unsliced to
[00:05:58] pair them all up and then so now we do this one and in this case we have three more
[00:06:03] edges on Top This is not 323 we have one extra Edge done so instead instead of having five
[00:06:09] edges at the end we have only four so of course proceed the same way as usual yellow blue and
[00:06:15] we find yellow blue here so we insert into here slice but before we slice check what this one is
[00:06:22] red and blue so we want to put red and blue at the bottom now all right now we have
[00:06:29] two more edges so we can just do how you normally do it uh put them in so that the
[00:06:34] same pieces are lined up together and then on top of each other flip and go back all right so
[00:06:42] in this example again you just slice first and what you'll notice is this Edge happened to get paired now
[00:06:48] it might be tempting to take it out to make sure you preserve it but actually you can just ignore
[00:06:52] it because you'll see why at the end so we'll just do yellow and orange here um which is this
[00:06:58] piece here so we can take it out and insert into here and next is yellow and green so we
[00:07:05] need yellow and green over here that's our second Edge and then we need red and blue over here so
[00:07:12] uh that's this one and you'll see what I did there at the last Edge is the last Edge is
[00:07:19] replacing this one that was solved so what happens is it actually just preserves itself so now we can unsliced
[00:07:26] three edges and then just proceed as usual so so orange blue uh we want orange blue into the bottom
[00:07:33] spot and slice then before slice check this yellow and blue so we want yellow and blue in the bottom
[00:07:39] spot now so like this and then UNS slice okay so in this example we slice as usual red and
[00:07:49] green here oh okay it's all the way over here so in this example uh by the way we happen
[00:07:57] to accidentally solve two edges but like I said last time you can just ignore that and they will naturally
[00:08:03] preserve themselves so red and green and there's another red and green over here so it'd be tempting to do
[00:08:10] U2 all the way over to here and take it out to preserve it but what you can do instead
[00:08:15] is to take it out like this and then just insert it into the front and then now you're ready
[00:08:20] to continue so yellow and orange and this time I'm going to try and do it without rotating which is
[00:08:26] a good habit to get into uh so yellow and orange here instead of always inserting into the front this
[00:08:30] time I'll insert it into the back all right then lastly we have orange and green which is happens to
[00:08:36] already be here so we can just unsliced how those two edges earlier that we solved by accident did preserve
[00:08:43] themselves so just remember when you do the slice move if you happen to get edges that solve themselves you
[00:08:47] can just ignore them all right so now we have this one and we want to put yellow green over
[00:08:53] here like like this then we want yellow blue over here afterward when after we sliced cuz it was this
[00:09:01] piece so this one and then unsliced and that's it okay so in this example we're going to slice as
[00:09:10] usual and then green and yellow here uh I want to put green and yellow into here so like that
[00:09:16] then next one is blue and yellow so I want blue and yellow into the next spot and then now
[00:09:22] I have orange and green so I want orange and green into here and see how it's over here so
[00:09:28] we can't get it over to here if it's the last Edge so we have our last Edge to be
[00:09:34] paired up with something over here but we notice it's just in the spot next to it so the reason
[00:09:38] we can't move it over is because this one here uh we can't disrupt this so what we're going to
[00:09:44] do instead is just finish and slice back so we've only solved two edges which is okay because we're going
[00:09:50] to go straight into this one and this one so we just move on as usual so we just do
[00:09:55] these two and then um red and green we want this one into here so that's this one all right
[00:10:05] then red and blue uh this one then yellow and orange which is this one so the last thing I
[00:10:14] want to go over is last two edges so like this and this if you happen to get last two
[00:10:18] edges what you might do is insert one insert the other so that their pieces are across from each other
[00:10:24] and then do this and flip them and then go back so if they're already on on the top layer
[00:10:30] both of them there's actually a lot of nice algorithms to solve it without having to put them both into
[00:10:34] the side layers so in this case if they're already across from each other like this you can do this
[00:10:45] algorithm I'll do that
[00:10:51] again now if you have the two edges next to each other you can do this algorithm which is just
[00:10:56] an O algorithm with wide R moves
[00:11:05] all right now when you have the edges next to each other but they're in a different order then you
[00:11:08] can do the reverse of that algorithm which is also a c algorithm so you might know
[00:11:16] that all right so if you think I've left out a case or something useful please leave that in the
[00:11:21] comments and I might add it to the description and of course leave any questions you have in the comments
[00:11:26] or check the description for a link to my Facebook page and you can message me from there I'll be
[00:11:30] happy to help you see you next
[00:11:41] time
