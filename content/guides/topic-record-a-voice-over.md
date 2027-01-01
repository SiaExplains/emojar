---
slug: how-to-record-a-voice-over-for-a-video
title: 'How to Record a Voice-Over for a Video That Fits the Time'
description: Record a voice-over that fits your video. Work out the script length from your own speaking pace, check the mic, record scene by scene, then trim and export.
tags: [Audio, Video, How-to]
---

To record a voice-over that fits a video, count the words before you record. At a normal speaking pace of 150 words per minute, a 90-second video has room for at most 225 words, and fewer once you allow for pauses. Measure your own pace, cut the script to match, check the microphone, record each scene as its own file and trim the silence off the ends. You can do all of this in a browser, and your recordings are not uploaded.

The example is Noor, who has a silent 90-second video about her bike repair workshop. It has five scenes, and her first script is 248 words long. She's recording at home with a USB microphone.

## How many words fit in a 90-second video?

Paste the script into the [Reading Time Calculator](/online-tool/text-tools/reading-time-calculator) and look at **Speaking time**. With **Speaking speed** on Normal speech (150 wpm), Noor's 248 words take 1 min 39 sec. That's nine seconds longer than the video, with no pauses at all.

She wants a second of quiet at the start and end of every scene, which is 10 seconds over five scenes. That leaves 80 seconds for talking, or 200 words at 150 wpm.

The calculator counts written words, and some of them take longer to say. "€1,250" and "2027" count as one word each. Write them out the way you'll say them ("twenty twenty-seven") and the estimate gets closer. It also counts notes such as "[pause]", so take those out of the text you paste.

## How do I find my own speaking pace?

The presets are 120, 150 and 180 wpm, and you may not match any of them. To find your number, read 100 words of the script aloud at the pace you plan to use and time it. Then divide 6,000 by the seconds.

Noor needs 44 seconds, so her pace is 6,000 ÷ 44, or about 136 wpm. She sets **Speaking speed** to **Custom…** and types 136. Her 200 words now come out at 1 min 28 sec instead of 1 min 20 sec, and with the pauses added she'd be past the end of the video.

It helps to split the total by scene, so that no scene runs into the next one. For each scene, take off the two seconds of quiet, multiply by 136, divide by 60 and round down:

| Scene           | Length | Time to talk | Words |
| --------------- | ------ | ------------ | ----- |
| 1. The workshop | 12 s   | 10 s         | 22    |
| 2. Booking      | 20 s   | 18 s         | 40    |
| 3. The repair   | 24 s   | 22 s         | 49    |
| 4. Prices       | 20 s   | 18 s         | 40    |
| 5. Contact      | 14 s   | 12 s         | 27    |
| Total           | 90 s   | 80 s         | 178   |

At 136 wpm, 178 words take 1 min 19 sec.

To hear where the script drags, paste it into [Text to Speech](/online-tool/text-tools/text-to-speech) and press Play. Voices marked "online" send the text to the browser vendor's speech service, so pick one without that label if the script is confidential. The synthetic voice can't be saved as a file, so you still have to record your own.

## How do I check the microphone before recording?

Open the [Microphone Test](/online-tool/device-tests/microphone-test), click **Start test** and read a few lines of the real script at the volume you'll use. The label above the bar should say "Good level" most of the time. If it says "Quiet", move closer or raise the input volume in your system settings. If it says "Too loud (clipping)", move back or turn the input down.

With more than one microphone connected, a **Microphone** list appears. The line that starts with "Device:" names the one in use, and Noor's first test turns out to be using her laptop's built-in mic. The voice recorder in the next step has no such list and uses the browser's default microphone. Make the USB microphone the default in your system or browser settings before you go on.

Then click **Record 5 seconds** and listen on headphones. An echoing room or a humming fridge doesn't show on the meter, but you'll hear it in the clip.

## Should I record the whole script in one take?

Record one file per scene. A mistake in scene 4 then costs you 18 seconds of work, and you can line up each file with its scene in the video editor.

In the [Voice Recorder](/online-tool/audio-video-tools/voice-recorder):

1. Click **● Start recording** and wait two seconds before you speak.
2. Read the scene. If you stumble, stay quiet for a moment and read the whole sentence again.
3. Wait two seconds, then click **■ Stop**.
4. Play it back, and click **Save as WAV** if it's good.

Save each take before you start the next one, because a new recording replaces the last one on the page. Closing the tab deletes it too.

The files are named after the date and time, such as `recording-2027-01-01-14-05-32.wav`. Rename them right away to something like `scene-1.wav`.

WAV suits this stage because you're going to trim the file, and saving it as WAV again doesn't lose quality. All 90 seconds in mono at 48,000 Hz come to about 8.2 MB.

If you repeated a sentence in the middle of a take, you'll have to cut out the bad one in your video editor. The trimmer in the next step only shortens a recording from its ends.

## How do I trim each clip to fit its scene?

Drop a file into the [Audio Trimmer](/online-tool/audio-video-tools/audio-trimmer). The flat parts of the waveform at each end are the silence. Drag on the waveform to move the start and end, or type the times into **Start (s)** and **End (s)**, and check the result with **▶ Play selection**.

The line under the fields shows how long the selection is. Noor's second scene reads "17.4 s of 22.1 s", which fits the 18 seconds she planned. Leave a little air before the first word, since a cut right at the start of a word sounds abrupt. A value of 0.2 in **Fade in (s)** and **Fade out (s)** softens the change from silence to room noise.

Set **Save as** to WAV (lossless), because the default is MP3, and click **Download trimmed audio**. The new file has `-trimmed` added to its name.

If a clip is still too long, cut a few words and read the scene again. Two seconds at Noor's pace is between four and five words, often a single phrase.

## Which format should I export?

Use the trimmed WAV files in your video editor. If you also need a smaller copy, for example to email it to somebody for approval, open the [Audio Converter](/online-tool/audio-video-tools/audio-converter), choose MP3, set **Bitrate** to 96 kbps and tick **Mono**. All 90 seconds at that setting come to about 1 MB. It converts one file at a time.

The converter also helps when someone asks for a certain sample rate. For MP3 and WAV you can choose 48,000, 44,100 or 22,050 Hz. M4A and OGG are available too, but they depend on your browser's built-in encoders and don't work everywhere.

## FAQ

### How many words is a 60-second voice-over?

150 words at 150 wpm, without pauses. At a slow 120 wpm it's 120 words, and at 180 wpm it's 180. Aim a little lower so you have room to breathe.

### Can I record a voice-over on my phone?

Yes, if the phone's browser supports recording and you allow microphone access. Hold the phone at the same distance for every scene, or the volume will change from clip to clip.

### Why does my recording sound processed?

The Voice Recorder asks the browser for echo cancellation and noise suppression, and it has no switch to turn them off. In the Microphone Test you can untick that processing to hear the raw microphone. If you prefer the raw sound, record in an app that lets you turn the processing off.

### Is my voice recording uploaded?

No. It stays in the memory of the browser tab until you download it. Trimming and converting happen on your device as well.

For cutting, converting and recording, see all [audio and video tools](/online-tool/audio-video-tools). To check a headset, a camera or a screen, see the [device tests](/online-tool/device-tests).
