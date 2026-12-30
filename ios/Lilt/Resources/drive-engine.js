var window = globalThis;
const DRIVE_CLOSE = {
  title: 'Close',
  body: 'Do two easy slides, then say the closing line once and notice how your throat feels.',
  how: [
    'An easy slide is a lip trill or a narrow “voo” that moves up a little, about as far as a spoken question, then back down. Stay in a comfortable speaking range.',
    'Then say, once: “This is the voice I’m choosing today, and I know how to find it comfortably.”',
    'If your voice feels rough, scratchy, or pressed, stop. Do not start another block.'
  ],
};
const DRIVE_TRILL = 'Lip trill: rest your lips together and blow a steady stream of air so they flutter, with a quiet voice inside the flutter. It should feel easy, like a slow raspberry. If your lips will not flutter, shape a narrow “voo” and use that instead.';
const DRIVE_SLIDE = 'One slide is that sound moving up a little, about the rise of a spoken question, then back down. Stay where speaking is comfortable. Do not aim for a high note.';

window.COURSE_CONTENT = {
  drills: [
    {id:'baseline',track:'BASELINE',title:'Natural voice snapshot',duration:'3 min',category:'Foundation',phrase:'Today I’m checking in with my voice. I’ll speak naturally, notice what I hear, and stay curious.',cue:'Use your ordinary voice. Do not improve anything yet. Record one comfortable, representative take.',why:'A neutral baseline makes change visible without turning one score into a verdict.',focus:'Awareness',note:'Repeat in weeks 4 and 8 with the same microphone and distance.'},
    {id:'reset',track:'FOUNDATION',title:'Easy humming reset',duration:'2 min',category:'Foundation',phrase:'Mmm—maybe we meet near noon.',cue:'Hum gently, feel light vibration near the lips, then open into the sentence without adding pressure.',why:'Find clean, low-effort sound before shaping it.',focus:'Ease',note:'If the hum feels stuck in the throat, use less volume.'},
    {id:'sovt',track:'VOCAL HEALTH',title:'Straw or lip-trill warm-up',duration:'3 min',category:'Foundation',phrase:'Voo—voo—voo. Voo glides gently up, then gently down.',cue:'Use a straw, lip trill, or narrow “voo.” Glide only through an easy range; no reaching.',why:'Semi-occlusion can improve vocal efficiency and reduce collision force before practice.',focus:'Ease',note:'A warm-up, not a test. Stop if you feel pressure or dizziness.'},
    {id:'flow',track:'AIRFLOW',title:'Steady flow into voice',duration:'3 min',category:'Foundation',phrase:'Who is arriving? We are ready whenever you are.',cue:'Begin with silent airflow on “who,” then add voice without holding your breath or leaking excess air.',why:'Coordinate airflow and onset without a hard attack.',focus:'Onset',note:'Connected and easy—not forced, whispery, or depleted.'},
    {id:'yawn_sigh',track:'RELEASE',title:'Yawn-sigh release',duration:'2 min',category:'Foundation',phrase:'How are you? I’m doing all right today.',cue:'Start with a small silent yawn and an easy sigh. Keep only the release as you speak normally.',why:'Interrupt throat constriction and excessive effort.',focus:'Ease',note:'Use the sensation briefly; do not manufacture an exaggerated breathy voice.'},
    {id:'resonance',track:'RESONANCE',title:'Forward focus',duration:'4 min',category:'Resonance',phrase:'Nina needs a minute to finish the lemon tea.',cue:'Keep “nee” and “mee” crisp. Explore a smaller, clearer space while the jaw and throat stay easy.',why:'Practice a brighter vocal-tract configuration.',focus:'Brightness',note:'Smaller resonance is not throat squeeze.'},
    {id:'nasal_anchor',track:'RESONANCE',title:'Nasal anchor',duration:'3 min',category:'Resonance',phrase:'Minnie and Nina may meet me in the morning.',cue:'Move from “mmm” and “nnn” directly into each word, preserving the forward buzz without becoming nasal.',why:'Nasals provide strong sensory feedback for oral resonance.',focus:'Brightness',note:'Buzz is a cue, not the final sound quality.'},
    {id:'ee_chain',track:'RESONANCE',title:'Front-vowel chain',duration:'3 min',category:'Resonance',phrase:'See me, meet me, leave me the green key.',cue:'Keep the tongue high and forward for “ee.” Let adjacent consonants stay quick and light.',why:'Front vowels make a shorter, brighter resonance easier to locate.',focus:'Brightness',note:'Alternate with a relaxed neutral vowel if the tongue tightens.'},
    {id:'vowel_ladder',track:'RESONANCE',title:'Vowel ladder',duration:'4 min',category:'Resonance',phrase:'We say: see, say, set, sat, soft, soon.',cue:'Move through the vowels without losing the clear forward quality. Avoid spreading the lips hard.',why:'Carry resonance beyond one easy vowel.',focus:'Consistency',note:'The goal is a family resemblance across vowels, not identical vowels.'},
    {id:'size_contrast',track:'RESONANCE',title:'Large–small contrast',duration:'4 min',category:'Resonance',phrase:'That was a very good idea. That was a very good idea.',cue:'Say it once with an intentionally large, dark space and once smaller and brighter. Choose a comfortable point between extremes.',why:'Contrast builds reliable auditory and physical self-assessment.',focus:'Awareness',note:'Exaggerate briefly, then return to a sustainable sound.'},
    {id:'resonance_questions',track:'RESONANCE',title:'Brightness in questions',duration:'4 min',category:'Resonance',phrase:'Did Nina leave the keys near the window? Can you give me a minute?',cue:'Keep resonance consistent through question endings instead of abandoning it on the final words.',why:'Maintain the target during changing pitch contours.',focus:'Consistency',note:'Do not force every question sharply upward.'},
    {id:'pitch',track:'PITCH',title:'Comfortable pitch floor',duration:'3 min',category:'Pitch',phrase:'Me, may, mah—meet me by the window.',cue:'Glide up gently, then speak. Find a pitch that can remain easy through the final word.',why:'Develop a sustainable speaking floor instead of chasing peaks.',focus:'Pitch',note:'A stable floor often matters more than a high maximum.'},
    {id:'pitch_siren',track:'PITCH',title:'Gentle pitch sirens',duration:'3 min',category:'Pitch',phrase:'Voo glides up. Voo glides down. My voice stays easy in the middle.',cue:'Glide through a modest range on “voo,” then speak from the easy middle. Never push the top.',why:'Explore range while preserving efficient phonation.',focus:'Range',note:'Smaller, smooth glides are more useful than heroic ones.'},
    {id:'pitch_steps',track:'PITCH',title:'Three-step pitch pattern',duration:'4 min',category:'Pitch',phrase:'One step up. One step more. Back to center.',cue:'Speak each short phrase slightly higher, then return to the comfortable center without dropping to the old floor.',why:'Build voluntary pitch control in speech-sized movements.',focus:'Pitch',note:'Think semitones, not a dramatic staircase.'},
    {id:'pitch_floor',track:'PITCH',title:'Protect the phrase floor',duration:'4 min',category:'Pitch',phrase:'I finished the message, checked the address, and sent it this morning.',cue:'Give the last three words enough energy and pitch. Avoid letting the sentence fall below your comfortable floor.',why:'Phrase endings commonly reveal an unstable target.',focus:'Pitch floor',note:'Finish with intention, not forced upward inflection.'},
    {id:'pitch_endings',track:'PITCH',title:'Three kinds of endings',duration:'4 min',category:'Pitch',phrase:'You finished. You finished? You finished!',cue:'Use a settled statement, a genuine question, and an energized exclamation while keeping the same comfortable floor.',why:'Separate pitch target from communicative intonation.',focus:'Control',note:'Gender expression is not one universal ending pattern.'},
    {id:'weight',track:'VOCAL WEIGHT',title:'Light and clear',duration:'3 min',category:'Weight',phrase:'Maybe I can call you a little later.',cue:'Use only enough sound for someone nearby. Stay connected rather than whispery.',why:'Explore lighter vocal-fold contact without adding strain.',focus:'Weight',note:'Light does not mean breathy.'},
    {id:'easy_onset',track:'VOCAL WEIGHT',title:'Easy vowel onset',duration:'3 min',category:'Weight',phrase:'I already asked Anna about our early appointment.',cue:'Let vowels begin smoothly—neither punched nor preceded by a large puff of air.',why:'Reduce hard attacks while maintaining clear closure.',focus:'Onset',note:'Imagine the sound already moving as the word begins.'},
    {id:'connected_voice',track:'VOCAL WEIGHT',title:'Connected, not airy',duration:'4 min',category:'Weight',phrase:'We really need to leave a little earlier today.',cue:'Keep a light sound connected across the sentence. If you run out of air, reduce breathiness rather than inhaling more.',why:'Build an efficient light quality that survives longer phrases.',focus:'Efficiency',note:'Excess air can feel tiring even when the sound is soft.'},
    {id:'weight_contrast',track:'VOCAL WEIGHT',title:'Heavy–light contrast',duration:'4 min',category:'Weight',phrase:'No, I don’t think that belongs over there.',cue:'Say it once deliberately heavy, reset, then lightly connected. Choose the least effortful sound that still feels clear.',why:'Contrast teaches the ear and body to identify vocal weight.',focus:'Awareness',note:'The heavy version is brief demonstration only—do not press.'},
    {id:'volume_light',track:'VOCAL WEIGHT',title:'Light voice at three volumes',duration:'4 min',category:'Weight',phrase:'Could you come over here for a moment?',cue:'Say it quietly, conversationally, then as if across a room. Add breath support and clarity—not throat pressure.',why:'Keep coordination when loudness changes.',focus:'Durability',note:'Stop before calling becomes shouting.'},
    {id:'melody',track:'PROSODY',title:'Conversational melody',duration:'4 min',category:'Prosody',phrase:'Really? I thought we were meeting after lunch!',cue:'Let important words move. Give “really” and “after lunch” distinct, natural arcs.',why:'Build pitch movement, emphasis, and phrase shape.',focus:'Movement',note:'Variation comes from meaning, not decorating every word.'},
    {id:'contrast_stress',track:'PROSODY',title:'Contrastive stress',duration:'4 min',category:'Prosody',phrase:'I wanted the blue one. I wanted the blue one. I wanted the blue one.',cue:'Emphasize “I,” then “blue,” then “one.” Change pitch, duration, and energy together.',why:'Meaningful emphasis creates natural variability.',focus:'Emphasis',note:'Do not rely on pitch alone.'},
    {id:'questions',track:'PROSODY',title:'Question shapes',duration:'4 min',category:'Prosody',phrase:'Where did you leave it? Is it still on the table? You found it?',cue:'Give each question the contour its meaning needs: open, yes/no, then confirmation.',why:'Expand intonation choices beyond a single rising pattern.',focus:'Movement',note:'Authenticity matters more than stereotyped rules.'},
    {id:'lists',track:'PROSODY',title:'Lists and continuation',duration:'4 min',category:'Prosody',phrase:'I brought the tickets, the charger, a sweater, and the blue notebook.',cue:'Use continuation cues for early items and a clear completion on the final item.',why:'Practice planning melody across a longer unit.',focus:'Phrasing',note:'Take one easy breath before beginning.'},
    {id:'emotion',track:'PROSODY',title:'Warm reactions',duration:'4 min',category:'Prosody',phrase:'Oh, that’s wonderful—I’m genuinely so happy for you!',cue:'Let delight change timing and melody while resonance and ease remain available.',why:'Make the target resilient when emotion changes.',focus:'Expression',note:'Emotion does not need extra loudness.'},
    {id:'calm_authority',track:'PROSODY',title:'Calm authority',duration:'4 min',category:'Prosody',phrase:'I understand the concern. Here is what I recommend we do next.',cue:'Use grounded pace and clear emphasis without dropping into excessive weight or a low final floor.',why:'Practice confidence without equating authority with heaviness.',focus:'Expression',note:'Warmth and decisiveness can coexist.'},
    {id:'articulation',track:'ARTICULATION',title:'Light precision',duration:'3 min',category:'Articulation',phrase:'Tessa set the tiny silver tray beside the tea.',cue:'Let consonants be quick and precise near the front of the mouth. Keep the jaw loose.',why:'Explore crisp speech without excess muscular effort.',focus:'Clarity',note:'Precision comes from timing, not tension.'},
    {id:'front_consonants',track:'ARTICULATION',title:'Front consonant relay',duration:'3 min',category:'Articulation',phrase:'Dana told Nina that Lena needs the little red note.',cue:'Keep tongue-tip consonants small and quick. Release each one without striking hard.',why:'Coordinate clear anterior articulation with the voice target.',focus:'Clarity',note:'Jaw and tongue should not move as one block.'},
    {id:'fricatives',track:'ARTICULATION',title:'Clean fricatives',duration:'3 min',category:'Articulation',phrase:'Sasha chose the soft scarf for the visit.',cue:'Shape “s,” “sh,” “f,” and “v” clearly without raising overall volume.',why:'Improve intelligibility and perceived precision.',focus:'Clarity',note:'Fricatives add treble; they are not the same as resonant brightness.'},
    {id:'pace',track:'RHYTHM',title:'Easy conversational pace',duration:'4 min',category:'Prosody',phrase:'I checked the schedule this morning, and it looks like we have plenty of time.',cue:'Group words by meaning. Allow tiny spaces between ideas rather than racing or over-enunciating.',why:'Make the target sustainable in connected speech.',focus:'Pace',note:'Speech rate is personal and cultural, not a femininity score.'},
    {id:'pauses',track:'RHYTHM',title:'Breath-group planning',duration:'4 min',category:'Foundation',phrase:'After I finish this email, I’ll make some tea, take a short break, and call you back.',cue:'Choose one or two logical breath points before speaking. Keep the last group as coordinated as the first.',why:'Prevent end-of-phrase collapse and breath holding.',focus:'Efficiency',note:'Do not squeeze extra words onto an empty breath.'},
    {id:'transfer',track:'REAL SPEECH',title:'Everyday transfer',duration:'5 min',category:'Transfer',phrase:'Hey, I’m on my way now. Do you need me to pick anything up?',cue:'Think of a real person. Keep the target through both greeting and practical question.',why:'Carry practiced coordination into useful speech.',focus:'Integration',note:'Communication matters more than holding one number.'},
    {id:'greeting',track:'REAL SPEECH',title:'Automatic greetings',duration:'4 min',category:'Transfer',phrase:'Hi! It’s good to see you. How has your day been?',cue:'Practice until the opening comes easily without a setup hum.',why:'Automate the first seconds of common interactions.',focus:'Automaticity',note:'Try friendly, neutral, and tired versions.'},
    {id:'phone',track:'REAL SPEECH',title:'Phone voice',duration:'4 min',category:'Transfer',phrase:'Hi, I’m calling to check whether my appointment is still at three.',cue:'Use a clear greeting, one easy breath, and enough consonant precision for an audio-only channel.',why:'Practice a common high-stakes context with predictable wording.',focus:'Integration',note:'Rehearse the opening until it feels automatic.'},
    {id:'ordering',track:'REAL SPEECH',title:'Ordering and requests',duration:'4 min',category:'Transfer',phrase:'Could I get the vegetable sandwich, please, with iced tea and no lemon?',cue:'Keep the target while recalling details. Let politeness sound natural rather than performed.',why:'Transfer under light cognitive load.',focus:'Integration',note:'Repeat with your own realistic order.'},
    {id:'workplace',track:'REAL SPEECH',title:'Workplace update',duration:'5 min',category:'Transfer',phrase:'I finished the first draft. I’m waiting on one answer, and then I can send the final version.',cue:'Prioritize the message while maintaining an easy floor and clear resonance.',why:'Build a voice that works during focused, competent communication.',focus:'Integration',note:'Use vocabulary from your actual work or studies.'},
    {id:'smalltalk',track:'REAL SPEECH',title:'Small-talk flexibility',duration:'5 min',category:'Transfer',phrase:'The weather finally changed. Have you had a chance to get outside today?',cue:'Use genuine curiosity. Let the question respond to meaning rather than following a fixed contour.',why:'Practice low-stakes spontaneity.',focus:'Integration',note:'Add one unscripted follow-up sentence.'},
    {id:'story',track:'REAL SPEECH',title:'Thirty-second story',duration:'5 min',category:'Transfer',phrase:'Something unexpectedly funny happened while I was getting ready this morning.',cue:'Continue for thirty seconds with a beginning, key moment, and reaction. Reset briefly if the target slips.',why:'Sustain coordination during self-generated language.',focus:'Spontaneity',note:'A reset is a skill, not a failure.'},
    {id:'longform',track:'ENDURANCE',title:'Long-form reading',duration:'6 min',category:'Transfer',phrase:'When the rain finally stopped, the street looked brighter, and everyone stepped outside at once.',cue:'Read this line, then a paragraph of your choice. Use punctuation as recovery points and keep effort below four out of ten.',why:'Extend duration without sacrificing comfort.',focus:'Endurance',note:'End while the voice still feels good.'},
    {id:'distance',track:'DURABILITY',title:'Near and far listener',duration:'4 min',category:'Transfer',phrase:'I left your bag beside the front door.',cue:'Say it to someone beside you, then across the room. Increase energy and articulation, not laryngeal pressure.',why:'Generalize across communication distance.',focus:'Durability',note:'Do not use the far version if the room encourages shouting.'},
    {id:'morning_reset',track:'RECOVERY',title:'Cold-voice morning reset',duration:'4 min',category:'Foundation',phrase:'Good morning. Give me one minute and I’ll be ready.',cue:'Begin with two gentle “voo” glides, then speak at an easy middle pitch. Do not test your maximum range.',why:'Create a safe routine for less-responsive moments.',focus:'Recovery',note:'Warm-up needs vary; never force a cold voice.'},
    {id:'fatigue_reset',track:'RECOVERY',title:'Midday recovery',duration:'4 min',category:'Foundation',phrase:'I’m going to pause, reset, and say that again more easily.',cue:'Release the jaw, use one SOVT glide, then repeat at lower effort. If roughness persists, stop practice.',why:'Learn to recover instead of compensating with force.',focus:'Recovery',note:'Pain, burning, or lasting hoarseness means stop and seek clinical advice.'},
    {id:'transition',track:'FLEXIBILITY',title:'Voice transition practice',duration:'5 min',category:'Transfer',phrase:'Thanks for waiting. Okay—here is where we left off.',cue:'Pause, silently recall one target cue, and enter the voice without a long audible setup.',why:'Make the target available after silence or another vocal mode.',focus:'Automaticity',note:'Use one cue only: floor, brightness, weight, or ease.'},
    {id:'spontaneous',track:'SPONTANEOUS',title:'Unscripted response',duration:'5 min',category:'Transfer',phrase:'Describe a place where you feel comfortable and explain why.',cue:'Speak for thirty to sixty seconds. Attend to meaning first; check only one voice cue at a time.',why:'Reduce dependence on memorized phrases.',focus:'Spontaneity',note:'Listen back once for communication and once for coordination.'},
    {id:'opinions',track:'SPONTANEOUS',title:'Explain an opinion',duration:'5 min',category:'Transfer',phrase:'What is one small change that would improve your everyday routine?',cue:'State your view, give one reason, and offer an example. Keep calm authority without adding weight.',why:'Practice planning and voice simultaneously.',focus:'Spontaneity',note:'Use your own answer; the prompt is not the script.'},
    {id:'flex_range',track:'FLEXIBILITY',title:'Expression range',duration:'5 min',category:'Transfer',phrase:'That could work. That could work! That could work?',cue:'Try warm, direct, playful, tired, and excited versions while preserving comfort and core identity.',why:'Build a flexible voice rather than one fragile performance.',focus:'Identity',note:'Keep the versions that feel recognizably yours.'},
    {id:'shadow',track:'SHADOWING',title:'Public-domain shadowing',duration:'4 min',category:'Transfer',phrase:'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',cue:'Listen for timing and emphasis, then echo one phrase at a time. Borrow movement, not the speaker’s identity.',why:'Practice rhythm and connected speech against a real human recording.',focus:'Integration',note:'Annie Coleman reading Jane Austen for LibriVox; public domain.',recording:'assets/pride-prejudice-opening.mp3'},
    {id:'benchmark',track:'BENCHMARK',title:'Course benchmark',duration:'5 min',category:'Foundation',phrase:'Today I’m checking in with my voice. I can be clear, expressive, and comfortable while still sounding like myself.',cue:'Use the same setup as your first baseline. Record one natural take, then one intentional target take.',why:'Compare coordination, comfort, and self-alignment across the course.',focus:'Reflection',note:'Improvement may be easier recovery, consistency, or authenticity—not only higher scores.'},
    {id:'maintenance',track:'MAINTENANCE',title:'Personal maintenance set',duration:'5 min',category:'Foundation',phrase:'This is the voice I’m choosing today, and I know how to find it comfortably.',cue:'Choose one warm-up, one primary cue, and one real-life phrase. Write down the shortest routine that works.',why:'Turn the course into a sustainable personal practice.',focus:'Ownership',note:'Three focused minutes can maintain more than an occasional exhausting session.'}
  ],
  weeks: [
    {number:1,title:'Ease & awareness',summary:'Build a safe reset, establish a baseline, and learn to hear one feature at a time.',sessions:[
      {title:'Meet your starting voice',objective:'Record without judgment and learn the practice loop.',drills:['sovt','baseline','reset','transfer'],reflection:'What felt easiest, and where did effort appear?'},
      {title:'Air before effort',objective:'Coordinate breath flow and clean onset.',drills:['sovt','flow','easy_onset','greeting'],reflection:'Could sound begin without a push or a large puff of air?'},
      {title:'Release and reconnect',objective:'Notice throat effort and recover efficiently.',drills:['yawn_sigh','reset','connected_voice','smalltalk'],reflection:'Which reset changed the sound with the least work?'},
      {title:'First pitch exploration',objective:'Find a sustainable floor without chasing height.',drills:['sovt','pitch_siren','pitch','pitch_floor'],reflection:'Where did pitch feel stable rather than held?'},
      {title:'Week-one integration',objective:'Combine ease, onset, and an intentional floor.',drills:['reset','flow','pitch_floor','phone'],reflection:'What single cue would you keep for daily use?'}]},
    {number:2,title:'Resonance & vocal size',summary:'Explore brighter, smaller resonance while protecting ease and natural vowels.',sessions:[
      {title:'Find forward feedback',objective:'Use nasals as a temporary sensory anchor.',drills:['sovt','nasal_anchor','resonance','greeting'],reflection:'Where did you feel vibration when the sound was easiest?'},
      {title:'Front-vowel clarity',objective:'Locate brightness on an easy vowel.',drills:['reset','ee_chain','resonance','ordering'],reflection:'Could the tongue stay forward without the jaw tightening?'},
      {title:'Carry across vowels',objective:'Keep a related resonance through changing vowels.',drills:['sovt','vowel_ladder','size_contrast','transfer'],reflection:'Which vowels pulled the sound larger or darker?'},
      {title:'Resonance in motion',objective:'Maintain brightness while intonation changes.',drills:['reset','resonance_questions','questions','smalltalk'],reflection:'Did the final words keep the same vocal size?'},
      {title:'Resonance checkpoint',objective:'Choose a sustainable rather than maximal brightness.',drills:['sovt','size_contrast','resonance','phone'],reflection:'Which setting sounded aligned and remained comfortable?'}]},
    {number:3,title:'Pitch floor & flexibility',summary:'Stabilize a comfortable speaking area and keep it through real sentence shapes.',sessions:[
      {title:'Map the easy middle',objective:'Explore range and return to center.',drills:['sovt','pitch_siren','pitch','greeting'],reflection:'What pitch area felt available without monitoring?'},
      {title:'Build small control',objective:'Move pitch deliberately in speech-sized steps.',drills:['reset','pitch_steps','pitch_floor','ordering'],reflection:'Could you return to center without dropping below it?'},
      {title:'Protect endings',objective:'Maintain energy and floor through final words.',drills:['sovt','pitch_floor','pitch_endings','phone'],reflection:'Which endings tended to fall, and why?'},
      {title:'Pitch serves meaning',objective:'Separate target floor from intonation choices.',drills:['reset','pitch_endings','contrast_stress','questions'],reflection:'Did emphasis feel meaningful rather than decorative?'},
      {title:'Pitch checkpoint',objective:'Use pitch while attention shifts to a message.',drills:['sovt','pitch_floor','workplace','story'],reflection:'How often did you recover without restarting?'}]},
    {number:4,title:'Weight, onset & efficiency',summary:'Develop a lighter connected sound that is neither pressed nor excessively breathy.',sessions:[
      {title:'Hear vocal weight',objective:'Use contrast to identify heaviness and lightness.',drills:['sovt','weight_contrast','weight','transfer'],reflection:'What changed physically between heavy and light?'},
      {title:'Smooth beginnings',objective:'Reduce hard attacks on vowel-initial words.',drills:['flow','easy_onset','connected_voice','greeting'],reflection:'Were beginnings clear without being punched?'},
      {title:'Stay connected',objective:'Prevent light voice from becoming air depletion.',drills:['sovt','weight','connected_voice','longform'],reflection:'Did you need more breath, or simply less leakage?'},
      {title:'Change volume safely',objective:'Preserve light coordination as loudness changes.',drills:['reset','volume_light','distance','workplace'],reflection:'What helped volume increase without pressure?'},
      {title:'Mid-course benchmark',objective:'Compare with baseline and select one priority.',drills:['sovt','baseline','size_contrast','phone'],reflection:'Which change is audible, and which change is felt?'}]},
    {number:5,title:'Prosody, rhythm & articulation',summary:'Use melody, emphasis, timing, and precision to support expressive communication.',sessions:[
      {title:'Meaningful melody',objective:'Move important words rather than every word.',drills:['reset','melody','contrast_stress','smalltalk'],reflection:'Which word movements clarified meaning?'},
      {title:'Questions and lists',objective:'Plan contours across different sentence types.',drills:['sovt','questions','lists','ordering'],reflection:'Could you complete the thought without losing the floor?'},
      {title:'Clear, light consonants',objective:'Improve precision without jaw or tongue tension.',drills:['reset','articulation','front_consonants','phone'],reflection:'Which consonants invited excess effort?'},
      {title:'Fricatives and pace',objective:'Separate consonant treble from resonant brightness.',drills:['sovt','fricatives','pace','workplace'],reflection:'Did clarity improve without speeding up or getting louder?'},
      {title:'Expressive checkpoint',objective:'Combine melody, rhythm, and clear articulation.',drills:['reset','emotion','calm_authority','story'],reflection:'Which expression still sounded most like you?'}]},
    {number:6,title:'Everyday transfer',summary:'Move from drills into automatic greetings, requests, work, phone, and narrative speech.',sessions:[
      {title:'Automatic openings',objective:'Enter the voice without a long setup.',drills:['sovt','transition','greeting','smalltalk'],reflection:'How quickly could you find the coordination?'},
      {title:'Requests under load',objective:'Maintain the target while recalling details.',drills:['reset','ordering','phone','transfer'],reflection:'Which detail caused the voice cue to disappear?'},
      {title:'Competent communication',objective:'Use warmth and authority together.',drills:['sovt','calm_authority','workplace','opinions'],reflection:'Could you sound decisive without adding heaviness?'},
      {title:'Story and emotion',objective:'Sustain coordination through longer emotional speech.',drills:['reset','emotion','story','longform'],reflection:'Where did emotion help or disrupt coordination?'},
      {title:'Shadow and personalize',objective:'Borrow rhythm, then return to your own voice.',drills:['sovt','shadow','flex_range','spontaneous'],reflection:'What did you borrow, and what did you deliberately leave behind?'}]},
    {number:7,title:'Durability & recovery',summary:'Practice changing environments, fatigue, distance, silence, and spontaneous demands.',sessions:[
      {title:'Morning availability',objective:'Find the voice gently when the system feels cold.',drills:['morning_reset','pitch_siren','greeting','phone'],reflection:'What was available without testing the limits?'},
      {title:'Recover midstream',objective:'Reset after fatigue or a slipped coordination.',drills:['fatigue_reset','reset','transition','workplace'],reflection:'Could you reset without apology or frustration?'},
      {title:'Distance and endurance',objective:'Increase communication demand without squeezing.',drills:['sovt','distance','volume_light','longform'],reflection:'Did added volume come from energy or pressure?'},
      {title:'Spontaneous complexity',objective:'Maintain one cue during self-generated language.',drills:['reset','opinions','spontaneous','story'],reflection:'Which single cue survived cognitive load best?'},
      {title:'Flexible identity',objective:'Use several authentic expressions, not one fixed performance.',drills:['sovt','flex_range','calm_authority','emotion'],reflection:'Which versions felt useful and recognizably yours?'}]},
    {number:8,title:'Ownership & maintenance',summary:'Consolidate an authentic target, test real speech, and build a sustainable maintenance plan.',sessions:[
      {title:'Choose your essentials',objective:'Identify the smallest set of reliable cues.',drills:['sovt','size_contrast','weight_contrast','transition'],reflection:'Which two cues produce the largest comfortable change?'},
      {title:'Real-world rehearsal',objective:'Practice your most relevant daily situations.',drills:['reset','phone','workplace','ordering'],reflection:'Which situation needs one more week of focused rehearsal?'},
      {title:'Unscripted ownership',objective:'Let communication lead while the target runs in the background.',drills:['sovt','smalltalk','opinions','spontaneous'],reflection:'How much attention remained available for the conversation?'},
      {title:'Final benchmark',objective:'Compare acoustic, perceptual, and self-rated outcomes.',drills:['sovt','benchmark','longform','flex_range'],reflection:'What improved in sound, comfort, consistency, or recovery?'},
      {title:'Your maintenance plan',objective:'Finish with a repeatable routine and relapse plan.',drills:['morning_reset','fatigue_reset','maintenance','greeting'],reflection:'What will you practice three times next week, and when?'}]}
  ],
  drives: [
    {id:'week-1',week:1,title:'Ease on the road',cue:'Start with air, then voice. Do not punch the start or blow extra air afterward.',lines:['flow','reset','greeting'],pickCue:false,blocks:[
      {title:'Ease',body:'Warm up with a lip trill or a soft “voo.” Hum line 2, then sigh into line 3.',how:[DRIVE_TRILL,DRIVE_SLIDE,'Hum line 2 on “mmm,” aiming a light tickle at your lips. Then open into the words without pushing.','Yawn-sigh: take a small silent yawn, let it fall into an easy sigh, and speak line 3 with that loose feeling. Do not stay breathy.']},
      {title:'One cue',body:'On line 1, breathe out silently on “who,” then let the voice join.',how:['Breathe out on “who” with no voice for about a second. You should hear only air.','Add voice in the middle of that airflow. The start should not click or punch.','Finish the sentence on the same easy air. Do not add a big puff after the words.']},
      {title:'Talk',body:'Talk about the drive in ordinary sentences, and begin each one the easy way.',how:['Say what is happening around you, one sentence at a time.','Begin each sentence like line 1: a little air, then voice, with no hard bump.','A comfortable volume is enough. Louder is fine when your throat stays loose.','A greeting is one sentence you might say to someone. A request is one thing you might ask. A short story is a few sentences about something that already happened.']},
      DRIVE_CLOSE
    ]},
    {id:'week-2',week:2,title:'Resonance on the road',cue:'Let the sound sit a little farther forward. Keep your jaw and throat loose.',lines:['nasal_anchor','resonance','greeting'],pickCue:false,blocks:[
      {title:'Ease',body:'Warm up with a lip trill or “voo,” then hum line 1 until you feel a light tickle at the lips.',how:[DRIVE_TRILL,DRIVE_SLIDE,'Hum on “mmm” and aim the tickle at your lips, not deep in your throat. Then open into the words of line 1 without losing that front feeling.']},
      {title:'One cue',body:'Trade line 1 and line 2. Keep the sound forward. Do not talk through your nose.',how:['Forward means the space inside your mouth feels a little shorter, as if the sound sits near the front. Your jaw hangs easy and your throat does not tighten.','Say line 1, then line 2. Let the m and n sounds tickle your lips, then let the rest of the words be clear.','If you sound like you have a cold, you have gone too far into the nose. Back off and keep only the front tickle.','When you reach line 3, say it twice with that same forward feeling.']},
      {title:'Talk',body:'Keep that forward feeling while you talk. The lip tickle is a guide, not the sound you are trying to speak in.',how:['Talk in ordinary sentences and check the front of your mouth now and then.','The finished speech should sound clear, not nasal.','Use the same greeting, request, and short-story shapes as the longer lists ask for.']},
      DRIVE_CLOSE
    ]},
    {id:'week-3',week:3,title:'Floor on the road',cue:'Speak from an easy middle pitch, and finish the last words instead of letting them sink.',lines:['pitch_floor','greeting','phone'],pickCue:false,blocks:[
      {title:'Ease',body:'Warm up with a lip trill or “voo” in a modest speaking range, then settle on a middle pitch.',how:[DRIVE_TRILL,DRIVE_SLIDE,'Middle is the pitch you use when you are calm, not the pitch you use to sound higher or lower. After the slides, stay there.']},
      {title:'One cue',body:'Say line 1 from that middle pitch. Keep the last three words from dropping off.',how:['The last three words of line 1 are “sent it this morning.” Give them the same energy as the start, instead of letting them sink and fade.','Do not slide up to the top of your voice. This is speaking, not a scale.','When the longer lists add line 2 and line 3, use that same middle and the same finished endings.']},
      {title:'Talk',body:'Tell the drive from that same middle pitch, and finish each thought.',how:['Keep the pitch near the middle you just found.','The end of a sentence should still sound like you meant it, not like it fell away.','If the pitch drifts down, do two easy slides and find the middle again.']},
      DRIVE_CLOSE
    ]},
    {id:'week-4',week:4,title:'Weight on the road',cue:'Use a lighter, connected voice. Lighter does not mean whispery.',lines:['weight','transfer','ordering'],pickCue:false,blocks:[
      {title:'Ease',body:'Warm up with a lip trill or “voo,” then one yawn-sigh so your throat is not holding.',how:[DRIVE_TRILL,DRIVE_SLIDE,'Yawn-sigh: a small silent yawn, then an easy sigh. Keep the loose feeling. Do not turn the sigh into a breathy voice.']},
      {title:'One cue',body:'Say line 1 once in a heavy voice, then repeat it lighter and connected. Stay with the lighter one.',how:['Heavy means thick and pressed, said once so you can feel the difference. Then leave it behind.','Lighter and connected means the voice stays clear and touches each word, with less thickness. It is not a whisper and not a rush of extra air.','If you run out of breath, use a little less air on the next phrase. Do not take a bigger breath and push.']},
      {title:'Talk',body:'Stay on the lighter connected voice while you talk.',how:['If the voice gets thick or airy, pause and say the next sentence lighter and clearer.','A greeting, a request, and a short story are ordinary sentences, not a performance.']},
      DRIVE_CLOSE
    ]},
    {id:'week-5',week:5,title:'Melody on the road',cue:'Change the pitch of one important word. Keep your jaw loose.',lines:['melody','articulation','smalltalk'],pickCue:false,blocks:[
      {title:'Ease',body:'Warm up with a lip trill or “voo,” and let your jaw hang easy before the words.',how:[DRIVE_TRILL,DRIVE_SLIDE,'Loose jaw means your teeth are not clenched and your tongue is not jammed forward. A finger’s width of space between the teeth is enough.']},
      {title:'One cue',body:'On line 1, lift the pitch of “really” and “after lunch.” On line 2, keep the consonants quick and the jaw loose.',how:['A pitch change here is a spoken emphasis, like underlining one word. It is not a sung leap.','The other words stay closer to your usual pitch.','On line 2, touch the consonants lightly and quickly. Do not get louder in order to sound clearer.','When you reach line 3, say it twice and move one important word in it.']},
      {title:'Talk',body:'In each thought, change the pitch of the one word that matters. Leave the others nearer the middle.',how:['Pick the word that carries the point and lift it a little.','If your jaw tightens, pause, let it hang, and continue.','A greeting, a request, and a short story still count as ordinary speech.']},
      DRIVE_CLOSE
    ]},
    {id:'week-6',week:6,title:'Transfer on the road',cue:'Choose one aim and use it on real sentences.',lines:['greeting','phone','ordering'],pickCue:true,blocks:[
      {title:'Ease',body:'Warm up with a lip trill or “voo,” then say line 1 once without a long warm-up after that.',how:[DRIVE_TRILL,DRIVE_SLIDE,'After the slides, go straight to the words. Do not add a long hum first.']},
      {title:'One cue',body:'Pick one aim: middle pitch, forward sound, lighter voice, or an easy start. Say lines 1, 2, and 3 with only that aim.',how:['Middle pitch: stay near a calm speaking pitch and finish the last words.','Forward sound: keep a little tickle near the lips, without talking through your nose.','Lighter voice: clear and connected, less thick, and not a whisper.','Easy start: a little air, then voice, with no hard bump at the beginning.']},
      {title:'Talk',body:'Use your own words for a greeting, a phone opening, and a request. Keep the same aim.',how:['A phone opening is the first sentence of a call, such as why you are calling.','A request is one thing you might ask for. Change one detail if you repeat the set.','A short story is a few sentences about something that already happened.']},
      DRIVE_CLOSE
    ]},
    {id:'week-7',week:7,title:'Durability on the road',cue:'Keep one aim. If it slips, do two easy slides, then go on.',lines:['greeting','workplace','transfer'],pickCue:true,blocks:[
      {title:'Ease',body:'Warm up with a lip trill or “voo.” This is only a warm start.',how:[DRIVE_TRILL,DRIVE_SLIDE,'Do not use the slides to test how high or how loud you can go.']},
      {title:'One cue',body:'Pick one aim and keep it. If your throat tightens, do two easy slides, then continue more softly.',how:['Middle pitch, forward sound, lighter voice, or an easy start. Choose one before you start the lines.','Softer means less push, not a whisper.','Line 1 is a greeting, line 2 is a work update, and line 3 is a sentence you might say on the way somewhere.']},
      {title:'Talk',body:'Speak for longer on the same aim. If it slips, reset and continue. Do not push through the slip.',how:['A real update is a few sentences about something you are doing or waiting on.','Reset means two easy slides, then the next sentence, a little easier than before.']},
      DRIVE_CLOSE
    ]},
    {id:'week-8',week:8,title:'Ownership on the road',cue:'Find the voice, then pay attention to what you are saying.',lines:['phone','ordering','maintenance'],pickCue:true,blocks:[
      {title:'Ease',body:'Warm up with a lip trill or “voo,” and choose the one aim you trust before the words.',how:[DRIVE_TRILL,DRIVE_SLIDE,'Name the aim silently once: middle pitch, forward sound, lighter voice, or an easy start. Then leave the choosing alone.']},
      {title:'One cue',body:'Say lines 1 and 2 as if they were real. Say line 3 once at the end, as a reminder rather than a performance.',how:['Line 1 is a phone opening. Line 2 is something you might order or ask for.','Line 3 is “This is the voice I’m choosing today, and I know how to find it comfortably.” Say it once, simply.','Keep the aim in the background. The words are the point.']},
      {title:'Talk',body:'Talk about the week ahead: one opinion, one request, then ordinary description.',how:['An opinion is one thing you think, in a few sentences.','A request is one thing you might ask.','Ordinary description is what is happening on the drive, without trying to sound impressive.']},
      DRIVE_CLOSE
    ]},
    {id:'maintenance',week:'maintenance',title:'Keep it on the road',cue:'Use the one aim you already trust.',lines:['reset','greeting','maintenance'],pickCue:true,blocks:[
      {title:'Ease',body:'Warm up with a lip trill or “voo.” Hum line 1, then go straight into line 2.',how:[DRIVE_TRILL,DRIVE_SLIDE,'Hum line 1 on “mmm,” feel a light tickle at the lips, then speak line 2 without a long pause.']},
      {title:'One cue',body:'Use one aim you already trust, on a greeting and a request of your own.',how:['Middle pitch: calm speaking pitch, with finished endings.','Forward sound: a little tickle near the lips, not a nasal voice.','Lighter voice: clear and connected, not thick and not a whisper.','Easy start: air first, then voice, with no hard bump.']},
      {title:'Talk',body:'Ordinary speech for the rest of the time. Say line 3 once when you are ready to stop.',how:['Talk about the drive, or about something you are doing, in your normal words.','Line 3 is the reminder sentence. Say it once at the end, simply.','If you lose the aim, two easy slides, then the next sentence.']},
      DRIVE_CLOSE
    ]}
  ]
};

// Everyday lines for the live drive coach. Each week keeps its three practice
// lines first, then this bank, so a long drive does not loop the same handful.
// The drive page and the coach both read drives[].lines, which point here.
function driveTalk(id, title, phrase) {
  return {
    id, track: 'DRIVE', title, duration: '1 min', category: 'Drive', phrase,
    cue: 'Listen to the coach say it, then match that voice. Keep the easy sound through the last word.',
    why: 'Everyday speech, so the target voice has somewhere to live besides a drill.',
    focus: 'Transfer',
    note: 'A drive-coach line. Say it the way the coach does.'
  };
}

const DRIVE_TALK = [
  driveTalk('talk_hey', 'A hello', 'Hey, it is good to see you.'),
  driveTalk('talk_morning', 'Morning hello', 'Good morning. How has your morning been so far?'),
  driveTalk('talk_glad', 'Glad you are here', 'Hi. I am glad you made it.'),
  driveTalk('talk_just_got_in', 'Just got in', 'Hey, I just got in. How are you doing?'),
  driveTalk('talk_hear_you', 'Nice to hear you', 'Hi there. It is nice to hear your voice.'),
  driveTalk('talk_day_going', 'How is the day', 'Hello. I hope your day is going all right.'),
  driveTalk('talk_store', 'Stop at the store', 'I need to stop by the store on the way home.'),
  driveTalk('talk_milk', 'Milk and bread', 'Could you pick up some milk and bread?'),
  driveTalk('talk_post', 'Post office', 'I am heading to the post office after this.'),
  driveTalk('talk_coffee_beans', 'Coffee at home', 'Do we still need coffee, or did you already get some?'),
  driveTalk('talk_package', 'Drop off a package', 'I will drop the package off before dinner.'),
  driveTalk('talk_dry_cleaning', 'Dry cleaning', 'Can you grab the dry cleaning if you are nearby?'),
  driveTalk('talk_notes', 'Meeting notes', 'I sent the notes from the meeting this morning.'),
  driveTalk('talk_next_call', 'The next call', 'I can take a call in about ten minutes.'),
  driveTalk('talk_update', 'The update', 'The update is ready whenever you want to look at it.'),
  driveTalk('talk_moved_meeting', 'Moved the meeting', 'I moved the meeting to three, so we have a little more time.'),
  driveTalk('talk_email', 'Finish the email', 'I will finish this email, and then I am free.'),
  driveTalk('talk_anything_else', 'Anything else', 'Let me know if you need anything else from me today.'),
  driveTalk('talk_rain', 'Rain later', 'It looks like rain later, so I am bringing a jacket.'),
  driveTalk('talk_wind', 'Sun and wind', 'The sun is out, but the wind is pretty strong.'),
  driveTalk('talk_cold', 'Colder than expected', 'It is colder than I expected this morning.'),
  driveTalk('talk_fog', 'Fog and traffic', 'Traffic is slow, and the fog has not lifted yet.'),
  driveTalk('talk_warm_up', 'Warm this afternoon', 'It should warm up by the afternoon.'),
  driveTalk('talk_dinner', 'Dinner tonight', 'Are we still on for dinner tonight?'),
  driveTalk('talk_after_six', 'After six', 'I can meet you there a little after six.'),
  driveTalk('talk_leave_at_four', 'Leave at four', 'Let us leave around four, so we are not rushing.'),
  driveTalk('talk_walk_over', 'Walk over', 'I was thinking we could walk over if the weather holds.'),
  driveTalk('talk_saturday', 'Saturday instead', 'Saturday works better for me than Friday.'),
  driveTalk('talk_ten_away', 'Ten minutes away', 'I will text you when I am about ten minutes away.'),
  driveTalk('talk_appointment', 'Check the appointment', 'Hi, I am calling to check whether my appointment is still at two.'),
  driveTalk('talk_returning', 'Returning a call', 'Hi, this is June. I am returning your call.'),
  driveTalk('talk_missed', 'Missed you', 'Sorry I missed you. Call me when you have a minute.'),
  driveTalk('talk_on_the_road', 'On the road', 'I am on the road, so I will keep this short.'),
  driveTalk('talk_call_back', 'Call you back', 'Can I call you back in a few minutes?'),
  driveTalk('talk_confirm_noon', 'Confirm noon', 'Hi, I wanted to confirm that we are still meeting at noon.'),
  driveTalk('talk_oat_milk', 'Coffee order', 'Could I get a coffee with oat milk, please?'),
  driveTalk('talk_soup', 'Soup and salad', 'I will have the vegetable soup and a side salad.'),
  driveTalk('talk_add_tea', 'Add a tea', 'Can I add a tea to that order?'),
  driveTalk('talk_for_here', 'For here', 'For here, please, and no ice in the water.'),
  driveTalk('talk_check', 'The check', 'Could we get the check when you have a minute?'),
  driveTalk('talk_sandwich', 'The lunch special', 'I would like the sandwich on the lunch special, please.'),
  driveTalk('talk_busy_week', 'A busy week', 'Work has been busy, but the weekend helped.'),
  driveTalk('talk_new_place', 'The new place', 'I tried that new place on the corner, and it was really good.'),
  driveTalk('talk_sister', 'Sister visiting', 'My sister is visiting next week, so the house will be full.'),
  driveTalk('talk_album', 'That album', 'I have been listening to the album you mentioned.'),
  driveTalk('talk_bridge', 'Past the bridge', 'The drive over was easy once I got past the bridge.'),
  driveTalk('talk_book', 'The ending', 'I finally finished the book, and the ending surprised me.'),
  driveTalk('talk_weekend', 'Your weekend', 'How was your weekend? Did you get any rest?'),
  driveTalk('talk_trip', 'The trip', 'I keep meaning to tell you about the trip.'),
  driveTalk('talk_your_end', 'Your end', 'Nothing much on my end. How about you?')
];

window.COURSE_CONTENT.drills.push(...DRIVE_TALK);
for (const drive of window.COURSE_CONTENT.drives) {
  drive.lines.push(...DRIVE_TALK.map(item => item.id));
}


(() => {
  // voice-metrics.js
  function spectralBalance(dbSpectrum, sampleRate, pitchHz) {
    if (!dbSpectrum?.length || !Number.isFinite(sampleRate) || !Number.isFinite(pitchHz) || pitchHz <= 0) return NaN;
    const binHz = sampleRate / (dbSpectrum.length * 2);
    const lowStart = Math.max(650, pitchHz * 2.25);
    const lowEnd = Math.min(2e3, sampleRate * 0.45);
    const highStart = Math.max(2200, lowStart + 250);
    const highEnd = Math.min(5e3, sampleRate * 0.47);
    let lowPower = 0, lowCount = 0, highPower = 0, highCount = 0;
    for (let i = 1; i < dbSpectrum.length; i++) {
      const hz = i * binHz;
      const db = dbSpectrum[i];
      if (!Number.isFinite(db) || db < -100) continue;
      const power = 10 ** (Math.min(db, 0) / 10);
      if (hz >= lowStart && hz < lowEnd) {
        lowPower += power;
        lowCount++;
      } else if (hz >= highStart && hz < highEnd) {
        highPower += power;
        highCount++;
      }
    }
    if (lowCount < 4 || highCount < 4) return NaN;
    const lowMean = lowPower / lowCount, highMean = highPower / highCount;
    if (lowMean < 1e-9 && highMean < 1e-9) return NaN;
    return 10 * Math.log10(Math.max(highMean, 1e-12) / Math.max(lowMean, 1e-12));
  }

  // drive-dsp.js
  var SAMPLE_RATE = 16e3;
  var FRAME = 1024;
  var HOP = 320;
  var MIN_HZ = 70;
  var MAX_HZ = 460;
  function highpass(input, sampleRate, cutoff = 85) {
    const q = Math.SQRT1_2;
    const w0 = 2 * Math.PI * cutoff / sampleRate;
    const cos = Math.cos(w0);
    const sin = Math.sin(w0);
    const alpha = sin / (2 * q);
    const b0 = (1 + cos) / 2;
    const b1 = -(1 + cos);
    const b2 = (1 + cos) / 2;
    const a0 = 1 + alpha;
    const a1 = -2 * cos;
    const a2 = 1 - alpha;
    const out = new Float32Array(input.length);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    const nb0 = b0 / a0, nb1 = b1 / a0, nb2 = b2 / a0, na1 = a1 / a0, na2 = a2 / a0;
    for (let i = 0; i < input.length; i++) {
      const x0 = input[i];
      const y0 = nb0 * x0 + nb1 * x1 + nb2 * x2 - na1 * y1 - na2 * y2;
      out[i] = y0;
      x2 = x1;
      x1 = x0;
      y2 = y1;
      y1 = y0;
    }
    return out;
  }
  function precondition(samples, sampleRate) {
    return highpass(highpass(samples, sampleRate, 85), sampleRate, 85);
  }
  function fftRadix2(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) {
        const tr = re[i];
        re[i] = re[j];
        re[j] = tr;
        const ti = im[i];
        im[i] = im[j];
        im[j] = ti;
      }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const half = len >> 1;
      const step = -2 * Math.PI / len;
      for (let i = 0; i < n; i += len) {
        for (let k = 0; k < half; k++) {
          const ang = step * k;
          const wr = Math.cos(ang);
          const wi = Math.sin(ang);
          const ur = re[i + k], ui = im[i + k];
          const vr = re[i + k + half] * wr - im[i + k + half] * wi;
          const vi = re[i + k + half] * wi + im[i + k + half] * wr;
          re[i + k] = ur + vr;
          im[i + k] = ui + vi;
          re[i + k + half] = ur - vr;
          im[i + k + half] = ui - vi;
        }
      }
    }
  }
  function magnitudeDb(frame) {
    const n = 512;
    const re = new Float32Array(n);
    const im = new Float32Array(n);
    const offset = Math.max(0, Math.floor((frame.length - n) / 2));
    for (let i = 0; i < n && offset + i < frame.length; i++) {
      const w = 0.5 * (1 - Math.cos(2 * Math.PI * i / (n - 1)));
      re[i] = frame[offset + i] * w;
    }
    fftRadix2(re, im);
    const bins = n / 2;
    const db = new Float32Array(bins);
    for (let i = 0; i < bins; i++) db[i] = 20 * Math.log10(Math.max(Math.hypot(re[i], im[i]) / n, 1e-10));
    return db;
  }
  function spectralFlatness(db) {
    let logSum = 0;
    let linSum = 0;
    let count = 0;
    for (let i = 2; i < db.length; i++) {
      const power = 10 ** (Math.min(db[i], 0) / 10);
      if (power <= 0) continue;
      logSum += Math.log(power);
      linSum += power;
      count++;
    }
    if (!count || linSum <= 0) return 1;
    return Math.exp(logSum / count) / (linSum / count);
  }
  function spectralTilt(db, sampleRate) {
    const binHz = sampleRate / (db.length * 2);
    let n = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
    for (let i = 1; i < db.length; i++) {
      const hz = i * binHz;
      if (hz < 250 || hz > 4e3 || !Number.isFinite(db[i]) || db[i] < -80) continue;
      const x = Math.log2(hz);
      const y = db[i];
      n++;
      sx += x;
      sy += y;
      sxx += x * x;
      sxy += x * y;
    }
    if (n < 8) return NaN;
    const denom = n * sxx - sx * sx;
    if (Math.abs(denom) < 1e-6) return NaN;
    return (n * sxy - sx * sy) / denom;
  }
  function interpDb(db, sampleRate, hz) {
    if (!Number.isFinite(hz) || hz <= 0) return NaN;
    const binHz = sampleRate / (db.length * 2);
    const pos = hz / binHz;
    const i = Math.floor(pos);
    if (i < 1 || i + 1 >= db.length) return NaN;
    const frac = pos - i;
    return db[i] * (1 - frac) + db[i + 1] * frac;
  }
  function harmonicScore(db, sampleRate, hz) {
    if (!Number.isFinite(hz) || hz < MIN_HZ) return 0;
    let peaks = 0;
    let valleys = 0;
    for (let h = 1; h <= 4; h++) {
      const at = interpDb(db, sampleRate, hz * h);
      const beside = interpDb(db, sampleRate, hz * h * 1.18);
      if (!Number.isFinite(at) || !Number.isFinite(beside)) continue;
      peaks += at;
      valleys += beside;
    }
    return peaks - valleys;
  }
  function estimatePitch(frame, sampleRate) {
    const n = frame.length;
    let mean = 0;
    for (let i = 0; i < n; i++) mean += frame[i];
    mean /= n;
    const centered = new Float32Array(n);
    let energy = 0;
    let prev = 0;
    for (let i = 0; i < n; i++) {
      const emphasized = frame[i] - mean - 0.97 * prev;
      prev = frame[i] - mean;
      centered[i] = emphasized;
      energy += emphasized * emphasized;
    }
    const rms = Math.sqrt(energy / n);
    if (rms < 4e-3) return { hz: NaN, confidence: 0, rms: Math.sqrt(frame.reduce((s, v) => s + (v - mean) * (v - mean), 0) / n), subharm: 0 };
    const rawRms = Math.sqrt(frame.reduce((s, v) => s + (v - mean) * (v - mean), 0) / n);
    const minLag = Math.max(2, Math.floor(sampleRate / MAX_HZ));
    const maxLag = Math.min(Math.floor(sampleRate / MIN_HZ), Math.floor(n / 2) - 2);
    let bestLag = -1;
    let best = 0;
    const corr = new Float32Array(maxLag + 3);
    for (let lag2 = minLag; lag2 <= maxLag; lag2++) {
      let cross = 0, left = 0, right = 0;
      const limit = n - lag2;
      for (let i = 0; i < limit; i += 2) {
        const a = centered[i];
        const b = centered[i + lag2];
        cross += a * b;
        left += a * a;
        right += b * b;
      }
      const score = left && right ? cross / Math.sqrt(left * right) : 0;
      corr[lag2] = score;
      if (score > best) {
        best = score;
        bestLag = lag2;
      }
    }
    if (bestLag < 0 || best < 0.42) return { hz: NaN, confidence: best, rms: rawRms, subharm: 0 };
    const lag = bestLag;
    const before = corr[lag - 1] || best;
    const after = corr[lag + 1] || best;
    const denom = before - 2 * best + after;
    const refined = lag + (denom ? 0.5 * (before - after) / denom : 0);
    const hz = sampleRate / refined;
    const halfLag = Math.round(refined / 2);
    const subharm = halfLag >= minLag ? (corr[halfLag] || 0) / Math.max(best, 1e-6) : 0;
    return { hz, confidence: best, rms: rawRms, subharm };
  }
  function ifftRadix2(re, im) {
    const n = re.length;
    for (let i = 0; i < n; i++) {
      const swap = re[i];
      re[i] = im[i];
      im[i] = swap;
    }
    fftRadix2(re, im);
    for (let i = 0; i < n; i++) {
      const swap = re[i] / n;
      re[i] = im[i] / n;
      im[i] = swap;
    }
  }
  function envelopeDb(frame, sampleRate, seconds = 22e-4) {
    const n = 512;
    const re = new Float32Array(n);
    const im = new Float32Array(n);
    const offset = Math.max(0, Math.floor((frame.length - n) / 2));
    for (let i = 0; i < n; i++) {
      const w = 0.54 - 0.46 * Math.cos(2 * Math.PI * i / (n - 1));
      re[i] = (frame[offset + i] || 0) * w;
    }
    fftRadix2(re, im);
    for (let i = 0; i <= n / 2; i++) {
      const value = Math.log(Math.max(Math.hypot(re[i], im[i]), 1e-8));
      re[i] = value;
      im[i] = 0;
      if (i > 0 && i < n / 2) re[n - i] = value;
    }
    for (let i = n / 2 + 1; i < n; i++) im[i] = 0;
    ifftRadix2(re, im);
    const keep = Math.max(12, Math.round(sampleRate * seconds));
    for (let k = keep; k <= n - keep; k++) {
      re[k] = 0;
      im[k] = 0;
    }
    fftRadix2(re, im);
    return re;
  }
  function readPeaks(env, sampleRate) {
    const n = env.length;
    const binHz = sampleRate / n;
    const peaks = [];
    for (let i = 3; i < n / 2 - 3; i++) {
      if (env[i] < env[i - 1] || env[i] < env[i + 1]) continue;
      const prom = env[i] - Math.min(env[i - 3], env[i + 3]);
      if (prom < 0.12) continue;
      const denom = env[i - 1] - 2 * env[i] + env[i + 1];
      const delta = Math.abs(denom) > 1e-6 ? 0.5 * (env[i - 1] - env[i + 1]) / denom : 0;
      const hz = (i + Math.max(-0.5, Math.min(0.5, delta))) * binHz;
      if (hz >= 200 && hz <= 4600) peaks.push(hz);
    }
    return peaks;
  }
  function assignFormants(peaks, close) {
    let f1 = NaN;
    let f2 = NaN;
    let f3 = NaN;
    for (const hz of peaks) {
      if (!Number.isFinite(f1) && hz >= 220 && hz <= 980) {
        f1 = hz;
        continue;
      }
      const f2Floor = close ? Math.max(650, f1 + 70) : Math.max(900, f1 + 300);
      if (Number.isFinite(f1) && !Number.isFinite(f2) && hz >= f2Floor && hz <= 2800) {
        f2 = hz;
        continue;
      }
      if (Number.isFinite(f2) && !Number.isFinite(f3) && hz >= f2 + (close ? 220 : 300) && hz <= 4300) {
        f3 = hz;
        break;
      }
    }
    return { f1, f2, f3 };
  }
  function lpcFormants(frame, sampleRate) {
    const order = 16;
    const n = frame.length;
    let mean = 0;
    for (let i = 0; i < n; i++) mean += frame[i];
    mean /= n;
    const x = new Float32Array(n);
    for (let i = 0; i < n; i++) x[i] = frame[i] - mean;
    for (let i = n - 1; i > 0; i--) x[i] -= 0.97 * x[i - 1];
    const r = new Float32Array(order + 1);
    for (let lag = 0; lag <= order; lag++) {
      let sum = 0;
      for (let i = 0; i < n - lag; i++) sum += x[i] * x[i + lag];
      r[lag] = sum;
    }
    const a = new Float32Array(order + 1);
    a[0] = 1;
    let err = r[0] || 1e-8;
    for (let m = 1; m <= order; m++) {
      let acc = r[m];
      for (let k = 1; k < m; k++) acc += a[k] * r[m - k];
      const refl = -acc / err;
      const next = a.slice();
      next[m] = refl;
      for (let i = 1; i < m; i++) next[i] = a[i] + refl * a[m - i];
      for (let i = 0; i <= m; i++) a[i] = next[i];
      err *= 1 - refl * refl;
      if (err <= 1e-10) break;
    }
    const bins = 512;
    const peaks = [];
    let prev = 0;
    let prev2 = 0;
    for (let i = 0; i <= bins / 2; i++) {
      let re = 1;
      let im = 0;
      const w = -2 * Math.PI * i / bins;
      for (let k = 1; k <= order; k++) {
        re += a[k] * Math.cos(w * k);
        im += a[k] * Math.sin(w * k);
      }
      const mag = 1 / Math.max(Math.hypot(re, im), 1e-8);
      if (i > 2 && prev >= prev2 && prev >= mag) {
        const hz = (i - 1) * sampleRate / bins;
        if (hz >= 200 && hz <= 4200) peaks.push(hz);
      }
      prev2 = prev;
      prev = mag;
    }
    return assignFormants(peaks, true);
  }
  function formantPeaks(frame, sampleRate) {
    const wide = assignFormants(readPeaks(envelopeDb(frame, sampleRate, 22e-4), sampleRate), false);
    const close = lpcFormants(frame, sampleRate);
    const f1 = wide.f1;
    const f2 = wide.f2;
    const f3 = wide.f3;
    let vtl = NaN;
    if (Number.isFinite(f3) && f3 >= 1700 && f3 <= 4200) vtl = 43750 / f3;
    const f2Local = Number.isFinite(close.f2) ? close.f2 : f2;
    return { f1, f2, f3, vtl, f2Local };
  }
  function bandMeanDb(db, sampleRate, lo, hi) {
    const binHz = sampleRate / (db.length * 2);
    let sum = 0;
    let count = 0;
    for (let i = 1; i < db.length; i++) {
      const hz = i * binHz;
      if (hz < lo || hz >= hi || db[i] < -95) continue;
      sum += db[i];
      count++;
    }
    return count ? sum / count : NaN;
  }
  function spectralCentroid(db, sampleRate) {
    const binHz = sampleRate / (db.length * 2);
    let weighted = 0;
    let weight = 0;
    for (let i = 1; i < db.length; i++) {
      const hz = i * binHz;
      if (hz < 200 || hz > 4e3) continue;
      const power = 10 ** (Math.min(db[i], 0) / 10);
      weighted += hz * power;
      weight += power;
    }
    return weight > 0 ? weighted / weight : NaN;
  }
  function percentile(values, p) {
    if (!values.length) return 0;
    const sorted = [...values].sort((a, b) => a - b);
    const index = Math.min(sorted.length - 1, Math.max(0, Math.floor((sorted.length - 1) * p)));
    return sorted[index];
  }
  function median(values) {
    const finite = values.filter(Number.isFinite);
    if (!finite.length) return NaN;
    const sorted = [...finite].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }
  function analyzePcm(samples, sampleRate = SAMPLE_RATE, { octave = false, formants = "vowel" } = {}) {
    const filtered = precondition(samples, sampleRate);
    const rough = [];
    for (let start = 0; start + FRAME <= filtered.length; start += HOP) {
      let energy = 0;
      for (let i = start; i < start + FRAME; i++) energy += filtered[i] * filtered[i];
      rough.push(Math.sqrt(energy / FRAME));
    }
    const quietLevel = percentile(rough, 0.08);
    const midLevel = percentile(rough, 0.5);
    const noiseFloor = midLevel > quietLevel * 3 ? Math.max(quietLevel, 1e-5) : Math.max(Math.min(quietLevel, midLevel * 0.15), 1e-4);
    const frames = [];
    let previousHz = NaN;
    let index = 0;
    for (let start = 0; start + FRAME <= filtered.length; start += HOP, index++) {
      const buf = filtered.subarray(start, start + FRAME);
      const pitch = estimatePitch(buf, sampleRate);
      const hz = pitch.hz;
      const subharm = pitch.subharm;
      const db = magnitudeDb(buf);
      const flatness = spectralFlatness(db);
      const tilt = spectralTilt(db, sampleRate);
      const bright = spectralBalance(db, sampleRate, Number.isFinite(hz) ? hz : 180);
      const h1 = interpDb(db, sampleRate, hz);
      const h2 = interpDb(db, sampleRate, hz * 2);
      const h1h2 = Number.isFinite(h1) && Number.isFinite(h2) ? h1 - h2 : NaN;
      const support = harmonicScore(db, sampleRate, hz);
      const snr = 20 * Math.log10(Math.max(pitch.rms, 1e-5) / noiseFloor);
      const jitter = Number.isFinite(previousHz) && Number.isFinite(hz) && previousHz > 0 ? Math.abs(hz - previousHz) / previousHz : 0;
      const low = bandMeanDb(db, sampleRate, 250, 900);
      const high = bandMeanDb(db, sampleRate, 1300, 3400);
      const resonance = Number.isFinite(low) && Number.isFinite(high) ? high - low : NaN;
      const centroid = spectralCentroid(db, sampleRate);
      const harmonicOk = pitch.confidence >= 0.36 && flatness < 0.72 && support > 1.5 && snr > 2.5;
      const lowTone = Number.isFinite(hz) && hz < 95;
      const lowToneOk = !lowTone || flatness < 0.28 && support > 4 && centroid > 350;
      const voiced = harmonicOk && lowToneOk && Number.isFinite(hz) && hz >= MIN_HZ && hz <= MAX_HZ;
      let fry = 0;
      if (voiced && hz < 155) {
        if (jitter > 0.04) fry += 0.45;
        if (subharm > 0.7) fry += 0.35;
        if (pitch.confidence < 0.7) fry += 0.3;
      }
      fry = Math.min(1, fry);
      const vowel = voiced && flatness < 0.4 && support > 2.4 && snr > 6;
      const measureFormants = formants === "voiced" ? voiced : vowel;
      const formantReading = measureFormants ? formantPeaks(buf, sampleRate) : { f1: NaN, f2: NaN, f3: NaN, vtl: NaN };
      if (voiced) previousHz = hz;
      frames.push({
        t: (start + FRAME / 2) / sampleRate,
        rms: pitch.rms,
        hz: voiced ? hz : NaN,
        confidence: pitch.confidence,
        flatness,
        brightness: Number.isFinite(bright) ? bright : NaN,
        tilt: Number.isFinite(tilt) ? tilt : NaN,
        h1h2: Number.isFinite(h1h2) ? h1h2 : NaN,
        f1: formantReading.f1,
        f2: formantReading.f2,
        f2Local: formantReading.f2Local,
        f3: formantReading.f3,
        vtl: formantReading.vtl,
        vowel,
        resonance: Number.isFinite(resonance) ? resonance : NaN,
        centroid: Number.isFinite(centroid) ? centroid : NaN,
        fry,
        subharm,
        ...octave ? { rawHz: hz, rawSubharm: subharm } : {},
        snr,
        voiced,
        support,
        unstable: !voiced && pitch.rms > 0.025 && pitch.confidence > 0.12 && pitch.confidence < 0.42 && flatness < 0.08 && snr > 8 && snr < 32
      });
    }
    const speechRms = frames.filter((frame) => frame.voiced).map((frame) => frame.rms);
    const speechLevel = median(speechRms);
    const snrDb = Number.isFinite(speechLevel) ? 20 * Math.log10(Math.max(speechLevel, 1e-5) / noiseFloor) : -20;
    const voicedFraction = frames.length ? frames.filter((frame) => frame.voiced).length / frames.length : 0;
    if (octave) correctOctaveJumps(frames);
    return { frames, noiseFloor, snrDb, voicedFraction };
  }
  function correctOctaveJumps(frames) {
    const voiced = frames.filter((frame) => frame.voiced && Number.isFinite(frame.rawHz));
    if (voiced.length < 6) {
      for (const frame of frames) {
        delete frame.rawHz;
        delete frame.rawSubharm;
      }
      return;
    }
    const trusted = voiced.filter((frame) => frame.rawSubharm <= 0.45 && frame.confidence >= 0.45);
    const pool = trusted.length >= 4 ? trusted : voiced.map((frame) => ({
      rawHz: frame.rawSubharm > 0.7 && frame.rawHz * 2 <= MAX_HZ ? frame.rawHz * 2 : frame.rawHz
    }));
    const reference = median(pool.map((frame) => frame.rawHz));
    if (!Number.isFinite(reference)) {
      for (const frame of frames) {
        delete frame.rawHz;
        delete frame.rawSubharm;
      }
      return;
    }
    const lowRun = sustainedLowRun(voiced, reference);
    for (const frame of frames) {
      const raw = frame.rawHz;
      const sub = frame.rawSubharm || 0;
      delete frame.rawHz;
      delete frame.rawSubharm;
      if (!frame.voiced || !Number.isFinite(raw) || !Number.isFinite(reference)) continue;
      if (lowRun.has(frame)) continue;
      const doubled = raw * 2;
      const halved = raw / 2;
      const closerUp = doubled <= MAX_HZ && Math.abs(doubled - reference) + 12 < Math.abs(raw - reference);
      const halfLock = sub > 0.5 || frame.confidence < 0.65 && sub > 0.3;
      if (closerUp && halfLock) {
        frame.hz = doubled;
        frame.subharm = 0;
        if (doubled >= 155) frame.fry = 0;
        continue;
      }
      const closerDown = halved >= MIN_HZ && Math.abs(halved - reference) + 12 < Math.abs(raw - reference);
      if (closerDown && frame.confidence < 0.7 && sub <= 0.45) {
        frame.hz = halved;
        frame.subharm = 0;
      }
    }
  }
  function sustainedLowRun(voiced, reference) {
    const held = /* @__PURE__ */ new Set();
    let run = [];
    function close() {
      if (run.length < 8) {
        run = [];
        return;
      }
      const conf = median(run.map((frame) => frame.confidence));
      const sub = median(run.map((frame) => frame.rawSubharm));
      if (conf >= 0.75 && sub < 0.35) for (const frame of run) held.add(frame);
      run = [];
    }
    for (const frame of voiced) {
      const half = frame.rawHz * 2;
      const nearHalf = half <= MAX_HZ && Math.abs(half - reference) + 12 < Math.abs(frame.rawHz - reference);
      if (nearHalf) run.push(frame);
      else close();
    }
    close();
    return held;
  }
  var TURN = {
    // A breathy vowel under moderate road noise only stays voiced for about three hops.
    minVoicedMs: 60,
    // A finished phrase can end on a short quiet. A pause earlier than that, while
    // the take is still short for the current prompt, stays open.
    endSilenceMs: 560,
    holdSilenceMs: 1400,
    phraseDoneRatio: 0.8,
    minTurnMs: 450,
    maxTurnSec: 12,
    snrCoachMin: 5.15,
    preRollMs: 180
  };
  function createTurnDetector({ sampleRate = SAMPLE_RATE, onTurn: onTurn2, maxTurnSec = TURN.maxTurnSec, endSilenceMs = TURN.endSilenceMs } = {}) {
    const filteredRing = new Float32Array(FRAME);
    let ringCount = 0;
    const capSec = Math.min(30, Math.max(TURN.maxTurnSec, Number.isFinite(maxTurnSec) ? maxTurnSec : TURN.maxTurnSec));
    const utterance = new Float32Array(Math.floor(sampleRate * capSec));
    let silenceLimit = Number.isFinite(endSilenceMs) && endSilenceMs >= 400 ? endSilenceMs : TURN.endSilenceMs;
    let uttLen = 0;
    const preRoll = new Float32Array(Math.floor(sampleRate * TURN.preRollMs / 1e3));
    let prePos = 0;
    let preFilled = 0;
    const biquads = [biquad(sampleRate, 85), biquad(sampleRate, 85)];
    const hopA = new Float32Array(HOP);
    const hopB = new Float32Array(HOP);
    let pending = hopA;
    let pendingN = 0;
    const frame = new Float32Array(FRAME);
    const filteredHop = new Float32Array(HOP);
    let voicedMs = 0;
    let quietMs = 0;
    let runMs = 0;
    let peakRunMs = 0;
    let totalVoicedHopMs = 0;
    let inSpeech = false;
    let speaking2 = false;
    let guardSamples = 0;
    let noise = 4e-3;
    let rawNoise = 4e-3;
    let rawAmbient = 4e-3;
    let turns = 0;
    let expectMs = 0;
    const hopMs = HOP / sampleRate * 1e3;
    function classifyHop(hopSamples) {
      for (let i = 0; i < hopSamples.length; i++) {
        filteredRing[ringCount % FRAME] = hopSamples[i];
        ringCount++;
      }
      if (ringCount < FRAME) return { voiced: false, rms: 0 };
      const start = ringCount % FRAME;
      for (let i = 0; i < FRAME; i++) frame[i] = filteredRing[(start + i) % FRAME];
      let energy = 0;
      for (let i = 0; i < FRAME; i++) energy += frame[i] * frame[i];
      const rms = Math.sqrt(energy / FRAME);
      if (rms < noise * 1.45) {
        noise = noise * 0.96 + rms * 0.04;
        return { voiced: false, rms };
      }
      const pitch = estimatePitch(frame, sampleRate);
      const db = magnitudeDb(frame);
      const flatness = spectralFlatness(db);
      const support = harmonicScore(db, sampleRate, pitch.hz);
      const snr = 20 * Math.log10(Math.max(rms, 1e-5) / Math.max(noise, 1e-4));
      const lowBand = bandMeanDb(db, sampleRate, 70, 180);
      const midBand = bandMeanDb(db, sampleRate, 400, 2500);
      const lowToneOk = !(Number.isFinite(pitch.hz) && pitch.hz < 95) || flatness < 0.28 && support > 4 && Number.isFinite(midBand) && Number.isFinite(lowBand) && midBand > lowBand - 6;
      const voiced = pitch.confidence >= 0.36 && flatness < 0.72 && support > 1.5 && snr > 2.5 && lowToneOk && Number.isFinite(pitch.hz) && pitch.hz >= MIN_HZ && pitch.hz <= MAX_HZ;
      if (!voiced) noise = noise * 0.985 + rms * 0.015;
      else noise = noise * 0.998 + rms * 2e-3;
      return { voiced, rms };
    }
    function appendUtterance(hopSamples) {
      const room = utterance.length - uttLen;
      const n = Math.min(room, hopSamples.length);
      utterance.set(hopSamples.subarray(0, n), uttLen);
      uttLen += n;
    }
    function finish(reason) {
      if (!inSpeech) return null;
      inSpeech = false;
      const samples = utterance.slice(0, uttLen);
      const duration = uttLen / sampleRate;
      uttLen = 0;
      voicedMs = 0;
      quietMs = 0;
      const hopPeakMs = peakRunMs;
      const hopVoicedMs = totalVoicedHopMs;
      peakRunMs = 0;
      totalVoicedHopMs = 0;
      runMs = 0;
      if (duration < TURN.minTurnMs / 1e3) return;
      const analysis = analyzePcm(samples, sampleRate, { octave: true });
      const spanRms = speechSpanRms(samples, analysis.frames, sampleRate);
      const floor = Math.max(rawAmbient, 1e-5);
      const trackerSnr = spanRms > 0 ? 20 * Math.log10(Math.max(spanRms, 1e-5) / floor) : 0;
      const snrDb = trackerSnr;
      const tooNoisy = rawAmbient >= 0.12 && hopVoicedMs >= 200;
      const speechLike = analysis.frames.some((frame2) => frame2.voiced) && analysis.voicedFraction >= 0.08 && duration >= TURN.minTurnMs / 1e3;
      if (!speechLike) return null;
      if (hopPeakMs < 100 && hopVoicedMs < 200) return null;
      if (!tooNoisy) noiseWarned = false;
      turns++;
      const turn = { samples, sampleRate, duration, reason, ...analysis, snrDb, trackerSnr, tooNoisy, hopVoicedMs };
      onTurn2?.(turn);
      return turn;
    }
    let loudMs = 0;
    let loudVoicedMs = 0;
    let noiseWarned = false;
    function noteLoud(rawRms, voiced) {
      if (inSpeech || noiseWarned || speaking2) return;
      if (rawRms >= 0.12) {
        loudMs += hopMs;
        if (voiced) loudVoicedMs += hopMs;
        if (loudMs >= 640 && loudVoicedMs / Math.max(loudMs, 1) < 0.15) {
          noiseWarned = true;
          onTurn2?.({
            samples: new Float32Array(0),
            sampleRate,
            duration: loudMs / 1e3,
            reason: "noise",
            frames: [],
            snrDb: 0,
            trackerSnr: 0,
            voicedFraction: loudVoicedMs / Math.max(loudMs, 1),
            tooNoisy: true
          });
        }
      } else if (rawRms < 0.05) {
        loudMs = 0;
        loudVoicedMs = 0;
      }
    }
    return {
      push(chunk) {
        if (!chunk?.length) return;
        if (speaking2 || guardSamples > 0) {
          guardSamples = Math.max(0, guardSamples - chunk.length);
          if (inSpeech) finish("muted");
          return;
        }
        let offset = 0;
        while (offset < chunk.length) {
          const take = Math.min(HOP - pendingN, chunk.length - offset);
          pending.set(chunk.subarray(offset, offset + take), pendingN);
          pendingN += take;
          offset += take;
          if (pendingN < HOP) break;
          const raw = pending;
          pending = pending === hopA ? hopB : hopA;
          pendingN = 0;
          for (let i = 0; i < HOP; i++) {
            let y = raw[i];
            for (const filter of biquads) y = filter.step(y);
            filteredHop[i] = y;
            preRoll[prePos] = raw[i];
            prePos = (prePos + 1) % preRoll.length;
            preFilled = Math.min(preRoll.length, preFilled + 1);
          }
          let rawEnergy = 0;
          for (let i = 0; i < HOP; i++) rawEnergy += raw[i] * raw[i];
          const rawRms = Math.sqrt(rawEnergy / HOP);
          if (!inSpeech) rawNoise = rawRms < rawNoise * 1.8 ? rawNoise * 0.9 + rawRms * 0.1 : rawNoise * 0.98 + rawRms * 0.02;
          const decision = classifyHop(filteredHop);
          if (decision.voiced) {
            runMs += hopMs;
            totalVoicedHopMs += hopMs;
            if (runMs > peakRunMs) peakRunMs = runMs;
          } else runMs = 0;
          if (!inSpeech) noteLoud(rawRms, decision.voiced);
          if (!inSpeech) {
            if (decision.voiced) {
              voicedMs += hopMs;
              if (voicedMs >= TURN.minVoicedMs) {
                inSpeech = true;
                quietMs = 0;
                rawAmbient = Math.max(rawNoise, 1e-4);
                const pre = Math.min(preFilled, preRoll.length);
                for (let i = 0; i < pre; i++) {
                  const value = preRoll[(prePos - pre + i + preRoll.length) % preRoll.length];
                  if (uttLen < utterance.length) utterance[uttLen++] = value;
                }
              }
            } else voicedMs = Math.max(0, voicedMs - hopMs);
          } else {
            appendUtterance(raw);
            if (decision.voiced) quietMs = 0;
            else quietMs += hopMs;
            const pauseLike = rawRms < 0.11;
            const stillOnPhrase = expectMs > 0 && totalVoicedHopMs < expectMs * TURN.phraseDoneRatio;
            const limit = pauseLike && stillOnPhrase ? TURN.holdSilenceMs : silenceLimit;
            if (quietMs >= limit) finish("silence");
            else if (uttLen >= utterance.length - HOP) finish("max");
          }
        }
      },
      setSpeaking(active) {
        speaking2 = !!active;
        if (speaking2) {
          guardSamples = Math.floor(sampleRate * 0.28);
          if (inSpeech) finish("muted");
        } else guardSamples = Math.floor(sampleRate * 0.28);
      },
      interrupt() {
        speaking2 = true;
        guardSamples = sampleRate;
        if (inSpeech) finish("interrupt");
      },
      resume() {
        speaking2 = false;
        guardSamples = Math.floor(sampleRate * 0.2);
        voicedMs = 0;
        quietMs = 0;
      },
      reset() {
        inSpeech = false;
        uttLen = 0;
        voicedMs = 0;
        quietMs = 0;
        runMs = 0;
        peakRunMs = 0;
        totalVoicedHopMs = 0;
        speaking2 = false;
        guardSamples = 0;
        loudMs = 0;
        loudVoicedMs = 0;
      },
      flush() {
        return finish("flush");
      },
      setExpectation(ms = 0) {
        expectMs = Number.isFinite(ms) && ms > 0 ? ms : 0;
      },
      stats() {
        return { turns, inSpeech, speaking: speaking2, utteranceSamples: uttLen, bufferCap: utterance.length, endSilenceMs: silenceLimit };
      }
    };
  }
  function speechSpanRms(samples, frames, sampleRate) {
    const voiced = frames.filter((frame) => frame.voiced && Number.isFinite(frame.t));
    if (!voiced.length || !samples?.length) return 0;
    const half = FRAME / 2 / sampleRate;
    const start = Math.max(0, Math.floor((voiced[0].t - half) * sampleRate));
    const end = Math.min(samples.length, Math.ceil((voiced[voiced.length - 1].t + half) * sampleRate));
    if (end - start < 2) return 0;
    let energy = 0;
    for (let i = start; i < end; i++) energy += samples[i] * samples[i];
    return Math.sqrt(energy / (end - start));
  }
  function biquad(sampleRate, cutoff) {
    const q = Math.SQRT1_2;
    const w0 = 2 * Math.PI * cutoff / sampleRate;
    const cos = Math.cos(w0);
    const sin = Math.sin(w0);
    const alpha = sin / (2 * q);
    const b0 = (1 + cos) / 2;
    const b1 = -(1 + cos);
    const b2 = (1 + cos) / 2;
    const a0 = 1 + alpha;
    const a1 = -2 * cos;
    const a2 = 1 - alpha;
    const nb0 = b0 / a0, nb1 = b1 / a0, nb2 = b2 / a0, na1 = a1 / a0, na2 = a2 / a0;
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    return {
      step(x0) {
        const y0 = nb0 * x0 + nb1 * x1 + nb2 * x2 - na1 * y1 - na2 * y2;
        x2 = x1;
        x1 = x0;
        y2 = y1;
        y1 = y0;
        return y0;
      }
    };
  }
  function resampleLinear(input, fromRate, toRate) {
    if (fromRate === toRate) return input;
    const outLen = Math.max(1, Math.round(input.length * toRate / fromRate));
    const out = new Float32Array(outLen);
    const scale = fromRate / toRate;
    for (let i = 0; i < outLen; i++) {
      const pos = i * scale;
      const j = Math.floor(pos);
      const frac = pos - j;
      const a = input[Math.min(j, input.length - 1)] || 0;
      const b = input[Math.min(j + 1, input.length - 1)] || 0;
      out[i] = a + (b - a) * frac;
    }
    return out;
  }

  // drive-cues.js
  var CUE_LIBRARY = {
    drop: {
      name: "End-of-phrase pitch drop",
      variants: [
        "Lift the end of the word so it finishes the way I do, and the last sound does not fall.",
        "Say that word once more, and keep the end up the way I just did.",
        "Finish the word while the sound is still moving up, the same way mine does."
      ]
    },
    chesty: {
      name: "Low F2, dark resonance",
      variants: [
        "Bring your tongue more forward, toward your top teeth, so the vowel matches mine.",
        "Smile slightly, keep the tongue forward, and say it again the way I do.",
        "Whisper hee, then the word, with the tongue staying forward like mine."
      ]
    },
    dark: {
      name: "Low overall formants",
      variants: [
        "Lift your larynx a little, like a whispered hee, then say the word with your tongue forward so the size matches mine.",
        "Bring the tongue toward the front of the mouth, then say the word again the way I do."
      ]
    },
    heavy: {
      name: "Heavy buzzy weight",
      variants: [
        "Start from a light sigh, then say the word with less buzz in your chest, closer to my weight.",
        "Start from a gentle hm at the front of the face, only as loud as I am.",
        "Sigh the word out lightly, then say it again at the same easy weight I use."
      ]
    },
    fry: {
      name: "Vocal fry",
      variants: [
        "Take a breath before the last words, and keep air flowing so the end stays as clear as mine.",
        "Put a little airflow under the last word so it does not fall into fry below my pitch.",
        "Breathe, then finish the word while the air is still moving, the way I do."
      ]
    },
    low: {
      name: "Pitch sitting low",
      variants: [
        "Bring the pitch up to where I say it, and keep it there.",
        "Let the pitch sit with mine through the whole word."
      ]
    },
    breath: {
      name: "Breathy voice",
      variants: [
        "Use a little less air so the tone stays as clear as mine.",
        "Keep the tone connected, with less air leaking, the way I say it."
      ]
    },
    strain: {
      name: "Strain or pressed voice",
      variants: [
        "Ease off, and start from a light hum, mm, then the word, without pressing past my voice.",
        "Use less push. Let it start as softly as I do.",
        "Hum mm, then slide into the word without pressing."
      ]
    },
    noisy: {
      name: "Road noise",
      variants: [
        "This one is too noisy to coach. Try it a little closer, or wait for a quieter stretch of road.",
        "I am hearing the road more than your voice, so I will not guess. Try that line again when it is quieter."
      ]
    },
    held: {
      name: "No confident issue",
      variants: [
        "That one matched. Keep going.",
        "Nothing to fix there.",
        "That stayed with my voice."
      ]
    }
  };
  var PRACTICE_CUE_LIBRARY = {
    drop: {
      name: "End-of-phrase pitch drop",
      variants: [
        "Lift the pitch at the end of the word and keep it light, the way I finish it, so the last sound does not fall.",
        "Say that word once more, and leave the pitch up in the lighter part of the voice, the way I just did.",
        "Finish the word while the pitch is still up and the tone is still light, the same way mine does."
      ]
    },
    chesty: {
      name: "Low F2, dark resonance",
      variants: [
        "Lift your tongue a little higher, toward the ridge behind your top teeth, so the vowel sits as forward as mine.",
        "Ease the jaw, keep the tongue forward, and say it again the way I do.",
        "Whisper a small ee with the tongue high, then the word, so the vowel stays as forward as mine."
      ]
    },
    dark: {
      name: "Low overall formants",
      variants: [
        "Lift your larynx a little, like a whispered ee, and keep the tongue high so the sound is as small and light as mine.",
        "Bring the tongue up behind the top teeth, then say the word again the way I do."
      ]
    },
    heavy: {
      name: "Heavy buzzy weight",
      variants: [
        "Start from a thin sigh at the front of the mouth, then say the word with almost no buzz in the chest, as light as I am.",
        "Hum a small hm on the lips, lightly, only as easy as I am.",
        "Let the word start thin, with less thickness in the chest, then say it again at the same light weight I use."
      ]
    },
    fry: {
      name: "Vocal fry",
      variants: [
        "Take a breath before the last words, and keep a little air moving so the end stays light and clear, the way mine does.",
        "Put a thin stream of air under the last word so it stays up with my pitch and does not creak.",
        "Breathe, then finish the word while the tone is still light and the air is moving, the way I do."
      ]
    },
    low: {
      name: "Pitch sitting low",
      variants: [
        "Let the pitch sit up in the lighter part of your voice, where I say it, and keep it there.",
        "Start the word up where my pitch sits, and stay there through the whole word."
      ]
    },
    breath: {
      name: "Breathy voice",
      variants: [
        "Use a little less air so the tone stays light and clear, the way mine does.",
        "Keep the tone connected, with less air leaking, and as light as I say it."
      ]
    },
    strain: {
      name: "Strain or pressed voice",
      variants: [
        "Ease off, and start from a small hum at the front, mm, then the word, without squeezing to reach my pitch.",
        "Use less push. Let it start as thin and easy as I do.",
        "Hum a light mm at the lips, then slide into the word without pressing."
      ]
    },
    noisy: {
      name: "Road noise",
      variants: CUE_LIBRARY.noisy.variants
    },
    held: {
      name: "No confident issue",
      variants: [
        "Nothing to fix there."
      ]
    }
  };
  var IMPROVED_LINES = [
    "'{word}' is closer to how I say it.",
    "That '{word}' moved toward my voice.",
    "'{word}' held this time."
  ];
  var ISSUE_ORDER = ["strain", "fry", "drop", "low", "heavy", "chesty", "dark", "breath"];
  var PROBLEM = {
    drop: "dropped",
    chesty: "went chesty",
    dark: "sounded too big in the throat",
    heavy: "went heavy",
    fry: "fell into fry",
    strain: "sounded pressed",
    low: "sat low in pitch",
    breath: "went breathy"
  };
  function cueLine(issue, cursor, voice = "aurora") {
    const library = voice === "af_bella" ? PRACTICE_CUE_LIBRARY : CUE_LIBRARY;
    const list = library[issue]?.variants || library.held.variants;
    const index = (cursor % list.length + list.length) % list.length;
    return list[index];
  }
  function fillWord(template, word) {
    return template.replaceAll("{word}", word);
  }
  function problemPhrase(issues) {
    const ordered = ISSUE_ORDER.filter((issue) => issues.includes(issue)).slice(0, 2);
    if (!ordered.length) return "";
    if (ordered.length === 1) return PROBLEM[ordered[0]];
    if (ordered.includes("drop") && (ordered.includes("heavy") || ordered.includes("chesty"))) {
      const quality = ordered.includes("heavy") ? "heavy" : "chesty";
      return `dropped and ${PROBLEM[quality].replace("went ", "went ")}`;
    }
    return ordered.map((issue) => PROBLEM[issue]).join(" and ");
  }
  var PRAISE_LINES = [
    "Nice.",
    "Good.",
    "Nice one.",
    "Good one.",
    "That is nice.",
    "That is good.",
    "Nothing to fix there.",
    "That held.",
    "Easy.",
    "Nice and easy.",
    "That's it.",
    "Beautiful resonance."
  ];
  var SPEAK_ORDER = [...ISSUE_ORDER, "high", "flat", "quiet", "fast", "misread"];
  function chooseSpoken(lines, cursor = 0, previous = "") {
    const list = (lines || []).filter(Boolean);
    if (!list.length) return "";
    const start = (cursor % list.length + list.length) % list.length;
    for (let step = 0; step < list.length; step++) {
      const line = list[(start + step) % list.length];
      if (line !== previous) return line;
    }
    return list[start];
  }
  function praiseLine(cursor = 0, previous = "") {
    return chooseSpoken(PRAISE_LINES, cursor, previous);
  }
  var TECHNIQUE_LINES = {
    drop: [
      'Lift the end of "{word}".',
      "End up on {word}.",
      "Lift the last stressed syllable."
    ],
    low: [
      'Pitch up on "{word}".',
      'Higher on "{word}".',
      "Let the pitch sit up where mine does."
    ],
    high: [
      'Ease down on "{word}".',
      'Not so high on "{word}".',
      'Too high on "{word}".'
    ],
    chesty: [
      'More forward on "{word}".',
      'Brighter on "{word}".',
      "Smile a little and keep the tongue forward."
    ],
    dark: [
      'Smaller on "{word}".',
      'Brighter on "{word}".',
      "Smile a little and place it forward."
    ],
    heavy: [
      'Lighter on "{word}".',
      "Easy on {word}.",
      "Start from a light sigh, then the word."
    ],
    fry: [
      'Keep air through "{word}".',
      'Clear the end of "{word}".',
      "Less push and more air on the last word."
    ],
    strain: [
      'Softer on "{word}".',
      "Easy on {word}.",
      "Less push and more air."
    ],
    breath: [
      'Less air on "{word}".',
      'Clearer on "{word}".'
    ],
    flat: [
      'More melody on "{word}".',
      'Shape "{word}".',
      'Not so flat on "{word}".'
    ],
    quiet: [
      'A little louder on "{word}".',
      'Louder on "{word}".'
    ],
    fast: [
      'Not so fast on "{word}".',
      "Slow on {word}.",
      "Give each word a little more time."
    ],
    misread: [
      'Try "{word}" again.',
      'Say "{word}" once more.'
    ]
  };
  var PASS_NOTES = {
    pitch: "Pitch was right on target.",
    resonance: "Resonance was right on target."
  };
  function techniqueLine(issue, word, cursor = 0, previous = "") {
    const name = String(word || "").replace(/[<>"]/g, "").trim();
    const lines = (TECHNIQUE_LINES[issue] || []).filter((template) => name || !template.includes("{word}")).map((template) => fillWord(template, name));
    if (!lines.length) return "";
    const start = (cursor % lines.length + lines.length) % lines.length;
    for (let step = 0; step < lines.length; step++) {
      const line = lines[(start + step) % lines.length];
      if (!previous || !previous.includes(line)) return line;
    }
    return lines[start];
  }

  // drive-session.js
  var SESSION_LINES = {
    "pitch-low": "Hum the next word, and bring the pitch up to where I say it.",
    "pitch-drop-end": "Lift the end of the word the way I do.",
    "vocal-fry": "Keep breath flowing through the last word, and lift the pitch a little so the end stays as clear as mine.",
    "resonance-dark": "Move the tongue more forward, toward the front of the mouth, so it matches my sound.",
    breathiness: "Use a little less air so the tone stays as clear as mine.",
    "too-noisy": "This one is too noisy to coach."
  };
  var PRACTICE_SESSION_LINES = {
    "pitch-low": "Hum the next word up in the lighter part of your voice, and keep it where I say it.",
    "pitch-drop-end": "Lift the end of the word and keep it light, the way I finish it.",
    "vocal-fry": "Keep a little air moving through the last word, and leave the end light and clear, the way mine is.",
    "resonance-dark": "Lift the tongue toward the ridge behind your top teeth, so the vowel sits as forward as mine.",
    breathiness: "Use a little less air so the tone stays light and clear, the way mine does.",
    "too-noisy": "This one is too noisy to coach."
  };
  function sessionLine(cueId, voice = "aurora") {
    const lines = voice === "af_bella" ? PRACTICE_SESSION_LINES : SESSION_LINES;
    return lines[cueId] || "";
  }
  function median2(values) {
    const finite = values.filter(Number.isFinite);
    if (!finite.length) return NaN;
    const sorted = [...finite].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)];
  }
  function stats(values) {
    if (!values.length) return { med: NaN, std: Infinity, n: 0 };
    const med = median2(values);
    const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
    return { med, std: Math.sqrt(variance), n: values.length };
  }
  function variation(values) {
    const mid = median2(values);
    if (!Number.isFinite(mid) || mid <= 0 || values.length < 3) return 0;
    let sum = 0;
    for (const value of values) sum += Math.abs(value - mid);
    return sum / values.length / mid;
  }
  function zeroCrossingRate(samples) {
    if (!samples || samples.length < 2) return 0;
    let crossings = 0;
    for (let i = 1; i < samples.length; i++) {
      if (samples[i] >= 0 !== samples[i - 1] >= 0) crossings += 1;
    }
    return crossings / samples.length;
  }
  function lowEnding(voiced) {
    const run = [];
    for (let index = voiced.length - 1; index >= 0; index--) {
      if (!(voiced[index].hz < 112)) break;
      run.push(voiced[index]);
    }
    if (run.length < 8) return null;
    const pitch = stats(run.map((frame) => frame.hz));
    const conf = median2(run.map((frame) => frame.confidence));
    const fry = median2(run.map((frame) => frame.fry));
    const rms = median2(run.map((frame) => frame.rms));
    if (!(pitch.med < 112) || !(rms >= 0.02)) return null;
    const irregular = fry >= 0.45 || conf < 0.7 || pitch.std >= 12;
    return { ...pitch, conf, fry, rms, irregular };
  }
  function pitchOf(hzs) {
    if (!hzs.length) return NaN;
    const low = hzs.filter((hz) => hz < 150);
    const high = hzs.filter((hz) => hz >= 160);
    if (high.length >= 4 && low.length >= 4) {
      const highMed = median2(high);
      const lowMed = median2(low);
      const ratio = highMed / lowMed;
      if (ratio > 1.7 && ratio < 2.4 && high.length >= low.length * 0.25) return highMed;
    }
    return median2(hzs);
  }
  function describeTake(samples, sampleRate = 16e3, voice = "aurora") {
    const analysis = analyzePcm(samples, sampleRate, { octave: true });
    const voiced = analysis.frames.filter((frame) => frame.voiced && Number.isFinite(frame.hz));
    const hzs = voiced.map((frame) => frame.hz);
    const head = stats(hzs.slice(0, Math.floor(hzs.length * 0.4)));
    const tailStart = Math.floor(hzs.length * 0.6);
    const tail = stats(hzs.slice(tailStart));
    const tailConf = median2(voiced.slice(tailStart).map((frame) => frame.confidence));
    const vowels = analysis.frames.filter((frame) => frame.vowel);
    const f2 = median2(vowels.map((frame) => frame.f2Local).filter(Number.isFinite));
    const f2Wide = median2(vowels.map((frame) => frame.f2).filter(Number.isFinite));
    const formant = Number.isFinite(f2) ? f2 : f2Wide;
    const f0 = pitchOf(hzs);
    const cv = variation(hzs);
    const conf = median2(voiced.map((frame) => frame.confidence));
    const crossings = zeroCrossingRate(samples);
    let profile = null;
    if (voiced.length >= 8 && Number.isFinite(f0) && Number.isFinite(formant)) {
      if (f0 >= 170 && formant >= 1650) profile = "feminine";
      else if (f0 <= 140 && formant <= 1250) profile = "masculine";
      else profile = "androgynous";
    }
    let cueId = null;
    const ending = lowEnding(voiced);
    const smoothFall = head.n >= 8 && tail.n >= 8 && head.std < 8 && tail.std < 22 && head.med - tail.med >= 50 && head.med >= 165 && tail.med <= 140 && tailConf >= 0.7;
    const steadyHigh = Number.isFinite(f0) && f0 >= 160 && f0 <= 260 && cv < 0.08 && head.std < 18 && tail.std < 18 && Math.abs((head.med || 0) - (tail.med || 0)) < 25;
    const body = voiced.filter((frame) => frame.t <= (voiced[voiced.length - 1]?.t || 0) * 0.8);
    const bodyH1 = median2(body.map((frame) => frame.h1h2));
    const bodyConf = median2(body.map((frame) => frame.confidence));
    const bodyFlat = median2(body.map((frame) => frame.flatness));
    const phraseEnd = analysis.frames.reduce((end, frame) => frame.rms > analysis.noiseFloor ? frame.t : end, 0);
    const maskedTail = voiced.length > 0 && phraseEnd - voiced[voiced.length - 1].t > 0.34;
    const speechStart = voiced[0]?.t ?? 0;
    const speechEnd = voiced[voiced.length - 1]?.t ?? 0;
    const speechFrames = analysis.frames.filter((frame) => frame.t >= speechStart && frame.t <= speechEnd);
    const speechVoicedFraction = speechFrames.length ? speechFrames.filter((frame) => frame.voiced).length / speechFrames.length : 0;
    const breathThrough = steadyHigh && body.length >= 9 && bodyConf < 0.75 && bodyH1 > -16 && bodyFlat < 0.05 && !maskedTail;
    if (voiced.length < 8) cueId = null;
    else if (ending?.irregular) cueId = "vocal-fry";
    else if (smoothFall) cueId = "pitch-drop-end";
    else if (f0 < 112 && formant >= 1600 && cv >= 8e-3 && cv < 0.08 && conf < 0.85 && voiced.length >= 12) cueId = "vocal-fry";
    else if (f0 >= 100 && f0 < 145 && formant >= 1650 && cv < 8e-3 && conf >= 0.9) cueId = "pitch-low";
    else if (formant < 1400 && f0 >= 165 && cv < 0.02) cueId = "resonance-dark";
    else if (breathThrough && speechVoicedFraction >= 0.3 && speechVoicedFraction < 0.75 && conf < 0.75 && formant >= 1650 && voiced.length >= 15 && crossings < 0.16 && analysis.snrDb >= 6) cueId = "breathiness";
    return {
      profile: cueId === "too-noisy" ? null : profile,
      cueId,
      text: cueId ? sessionLine(cueId, voice) : "",
      tooNoisy: cueId === "too-noisy",
      f0,
      f2: formant
    };
  }
  function readTurn(turn, voice = "aurora") {
    if (!turn) return { text: "", cueId: null, profile: null, tooNoisy: false };
    if (turn.tooNoisy || turn.reason === "noise") {
      return { text: sessionLine("too-noisy", voice), cueId: "too-noisy", profile: null, tooNoisy: true };
    }
    if (!turn.samples?.length) return { text: "", cueId: null, profile: null, tooNoisy: false };
    return describeTake(turn.samples, turn.sampleRate || 16e3, voice);
  }

  // drive-conversation.js
  var CONVERSATION_NOISY_LINE = "I couldn't hear that clearly, let's try another.";
  var CONVERSATION_NOISY_CAP = 2;
  var CONVERSATION_PROMPTS = [
    "What did you have for breakfast?",
    "Tell me about your weekend.",
    "What are you looking forward to today?",
    "How did you sleep last night?",
    "What is the weather like where you are?",
    "Tell me about a meal you love.",
    "What did you do yesterday?",
    "Who is someone you like talking to?",
    "What is a song you have heard lately?",
    "Tell me about your morning.",
    "What is something you want to do this week?",
    "How is your day going so far?",
    "What did you wear today?",
    "Tell me about a place you like.",
    "What is a show you have been watching?",
    "How do you take your coffee or tea?",
    "What is on your mind right now?",
    "Tell me about a friend.",
    "What did you cook recently?",
    "Where would you like to go next?",
    "What made you smile today?",
    "Tell me about your evening plans.",
    "What is a book or a story you like?",
    "How was the trip in today?",
    "What is something you are learning?",
    "Tell me about your favorite season.",
    "What did you do for lunch?",
    "Who did you talk to today?",
    "What is a small win from this week?",
    "Tell me about your home.",
    "What are you having for dinner?",
    "How do you like to spend a Sunday?",
    "What is a habit you are keeping?",
    "Tell me about a pet or a plant you like.",
    "What is the last errand you ran?",
    "How are you feeling in your voice today?",
    "What would you tell a friend about your week?",
    "Tell me about a walk you took.",
    "What is something kind you noticed?",
    "What are you grateful for today?"
  ];

  // drive-voice.js
  var CONVERSATION_KEYS = new Set(CONVERSATION_PROMPTS.map((line) => voiceKey(line)));
  var WHOLE_LINE_KEYS = /* @__PURE__ */ new Set([...CONVERSATION_KEYS, voiceKey(CONVERSATION_NOISY_LINE)]);
  var COACH_VOICE = "aurora";
  var PRACTICE_VOICE = "af_bella";
  var DRIVE_VOICE_STORAGE_KEY = "lilt-drive-voice";
  var COACH_VOICE_STORAGE_KEY = "lilt-coach-voice";
  var DRIVE_VOICES = {
    aurora: {
      id: "aurora",
      button: "Aurora",
      detail: "The voice to land on",
      kicker: "DRIVE COACH \xB7 AURORA",
      note: "This is Aurora, the voice to land on. Switch to the practice voice when you want a higher, lighter target.",
      switchTo: "Switch to practice voice"
    },
    af_bella: {
      id: "af_bella",
      button: "Easier practice",
      detail: "Higher and lighter, for now",
      kicker: "DRIVE COACH \xB7 PRACTICE VOICE",
      note: "This is the temporary practice voice. It sits higher and lighter than Aurora, so the gap is easier to hear. Aurora stays the one to land on.",
      switchTo: "Switch to Aurora"
    }
  };
  function normalizeDriveVoice(value) {
    return value === PRACTICE_VOICE ? PRACTICE_VOICE : COACH_VOICE;
  }
  function readDriveVoice(storage) {
    try {
      const own = storage?.getItem?.(DRIVE_VOICE_STORAGE_KEY);
      if (own === PRACTICE_VOICE || own === COACH_VOICE) return own;
      return normalizeDriveVoice(storage?.getItem?.(COACH_VOICE_STORAGE_KEY));
    } catch {
      return COACH_VOICE;
    }
  }
  function writeDriveVoice(storage, value) {
    const next = normalizeDriveVoice(value);
    try {
      storage?.setItem?.(DRIVE_VOICE_STORAGE_KEY, next);
      storage?.setItem?.(COACH_VOICE_STORAGE_KEY, next);
    } catch {
    }
    return next;
  }
  function voiceKey(text) {
    return String(text || "").replace(/\s+/g, " ").trim().toLowerCase();
  }
  function speechHasClip(text, hasClip) {
    const whole = WHOLE_LINE_KEYS.has(voiceKey(text));
    return (key) => {
      if (whole && String(key).startsWith("~")) return false;
      return Boolean(hasClip?.(key));
    };
  }
  var APOSTROPHE = /[\u2018\u2019\u201A\u201B\u2032\u02BC]/g;
  function normalizeApostrophes(text) {
    return String(text || "").replace(APOSTROPHE, "'");
  }
  function fragmentWords(text) {
    return normalizeApostrophes(text).toLowerCase().replace(/[^a-z0-9']+/g, " ").split(" ").map((word) => word.replace(/^'+|'+$/g, "")).filter(Boolean);
  }
  function stitch(text, hasClip) {
    const words = fragmentWords(text);
    const parts = [];
    let i = 0;
    while (i < words.length) {
      let found = 0;
      for (let j = words.length; j > i; j--) {
        if (hasClip(`~${words.slice(i, j).join(" ")}`)) {
          found = j;
          break;
        }
      }
      if (!found) return null;
      parts.push({ clip: `~${words.slice(i, found).join(" ")}` });
      i = found;
    }
    return parts.length ? parts : null;
  }
  function planSpeech(text, hasClip) {
    const chunks = String(text || "").trim().split(/(?<=[.?!:])\s+/).filter(Boolean);
    const plan = [];
    let i = 0;
    while (i < chunks.length) {
      let found = 0;
      for (let j = chunks.length; j > i; j--) {
        if (hasClip(chunks.slice(i, j).join(" "))) {
          found = j;
          break;
        }
      }
      if (found) {
        plan.push({ clip: chunks.slice(i, found).join(" ") });
        i = found;
        continue;
      }
      const stitched = stitch(chunks[i], hasClip);
      if (stitched) {
        plan.push(...stitched);
        i += 1;
        continue;
      }
      const last = plan[plan.length - 1];
      if (last && "text" in last) last.text += ` ${chunks[i]}`;
      else plan.push({ text: chunks[i] });
      i += 1;
    }
    return plan;
  }

  // drive-coach.js
  var CONFIDENCE_GATE = 0.62;
  var MAX_PHRASE_ATTEMPTS = 3;
  var MEMORY_PHRASES = 24;
  var SAVED_PHRASES = 30;
  var SAVED_WORDS = 16;
  var HARD_WORD_CAP = 40;
  var PROFILE_LABELS = ["masculine", "androgynous", "feminine", "unsure"];
  var F2_FROM_F0 = { intercept: 1380, slope: 0.465 };
  var RESIDUAL_FLOOR = 230;
  var RESIDUAL_OVERRIDE = 320;
  var PROFILE_SURE = 0.62;
  function clamp(value, lo, hi) {
    return Math.min(hi, Math.max(lo, value));
  }
  function sigmoid(value) {
    return 1 / (1 + Math.exp(-value));
  }
  function tokenizePrompt(prompt) {
    return String(prompt || "").split(/\s+/).map((word) => word.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "")).filter(Boolean);
  }
  var DRILL_FILLERS = /* @__PURE__ */ new Set(["mmm", "hmm", "hm", "mm", "um", "uh", "uhh", "umm", "er", "ah"]);
  var DRILL_DASH = /[\u2010\u2011\u2012\u2013\u2014\u2015-]+/;
  function wordKey(word) {
    return String(word || "").toLowerCase().replace(/[^a-z]/g, "");
  }
  function drillWords(text) {
    const words = [];
    for (const token of tokenizePrompt(text)) {
      for (const part of String(token).split(DRILL_DASH)) {
        const cleaned = part.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "");
        const key = wordKey(cleaned);
        if (!key || DRILL_FILLERS.has(key)) continue;
        words.push(cleaned);
      }
    }
    return words;
  }
  function estimateSyllables(word) {
    const cleaned = String(word || "").toLowerCase().replace(/[^a-z]/g, "");
    if (!cleaned) return 1;
    const groups = cleaned.match(/[aeiouy]+/g);
    let count = groups ? groups.length : 1;
    if (cleaned.endsWith("e") && count > 1 && !cleaned.endsWith("le")) count -= 1;
    return Math.max(1, count);
  }
  function phraseDifficulty(phrase) {
    const text = String(phrase || "");
    const words = tokenizePrompt(text);
    const syllables = words.reduce((sum, word) => sum + estimateSyllables(word), 0);
    const questions = /\?/.test(text) ? 1 : 0;
    const clauses = (text.match(/[,;:]/g) || []).length;
    const clusters = (text.toLowerCase().match(/[bcdfghjklmnpqrstvwxz]{3,}/g) || []).length;
    const score = words.length * 3 + syllables + questions * 6 + clauses * 4 + clusters * 2;
    const band = score <= 36 ? "easy" : score <= 49 ? "medium" : "hard";
    return { score, band, words: words.length, syllables };
  }
  function orderPracticePhrases(phrases) {
    return (Array.isArray(phrases) ? phrases : []).map((phrase, index) => ({ phrase, index, ...phraseDifficulty(phrase) })).sort((a, b) => a.score - b.score || a.index - b.index).map((item) => item.phrase);
  }
  var EXTRA_PHONETICS = {
    high: "Pitch sitting high",
    flat: "Flat intonation",
    quiet: "Too quiet",
    fast: "Too fast",
    misread: "Word did not match"
  };
  function wordPhonetics(issue) {
    const name = CUE_LIBRARY[issue]?.name || EXTRA_PHONETICS[issue] || "";
    const how = problemPhrase(issue ? [issue] : []);
    if (name && how) return `${name}: ${how}`;
    return name || how || "";
  }
  function shouldLeavePhrase({ ignored = false, passed = false, attempts = 0, mode = "lines" } = {}) {
    if (ignored || mode !== "lines") return false;
    return Boolean(passed) || attempts >= MAX_PHRASE_ATTEMPTS;
  }
  function finiteMedian(values) {
    return median(values.filter(Number.isFinite));
  }
  function roundTenth(value) {
    return Math.round(value * 10) / 10;
  }
  var SOUND_HZ_MIN = 50;
  var SOUND_HZ_MAX = 500;
  var SOUND_DB_MIN = -60;
  var SOUND_DB_MAX = 20;
  var SOUND_F2_MIN = 400;
  var SOUND_F2_MAX = 4e3;
  var SOUND_H1_MIN = -40;
  var SOUND_H1_MAX = 40;
  var SOUND_TILT_MIN = -40;
  var SOUND_TILT_MAX = 20;
  function savedTenth(value, min, max) {
    if (!Number.isFinite(value) || value < min || value > max) return null;
    const tenth = roundTenth(value);
    if (!Number.isFinite(tenth) || tenth < min || tenth > max) return null;
    return tenth;
  }
  function takeSound(words = []) {
    const hzValues = [];
    const dbValues = [];
    const f2Values = [];
    const h1Values = [];
    const tiltValues = [];
    for (const word of Array.isArray(words) ? words : []) {
      if (!word || Number.isFinite(word.voiced) && word.voiced < 2) continue;
      if (Number.isFinite(word.hz)) hzValues.push(word.hz);
      const db2 = Number.isFinite(word.brightness) ? word.brightness : word.resonance;
      if (Number.isFinite(db2)) dbValues.push(db2);
      const f22 = Number.isFinite(word.f2Local) ? word.f2Local : word.f2;
      if (Number.isFinite(f22)) f2Values.push(f22);
      if (Number.isFinite(word.h1h2)) h1Values.push(word.h1h2);
      if (Number.isFinite(word.tilt)) tiltValues.push(word.tilt);
    }
    const hz = savedTenth(finiteMedian(hzValues), SOUND_HZ_MIN, SOUND_HZ_MAX);
    const db = savedTenth(finiteMedian(dbValues), SOUND_DB_MIN, SOUND_DB_MAX);
    if (hz == null || db == null) return null;
    const sound = { hz, db };
    const f2 = savedTenth(finiteMedian(f2Values), SOUND_F2_MIN, SOUND_F2_MAX);
    const h1h2 = savedTenth(finiteMedian(h1Values), SOUND_H1_MIN, SOUND_H1_MAX);
    const tilt = savedTenth(finiteMedian(tiltValues), SOUND_TILT_MIN, SOUND_TILT_MAX);
    if (f2 != null) sound.f2 = f2;
    if (h1h2 != null) sound.h1h2 = h1h2;
    if (tilt != null) sound.tilt = tilt;
    return sound;
  }
  function voicedSpan(frames) {
    let first = frames.findIndex((frame) => frame.voiced || frame.unstable);
    let last = frames.length - 1;
    for (let index = frames.length - 1; index >= 0; index--) {
      if (frames[index].voiced || frames[index].unstable) {
        last = index;
        break;
      }
    }
    if (first < 0) return frames;
    first = Math.max(0, first - 1);
    last = Math.min(frames.length - 1, last + 1);
    return frames.slice(first, last + 1);
  }
  function conversationTimings(frames = [], text = "that") {
    const label = String(text || "that").slice(0, 32);
    const list = Array.isArray(frames) ? frames : [];
    const spans = [];
    let index = 0;
    while (index < list.length && spans.length < 16) {
      while (index < list.length && !(list[index]?.voiced || list[index]?.unstable)) index += 1;
      if (index >= list.length) break;
      const start = index;
      let voiced = 0;
      while (index < list.length && voiced < 18) {
        if (list[index]?.voiced || list[index]?.unstable) voiced += 1;
        else if (voiced >= 6) break;
        index += 1;
      }
      if (voiced >= 2 && index > start) spans.push({ text: label, startIndex: start, endIndex: index });
      if (index === start) index += 1;
    }
    return spans;
  }
  function alignWords(frames, prompt) {
    const tokens = tokenizePrompt(prompt);
    frames = voicedSpan(frames || []);
    if (!tokens.length || !frames.length) return [];
    const rms = frames.map((frame) => Math.max(frame.rms || 0, frame.voiced ? 0.02 : 0));
    const count = tokens.length;
    const length = frames.length;
    const weights = tokens.map((token) => Math.max(1, token.replace(/[^a-z]/gi, "").length));
    const weightSum = weights.reduce((sum, value) => sum + value, 0);
    const prefix = new Float64Array(length + 1);
    for (let i = 0; i < length; i++) prefix[i + 1] = prefix[i] + rms[i];
    const huge = 1e12;
    const cost = Array.from({ length: count + 1 }, () => new Float64Array(length + 1).fill(huge));
    const from = Array.from({ length: count + 1 }, () => new Int16Array(length + 1).fill(-1));
    cost[0][0] = 0;
    for (let word = 0; word < count; word++) {
      const target = Math.max(2, Math.round(length * weights[word] / weightSum));
      for (let start = 0; start <= length; start++) {
        if (cost[word][start] >= huge / 2) continue;
        const last = Math.min(length, start + Math.max(8, target * 3));
        for (let end2 = start + 1; end2 <= last; end2++) {
          const duration = end2 - start;
          const energy = prefix[end2] - prefix[start];
          const boundary = (end2 < length ? rms[end2] : 0) + (start > 0 ? rms[start - 1] : 0);
          const next = cost[word][start] + (target - duration) ** 2 * 0.015 + boundary * 3.2 - energy * 0.12;
          if (next < cost[word + 1][end2]) {
            cost[word + 1][end2] = next;
            from[word + 1][end2] = start;
          }
        }
      }
    }
    let end = length;
    let best = cost[count][length];
    for (let index = Math.floor(length * 0.45); index <= length; index++) {
      if (cost[count][index] < best) {
        best = cost[count][index];
        end = index;
      }
    }
    if (best >= huge / 2) return [];
    const words = [];
    for (let word = count; word >= 1; word--) {
      const start = from[word][end];
      if (start < 0) return [];
      words.push({ text: tokens[word - 1], startIndex: start, endIndex: end });
      end = start;
    }
    words.reverse();
    return splitDroppedTails(frames, words).map((word) => ({
      ...word,
      start: frames[word.startIndex]?.t ?? 0,
      end: frames[Math.max(word.startIndex, word.endIndex - 1)]?.t ?? 0
    }));
  }
  function splitDroppedTails(frames, words) {
    const split = [];
    for (const word of words) {
      const span = word.endIndex - word.startIndex;
      const tailName = /latte/i.test(word.text) ? "-tte" : "";
      if (!tailName || span < 6) {
        split.push(word);
        continue;
      }
      const mid = word.startIndex + Math.floor(span * 0.58);
      const headHz = finiteMedian(frames.slice(word.startIndex, mid).filter((frame) => frame.voiced).map((frame) => frame.hz));
      const tailHz = finiteMedian(frames.slice(mid, word.endIndex).filter((frame) => frame.voiced).map((frame) => frame.hz));
      if (Number.isFinite(headHz) && Number.isFinite(tailHz) && headHz - tailHz >= 6) {
        split.push({ text: "la", startIndex: word.startIndex, endIndex: mid });
        split.push({ text: tailName, startIndex: mid, endIndex: word.endIndex });
      } else split.push(word);
    }
    return split;
  }
  function wordStats(frames, word) {
    const slice = frames.slice(word.startIndex, word.endIndex);
    const voiced = slice.filter((frame) => frame.voiced);
    const pick = (key) => finiteMedian(voiced.map((frame) => frame[key]));
    const fryFrames = voiced.filter((frame) => frame.fry >= 0.45).length;
    const fryPeak = voiced.reduce((peak, frame) => Math.max(peak, frame.fry || 0), 0);
    return {
      ...word,
      frames: slice.length,
      voiced: voiced.length,
      hz: pick("hz"),
      f1: pick("f1"),
      f2: pick("f2"),
      f2Local: pick("f2Local"),
      f3: pick("f3"),
      vtl: pick("vtl"),
      tilt: pick("tilt"),
      brightness: pick("brightness"),
      resonance: pick("resonance"),
      centroid: pick("centroid"),
      h1h2: pick("h1h2"),
      rms: pick("rms"),
      confidence: pick("confidence"),
      fry: voiced.length ? fryFrames / voiced.length : 0,
      fryPeak,
      unstable: slice.length ? slice.filter((frame) => frame.unstable).length / slice.length : 0,
      startHz: finiteMedian(voiced.slice(0, Math.max(1, Math.ceil(voiced.length * 0.35))).map((frame) => frame.hz)),
      endHz: finiteMedian(voiced.slice(Math.floor(voiced.length * 0.7)).map((frame) => frame.hz)),
      breath: voiced.length ? voiced.filter((frame) => frame.h1h2 > 8 || frame.breathy).length / voiced.length : 0
    };
  }
  function addFlag(flags, issue, confidence, evidence) {
    const score = clamp(confidence, 0, 1);
    if (score < 0.34) return;
    flags.push({ issue, confidence: Math.round(score * 100) / 100, evidence, speak: score >= CONFIDENCE_GATE });
  }
  function measureWords(analysis, prompt, goal2 = {}, timings = null) {
    const frames = analysis?.frames || [];
    const aligned = Array.isArray(timings) && timings.length ? timings.map((word) => ({ text: word.text, startIndex: word.startIndex, endIndex: word.endIndex })) : alignWords(frames, prompt);
    const measured = aligned.map((word) => wordStats(frames, word));
    const wordPitches = measured.map((word) => word.hz).filter(Number.isFinite).sort((a, b) => a - b);
    const highPitch = wordPitches.length ? wordPitches[Math.min(wordPitches.length - 1, Math.ceil((wordPitches.length - 1) * 0.72))] : NaN;
    const bodyPitch = finiteMedian(measured.slice(0, Math.max(1, measured.length - 1)).map((word) => word.hz));
    const phraseTilt = finiteMedian(measured.map((word) => word.tilt));
    const phraseH1 = finiteMedian(measured.map((word) => word.h1h2));
    const phraseResonance = finiteMedian(measured.map((word) => word.resonance));
    const phraseF2 = finiteMedian(measured.map((word) => word.f2));
    const phraseVtl = finiteMedian(measured.map((word) => word.vtl));
    const phraseCentroid = finiteMedian(measured.map((word) => word.centroid));
    const brightnessFloor = Array.isArray(goal2.brightness) ? goal2.brightness[0] : -10;
    return notePhraseFlags(measured.map((word, index) => {
      const flags = [];
      const enough = word.voiced >= 1;
      const smoothFall = Number.isFinite(word.startHz) && Number.isFinite(word.endHz) && word.startHz - word.endHz >= 36 && word.startHz >= 160 && word.endHz <= 150;
      const previousVoiced = [...measured.slice(0, index)].reverse().find((item) => Number.isFinite(item.hz));
      if (enough && smoothFall) {
        addFlag(flags, "drop", 0.8, `pitch fell from ${Math.round(word.startHz)} Hz to ${Math.round(word.endHz)} Hz at the end of the word`);
      }
      if (enough && Number.isFinite(word.hz) && Number.isFinite(highPitch)) {
        const fell = previousVoiced && previousVoiced.hz - word.hz >= 36;
        const ending = index === measured.length - 1 && Number.isFinite(bodyPitch) && bodyPitch - word.hz >= 16;
        const belowHigh = highPitch - word.hz;
        if ((fell || ending) && belowHigh >= 18 && index > 0) {
          addFlag(flags, "drop", (belowHigh - 8) / 26, `pitch ${Math.round(word.hz)} Hz, phrase high ${Math.round(highPitch)} Hz`);
        }
      }
      if (enough && Number.isFinite(word.f2) && word.f2 < 1500 && (!Number.isFinite(phraseF2) || word.f2 < phraseF2 - 180)) {
        addFlag(flags, "chesty", (1580 - word.f2) / 420, `F2 ${Math.round(word.f2)} Hz`);
      } else if (enough && Number.isFinite(word.resonance) && word.resonance < -14 && Number.isFinite(phraseResonance) && word.resonance < phraseResonance - 3.5) {
        addFlag(flags, "chesty", (phraseResonance - word.resonance) / 8, `resonance ${word.resonance.toFixed(1)} dB`);
      }
      if (enough && Number.isFinite(word.vtl) && Number.isFinite(phraseVtl) && word.vtl > phraseVtl + 1.4) {
        addFlag(flags, "dark", (word.vtl - phraseVtl) / 2.2, `vocal tract about ${word.vtl.toFixed(1)} cm`);
      } else if (enough && Number.isFinite(word.centroid) && Number.isFinite(phraseCentroid) && word.centroid < phraseCentroid - 180 && Number.isFinite(word.f2) && Number.isFinite(phraseF2) && word.f2 < phraseF2 - 180) {
        addFlag(flags, "dark", (phraseCentroid - word.centroid) / 280, `centroid ${Math.round(word.centroid)} Hz`);
      }
      const weight = word.h1h2;
      const hasWeight = Number.isFinite(weight);
      const lightWeight = hasWeight && weight > 1;
      const heavyWeight = hasWeight && weight < -2;
      const darkerTilt = Number.isFinite(word.tilt) && Number.isFinite(phraseTilt) && word.tilt < phraseTilt - 0.6;
      const steepTilt = Number.isFinite(word.tilt) && word.tilt < -8.5 && Number.isFinite(phraseTilt) && word.tilt < phraseTilt - 1.4;
      const weightEvidence = hasWeight && Number.isFinite(word.tilt) ? `H1-H2 ${weight.toFixed(1)} dB, tilt ${word.tilt.toFixed(1)} dB/octave` : hasWeight ? `H1-H2 ${weight.toFixed(1)} dB` : `tilt ${Number.isFinite(word.tilt) ? word.tilt.toFixed(1) : "?"} dB/octave`;
      if (enough && heavyWeight && (darkerTilt || Number.isFinite(word.tilt) && word.tilt < -6)) {
        addFlag(flags, "heavy", 0.78, weightEvidence);
        if (flags.some((flag) => flag.issue === "drop") && !flags.some((flag) => flag.issue === "chesty")) {
          addFlag(flags, "chesty", 0.7, "darker weight on the dropped word");
        }
      } else if (enough && !lightWeight && flags.some((flag) => flag.issue === "drop") && darkerTilt) {
        addFlag(flags, "heavy", 0.74, `${weightEvidence}, heavier than the phrase`);
        if (!flags.some((flag) => flag.issue === "chesty")) addFlag(flags, "chesty", 0.7, "darker weight on the dropped word");
      } else if (enough && steepTilt && (!hasWeight || weight < 0)) {
        addFlag(flags, "heavy", 0.7, weightEvidence);
      }
      const finalWord = index === measured.length - 1 || word.text === "-tte";
      if (!smoothFall && word.voiced >= 2 && Number.isFinite(word.hz) && word.hz < 160 && word.fryPeak >= 0.7 && (finalWord || word.fry >= 0.4)) {
        addFlag(flags, "fry", Math.max(0.7, word.fry), `fry on ${Math.round(word.fry * 100)}% of voiced frames`);
      }
      const formant = Number.isFinite(word.f2Local) ? word.f2Local : word.f2;
      if (enough && !smoothFall && word.voiced >= 4 && Number.isFinite(word.hz) && word.hz < 145 && Number.isFinite(formant) && formant >= 1600 && !flags.some((flag) => flag.issue === "fry" || flag.issue === "drop")) {
        addFlag(flags, "low", 0.74, `pitch ${Math.round(word.hz)} Hz with F2 ${Math.round(formant)} Hz`);
      }
      if (enough && word.breath >= 0.5 && !flags.some((flag) => flag.speak || flag.confidence >= CONFIDENCE_GATE)) {
        addFlag(flags, "breath", 0.7, "breathy frames through the word");
      }
      if (word.frames >= 4 && word.voiced >= 1 && word.unstable >= (index === 0 ? 0.3 : 0.5)) {
        addFlag(flags, "strain", Math.max(word.unstable, index === 0 ? 0.66 : word.unstable), `unstable onset on ${Math.round(word.unstable * 100)}% of frames`);
      } else if (enough && Number.isFinite(word.h1h2) && word.h1h2 < -4 && Number.isFinite(phraseH1) && word.h1h2 < phraseH1 - 4) {
        addFlag(flags, "strain", 0.7, `H1-H2 ${word.h1h2.toFixed(1)} dB`);
      }
      if (Number.isFinite(word.brightness) && word.brightness < brightnessFloor - 8 && flags.some((flag) => flag.issue === "chesty" || flag.issue === "heavy")) {
        const heavy = flags.find((flag) => flag.issue === "heavy");
        if (heavy) heavy.confidence = Math.max(heavy.confidence, 0.7);
      }
      const pitchTop = Array.isArray(goal2.pitch) && Number.isFinite(goal2.pitch[1]) ? goal2.pitch[1] : 210;
      if (enough && word.voiced >= 4 && Number.isFinite(word.hz) && word.hz > pitchTop + 30) {
        addFlag(flags, "high", 0.7, `pitch ${Math.round(word.hz)} Hz`);
      }
      return { ...word, flags };
    }));
  }
  function notePhraseFlags(words) {
    const pitched = words.filter((word) => Number.isFinite(word.hz) && word.voiced >= 4);
    if (pitched.length >= 3) {
      const mid = finiteMedian(pitched.map((word) => word.hz));
      const spread = finiteMedian(pitched.map((word) => Math.abs(word.hz - mid)));
      if (Number.isFinite(spread) && spread < 6) {
        const target = pitched[Math.floor(pitched.length / 2)];
        addFlag(target.flags, "flat", 0.7, `pitch stayed near ${Math.round(mid)} Hz`);
      }
    }
    const levels = words.map((word) => word.rms).filter((value) => Number.isFinite(value) && value > 0);
    const level = finiteMedian(levels);
    if (Number.isFinite(level) && level < 0.02 && words.some((word) => word.voiced >= 4)) {
      const target = words.find((word) => word.voiced >= 4) || words[0];
      addFlag(target.flags, "quiet", 0.7, `level ${level.toFixed(3)}`);
    }
    const syllables = words.reduce((sum, word) => sum + estimateSyllables(word.text), 0);
    const voiced = words.reduce((sum, word) => sum + (word.voiced || 0), 0);
    const perSyllable = syllables ? voiced * FRAME_HOP_SEC / syllables : Infinity;
    if (words.length && perSyllable < 0.11) {
      const fastest = [...words].sort((a, b) => (a.voiced || 0) - (b.voiced || 0))[0];
      addFlag(fastest.flags, "fast", 0.7, `${Math.round(perSyllable * 1e3)} ms per syllable`);
    }
    return words;
  }
  function applyEar(words, ear, { tooNoisy = false } = {}) {
    if (tooNoisy || !ear || !words.length) return words;
    const strained = Number(ear.strained);
    const chesty = Number(ear.chesty);
    const heavy = Number(ear.heavy);
    const fry = Number(ear.fry);
    const decorated = words.map((word) => ({ ...word, flags: word.flags.map((flag) => ({ ...flag })) }));
    const boost = (issue, probability, pick) => {
      if (!(probability >= CONFIDENCE_GATE)) return;
      const word = pick(decorated);
      if (!word) return;
      const existing = word.flags.find((flag) => flag.issue === issue);
      if (existing) {
        existing.confidence = Math.max(existing.confidence, Math.round(probability * 100) / 100);
        existing.speak = existing.confidence >= CONFIDENCE_GATE;
        existing.evidence = `${existing.evidence}; ear ${probability.toFixed(2)}`;
        return;
      }
      const acoustic = word.flags.some((flag) => flag.confidence >= 0.34) || word.unstable >= 0.25 || word.fry >= 0.25;
      if (!acoustic) return;
      word.flags.push({ issue, confidence: Math.round(probability * 100) / 100, evidence: `ear ${probability.toFixed(2)}`, speak: true });
    };
    boost("strain", strained, (list) => [...list].sort((a, b) => b.unstable - a.unstable)[0]);
    boost("chesty", chesty, (list) => [...list].filter((word) => word.flags.some((flag) => flag.issue === "drop" || flag.issue === "chesty")).sort((a, b) => (a.f2 || 9999) - (b.f2 || 9999))[0]);
    boost("heavy", heavy, (list) => [...list].filter((word) => word.flags.some((flag) => flag.issue === "drop" || flag.issue === "heavy")).sort((a, b) => (a.tilt || 0) - (b.tilt || 0))[0]);
    boost("fry", fry, (list) => [...list].sort((a, b) => b.fry - a.fry)[0]);
    return decorated;
  }
  function spokenIssues(word) {
    return SPEAK_ORDER.filter((issue) => word.flags.some((flag) => flag.issue === issue && flag.speak));
  }
  function misreadWord(prompt, transcript) {
    const expected = drillWords(prompt);
    const said = drillWords(transcript);
    if (!expected.length || !said.length) return "";
    const saidSet = new Set(said.map(wordKey));
    const expectedSet = new Set(expected.map(wordKey));
    if (!expected.some((word) => saidSet.has(wordKey(word)))) return "";
    const prefix = said.every((word, index) => wordKey(expected[index] || "") === wordKey(word));
    if (prefix) return "";
    const missing = expected.filter((word) => !saidSet.has(wordKey(word)));
    const extra = said.filter((word) => !expectedSet.has(wordKey(word)));
    if (!missing.length || !extra.length) return "";
    return missing[0];
  }
  var VOICE_TARGET = {
    [COACH_VOICE]: { name: "Aurora", hz: 172, brightness: -13.6, rangeSt: 8.3, h1h2: -5.9 },
    [PRACTICE_VOICE]: { name: "the practice voice", hz: 212, brightness: null, rangeSt: 8, h1h2: 8 }
  };
  function voiceTarget(voice) {
    return VOICE_TARGET[voice] || VOICE_TARGET[COACH_VOICE];
  }
  function spokenName(word) {
    return String(word || "").replace(/[<>"]/g, "").trim();
  }
  function coachingContext(words, voice) {
    const target = voiceTarget(voice);
    const pitched = words.map((word) => word.hz).filter((hz) => Number.isFinite(hz) && hz > 0);
    const rangeSt = pitched.length >= 2 ? 12 * Math.log2(Math.max(...pitched) / Math.min(...pitched)) : NaN;
    const body = words.slice(0, Math.max(1, words.length - 1)).map((word) => word.hz).filter(Number.isFinite);
    const syllables = words.reduce((sum, word) => sum + estimateSyllables(word.text), 0);
    const voiced = words.reduce((sum, word) => sum + (word.voiced || 0), 0);
    const paceMs = syllables && voiced ? voiced * FRAME_HOP_SEC * 1e3 / syllables : NaN;
    return { target, rangeSt, bodyHz: finiteMedian(body), paceMs };
  }
  function deviationScore(word, issue, ctx) {
    const target = ctx.target;
    switch (issue) {
      case "drop": {
        const fall = Number.isFinite(word.startHz) && Number.isFinite(word.endHz) ? word.startHz - word.endHz : 0;
        const fromBody = Number.isFinite(ctx.bodyHz) && Number.isFinite(word.hz) ? ctx.bodyHz - word.hz : 0;
        const gap = Math.max(fall, fromBody);
        return gap > 0 ? gap / 36 : 0.7;
      }
      case "low":
        return Number.isFinite(word.hz) ? Math.max(0, target.hz - word.hz) / 20 : 0.7;
      case "high":
        return Number.isFinite(word.hz) ? Math.max(0, word.hz - target.hz) / 25 : 0.7;
      case "chesty":
      case "dark": {
        const bright = Number.isFinite(word.brightness) ? word.brightness : word.resonance;
        if (Number.isFinite(bright) && target.brightness != null) return Math.max(0, target.brightness - bright) / 6;
        if (Number.isFinite(word.f2)) return Math.max(0, 1700 - word.f2) / 400;
        return 0.7;
      }
      case "heavy":
        return Number.isFinite(word.tilt) ? Math.max(0, -6 - word.tilt) / 4 : 0.7;
      case "fry":
        return Math.max(word.fry || 0, word.fryPeak || 0) || 0.7;
      case "strain":
        if (Number.isFinite(word.h1h2) && word.h1h2 < -4) return Math.max(0, -4 - word.h1h2) / 6;
        return Math.max(word.unstable || 0, 0.7);
      case "breath":
        return word.breath > 0 ? word.breath : 0.7;
      case "flat":
        return Number.isFinite(ctx.rangeSt) ? Math.max(0, target.rangeSt - ctx.rangeSt) / target.rangeSt : 0.7;
      case "quiet":
        return Number.isFinite(word.rms) && word.rms > 0 ? Math.min(2, 0.02 / word.rms) : 0.7;
      case "fast":
        return Number.isFinite(ctx.paceMs) && ctx.paceMs > 0 ? Math.min(2, 110 / ctx.paceMs) : 0.75;
      case "misread":
        return 1.35;
      default:
        return 0.7;
    }
  }
  function mainIssue(words, voice) {
    const ctx = coachingContext(words, voice);
    const candidates = [];
    for (let index = 0; index < words.length; index++) {
      const word = words[index];
      if (word.heard === false) continue;
      for (const issue of spokenIssues(word)) {
        candidates.push({ issue, word, index, score: deviationScore(word, issue, ctx) });
      }
    }
    candidates.sort((a, b) => {
      if (Math.abs(b.score - a.score) > 0.02) return b.score - a.score;
      const order = SPEAK_ORDER.indexOf(a.issue) - SPEAK_ORDER.indexOf(b.issue);
      if (order) return order;
      return a.index - b.index;
    });
    return { best: candidates[0] || null, ctx };
  }
  function rangeClaim(rangeSt, targetSt) {
    if (!Number.isFinite(rangeSt) || !(targetSt > 0)) return "well under";
    const ratio = rangeSt / targetSt;
    if (ratio < 0.2) return "well under";
    if (ratio < 0.45) return "about a third of";
    if (ratio < 0.7) return "about half of";
    return "short of";
  }
  function resonanceRead(word, target) {
    const bright = Number.isFinite(word.brightness) ? word.brightness : word.resonance;
    const name = spokenName(word.text);
    if (Number.isFinite(bright) && target.brightness != null) {
      return {
        sentence: `Resonance on ${name} was about ${Math.round(bright)} decibels, darker than Aurora near ${Math.round(target.brightness)}.`,
        delta: `${bright.toFixed(1)} dB vs ${target.brightness} dB`
      };
    }
    if (Number.isFinite(word.f2)) {
      return {
        sentence: `Resonance was darker than the target on ${name}.`,
        delta: `F2 ${Math.round(word.f2)} Hz`
      };
    }
    return { sentence: `Resonance was darker than the target on ${name}.`, delta: "" };
  }
  function observation(issue, word, ctx) {
    const name = spokenName(word.text) || "that word";
    const target = ctx.target;
    switch (issue) {
      case "drop":
        if (Number.isFinite(word.startHz) && Number.isFinite(word.endHz) && word.startHz - word.endHz >= 8) {
          return {
            sentence: `Your voice fell at the end of ${name}, from ${Math.round(word.startHz)} to ${Math.round(word.endHz)} hertz.`,
            delta: `${Math.round(word.startHz)} to ${Math.round(word.endHz)} Hz`
          };
        }
        return { sentence: `Your voice fell at the end of ${name}.`, delta: "" };
      case "low":
        if (Number.isFinite(word.hz)) {
          return {
            sentence: `Your pitch averaged about ${Math.round(word.hz)} hertz, ${target.name} sits near ${target.hz}.`,
            delta: `${Math.round(word.hz)} Hz vs ${target.hz} Hz`
          };
        }
        return { sentence: `Pitch sat low on ${name}.`, delta: "" };
      case "high":
        if (Number.isFinite(word.hz)) {
          return {
            sentence: `Your pitch averaged about ${Math.round(word.hz)} hertz, above ${target.name} near ${target.hz}.`,
            delta: `${Math.round(word.hz)} Hz vs ${target.hz} Hz`
          };
        }
        return { sentence: `Pitch sat high on ${name}.`, delta: "" };
      case "chesty":
      case "dark":
        return resonanceRead(word, target);
      case "heavy":
        return {
          sentence: Number.isFinite(word.tilt) ? `The tone went heavy on ${name}.` : `${name} went heavy.`,
          delta: Number.isFinite(word.tilt) ? `tilt ${word.tilt.toFixed(1)} dB/octave` : ""
        };
      case "fry":
        if (word.fry > 0) {
          return {
            sentence: `Fry on ${name}, about ${Math.round(word.fry * 100)} percent of the word.`,
            delta: `${Math.round(word.fry * 100)}% fry`
          };
        }
        return { sentence: `Fry on ${name}.`, delta: "" };
      case "strain":
        return {
          sentence: `The tone was pressed on ${name}.`,
          delta: Number.isFinite(word.h1h2) ? `H1-H2 ${word.h1h2.toFixed(1)} dB vs ${target.h1h2} dB` : ""
        };
      case "breath":
        return {
          sentence: `Too much air on ${name}.`,
          delta: word.breath > 0 ? `${Math.round(word.breath * 100)}% breathy` : ""
        };
      case "flat": {
        const whose = target.name === "Aurora" ? "Aurora's range" : "the practice voice range";
        const claim = rangeClaim(ctx.rangeSt, target.rangeSt);
        return {
          sentence: `Your melody was flat, ${claim} ${whose}.`,
          delta: Number.isFinite(ctx.rangeSt) ? `${ctx.rangeSt.toFixed(1)} st vs ${target.rangeSt} st` : ""
        };
      }
      case "quiet":
        return {
          sentence: `${name} was quiet.`,
          delta: Number.isFinite(word.rms) ? `level ${word.rms.toFixed(3)}` : ""
        };
      case "fast":
        if (Number.isFinite(ctx.paceMs)) {
          return {
            sentence: `Pace was fast, about ${Math.round(ctx.paceMs)} milliseconds a syllable.`,
            delta: `${Math.round(ctx.paceMs)} ms per syllable`
          };
        }
        return { sentence: `${name} went fast.`, delta: "" };
      case "misread":
        return { sentence: `I heard a different word than ${name}.`, delta: "different word" };
      default:
        return { sentence: "", delta: "" };
    }
  }
  function joinSpoken(observationText, technique) {
    const parts = [observationText, technique].map((part) => String(part || "").trim()).filter(Boolean);
    return parts.map((part) => /[.!?]$/.test(part) ? part : `${part}.`).join(" ").replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  }
  function composeFeedback({ words = [], tooNoisy = false, previous = null, cursor = 0, cleared = [], voice = COACH_VOICE, lastLine = "" } = {}) {
    if (tooNoisy) {
      return { text: cueLine("noisy", cursor, voice), issue: "noisy", word: "", cursor: cursor + 1, spoken: false, detail: "", delta: "" };
    }
    const { best, ctx } = mainIssue(words, voice);
    if (!best) {
      const improved = cleared.find((item) => item.word && item.heard !== false);
      if (improved) {
        const text2 = fillWord(IMPROVED(cursor), improved.word);
        return { text: text2, issue: "held", word: improved.word, cursor: cursor + 1, spoken: Boolean(text2), detail: "", delta: "" };
      }
      return { text: "", issue: "held", word: "", cursor: cursor + 1, spoken: false, detail: "", delta: "" };
    }
    const seen = observation(best.issue, best.word, ctx);
    const technique = techniqueLine(best.issue, best.word.text, cursor, lastLine);
    const text = joinSpoken(seen.sentence, technique);
    const sameIssue = words.filter((word) => word.heard !== false && spokenIssues(word).includes(best.issue));
    return {
      text,
      detail: seen.sentence,
      delta: seen.delta,
      issue: best.issue,
      word: best.word.text,
      words: sameIssue.map((word) => word.text),
      cursor: cursor + 1,
      spoken: Boolean(text)
    };
  }
  function passNote({ words = [], goal: goal2 = {}, voice = COACH_VOICE } = {}) {
    const target = voiceTarget(voice);
    const pitched = words.filter((word) => Number.isFinite(word.hz) && (word.voiced == null || word.voiced >= 4));
    if (pitched.length) {
      const mid2 = finiteMedian(pitched.map((word) => word.hz));
      if (Number.isFinite(mid2) && Math.abs(mid2 - target.hz) <= 6) return PASS_NOTES.pitch;
    }
    if (target.brightness == null) return "";
    const bright = words.map((word) => word.brightness).filter(Number.isFinite);
    if (!bright.length) return "";
    const mid = finiteMedian(bright);
    const band = Array.isArray(goal2.brightness) ? goal2.brightness : [-16, -10];
    if (Number.isFinite(mid) && mid >= band[0] && mid <= band[1] && Math.abs(mid - target.brightness) <= 1.5) return PASS_NOTES.resonance;
    return "";
  }
  function IMPROVED(cursor) {
    return IMPROVED_LINES[Math.abs(cursor) % IMPROVED_LINES.length];
  }
  function parseEar(answers) {
    const read = (key) => {
      const value = answers?.[key];
      if (typeof value === "number") return value;
      const noul = value?.noul ?? value?.probability;
      return Number.isFinite(noul) ? noul : null;
    };
    return {
      feminine: read("feminine"),
      masculine: read("masculine"),
      chesty: read("chesty"),
      heavy: read("heavy"),
      strained: read("strained"),
      fry: read("fry"),
      drop: read("drop")
    };
  }
  function formantSpread(values) {
    const finite = values.filter(Number.isFinite);
    if (finite.length < 4) return null;
    const mid = finiteMedian(finite);
    return finiteMedian(finite.map((value) => Math.abs(value - mid)));
  }
  function profilePhrase(analysis, ear = null) {
    const voiced = (analysis?.frames || []).filter((frame) => frame.voiced && Number.isFinite(frame.hz));
    const vowels = (analysis?.frames || []).filter((frame) => frame.voiced && frame.vowel !== false && Number.isFinite(frame.f2));
    const hz = finiteMedian(voiced.map((frame) => frame.hz));
    const f2 = finiteMedian(vowels.map((frame) => frame.f2));
    const f3 = finiteMedian(vowels.map((frame) => frame.f3));
    const vtl = finiteMedian(vowels.map((frame) => frame.vtl));
    const tilt = finiteMedian(voiced.map((frame) => frame.tilt));
    const resonance = finiteMedian(voiced.map((frame) => frame.resonance));
    const centroid = finiteMedian(voiced.map((frame) => frame.centroid));
    const f3Spread = formantSpread(vowels.map((frame) => frame.f3));
    const pitchOnly = sigmoid(Number.isFinite(hz) ? (hz - 165) / 22 : 0);
    const pitchLabel = pitchOnly >= 0.62 ? "feminine" : pitchOnly <= 0.38 ? "masculine" : "androgynous";
    const reliable = voiced.length >= 6 && vowels.length >= 6 && Number.isFinite(hz) && Number.isFinite(f2) && !(f3Spread > 900);
    const features = {
      hz: round(hz),
      f2: round(f2),
      f3: round(f3),
      vtl: round(vtl),
      tilt: round(tilt),
      resonance: round(resonance),
      centroid: round(centroid),
      vowels: vowels.length
    };
    if (!reliable) {
      return {
        label: "unsure",
        probability: null,
        pitchOnly: pitchLabel,
        pitchProbability: Math.round(pitchOnly * 1e3) / 1e3,
        usedEar: false,
        features
      };
    }
    const residual = f2 - (F2_FROM_F0.intercept + F2_FROM_F0.slope * hz);
    const absResidual = Math.abs(residual);
    const residualTerm = absResidual >= RESIDUAL_FLOOR ? clamp(residual / 160, -1.6, 1.6) : 0;
    let probability = sigmoid((hz - 165) / 22 + 1.3 * residualTerm);
    const feminine = Number(ear?.feminine);
    const masculine = Number(ear?.masculine);
    let usedEar = false;
    if (feminine >= CONFIDENCE_GATE || masculine >= CONFIDENCE_GATE) {
      const earProbability = feminine >= CONFIDENCE_GATE ? feminine : 1 - masculine;
      probability = 0.65 * probability + 0.35 * clamp(earProbability, 0, 1);
      usedEar = true;
    }
    let label = probability >= PROFILE_SURE ? "feminine" : probability <= 1 - PROFILE_SURE ? "masculine" : "unsure";
    const pitchConfident = pitchLabel === "feminine" || pitchLabel === "masculine";
    if (!usedEar && pitchConfident && label !== pitchLabel && label !== "unsure" && absResidual < RESIDUAL_OVERRIDE) {
      label = "unsure";
    }
    return {
      label,
      probability: Math.round(probability * 1e3) / 1e3,
      pitchOnly: pitchLabel,
      pitchProbability: Math.round(pitchOnly * 1e3) / 1e3,
      usedEar,
      features: { ...features, residual: round(residual) }
    };
  }
  function round(value) {
    return Number.isFinite(value) ? Math.round(value * 10) / 10 : null;
  }
  var FRAME_HOP_SEC = 0.02;
  function frameHopSec(frames) {
    const times = frames.map((frame) => frame.t).filter(Number.isFinite);
    if (times.length < 2) return FRAME_HOP_SEC;
    const gaps = [];
    for (let index = 1; index < times.length; index++) {
      const gap = times[index] - times[index - 1];
      if (gap > 5e-3 && gap < 0.08) gaps.push(gap);
    }
    if (!gaps.length) return FRAME_HOP_SEC;
    gaps.sort((a, b) => a - b);
    return gaps[Math.floor(gaps.length / 2)];
  }
  function heardPrompt(prompt, { transcript = "", frames = [] } = {}) {
    const tokens = tokenizePrompt(prompt);
    if (!tokens.length) return "";
    const said = tokenizePrompt(transcript);
    const voiced = frames.filter((frame) => frame.voiced || frame.unstable).length;
    const voicedMs = voiced * frameHopSec(frames) * 1e3;
    const limit = voiced ? Math.max(1, Math.floor(voicedMs / 150)) : tokens.length;
    let kept = tokens;
    if (said.length) {
      const lowered = said.map((word) => word.toLowerCase());
      const matched = [];
      let cursor = 0;
      for (const token of tokens) {
        const key = token.toLowerCase();
        let at = -1;
        for (let index = cursor; index < lowered.length; index++) {
          if (lowered[index] === key) {
            at = index;
            break;
          }
        }
        if (at < 0) continue;
        matched.push(token);
        cursor = at + 1;
      }
      if (!matched.length) return "";
      kept = matched.length < tokens.length ? matched : tokens;
    }
    if (voiced && limit < kept.length) kept = kept.slice(0, limit);
    return kept.join(" ");
  }
  function expectedVoicedMs(prompt) {
    const count = tokenizePrompt(prompt).length;
    if (!count) return 0;
    return Math.min(9e3, count * 170 + 120);
  }
  function classifyUtterance({ analysis, prompt, goal: goal2, ear, previousWords = [], cursor = 0, timings = null, transcript = "", voice = COACH_VOICE, lastLine = "" } = {}) {
    const tooNoisy = analysis && Object.prototype.hasOwnProperty.call(analysis, "tooNoisy") ? !!analysis.tooNoisy : !!(Number.isFinite(analysis?.snrDb) && analysis.snrDb < 11 || analysis?.voicedFraction < 0.12);
    const frames = analysis?.frames || [];
    const explicitTimings = Array.isArray(timings) && timings.length;
    const usable = explicitTimings ? prompt : heardPrompt(prompt, { transcript, frames });
    let words = measureWords(analysis, usable, goal2, explicitTimings ? timings : null);
    if (!explicitTimings) {
      words = words.filter((word) => word.voiced >= 2 && Number.isFinite(word.end) && Number.isFinite(word.start) && word.end - word.start >= 0.09);
    }
    words = applyEar(words, ear, { tooNoisy });
    const missed = tooNoisy ? "" : misreadWord(prompt, transcript);
    if (missed) {
      const existing = words.find((word) => String(word.text || "").toLowerCase() === missed.toLowerCase());
      const flag = { issue: "misread", confidence: 0.8, evidence: "heard a different word", speak: true };
      if (existing) {
        if (!existing.flags.some((item) => item.issue === "misread")) existing.flags.push(flag);
      } else {
        words = words.concat([{ text: missed, flags: [flag], heard: true }]);
      }
    }
    if (tooNoisy) words = words.map((word) => ({ ...word, flags: word.flags.map((flag) => ({ ...flag, speak: false })) }));
    const cleared = [];
    if (previousWords.length) {
      for (const word of words) {
        const prior = previousWords.find((item) => item.text === word.text);
        if (!prior) continue;
        const priorIssues = new Set((prior.flags || []).filter((flag) => flag.speak).map((flag) => flag.issue));
        const now = new Set(spokenIssues(word));
        for (const issue of priorIssues) if (!now.has(issue)) cleared.push({ word: word.text, issue });
      }
    }
    const feedback = composeFeedback({ words, tooNoisy, previous: previousWords, cursor, cleared, voice, lastLine, goal: goal2 });
    const profile = profilePhrase(analysis, tooNoisy ? null : ear);
    const confident = words.flatMap((word) => word.flags.filter((flag) => flag.speak).map((flag) => ({ word: word.text, ...flag })));
    return { tooNoisy, words, feedback, profile, confident, cleared };
  }
  var COACH_COMMANDS = [
    { name: "next", phrases: [
      "next",
      "skip",
      "next phrase",
      "next one",
      "next line",
      "skip this",
      "skip it",
      "skip this one",
      "skip this phrase",
      "skip this line",
      "skip the phrase",
      "skip the line",
      "skip ahead",
      "go next",
      "go to the next",
      "go to the next one",
      "go to the next phrase",
      "go to the next line",
      "do next",
      "do the next",
      "do the next one",
      "do the next phrase",
      "do the next line",
      "on to the next",
      "on to the next one",
      "on to the next phrase",
      "onto the next",
      "onto the next one",
      "onto the next phrase",
      "move on",
      "move on to the next",
      "move on to the next one",
      "move on to the next phrase",
      "give me the next",
      "give me the next one",
      "give me the next phrase",
      "give me the next line"
    ] },
    { name: "repeat", phrases: [
      "repeat",
      "again",
      "repeat that",
      "repeat it",
      "repeat this",
      "repeat the phrase",
      "repeat the line",
      "repeat the prompt",
      "say it again",
      "say that again",
      "say this again",
      "say it one more time",
      "say that one more time",
      "say this one more time",
      "say the phrase again",
      "say the line again",
      "one more time",
      "once more",
      "one more",
      "do it again",
      "do that again",
      "try again",
      "try it again",
      "try that again",
      "try that one more time",
      "come again",
      "read it again",
      "say that once more"
    ] },
    { name: "pause", phrases: [
      "pause",
      "pause the coach",
      "pause coach",
      "hold on",
      "hang on",
      "wait",
      "wait a second",
      "wait a minute",
      "wait a moment",
      "pause for a second",
      "pause for a minute",
      "pause for a moment",
      "take a break",
      "give me a second",
      "give me a minute"
    ] },
    { name: "stop", phrases: [
      "stop",
      "finish",
      "done",
      "stop the coach",
      "stop coach",
      "stop the session",
      "end the coach",
      "end the session",
      "finish the coach",
      "finish up",
      "stop for now",
      "end practice",
      "end the practice",
      "end this practice",
      "stop practice",
      "stop the practice",
      "finish practice",
      "finish the practice",
      "save and stop",
      "i'm done",
      "i am done",
      "im done",
      "i'm finished",
      "i am finished",
      "im finished",
      "i'm done for now",
      "i am done for now",
      "done for now",
      "that's enough",
      "thats enough",
      "that is enough",
      "we're done",
      "we are done",
      "were done",
      "i'm stopping"
    ] },
    { name: "resume", phrases: [
      "resume",
      "start",
      "continue",
      "keep going",
      "start again",
      "resume the coach",
      "continue the coach",
      "start the coach",
      "unpause",
      "i'm ready",
      "i am ready",
      "im ready",
      "ready",
      "let's go",
      "lets go",
      "go ahead",
      "i'm back",
      "i am back",
      "im back"
    ] },
    { name: "summary", phrases: [
      "how am i doing",
      "how am i doing so far",
      "how am i doing today",
      "how am i",
      "how's it going",
      "hows it going",
      "how is it going",
      "how's it going so far",
      "hows it going so far",
      "how did i do",
      "how did that go",
      "what's my progress",
      "whats my progress",
      "what is my progress",
      "how is my voice"
    ] },
    { name: "free", phrases: [
      "free talk",
      "free",
      "free talk mode",
      "let's talk",
      "lets talk",
      "let's just talk",
      "lets just talk",
      "just talk",
      "open talk"
    ] },
    { name: "lines", phrases: [
      "lines",
      "prompts",
      "back to lines",
      "back to the lines",
      "back to prompts",
      "back to the prompts",
      "back to the phrases",
      "back to phrases",
      "line mode",
      "practice lines"
    ] }
  ];
  var COMMAND_PHRASE_SETS = COACH_COMMANDS.map((command) => ({ name: command.name, phrases: new Set(command.phrases) }));
  var LEADING_FILLER = /* @__PURE__ */ new Set(["okay", "ok", "um", "uh", "uhh", "umm", "er", "ah", "hmm", "mm", "please", "coach", "hey", "so", "well", "now", "yeah", "yep", "just", "like", "alright", "right"]);
  var TRAILING_FILLER = /* @__PURE__ */ new Set(["okay", "ok", "um", "uh", "uhh", "umm", "er", "ah", "hmm", "mm", "please", "hey", "so", "well", "now", "yeah", "yep", "just", "like", "alright", "right"]);
  var POLITE_PREFIX = /^(?:can you|could you|would you|will you|can we|could we|would we|let's|lets|let us)\s+/;
  function normalizeCommandText(text) {
    return String(text || "").toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z'\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function commandCandidates(normalized) {
    const found = /* @__PURE__ */ new Set();
    let words = normalized.split(" ").filter(Boolean);
    for (let step = 0; step < 8 && words.length; step += 1) {
      found.add(words.join(" "));
      let next = words.slice();
      while (next.length && LEADING_FILLER.has(next[0])) next.shift();
      while (next.length && TRAILING_FILLER.has(next[next.length - 1])) next.pop();
      const stripped = next.join(" ").replace(POLITE_PREFIX, "");
      next = stripped ? stripped.split(" ") : [];
      if (next.join(" ") === words.join(" ")) break;
      words = next;
    }
    found.delete("");
    return found;
  }
  function isPromptReading(said, prompt) {
    const expected = normalizeCommandText(prompt);
    if (!said || !expected) return false;
    if (said === expected) return true;
    const saidWords = said.split(" ").filter(Boolean);
    const expectedWords = expected.split(" ").filter(Boolean);
    if (expectedWords.length >= 3 && expected.includes(said) && saidWords.length >= 4) return true;
    if (saidWords.length >= 4 && said.includes(expected)) return true;
    if (saidWords.length < 4 || expectedWords.length < 4) return false;
    const expectedSet = new Set(expectedWords);
    const overlap = saidWords.filter((word) => expectedSet.has(word)).length;
    return overlap / saidWords.length >= 0.8 && overlap / expectedWords.length >= 0.6;
  }
  var VOICE_REQUESTS = [
    { voice: PRACTICE_VOICE, phrases: ["practice voice", "easier voice", "easier practice", "brighter voice", "the practice voice", "bella", "use bella", "use the practice voice"] },
    { voice: COACH_VOICE, phrases: ["main voice", "aurora", "back to aurora", "the main voice", "main coach voice", "use aurora", "use the main voice"] }
  ];
  var VOICE_TOGGLES = /* @__PURE__ */ new Set(["switch voice", "change voice", "other voice", "switch the voice", "change the voice"]);
  function matchVoiceRequest(text, { prompt = "", voice = COACH_VOICE } = {}) {
    const normalized = normalizeCommandText(text);
    if (!normalized || isPromptReading(normalized, prompt)) return null;
    const rawWords = normalized.split(" ").filter(Boolean);
    if (rawWords.length > 6) return null;
    const options = commandCandidates(normalized);
    for (const option of options) {
      if (VOICE_TOGGLES.has(option)) return voice === PRACTICE_VOICE ? COACH_VOICE : PRACTICE_VOICE;
    }
    const found = VOICE_REQUESTS.find((request) => [...options].some((option) => request.phrases.includes(option)));
    return found ? found.voice : null;
  }
  var MAX_WORD_TRIES = 5;
  var MAX_DRILL_WORDS = 2;
  var LOCAL_DRILL_ISSUES = /* @__PURE__ */ new Set(["drop", "chesty", "heavy", "fry", "strain", "dark", "low", "breath", "high", "misread"]);
  var WORD_GRADE_ISSUES = /* @__PURE__ */ new Set(["drop", "chesty", "heavy", "fry", "strain", "dark", "low", "high"]);
  function localizedDrillWords(measured = [], { limit = MAX_DRILL_WORDS } = {}) {
    const ranked = [];
    for (const word of Array.isArray(measured) ? measured : []) {
      const local = (word?.flags || []).filter((flag) => flag.speak && LOCAL_DRILL_ISSUES.has(flag.issue));
      if (!word?.text || !local.length) continue;
      const score = Math.max(...local.map((flag) => Number(flag.confidence) || 0));
      ranked.push({ text: String(word.text), score });
    }
    ranked.sort((a, b) => b.score - a.score || a.text.localeCompare(b.text));
    const seen = /* @__PURE__ */ new Set();
    const words = [];
    for (const row of ranked) {
      for (const piece of drillWords(row.text)) {
        const key = wordKey(piece);
        if (seen.has(key)) continue;
        seen.add(key);
        words.push(piece);
        if (words.length >= limit) return words;
      }
    }
    return words;
  }
  function gradeWordTake({ words = [], transcript = "", expected = "" } = {}) {
    const want = drillWords(expected).map(wordKey);
    const said = new Set(drillWords(transcript).map(wordKey));
    const match = want.length > 0 && want.every((token) => said.has(token));
    const flagged = (Array.isArray(words) ? words : []).some(
      (word) => (word?.flags || []).some((flag) => flag.speak && WORD_GRADE_ISSUES.has(flag.issue))
    );
    return { passed: match && !flagged, match, flagged };
  }
  function clipSliceForWord(timings, word) {
    const want = normalizeCommandText(word);
    if (!want) return null;
    for (const row of Array.isArray(timings) ? timings : []) {
      const text = normalizeCommandText(row?.text || row?.word || "");
      if (text !== want) continue;
      const start = Number(row.start);
      const end = Number(row.end);
      if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return null;
      return { start, end };
    }
    return null;
  }
  function matchCommand(text, { paused = false, prompt = "" } = {}) {
    const normalized = normalizeCommandText(text);
    if (!normalized || isPromptReading(normalized, prompt)) return null;
    const options = commandCandidates(normalized);
    const found = COMMAND_PHRASE_SETS.find((command) => [...options].some((option) => command.phrases.has(option)));
    if (!found) return null;
    if (found.name === "resume" && !paused) return null;
    return found.name;
  }
  function coachMinutes(elapsedMs) {
    if (elapsedMs < 2e4) return 0;
    return clamp(Math.round(elapsedMs / 6e4), 1, 120);
  }
  function openingLine(prompt, { resumed = false, switched = false } = {}) {
    if (prompt) return prompt;
    return resumed || switched ? "The coach is listening again." : "I am listening again.";
  }
  function followUpLine({ prompt, coached = false, tooNoisy = false, next = "" } = {}) {
    if (tooNoisy || !prompt) return "";
    if (coached) return prompt;
    return next || "";
  }
  function createCoachSession({
    plannedMinutes = 30,
    routineId = "week-1",
    lines = [],
    now = Date.now(),
    id = "",
    practice = "phrases"
  } = {}) {
    const sessionId = id || `coach-${now}`;
    let mode = practice === "conversation" ? "conversation" : "lines";
    const drilled = () => mode === "lines";
    let questionIndex = 0;
    let lineIndex = 0;
    let lineAttempts = 0;
    let resumeIndex = null;
    const revisitQueue = [];
    const revisited = /* @__PURE__ */ new Set();
    let wordDrill = null;
    let paused = false;
    let stopped = false;
    let cursor = 0;
    let cleanPhrases = 0;
    let coachedPhrases = 0;
    let phraseCount = 0;
    let cueHeld = "partly";
    let summary = "";
    let startedAt = now;
    let clock = now;
    const phrases = [];
    const phraseRecords = [];
    const pendingSaves = [];
    let checks = 0;
    let soundHz = 0;
    let soundDb = 0;
    let soundTakes = 0;
    let soundF2 = 0;
    let soundF2N = 0;
    let soundH1 = 0;
    let soundH1N = 0;
    let soundTilt = 0;
    let soundTiltN = 0;
    function prompt() {
      if (mode === "free") return "";
      if (mode === "conversation") return CONVERSATION_PROMPTS[questionIndex] || "";
      if (!lines.length || lineIndex < 0 || lineIndex >= lines.length) return "";
      return lines[lineIndex];
    }
    function exhausted() {
      if (mode === "conversation") return false;
      return drilled() && lines.length > 0 && lineIndex >= lines.length;
    }
    function currentRecord() {
      let record = phraseRecords.find((item) => item.lineIndex === lineIndex && !item.closed);
      if (!record) {
        record = {
          lineIndex,
          prompt: prompt(),
          attempts: 0,
          sitting: 0,
          achieved: false,
          closed: false,
          words: [],
          issues: [],
          priorWords: [],
          drilled: [],
          revisit: false,
          queued: false
        };
        phraseRecords.push(record);
      }
      return record;
    }
    function closeCurrent() {
      const record = phraseRecords.find((item) => item.lineIndex === lineIndex && !item.closed);
      if (record) record.closed = true;
    }
    function openRevisit(queueIndex, resumeAt) {
      const due = revisitQueue.splice(queueIndex, 1)[0];
      if (!due) return "";
      revisited.add(due.index);
      if (resumeIndex == null) resumeIndex = resumeAt;
      const record = phraseRecords.find((item) => item.lineIndex === due.index);
      if (record) {
        record.closed = false;
        record.revisit = true;
        record.sitting = 0;
        record.issues = [];
      }
      lineIndex = due.index;
      lineAttempts = 0;
      wordDrill = null;
      return prompt();
    }
    function remember(entry) {
      phrases.push(entry);
      if (phrases.length > MEMORY_PHRASES) phrases.shift();
    }
    function recomputeCue() {
      if (!phraseCount) {
        cueHeld = "partly";
        return;
      }
      const ratio = cleanPhrases / phraseCount;
      cueHeld = ratio >= 0.7 ? "yes" : ratio >= 0.35 ? "partly" : "no";
    }
    function plain(value, max) {
      return String(value || "").replace(/[<>]/g, "").trim().slice(0, max);
    }
    function buildWrap() {
      const attempted = phraseRecords.filter((item) => item.attempts > 0);
      const achieved = attempted.filter((item) => item.achieved);
      const seen = /* @__PURE__ */ new Map();
      for (const phrase of attempted) {
        for (const word of phrase.words) {
          const text = plain(word.text, 32);
          if (!text || !word.issue) continue;
          const phonetics = plain(wordPhonetics(word.issue), 240);
          if (!phonetics) continue;
          const key = `${text.toLowerCase()}|${word.issue}`;
          const row = seen.get(key) || { word: text, phonetics, count: 0 };
          row.count += 1;
          seen.set(key, row);
        }
      }
      const problems = [...seen.values()].sort((a, b) => b.count - a.count || a.word.localeCompare(b.word)).slice(0, HARD_WORD_CAP);
      const notes = [];
      for (const phrase of attempted) {
        if (!phrase.note?.detail) continue;
        const row = {
          phrase: plain(phrase.note.phrase, 120),
          issue: plain(phrase.note.issue, 16),
          detail: plain(phrase.note.detail, 180)
        };
        const delta = plain(phrase.note.delta, 80);
        if (!row.phrase || !row.detail || !row.issue) continue;
        if (delta) row.delta = delta;
        notes.push(row);
      }
      const wrap = {
        achieved: achieved.length,
        attempted: attempted.length,
        total: mode === "conversation" ? CONVERSATION_PROMPTS.length : lines.length,
        takes: phraseCount,
        problems
      };
      if (notes.length) wrap.notes = notes.slice(0, HARD_WORD_CAP);
      if (soundTakes > 0) {
        const hz = savedTenth(soundHz / soundTakes, SOUND_HZ_MIN, SOUND_HZ_MAX);
        const db = savedTenth(soundDb / soundTakes, SOUND_DB_MIN, SOUND_DB_MAX);
        if (hz != null && db != null) {
          const sound = { hz, db, takes: soundTakes };
          const f2 = soundF2N ? savedTenth(soundF2 / soundF2N, SOUND_F2_MIN, SOUND_F2_MAX) : null;
          const h1h2 = soundH1N ? savedTenth(soundH1 / soundH1N, SOUND_H1_MIN, SOUND_H1_MAX) : null;
          const tilt = soundTiltN ? savedTenth(soundTilt / soundTiltN, SOUND_TILT_MIN, SOUND_TILT_MAX) : null;
          if (f2 != null) sound.f2 = f2;
          if (h1h2 != null) sound.h1h2 = h1h2;
          if (tilt != null) sound.tilt = tilt;
          wrap.sound = sound;
        }
      }
      for (const phrase of attempted) {
        for (const drill of phrase.drilled || []) {
          const text = plain(drill.word, 32);
          if (!text) continue;
          const fixed = Boolean(drill.fixed);
          let matched = false;
          for (const row of wrap.problems) {
            if (row.word.toLowerCase() !== text.toLowerCase()) continue;
            row.fixed = fixed;
            matched = true;
          }
          if (!matched && wrap.problems.length < HARD_WORD_CAP) {
            wrap.problems.push({
              word: text,
              phonetics: fixed ? "Fixed in word practice" : "Still off after word practice",
              count: Math.max(1, drill.tries || 1),
              fixed
            });
          }
        }
      }
      return wrap;
    }
    function logEntry(at = clock, { ended = false } = {}) {
      const minutes = coachMinutes(at - startedAt);
      const saved = phrases.slice(-SAVED_PHRASES).map((phrase) => ({
        prompt: phrase.prompt.slice(0, 180),
        transcript: phrase.transcript.slice(0, 180),
        feedback: phrase.feedback.slice(0, 240),
        profile: PROFILE_LABELS.includes(phrase.profile) ? phrase.profile : "unsure",
        tooNoisy: !!phrase.tooNoisy,
        words: phrase.words.slice(0, SAVED_WORDS).map((word) => ({
          text: String(word.text || "").slice(0, 32),
          flags: (word.flags || []).filter((flag) => ISSUE_ORDER.includes(flag)).slice(0, 4)
        }))
      }));
      const wrap = buildWrap();
      const entry = {
        id: sessionId,
        date: new Date(at).toISOString(),
        routineId,
        // Saved logs still use 20, 30, or 40. Nothing stops the session at that mark.
        plannedMinutes: [20, 30, 40].includes(plannedMinutes) ? plannedMinutes : 30,
        actualMinutes: Math.max(minutes, minutes === 0 ? 0 : minutes),
        comfort: null,
        cueHeld,
        kind: "coach",
        coach: {
          minutes,
          mode,
          summary: summary.slice(0, 240),
          phrases: saved,
          wrap: {
            achieved: wrap.achieved,
            attempted: wrap.attempted,
            total: wrap.total,
            problems: wrap.problems,
            ...wrap.notes?.length ? { notes: wrap.notes } : {},
            ...wrap.sound ? { sound: wrap.sound } : {}
          }
        }
      };
      if (ended) entry.ended = true;
      return entry;
    }
    return {
      id: sessionId,
      prompt,
      status() {
        return {
          paused,
          stopped,
          mode,
          lineIndex,
          cursor,
          phraseCount,
          phrases: phrases.length,
          lineAttempts,
          lineCount: lines.length,
          exhausted: exhausted(),
          wordDrill: wordDrill ? wordDrill.words[wordDrill.index] || "" : "",
          wordTries: wordDrill ? wordDrill.tries : 0
        };
      },
      noteAnalysis(result, { transcript = "", at = Date.now() } = {}) {
        clock = at;
        if (paused || stopped) return { ignored: true };
        if (result.tooNoisy && phrases.length && phrases[phrases.length - 1].tooNoisy) {
          let attempts = lineAttempts;
          let counted = false;
          if ((drilled() || mode === "conversation") && !exhausted()) {
            const record2 = currentRecord();
            record2.attempts += 1;
            record2.sitting += 1;
            lineAttempts = record2.sitting;
            attempts = lineAttempts;
            counted = true;
          }
          return { ignored: true, events: [], attempts, counted };
        }
        phraseCount += 1;
        const heldPraise = result.feedback?.issue === "held" && Boolean(result.feedback?.text);
        const passed = !result.tooNoisy && (!result.feedback?.spoken || heldPraise);
        coachedPhrases += result.feedback?.spoken && !heldPraise ? 1 : 0;
        if (passed) cleanPhrases += 1;
        recomputeCue();
        cursor = result.feedback?.cursor ?? cursor + 1;
        const heard = String(transcript || "").trim();
        const entry = {
          prompt: prompt(),
          transcript: mode === "conversation" ? heard : heard || prompt(),
          feedback: result.feedback?.text || "",
          profile: result.profile?.label || "androgynous",
          tooNoisy: !!result.tooNoisy,
          words: (result.words || []).map((word) => ({
            text: word.text,
            flags: (word.flags || []).filter((flag) => flag.speak).map((flag) => flag.issue)
          }))
        };
        const record = currentRecord();
        record.attempts += 1;
        record.sitting += 1;
        lineAttempts = record.sitting;
        if (passed) record.achieved = true;
        record.priorWords = (result.words || []).map((word) => ({
          text: word.text,
          heard: word.heard,
          flags: (word.flags || []).filter((flag) => flag.speak).map((flag) => ({ issue: flag.issue, speak: true }))
        }));
        if (!(mode === "conversation" && !heard)) {
          for (const word of entry.words) {
            for (const issue of word.flags) record.words.push({ text: word.text, issue });
          }
        }
        const noteIssue = result.feedback?.issue;
        if (result.feedback?.spoken && noteIssue && noteIssue !== "noisy" && noteIssue !== "held" && noteIssue !== "cue") {
          record.issues.push(noteIssue);
          record.note = {
            phrase: plain(prompt() || result.feedback.word || "", 120),
            issue: plain(noteIssue, 16),
            detail: plain(result.feedback.detail || result.feedback.text || "", 180),
            delta: plain(result.feedback.delta || "", 80)
          };
        }
        if (!result.tooNoisy) {
          const sample = takeSound(result.words);
          if (sample) {
            soundHz += sample.hz;
            soundDb += sample.db;
            soundTakes += 1;
            if (sample.f2 != null) {
              soundF2 += sample.f2;
              soundF2N += 1;
            }
            if (sample.h1h2 != null) {
              soundH1 += sample.h1h2;
              soundH1N += 1;
            }
            if (sample.tilt != null) {
              soundTilt += sample.tilt;
              soundTiltN += 1;
            }
          }
        }
        remember(entry);
        summary = spokenSummary();
        const events = [{ type: "feedback", text: entry.feedback, entry }];
        if (phraseCount % 4 === 0) {
          pendingSaves.push(logEntry(at));
          if (pendingSaves.length > 4) pendingSaves.splice(0, pendingSaves.length - 4);
        }
        return { events, entry };
      },
      priorWords() {
        const record = phraseRecords.find((item) => item.lineIndex === lineIndex && !item.closed);
        return record?.priorWords || [];
      },
      wordDrillStatus() {
        if (!wordDrill) return null;
        const word = wordDrill.words[wordDrill.index] || "";
        if (!word) return null;
        return { word, tries: wordDrill.tries, index: wordDrill.index, total: wordDrill.words.length };
      },
      beginWordDrill(list) {
        if (mode !== "lines" || wordDrill) return null;
        const words = (Array.isArray(list) ? list : []).map((item) => String(item || "").trim()).filter(Boolean).slice(0, MAX_DRILL_WORDS);
        if (!words.length) return null;
        wordDrill = { words, index: 0, tries: 0, fixed: [], open: [] };
        return words[0];
      },
      // A word-drill take is not a phrase try. Five misses return to the sentence.
      noteWord({ passed = false } = {}) {
        if (!wordDrill) return null;
        const word = wordDrill.words[wordDrill.index];
        wordDrill.tries += 1;
        const tries = wordDrill.tries;
        if (!passed && tries < MAX_WORD_TRIES) return { word, resume: false, tries };
        const record = phraseRecords.find((item) => item.lineIndex === lineIndex && !item.closed);
        if (record) record.drilled.push({ word, fixed: Boolean(passed), tries });
        if (passed) wordDrill.fixed.push(word);
        else wordDrill.open.push(word);
        wordDrill.index += 1;
        wordDrill.tries = 0;
        if (wordDrill.index < wordDrill.words.length) {
          return { word: wordDrill.words[wordDrill.index], resume: false, tries: 0 };
        }
        const done = { resume: true, fixed: wordDrill.fixed.slice(), open: wordDrill.open.slice() };
        wordDrill = null;
        return done;
      },
      advance() {
        if (mode === "conversation") {
          closeCurrent();
          questionIndex = (questionIndex + 1) % CONVERSATION_PROMPTS.length;
          lineIndex = questionIndex;
          lineAttempts = 0;
          return prompt();
        }
        if (!drilled() || !lines.length) return "";
        wordDrill = null;
        const leaving = lineIndex;
        const record = phraseRecords.find((item) => item.lineIndex === leaving && !item.closed);
        if (record && !record.achieved && record.sitting >= MAX_PHRASE_ATTEMPTS && !record.revisit && !record.queued && !revisited.has(leaving)) {
          revisitQueue.push({ index: leaving, wait: 4 });
          record.queued = true;
        }
        closeCurrent();
        for (const item of revisitQueue) {
          if (item.index !== leaving) item.wait -= 1;
        }
        const dueAt = revisitQueue.findIndex((item) => item.wait <= 0);
        if (dueAt >= 0) return openRevisit(dueAt, leaving + 1);
        const next = resumeIndex != null ? resumeIndex : leaving + 1;
        resumeIndex = null;
        if (next >= lines.length) {
          if (revisitQueue.length) return openRevisit(0, lines.length);
          lineIndex = lines.length;
          lineAttempts = 0;
          return "";
        }
        lineIndex = next;
        lineAttempts = 0;
        return prompt();
      },
      hear(text, at = Date.now()) {
        clock = at;
        const command = matchCommand(text, { paused, prompt: prompt() });
        if (!command) return { type: "speech", text };
        return this.command(command, at);
      },
      command(name, at = Date.now()) {
        clock = at;
        if (name === "pause") {
          paused = true;
          return { type: "pause", say: "The coach is paused. Say resume when you want to continue." };
        }
        if (name === "resume") {
          if (!paused || stopped) return { type: "speech" };
          paused = false;
          return { type: "resume", say: "The coach is listening again." };
        }
        if (name === "stop") {
          if (stopped) return { type: "stop", say: "", entry: null };
          stopped = true;
          paused = true;
          if (wordDrill && wordDrill.tries > 0) {
            const record = phraseRecords.find((item) => item.lineIndex === lineIndex && !item.closed);
            const word = wordDrill.words[wordDrill.index];
            if (record && word) record.drilled.push({ word, fixed: false, tries: wordDrill.tries });
          }
          wordDrill = null;
          closeCurrent();
          const entry = logEntry(at, { ended: true });
          pendingSaves.push(entry);
          return { type: "stop", say: "Stopping. I saved this drive.", entry };
        }
        if (name === "next") {
          if (mode === "conversation") return { type: "next", say: this.advance() };
          if (!drilled()) return { type: "next", say: "Next line." };
          const next = this.advance();
          if (!next) {
            stopped = true;
            paused = true;
            const entry = logEntry(at, { ended: true });
            pendingSaves.push(entry);
            return { type: "next", finished: true, say: "Stopping. I saved this drive.", entry };
          }
          return { type: "next", say: next };
        }
        if (name === "repeat") {
          const drillWord = wordDrill?.words?.[wordDrill.index];
          if (drillWord) return { type: "repeat", say: drillWord, wordOnly: true };
          return { type: "repeat", say: prompt() || "Say that once more." };
        }
        if (name === "summary") return { type: "summary", say: spokenSummary() };
        if (name === "free") {
          if (mode === "conversation") return { type: "free", say: prompt() };
          mode = "free";
          wordDrill = null;
          return { type: "free", say: "Free talk. I will coach whatever you say. Say lines when you want the prompts back." };
        }
        if (name === "lines") {
          if (mode === "conversation") return { type: "lines", say: prompt() };
          mode = "lines";
          return { type: "lines", say: prompt() || "Back to lines." };
        }
        return { type: "speech" };
      },
      interrupt(reason = "audio") {
        paused = true;
        return { type: "interrupted", reason, say: "" };
      },
      resumeAfterInterrupt() {
        if (stopped) return { type: "stopped" };
        paused = false;
        return { type: "resumed", say: "I am listening again." };
      },
      queueSave(entry = logEntry()) {
        pendingSaves.push(entry);
        return pendingSaves.length;
      },
      flushSaves(online = true) {
        if (!online) return { sent: [], queued: pendingSaves.length };
        const sent = pendingSaves.splice(0, pendingSaves.length);
        return { sent, queued: 0 };
      },
      logEntry() {
        const entry = logEntry();
        if (entry.actualMinutes < 1) return null;
        return entry;
      },
      // The ended log, including a session shorter than a minute. Checkpoints stay on logEntry().
      finalEntry(at = clock) {
        return logEntry(at, { ended: true });
      },
      checkpoint(at = Date.now()) {
        checks += 1;
        const entry = logEntry(at);
        return { id: entry.id, phrases: entry.coach.phrases.length, minutes: entry.coach.minutes, memoryPhrases: phrases.length, checks };
      },
      markEnded() {
        stopped = true;
        paused = true;
        closeCurrent();
      },
      spokenSummary,
      wrapUp() {
        return buildWrap();
      }
    };
    function spokenSummary() {
      if (!phraseCount) return "Nothing to report yet.";
      const noisy = phrases.filter((phrase) => phrase.tooNoisy).length;
      return `${phraseCount} phrases. ${cleanPhrases} held, ${coachedPhrases} had a note${noisy ? `, ${noisy} too noisy to coach` : ""}.`;
    }
  }

  // drive-launch.js
  var DRIVE_MODE_KEY = "lilt-drive-mode";
  function readPracticeMode(storage) {
    try {
      return storage?.getItem?.(DRIVE_MODE_KEY) === "conversation" ? "conversation" : "phrases";
    } catch {
      return "phrases";
    }
  }
  function writePracticeMode(storage, mode) {
    const next = mode === "conversation" ? "conversation" : "phrases";
    try {
      storage?.setItem?.(DRIVE_MODE_KEY, next);
    } catch {
    }
    return next;
  }

  // drive-pitch-lane.js
  var PITCH_LANE_KEY = "lilt-pitch-lane";
  function readPitchLane(storage) {
    try {
      const value = storage?.getItem?.(PITCH_LANE_KEY);
      return value === "1" || value === "true";
    } catch {
      return false;
    }
  }
  function writePitchLane(storage, on) {
    const next = Boolean(on);
    try {
      storage?.setItem?.(PITCH_LANE_KEY, next ? "1" : "0");
    } catch {
    }
    return next;
  }
  function median3(values) {
    const finite = values.filter(Number.isFinite);
    if (!finite.length) return null;
    finite.sort((a, b) => a - b);
    return finite[Math.floor(finite.length / 2)];
  }
  function smoothContour(points, key, radius = 1) {
    const list = Array.isArray(points) ? points : [];
    return list.map((point, index) => {
      if (!Number.isFinite(point?.[key])) return { ...point };
      const window2 = [];
      for (let i = index - radius; i <= index + radius; i++) {
        if (list[i] && Number.isFinite(list[i][key])) window2.push(list[i][key]);
      }
      const value = median3(window2);
      return value == null ? { ...point } : { ...point, [key]: value };
    });
  }
  function frameF2(frame) {
    if (Number.isFinite(frame?.f2Local)) return frame.f2Local;
    return Number.isFinite(frame?.f2) ? frame.f2 : NaN;
  }
  function extractContours(samples, sampleRate = SAMPLE_RATE) {
    const input = samples instanceof Float32Array ? samples : Float32Array.from(samples || []);
    if (!input.length) return { pitch: [], resonance: [], duration: 0 };
    const pcm = sampleRate === SAMPLE_RATE ? input : resampleLinear(input, sampleRate, SAMPLE_RATE);
    const { frames } = analyzePcm(pcm, SAMPLE_RATE, { octave: true });
    const pitch = [];
    const resonance = [];
    for (const frame of frames) {
      if (!(frame.t >= 0)) continue;
      if (frame.voiced && Number.isFinite(frame.hz)) pitch.push({ t: frame.t, hz: frame.hz });
      const f2 = frameF2(frame);
      if (frame.voiced && frame.vowel && Number.isFinite(f2)) {
        resonance.push({
          t: frame.t,
          f2,
          h1h2: Number.isFinite(frame.h1h2) ? frame.h1h2 : null,
          tilt: Number.isFinite(frame.tilt) ? frame.tilt : null
        });
      }
    }
    const duration = frames.length ? frames[frames.length - 1].t : pcm.length / SAMPLE_RATE;
    return { pitch, resonance: smoothContour(resonance, "f2", 2), duration };
  }
  function readLiveHop(samples, sampleRate, previous = {}) {
    const input = samples instanceof Float32Array ? samples : Float32Array.from(samples || []);
    const held = {
      hz: Number.isFinite(previous.hz) ? previous.hz : null,
      f2: Number.isFinite(previous.f2) ? previous.f2 : null,
      h1h2: Number.isFinite(previous.h1h2) ? previous.h1h2 : null
    };
    if (input.length < 64) return { ...held, voiced: false, held: true };
    const filtered = highpass(input, sampleRate, 85);
    const pitch = estimatePitch(filtered, sampleRate);
    const voiced = Number.isFinite(pitch.hz) && pitch.confidence >= 0.42;
    if (!voiced) return { hz: null, f2: held.f2, h1h2: held.h1h2, voiced: false, held: true };
    let f2 = held.f2;
    let h1h2 = held.h1h2;
    let heldFormant = true;
    if (previous.measureFormant !== false) {
      const pcm = sampleRate === SAMPLE_RATE ? filtered : resampleLinear(filtered, sampleRate, SAMPLE_RATE);
      const summaryFrames = analyzePcm(pcm, SAMPLE_RATE, { octave: false, formants: "voiced" }).frames;
      const vowel = [...summaryFrames].reverse().find((frame) => frame.vowel && Number.isFinite(frameF2(frame)));
      const voicedFrame = vowel || [...summaryFrames].reverse().find((frame) => frame.voiced && Number.isFinite(frameF2(frame)));
      if (voicedFrame) {
        f2 = frameF2(voicedFrame);
        heldFormant = false;
      }
      const weighted = [...summaryFrames].reverse().find((frame) => frame.voiced && Number.isFinite(frame.h1h2));
      if (weighted) h1h2 = weighted.h1h2;
    }
    return { hz: pitch.hz, f2, h1h2, voiced: true, held: heldFormant };
  }
  var contourCache = /* @__PURE__ */ new Map();
  function cacheContour(key, contour) {
    if (key && contour) contourCache.set(key, contour);
    return contour;
  }
  function cachedContour(key) {
    return contourCache.get(key) || null;
  }

  // drive-breath.js
  var BREATH_SECONDS = 0.55;
  var BREATH_GAP_SECONDS = 0.15;
  var BREATH_CUE_STORAGE_KEY = "lilt-breath-cue";
  function readBreathCue(storage) {
    try {
      const value = storage?.getItem?.(BREATH_CUE_STORAGE_KEY);
      if (value == null || value === "") return true;
      return value !== "0" && value !== "false";
    } catch {
      return true;
    }
  }
  function writeBreathCue(storage, on) {
    try {
      storage?.setItem?.(BREATH_CUE_STORAGE_KEY, on ? "1" : "0");
    } catch {
    }
    return Boolean(on);
  }
  function shouldCueBreath(text, prompt, enabled = true) {
    return Boolean(enabled && prompt && text === prompt);
  }
  function unitNoise(state) {
    let next = Math.imul(state ^ state >>> 16, 2146121005);
    next = Math.imul(next ^ next >>> 15, 2221713035);
    next ^= next >>> 16;
    return { state: next >>> 0, value: (next >>> 0) / 4294967296 * 2 - 1 };
  }
  function breathSamples(length, sampleRate) {
    const count = Math.max(0, length | 0);
    const out = new Float32Array(count);
    if (!count || !(sampleRate > 0)) return out;
    const hpA = Math.exp(-2 * Math.PI * 380 / sampleRate);
    const lpA = Math.exp(-2 * Math.PI * 3400 / sampleRate);
    let state = 2738958700;
    let hp = 0;
    let lp = 0;
    let prev = 0;
    let peak = 1e-8;
    const shaped = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const drawn = unitNoise(state);
      state = drawn.state;
      const x = drawn.value;
      hp = hpA * (hp + x - prev);
      prev = x;
      lp += (1 - lpA) * (hp - lp);
      const t = count === 1 ? 1 : i / (count - 1);
      const env = Math.sin(Math.PI * t) ** 1.2;
      shaped[i] = lp * env;
      const mag = Math.abs(shaped[i]);
      if (mag > peak) peak = mag;
    }
    const gain = 0.3 / peak;
    for (let i = 0; i < count; i++) out[i] = shaped[i] * gain;
    return out;
  }

  // drive-clip-levels.js
  var RMS_TO_LUFS_OFFSET = 0.037;
  var CLIP_LEVELS = {
    "voice/00627ceb.mp3": [-21.7, -6.6, -21.72],
    "voice/0083960c.mp3": [-23.6, -6.9, -23.86],
    "voice/021adb20.mp3": [-21.5, -6.4, -20.95],
    "voice/0250d61f.mp3": [-22.8, -5.6, -22.84],
    "voice/03c53b54.mp3": [-20.8, -7.9, -22.26],
    "voice/03cf2319.mp3": [-21.3, -5.2, -22.7],
    "voice/04102efe.mp3": [-20.2, -6.7, -19.76],
    "voice/0415cb16.mp3": [-21.5, -5.7, -21.35],
    "voice/041adec8.mp3": [-22.3, -5.9, -23.33],
    "voice/0494ff82.mp3": [-21.9, -9.5, -21.9],
    "voice/04a4d757.mp3": [-23.4, -5.8, -23.34],
    "voice/04d208da.mp3": [-23.9, -7.9, -24.71],
    "voice/04ebaa90.mp3": [-22.3, -5.3, -23.63],
    "voice/0597f594.mp3": [-24.1, -5.6, -24.47],
    "voice/061f98a4.mp3": [-22.4, -6.1, -22.34],
    "voice/066660b8.mp3": [-23.4, -6.1, -23.67],
    "voice/083da73e.mp3": [-23.7, -5, -23.56],
    "voice/08b30fa9.mp3": [-20.8, -5.9, -20.42],
    "voice/09252333.mp3": [-22.5, -5.1, -22.95],
    "voice/094d4e8a.mp3": [-19.3, -4.8, -19.85],
    "voice/095a9baf.mp3": [-23.4, -9.3, -23.84],
    "voice/0a16b934.mp3": [-23.5, -5.1, -23.53],
    "voice/0a7d1079.mp3": [-23.8, -6.1, -23.44],
    "voice/0a7d3919.mp3": [-22.7, -5.2, -23.3],
    "voice/0accea5f.mp3": [-23.6, -6.6, -23.55],
    "voice/0c12ee50.mp3": [-22.6, -5.5, -22.27],
    "voice/0c4f1094.mp3": [-22.8, -5.4, -24.98],
    "voice/0d12efe3.mp3": [-20.2, -6.1, -20.13],
    "voice/0d7c8ffc.mp3": [-23.3, -6, -23.05],
    "voice/0d883abf.mp3": [-23.4, -5.7, -24.26],
    "voice/0deede1e.mp3": [-23.6, -9, -24.04],
    "voice/0e12f176.mp3": [-20.9, -5.4, -21.04],
    "voice/0e304e5a.mp3": [-21.4, -5.4, -21],
    "voice/0eaf56bf.mp3": [-20.1, -6, -20.72],
    "voice/0f12f309.mp3": [-20, -5.8, -20.09],
    "voice/0f1531a0.mp3": [-21.6, -7.5, -21.36],
    "voice/0f5503f0.mp3": [-70, -5.6, -20.88],
    "voice/0fac3fe4.mp3": [-23, -5.8, -22.85],
    "voice/1012f49c.mp3": [-20.6, -5.9, -20.61],
    "voice/10153333.mp3": [-19.5, -5.6, -19.52],
    "voice/1033f263.mp3": [-22.1, -5.7, -20.7],
    "voice/1072661b.mp3": [-19.3, -8, -19.09],
    "voice/108ccade.mp3": [-22.8, -7.8, -22.81],
    "voice/10983f65.mp3": [-22.7, -4.7, -22.7],
    "voice/1112f62f.mp3": [-24.8, -7.6, -24.71],
    "voice/111534c6.mp3": [-21.4, -6.2, -21.26],
    "voice/11243f50.mp3": [-20.7, -5.3, -20.85],
    "voice/118a5002.mp3": [-21.7, -6.6, -21.88],
    "voice/11c67493.mp3": [-21.3, -5.4, -21.59],
    "voice/11f5b7ea.mp3": [-22, -6.2, -22.77],
    "voice/12004546.mp3": [-22.4, -6.3, -23.52],
    "voice/1212f7c2.mp3": [-21.6, -6, -21.99],
    "voice/12153659.mp3": [-19.6, -5.2, -19.54],
    "voice/121774f0.mp3": [-21.6, -6.2, -22.32],
    "voice/122440e3.mp3": [-19.6, -4.8, -19.66],
    "voice/1240f033.mp3": [-23.3, -6.5, -23.44],
    "voice/125950d4.mp3": [-20.4, -7.1, -20.84],
    "voice/1312f955.mp3": [-21.2, -5.4, -21.39],
    "voice/131537ec.mp3": [-21, -5.4, -20.99],
    "voice/13177683.mp3": [-20, -5.4, -20.46],
    "voice/13244276.mp3": [-20.7, -6, -20.74],
    "voice/1412fae8.mp3": [-20.8, -4.8, -20.73],
    "voice/1415397f.mp3": [-20.8, -6.6, -20.88],
    "voice/14177816.mp3": [-21.5, -4.9, -21.51],
    "voice/14244409.mp3": [-22.6, -6.4, -22.85],
    "voice/142682a0.mp3": [-19.1, -5.5, -20.09],
    "voice/1512fc7b.mp3": [-21.7, -5.5, -21.46],
    "voice/15153b12.mp3": [-21.2, -5.9, -21.25],
    "voice/151779a9.mp3": [-22.4, -6.2, -22.17],
    "voice/1519b840.mp3": [-21.2, -5.7, -21.2],
    "voice/1524459c.mp3": [-20.2, -5.7, -20.09],
    "voice/15268433.mp3": [-22.5, -7.1, -22.49],
    "voice/15324357.mp3": [-25.3, -5.4, -25.51],
    "voice/16153ca5.mp3": [-22, -5.2, -21.99],
    "voice/16177b3c.mp3": [-18.2, -5.3, -18.62],
    "voice/1619b9d3.mp3": [-21.8, -6.1, -21.84],
    "voice/1624472f.mp3": [-20.8, -5.7, -20.7],
    "voice/1634a5c8.mp3": [-22.5, -5.7, -22.76],
    "voice/167b69e9.mp3": [-20.2, -7.5, -20.59],
    "voice/168d3b51.mp3": [-21.5, -6.1, -22.75],
    "voice/1699c2e1.mp3": [-22.9, -6.6, -22.39],
    "voice/17177ccf.mp3": [-22.8, -7.8, -22.25],
    "voice/172448c2.mp3": [-22.4, -5.1, -22.47],
    "voice/177b2920.mp3": [-21.1, -6.3, -22.19],
    "voice/17e97777.mp3": [-19.8, -5.9, -20.7],
    "voice/18177e62.mp3": [-20.1, -5, -20.32],
    "voice/18244a55.mp3": [-21.5, -6, -21.98],
    "voice/18d9afcd.mp3": [-21.3, -5.7, -21.56],
    "voice/19009685.mp3": [-22, -5.3, -23.17],
    "voice/1915415e.mp3": [-19.4, -5.2, -19.43],
    "voice/19177ff5.mp3": [-20.6, -5.6, -20.67],
    "voice/1928c916.mp3": [-19.8, -5.6, -19.97],
    "voice/19f447b7.mp3": [-22.5, -6.9, -22.29],
    "voice/1a1542f1.mp3": [-19.7, -6, -20.03],
    "voice/1a28caa9.mp3": [-20.5, -5.4, -20.72],
    "voice/1c268f38.mp3": [-21.2, -5.5, -21.64],
    "voice/1cfe715f.mp3": [-22.6, -6.8, -23.95],
    "voice/1d180d44.mp3": [-24.3, -6.2, -24.3],
    "voice/1d19c4d8.mp3": [-19.2, -5.8, -19.44],
    "voice/1d245234.mp3": [-20.8, -5.6, -21.23],
    "voice/1d2690cb.mp3": [-21.5, -5.5, -21.93],
    "voice/1d38dcfb.mp3": [-23.3, -6.1, -25.09],
    "voice/1e19c66b.mp3": [-22.5, -5.1, -22.23],
    "voice/1e2453c7.mp3": [-21.1, -5.6, -21.41],
    "voice/1e252162.mp3": [-22.2, -6.2, -22.32],
    "voice/1e26925e.mp3": [-21, -5.1, -21.21],
    "voice/1e3bf6aa.mp3": [-23.8, -6.8, -23.55],
    "voice/1f13e175.mp3": [-19.9, -5.5, -21.22],
    "voice/1f19c7fe.mp3": [-20.6, -5.6, -20.24],
    "voice/1f2693f1.mp3": [-23.4, -7.7, -23.13],
    "voice/1f28d288.mp3": [-21.5, -5.6, -21.65],
    "voice/1f838a40.mp3": [-21.3, -6, -21.77],
    "voice/1f9d0af4.mp3": [-21.6, -5.9, -21.93],
    "voice/20178afa.mp3": [-22.3, -7.1, -22.15],
    "voice/2019c991.mp3": [-21.7, -5.3, -21.66],
    "voice/201b6ef4.mp3": [-21.1, -5.1, -21.83],
    "voice/2020773e.mp3": [-20.5, -7.8, -20.09],
    "voice/20269584.mp3": [-23.1, -5.6, -23.14],
    "voice/2028d41b.mp3": [-20, -5.7, -20.21],
    "voice/205b0978.mp3": [-23.3, -5.8, -23.16],
    "voice/20838bd3.mp3": [-23, -5.8, -22.76],
    "voice/2098e470.mp3": [-23, -5.3, -22.71],
    "voice/20a105ef.mp3": [-22.9, -6.5, -22.85],
    "voice/20d5d081.mp3": [-22.8, -6, -22.43],
    "voice/21178c8d.mp3": [-19.1, -5.5, -19.04],
    "voice/2119cb24.mp3": [-22.6, -6.4, -22.46],
    "voice/21269717.mp3": [-23.6, -5.8, -23.66],
    "voice/2128d5ae.mp3": [-19.8, -4.5, -19.87],
    "voice/21427d0e.mp3": [-22.3, -5.7, -22.59],
    "voice/21838d66.mp3": [-20.8, -5.5, -22.07],
    "voice/219297f0.mp3": [-22, -5.4, -23.11],
    "voice/219cb70c.mp3": [-21, -5.2, -23.63],
    "voice/21e3f4e7.mp3": [-21.2, -5.6, -21.24],
    "voice/2219ccb7.mp3": [-22.7, -5.6, -22.43],
    "voice/222698aa.mp3": [-21.7, -5.7, -22.29],
    "voice/2228d741.mp3": [-20.7, -5.4, -20.64],
    "voice/22838ef9.mp3": [-23.5, -5.6, -22.65],
    "voice/22929983.mp3": [-21.4, -5.7, -22.11],
    "voice/229ca184.mp3": [-21, -6, -20.85],
    "voice/22ca5fde.mp3": [-21.8, -5.2, -21.54],
    "voice/230b3d40.mp3": [-21.9, -6.5, -21.8],
    "voice/2319ce4a.mp3": [-21, -5.3, -20.67],
    "voice/23269a3d.mp3": [-20.7, -6.1, -20.79],
    "voice/2328d8d4.mp3": [-21.1, -5.9, -21.44],
    "voice/2383908c.mp3": [-21.7, -7, -22.17],
    "voice/23929b16.mp3": [-21.7, -5.8, -22.93],
    "voice/2419cfdd.mp3": [-22.4, -5.4, -22.54],
    "voice/2428da67.mp3": [-21.7, -5.3, -21.95],
    "voice/243602dd.mp3": [-23, -5.6, -23.04],
    "voice/245793a6.mp3": [-22.7, -5.8, -22.53],
    "voice/2483921f.mp3": [-22.8, -6.2, -23.46],
    "voice/24929ca9.mp3": [-20.8, -5.7, -21.3],
    "voice/2494db40.mp3": [-22, -5.1, -23.04],
    "voice/2528dbfa.mp3": [-21.2, -5.3, -21.23],
    "voice/254b95d3.mp3": [-20.1, -5.4, -20],
    "voice/258393b2.mp3": [-23.9, -6, -25.05],
    "voice/25929e3c.mp3": [-21.1, -5.6, -21.88],
    "voice/2594dcd3.mp3": [-24, -6.8, -24.25],
    "voice/2628dd8d.mp3": [-23.6, -6.1, -23.09],
    "voice/26839545.mp3": [-21.7, -5.5, -22.52],
    "voice/26929fcf.mp3": [-22.2, -5.5, -22.43],
    "voice/2694de66.mp3": [-22.8, -6.6, -24.3],
    "voice/27123e97.mp3": [-23.5, -5.7, -23.8],
    "voice/273aa402.mp3": [-22.2, -5, -23.31],
    "voice/278396d8.mp3": [-22.3, -5.9, -23.88],
    "voice/2792a162.mp3": [-22.7, -6.2, -22.92],
    "voice/2794dff9.mp3": [-22.3, -6.5, -23.32],
    "voice/280067e8.mp3": [-21.2, -5.4, -21.41],
    "voice/280740cf.mp3": [-21.6, -9.4, -21.11],
    "voice/2883986b.mp3": [-20.8, -6.3, -21.6],
    "voice/2892a2f5.mp3": [-22.4, -5.1, -22.74],
    "voice/2894e18c.mp3": [-21.7, -6.8, -23.04],
    "voice/2907ed40.mp3": [-19.2, -7.7, -19.82],
    "voice/2920b1d6.mp3": [-22.5, -6, -22.82],
    "voice/2989c954.mp3": [-21.4, -7.4, -22.03],
    "voice/2994e31f.mp3": [-23.3, -6.9, -24.98],
    "voice/29960080.mp3": [-20.8, -5.9, -21.45],
    "voice/2a94e4b2.mp3": [-22.6, -6, -23.34],
    "voice/2b852b5b.mp3": [-23.5, -6.9, -23.34],
    "voice/2b92a7ae.mp3": [-20.1, -5.8, -21.11],
    "voice/2b94e645.mp3": [-23.6, -7.5, -24.73],
    "voice/2b97e705.mp3": [-22.9, -5.9, -23.49],
    "voice/2be63e78.mp3": [-23.5, -5.6, -23.57],
    "voice/2c92a941.mp3": [-21.6, -5, -21.83],
    "voice/2cd16eb3.mp3": [-21.4, -7.4, -20.92],
    "voice/2d725ac6.mp3": [-22.7, -5.2, -22.64],
    "voice/2dc7fd13.mp3": [-20.5, -5.5, -20.78],
    "voice/2eb8baca.mp3": [-23.5, -5.6, -24.08],
    "voice/2ec7fea6.mp3": [-22.8, -4.4, -23.34],
    "voice/2ec9ff69.mp3": [-20.5, -5.1, -20.69],
    "voice/2f056233.mp3": [-21.3, -7.3, -21.63],
    "voice/3094ee24.mp3": [-22.6, -5.6, -23.27],
    "voice/30c74fd0.mp3": [-21.6, -6.5, -21.59],
    "voice/3132b817.mp3": [-22.1, -5.8, -22.76],
    "voice/3136ad64.mp3": [-22.4, -5.7, -22.72],
    "voice/3194efb7.mp3": [-23.1, -6.5, -24.83],
    "voice/32827db0.mp3": [-21.2, -6.4, -22.3],
    "voice/32ff7038.mp3": [-22.5, -5.3, -22.6],
    "voice/335337b9.mp3": [-19.8, -5.6, -20.94],
    "voice/3377d8b4.mp3": [-22.3, -7, -22.28],
    "voice/338a7075.mp3": [-23.4, -5.3, -23.08],
    "voice/3396103e.mp3": [-23.2, -7.5, -23.47],
    "voice/33ed394e.mp3": [-21.8, -6.6, -23.1],
    "voice/345d3700.mp3": [-20.6, -5.9, -22.32],
    "voice/348e5854.mp3": [-21.5, -6.3, -21.39],
    "voice/34907742.mp3": [-20.6, -6.8, -20.93],
    "voice/359078d5.mp3": [-20.1, -6.1, -20.35],
    "voice/35d0ed52.mp3": [-22.6, -5.6, -23.31],
    "voice/36907a68.mp3": [-22.2, -6.3, -22.49],
    "voice/36e576af.mp3": [-22.8, -6.6, -22.14],
    "voice/37907bfb.mp3": [-21.7, -5.2, -21.87],
    "voice/384b4806.mp3": [-21.4, -6.6, -21.56],
    "voice/38907d8e.mp3": [-22.8, -5.8, -22.82],
    "voice/38a15eec.mp3": [-22.3, -6.1, -22.78],
    "voice/39907f21.mp3": [-22.6, -6.1, -22.3],
    "voice/3a9080b4.mp3": [-21, -5.6, -20.91],
    "voice/3b908247.mp3": [-21.3, -6.5, -21.62],
    "voice/3c5007d8.mp3": [-24, -7, -24.09],
    "voice/3c5d4398.mp3": [-19.4, -4.6, -19.89],
    "voice/3c9083da.mp3": [-19.4, -6.1, -19.87],
    "voice/3d60bc15.mp3": [-20.6, -6.1, -21.86],
    "voice/3d90856d.mp3": [-22.2, -6.9, -22],
    "voice/3dd720cd.mp3": [-21.3, -8.2, -21.4],
    "voice/3e1e3d47.mp3": [-21.3, -5.1, -22.04],
    "voice/3e938990.mp3": [-21.5, -5.5, -21.22],
    "voice/3fa76c43.mp3": [-21, -10.2, -20.62],
    "voice/404acf42.mp3": [-20.8, -5.5, -21.25],
    "voice/41e0706b.mp3": [-23.1, -5.4, -23.13],
    "voice/42d5f0bf.mp3": [-22.3, -6.1, -22.98],
    "voice/42f5baf2.mp3": [-20, -5.7, -20.12],
    "voice/43ad5964.mp3": [-22.4, -5.6, -22.66],
    "voice/45079f65.mp3": [-24.8, -7.5, -25.15],
    "voice/45e98a74.mp3": [-21.8, -5.8, -21.2],
    "voice/45fbcfcc.mp3": [-22.7, -7.1, -22.69],
    "voice/47faedd9.mp3": [-21.5, -5.9, -20.94],
    "voice/486dcfba.mp3": [-21.8, -6.7, -21.54],
    "voice/490b4e47.mp3": [-22.1, -6.3, -24.38],
    "voice/49ab5c0f.mp3": [-23.2, -3.6, -23.32],
    "voice/49f4cad3.mp3": [-22, -5.6, -22.76],
    "voice/4a679ea4.mp3": [-21.9, -5.3, -22.35],
    "voice/4a804dfd.mp3": [-24.3, -6.5, -25.33],
    "voice/4a98c70d.mp3": [-22.8, -6.2, -22.78],
    "voice/4b7d292e.mp3": [-22.5, -6.7, -22.42],
    "voice/4cb1df83.mp3": [-23.3, -5.8, -24.29],
    "voice/4de4a780.mp3": [-21.8, -5.1, -22.59],
    "voice/4e1fca63.mp3": [-21.5, -5.6, -21.57],
    "voice/4eb1ebb3.mp3": [-23.5, -7.1, -23.24],
    "voice/4fb77518.mp3": [-21.5, -6.1, -22.11],
    "voice/509c5b7b.mp3": [-22.1, -5.4, -23.01],
    "voice/5131ba67.mp3": [-21.8, -5.4, -21.75],
    "voice/51753685.mp3": [-22.7, -6.4, -22.67],
    "voice/51b4b8b8.mp3": [-24.5, -5.5, -25.85],
    "voice/52025103.mp3": [-21.9, -5.5, -23.04],
    "voice/5286b435.mp3": [-22.3, -5.7, -21.86],
    "voice/532e0c86.mp3": [-21.1, -5.4, -21.77],
    "voice/54596683.mp3": [-19.4, -6.7, -19.41],
    "voice/557dc640.mp3": [-22.2, -7, -22.32],
    "voice/56455ed3.mp3": [-17.1, -6.3, -17.84],
    "voice/565a0415.mp3": [-24.2, -6.2, -24.88],
    "voice/56a433ea.mp3": [-21.2, -5.9, -21.57],
    "voice/56f85253.mp3": [-22.1, -5.4, -23.89],
    "voice/578ad4fa.mp3": [-20.5, -7.1, -21.87],
    "voice/59005fc4.mp3": [-21.5, -5.9, -21.51],
    "voice/5978a991.mp3": [-24.1, -7.2, -24.5],
    "voice/59d25d3a.mp3": [-23.1, -6.5, -23.23],
    "voice/5a9b26d6.mp3": [-22.4, -6, -22.55],
    "voice/5b076329.mp3": [-19.3, -5.5, -19.4],
    "voice/5b5dcd17.mp3": [-22.1, -5.6, -23.52],
    "voice/5c3f508d.mp3": [-23.4, -5.2, -23.38],
    "voice/5f1bcf26.mp3": [-21.5, -5, -21.59],
    "voice/5f7d0c5d.mp3": [-21, -5.4, -21.6],
    "voice/613159b4.mp3": [-18.3, -7.2, -18.57],
    "voice/614a15a6.mp3": [-21.2, -4.9, -22.3],
    "voice/61a8e2bd.mp3": [-22.5, -5.6, -23.02],
    "voice/61b2ed8b.mp3": [-21.9, -5.4, -22.92],
    "voice/61dbf8d2.mp3": [-23.3, -5.6, -25.32],
    "voice/625bfeec.mp3": [-18.7, -6.4, -18.02],
    "voice/62931bef.mp3": [-20.9, -5.9, -21.12],
    "voice/62ee55ce.mp3": [-21.2, -7.4, -21.07],
    "voice/63090ac9.mp3": [-21.6, -5.3, -21.76],
    "voice/6454e0d8.mp3": [-23.3, -7.1, -22.84],
    "voice/64a05e3f.mp3": [-22.7, -6.4, -22.11],
    "voice/6518e3a2.mp3": [-22.1, -5.3, -22.52],
    "voice/669545a4.mp3": [-20, -5.5, -19.91],
    "voice/672dc411.mp3": [-20.7, -5.4, -20.6],
    "voice/6741a572.mp3": [-19.4, -5.9, -19.91],
    "voice/67876b5f.mp3": [-23.9, -6.7, -24],
    "voice/67974735.mp3": [-17.7, -5.9, -17.64],
    "voice/69c2ac30.mp3": [-23.3, -6.9, -23.48],
    "voice/6a1eeea9.mp3": [-23.3, -5.8, -22.99],
    "voice/6a1f6eab.mp3": [-20.1, -6.2, -19.9],
    "voice/6a5759ec.mp3": [-24, -8.9, -24.18],
    "voice/6bd0f265.mp3": [-22, -4.9, -23.27],
    "voice/6c14778a.mp3": [-22.2, -5.4, -22.5],
    "voice/6cad7184.mp3": [-22.3, -6.3, -21.96],
    "voice/6d5bdbd3.mp3": [-19.8, -7.2, -20.71],
    "voice/6df95e61.mp3": [-70, -5.4, -23.17],
    "voice/6dffff86.mp3": [-22.2, -7.3, -22.27],
    "voice/6ec483bb.mp3": [-21.7, -5.3, -21.91],
    "voice/6edbeeaa.mp3": [-20.3, -5.6, -20.14],
    "voice/6f8eb8f7.mp3": [-22.7, -8.1, -23.64],
    "voice/6fa4d7c6.mp3": [-20.6, -5, -20.29],
    "voice/6fc886ce.mp3": [-21.7, -6.8, -22.16],
    "voice/6fd9be65.mp3": [-21.4, -6.1, -21.38],
    "voice/6feb4cfe.mp3": [-22.7, -5.7, -22.8],
    "voice/707ce337.mp3": [-20.6, -5.7, -21.59],
    "voice/70804c79.mp3": [-23.3, -7.2, -23.41],
    "voice/70d4865e.mp3": [-21.5, -5.2, -21.37],
    "voice/70d84e6e.mp3": [-21, -5.5, -21.23],
    "voice/71534044.mp3": [-23.9, -9.3, -25.56],
    "voice/71be4f14.mp3": [-23.1, -6.1, -22.87],
    "voice/72263a82.mp3": [-22.8, -5.5, -22.98],
    "voice/741b88a8.mp3": [-24.3, -9.7, -24.57],
    "voice/745b3bd8.mp3": [-20.8, -5, -20.54],
    "voice/74662fae.mp3": [-22.1, -5.3, -22.03],
    "voice/762797d3.mp3": [-23.4, -6.9, -24.18],
    "voice/7735c629.mp3": [-20.9, -6.9, -21.7],
    "voice/784a03e9.mp3": [-22.7, -6, -23.68],
    "voice/78756a44.mp3": [-21.7, -5.6, -21.5],
    "voice/78783ab6.mp3": [-20.3, -8.5, -21.66],
    "voice/79fa33ae.mp3": [-22.5, -5.4, -23.26],
    "voice/7a4d1a33.mp3": [-23.6, -5.5, -23.99],
    "voice/7a8955a1.mp3": [-23.1, -6.2, -23.01],
    "voice/7b299b3f.mp3": [-23.2, -5.6, -23.5],
    "voice/7c344eb1.mp3": [-19.5, -5.3, -20.73],
    "voice/7cb8eb2d.mp3": [-23, -5.2, -23.52],
    "voice/7d5de084.mp3": [-21.9, -7.7, -22.69],
    "voice/7d77bf9e.mp3": [-22.4, -6.1, -22.25],
    "voice/7dafa650.mp3": [-24.3, -6.4, -24.21],
    "voice/7ded7677.mp3": [-23.8, -5.4, -23.38],
    "voice/7e7169cf.mp3": [-20.9, -5.1, -23.05],
    "voice/7ed0f053.mp3": [-22.3, -6.5, -21.81],
    "voice/8057f828.mp3": [-21, -5.4, -20.75],
    "voice/81750ec2.mp3": [-23.5, -5.7, -24.57],
    "voice/82309a39.mp3": [-22.2, -5.6, -21.86],
    "voice/82535b07.mp3": [-22.5, -6.4, -22.97],
    "voice/8347e16e.mp3": [-22.9, -5.6, -23.86],
    "voice/83f36812.mp3": [-22.8, -6.3, -22.97],
    "voice/841c193f.mp3": [-22.9, -5.6, -22.7],
    "voice/842ee6ae.mp3": [-23.1, -5.1, -22.99],
    "voice/843deaf4.mp3": [-21.7, -8.5, -22.73],
    "voice/845db4f0.mp3": [-21.9, -8.6, -21.54],
    "voice/855211ec.mp3": [-21.4, -4.6, -21.62],
    "voice/855ae0ab.mp3": [-22.3, -6.7, -23.49],
    "voice/855db683.mp3": [-21.7, -7.6, -22.37],
    "voice/863372f9.mp3": [-70, -5.7, -24.33],
    "voice/865db816.mp3": [-19.3, -6.2, -19.71],
    "voice/86bd474c.mp3": [-21.6, -5.3, -21.39],
    "voice/87529e43.mp3": [-22.5, -5.5, -23.02],
    "voice/87572640.mp3": [-16.4, -5.8, -16.59],
    "voice/875db9a9.mp3": [-20.1, -5.8, -20.56],
    "voice/8787c0d8.mp3": [-22.5, -6.3, -21.88],
    "voice/88012993.mp3": [-22.3, -5.3, -23.72],
    "voice/885dbb3c.mp3": [-23.5, -5.5, -23.65],
    "voice/8881c9b8.mp3": [-19.3, -7.9, -20.39],
    "voice/88cf22f2.mp3": [-25.1, -5.4, -24.98],
    "voice/895dbccf.mp3": [-22.7, -6.3, -22.52],
    "voice/89ea3d9f.mp3": [-20.4, -5, -20.23],
    "voice/8a5dbe62.mp3": [-23.5, -7.4, -24.56],
    "voice/8b5dbff5.mp3": [-22.7, -6.5, -24.73],
    "voice/8b9bec43.mp3": [-22.1, -6.6, -21.94],
    "voice/8bc34f25.mp3": [-22.2, -6.5, -21.58],
    "voice/8c2c5b55.mp3": [-21.5, -4.9, -23.37],
    "voice/8c5dc188.mp3": [-22, -8.2, -21.9],
    "voice/8c7fb52c.mp3": [-22.4, -5.5, -23.18],
    "voice/8d01f7e0.mp3": [-23.1, -5.8, -23.01],
    "voice/8d101d9f.mp3": [-22.4, -5.7, -21.92],
    "voice/8d162755.mp3": [-24.2, -6.6, -24.04],
    "voice/8d5dc31b.mp3": [-21.8, -4.8, -24],
    "voice/8db2f326.mp3": [-19.9, -6.2, -19.9],
    "voice/8e213280.mp3": [-22.8, -6.4, -23.11],
    "voice/8e9617b3.mp3": [-23.3, -6.1, -23.36],
    "voice/8ed700ad.mp3": [-21.5, -5.6, -21.26],
    "voice/8f0ea2ef.mp3": [-18.6, -8, -18.71],
    "voice/8f213413.mp3": [-21.5, -6.1, -21.25],
    "voice/8f8e4c2e.mp3": [-20.7, -5.2, -20.91],
    "voice/902135a6.mp3": [-20, -4.5, -20.18],
    "voice/9079713d.mp3": [-23.5, -5.7, -23.24],
    "voice/91213739.mp3": [-22.7, -6.7, -23.49],
    "voice/922138cc.mp3": [-24.8, -6.7, -25.63],
    "voice/924d5fb0.mp3": [-24.5, -5.9, -24.35],
    "voice/9267daf6.mp3": [-24.6, -6.7, -24.57],
    "voice/93213a5f.mp3": [-20.4, -5.7, -20.84],
    "voice/9334bccc.mp3": [-20.6, -6.1, -22.24],
    "voice/940ee464.mp3": [-25.4, -6.4, -25.53],
    "voice/94213bf2.mp3": [-23.3, -5.8, -23.03],
    "voice/95213d85.mp3": [-22.4, -6.1, -23.11],
    "voice/9536c940.mp3": [-25.1, -6.8, -24.88],
    "voice/9740bc25.mp3": [-22.8, -5.9, -22.74],
    "voice/980142c3.mp3": [-23.3, -5.8, -25.12],
    "voice/9821423e.mp3": [-21.2, -5.7, -20.96],
    "voice/98b8b9d3.mp3": [-23.5, -6.6, -24.67],
    "voice/992143d1.mp3": [-21.8, -5.9, -21.77],
    "voice/994fee5a.mp3": [-24.3, -4.4, -24.1],
    "voice/9aed588f.mp3": [-23.1, -5.5, -23.01],
    "voice/9b833361.mp3": [-20.8, -5.5, -21.9],
    "voice/9bdb4258.mp3": [-23.4, -5.9, -22.95],
    "voice/9bfbcb80.mp3": [-21.9, -7.1, -21.6],
    "voice/9c1ccb5c.mp3": [-21.9, -5.6, -22.01],
    "voice/9c83e081.mp3": [-22.3, -6.1, -23.6],
    "voice/9ce94cfa.mp3": [-21.5, -5.9, -21.11],
    "voice/9d0e5025.mp3": [-20, -5.7, -19.76],
    "voice/9d1cccef.mp3": [-19.7, -5.8, -19.89],
    "voice/9d226df8.mp3": [-23.6, -5.2, -23.4],
    "voice/9dfa15ed.mp3": [-25.2, -5.9, -25.64],
    "voice/9e865863.mp3": [-22.6, -5.5, -22.59],
    "voice/9e909431.mp3": [-22.6, -6.4, -22.82],
    "voice/9ed49faa.mp3": [-21.4, -5.5, -22.14],
    "voice/9f6267fa.mp3": [-24, -7, -23.94],
    "voice/a0085b1a.mp3": [-22.6, -6.3, -22.42],
    "voice/a01cd1a8.mp3": [-23, -5.7, -22.32],
    "voice/a0c772bc.mp3": [-23.3, -5.8, -23.62],
    "voice/a11cd33b.mp3": [-21.6, -5.3, -21.4],
    "voice/a11f11d2.mp3": [-22.2, -6, -22.19],
    "voice/a122f534.mp3": [-24, -4.9, -23.64],
    "voice/a1280619.mp3": [-21.5, -6.8, -20.75],
    "voice/a21cd4ce.mp3": [-21.1, -5.5, -20.89],
    "voice/a21f1365.mp3": [-20.4, -4.9, -20.47],
    "voice/a2ef9283.mp3": [-23.6, -6.1, -23.69],
    "voice/a31cd661.mp3": [-21, -6.5, -21.12],
    "voice/a31f14f8.mp3": [-22.2, -5.9, -22.4],
    "voice/a35ec70f.mp3": [-22, -5.7, -21.98],
    "voice/a3c1bf07.mp3": [-23.1, -6.2, -23.25],
    "voice/a3e0bfcc.mp3": [-23.3, -8.7, -24.42],
    "voice/a41cd7f4.mp3": [-20.9, -7.5, -20.83],
    "voice/a41f168b.mp3": [-22, -5.4, -21.82],
    "voice/a51cd987.mp3": [-21.8, -4.9, -21.8],
    "voice/a51f181e.mp3": [-20.9, -4.7, -20.74],
    "voice/a57eea53.mp3": [-21.2, -5.4, -22.69],
    "voice/a57ff4f3.mp3": [-22.1, -5.4, -22.58],
    "voice/a588da60.mp3": [-22.5, -5.4, -22.1],
    "voice/a5e474c9.mp3": [-19.7, -6.4, -19.72],
    "voice/a61cdb1a.mp3": [-22.1, -6.1, -21.56],
    "voice/a61f19b1.mp3": [-22.4, -5.7, -22.35],
    "voice/a688dbf3.mp3": [-20.4, -5.7, -20.35],
    "voice/a6acb2e2.mp3": [-22.3, -7.7, -22.6],
    "voice/a6bc12f4.mp3": [-22.4, -5.9, -21.86],
    "voice/a6bee1ce.mp3": [-23.1, -6.9, -22.75],
    "voice/a71cdcad.mp3": [-24.2, -6.1, -23.67],
    "voice/a71f1b44.mp3": [-22.6, -5.5, -22.38],
    "voice/a788dd86.mp3": [-23.4, -6.6, -22.22],
    "voice/a78dddea.mp3": [-21.6, -5.8, -21.5],
    "voice/a797e810.mp3": [-20.6, -4.7, -21.16],
    "voice/a81f1cd7.mp3": [-21.7, -5.6, -21.49],
    "voice/a888df19.mp3": [-22.6, -5.9, -21.61],
    "voice/a88b1db0.mp3": [-20.5, -5.9, -21.1],
    "voice/a897e9a3.mp3": [-22.7, -5.3, -22.98],
    "voice/a8bd2b4f.mp3": [-19.7, -6.9, -20.07],
    "voice/a91f1e6a.mp3": [-21.8, -5.6, -21.76],
    "voice/a93882c0.mp3": [-18.5, -5.8, -19.37],
    "voice/a988e0ac.mp3": [-20.3, -6.1, -20.11],
    "voice/a98b1f43.mp3": [-20.5, -6.2, -22.12],
    "voice/a9bbdd85.mp3": [-22.7, -6, -22.13],
    "voice/aa1f1ffd.mp3": [-20.3, -5.4, -20.68],
    "voice/aa88e23f.mp3": [-23.3, -6.1, -22.16],
    "voice/aa94755e.mp3": [-22, -6, -21.82],
    "voice/ab18929b.mp3": [-24.9, -6.3, -25.1],
    "voice/ab384812.mp3": [-22, -5.3, -23.78],
    "voice/ab88e3d2.mp3": [-20.9, -6, -21.2],
    "voice/abe28de6.mp3": [-20.5, -6.5, -21.04],
    "voice/ac0222d4.mp3": [-22.6, -5.9, -23.49],
    "voice/ac88e565.mp3": [-19.9, -6.2, -19.03],
    "voice/ac9a2e86.mp3": [-21.5, -5.5, -22.03],
    "voice/acd9b798.mp3": [-23.8, -7.5, -25.04],
    "voice/ad59b86d.mp3": [-21.3, -5.8, -20.73],
    "voice/ad94d274.mp3": [-21.7, -7.8, -22.64],
    "voice/ad9a3019.mp3": [-21.1, -6.1, -21.44],
    "voice/ada4d63e.mp3": [-22.8, -6.2, -22.71],
    "voice/ae8674b7.mp3": [-22.2, -6.1, -23.39],
    "voice/aea73401.mp3": [-21.7, -7.1, -22.4],
    "voice/af0f3ed1.mp3": [-22.5, -5, -22.56],
    "voice/af_bella/0083960c.mp3": [-21, -8.6, -20.32],
    "voice/af_bella/0250d61f.mp3": [-22.9, -5.9, -21.84],
    "voice/af_bella/03c53b54.mp3": [-22.4, -8.5, -22.3],
    "voice/af_bella/03cf2319.mp3": [-21.8, -9.7, -21.75],
    "voice/af_bella/04102efe.mp3": [-23.8, -4.5, -21.41],
    "voice/af_bella/0415cb16.mp3": [-22.8, -7.8, -21.79],
    "voice/af_bella/041adec8.mp3": [-21.4, -7.9, -21.78],
    "voice/af_bella/0494ff82.mp3": [-20.9, -9.4, -20.19],
    "voice/af_bella/04d208da.mp3": [-70, -12.6, -24.86],
    "voice/af_bella/04ebaa90.mp3": [-21.5, -9.6, -22.23],
    "voice/af_bella/0510ccac.mp3": [-22.2, -6, -21.54],
    "voice/af_bella/0597f594.mp3": [-21.6, -8.1, -21.41],
    "voice/af_bella/05ff517c.mp3": [-21.8, -6.8, -21.7],
    "voice/af_bella/061f98a4.mp3": [-22.7, -4.4, -22.49],
    "voice/af_bella/066660b8.mp3": [-22.1, -6.4, -20.85],
    "voice/af_bella/083da73e.mp3": [-22, -2.9, -21.69],
    "voice/af_bella/08b30fa9.mp3": [-21.1, -7.7, -20.98],
    "voice/af_bella/09252333.mp3": [-22.6, -4.7, -21.6],
    "voice/af_bella/094d4e8a.mp3": [-21.6, -8.2, -21.57],
    "voice/af_bella/095a9baf.mp3": [-22, -10.3, -22.51],
    "voice/af_bella/0994b591.mp3": [-21.8, -3.5, -21.4],
    "voice/af_bella/09fbf703.mp3": [-21.8, -3.6, -21.66],
    "voice/af_bella/0a7d1079.mp3": [-22.1, -5.9, -21.67],
    "voice/af_bella/0b7eed89.mp3": [-21.3, -4.4, -21.31],
    "voice/af_bella/0c12ee50.mp3": [-21, -7.9, -21.08],
    "voice/af_bella/0c4f1094.mp3": [-22, -5.8, -22.56],
    "voice/af_bella/0d12efe3.mp3": [-21.9, -6.5, -21.15],
    "voice/af_bella/0d883abf.mp3": [-23.6, -10.2, -23.44],
    "voice/af_bella/0deede1e.mp3": [-21.3, -10.2, -20.57],
    "voice/af_bella/0e12f176.mp3": [-21.5, -4.7, -20.8],
    "voice/af_bella/0e304e5a.mp3": [-21, -9.6, -20.49],
    "voice/af_bella/0eaf56bf.mp3": [-20.5, -6.6, -20.79],
    "voice/af_bella/0f12f309.mp3": [-22.2, -6.5, -20.94],
    "voice/af_bella/0f1531a0.mp3": [-22.1, -5.3, -21.22],
    "voice/af_bella/0f5503f0.mp3": [-22.1, -5.9, -21.74],
    "voice/af_bella/1012f49c.mp3": [-21.8, -5.5, -20.71],
    "voice/af_bella/10153333.mp3": [-21.7, -5.8, -20.61],
    "voice/af_bella/1033f263.mp3": [-21, -6.4, -21.33],
    "voice/af_bella/1072661b.mp3": [-20.8, -10.7, -20.75],
    "voice/af_bella/108ccade.mp3": [-21.6, -8.7, -20.09],
    "voice/af_bella/1112f62f.mp3": [-22.1, -5.4, -20.9],
    "voice/af_bella/111534c6.mp3": [-22, -6.4, -21.22],
    "voice/af_bella/11243f50.mp3": [-22.3, -4.5, -21.2],
    "voice/af_bella/11f5b7ea.mp3": [-22.8, -10.8, -23.03],
    "voice/af_bella/12004546.mp3": [-23.5, -9.8, -23.57],
    "voice/af_bella/1212f7c2.mp3": [-21.7, -6, -20.63],
    "voice/af_bella/12153659.mp3": [-21.8, -5.4, -20.81],
    "voice/af_bella/121774f0.mp3": [-21.9, -5, -20.76],
    "voice/af_bella/122440e3.mp3": [-22.4, -4.6, -21.09],
    "voice/af_bella/125950d4.mp3": [-21.4, -9, -21.58],
    "voice/af_bella/1312f955.mp3": [-21.3, -4.7, -20.66],
    "voice/af_bella/131537ec.mp3": [-21.7, -4.8, -21.09],
    "voice/af_bella/13177683.mp3": [-22, -4.7, -20.97],
    "voice/af_bella/13244276.mp3": [-22.1, -3.6, -21.1],
    "voice/af_bella/1412fae8.mp3": [-22, -8.1, -21.14],
    "voice/af_bella/1415397f.mp3": [-22, -4.6, -20.95],
    "voice/af_bella/14177816.mp3": [-21.7, -5.1, -20.85],
    "voice/af_bella/14244409.mp3": [-22.6, -5, -21.18],
    "voice/af_bella/142682a0.mp3": [-23.1, -6.8, -21.58],
    "voice/af_bella/1512fc7b.mp3": [-22.4, -4.3, -21.53],
    "voice/af_bella/15153b12.mp3": [-22.2, -4.9, -21.04],
    "voice/af_bella/151779a9.mp3": [-22.2, -5.7, -21.15],
    "voice/af_bella/1519b840.mp3": [-22.6, -4.9, -21.67],
    "voice/af_bella/1524459c.mp3": [-22.2, -5, -21.36],
    "voice/af_bella/15268433.mp3": [-22.5, -4.5, -21.72],
    "voice/af_bella/16153ca5.mp3": [-21.8, -5.5, -20.93],
    "voice/af_bella/16177b3c.mp3": [-21.9, -5.5, -20.83],
    "voice/af_bella/1619b9d3.mp3": [-22.6, -6.5, -21.26],
    "voice/af_bella/1624472f.mp3": [-21.6, -5.9, -20.84],
    "voice/af_bella/1634a5c8.mp3": [-21.8, -8.8, -22.21],
    "voice/af_bella/167b69e9.mp3": [-20.6, -10.5, -20.86],
    "voice/af_bella/168d3b51.mp3": [-21.2, -8.1, -21.33],
    "voice/af_bella/1699c2e1.mp3": [-22.2, -7.7, -21.06],
    "voice/af_bella/17177ccf.mp3": [-21.7, -5.7, -20.79],
    "voice/af_bella/172448c2.mp3": [-21.8, -5, -20.76],
    "voice/af_bella/177b2920.mp3": [-21.3, -6.1, -20.48],
    "voice/af_bella/17e97777.mp3": [-21.7, -7.4, -21.21],
    "voice/af_bella/18177e62.mp3": [-21.3, -5.4, -20.53],
    "voice/af_bella/18244a55.mp3": [-21.7, -4.9, -20.92],
    "voice/af_bella/18d9afcd.mp3": [-22.6, -6.6, -22.37],
    "voice/af_bella/19009685.mp3": [-21.4, -9.4, -21.92],
    "voice/af_bella/1915415e.mp3": [-22.2, -6.1, -21.59],
    "voice/af_bella/19177ff5.mp3": [-22.4, -5.4, -21.42],
    "voice/af_bella/1928c916.mp3": [-22.4, -5.3, -21.74],
    "voice/af_bella/19f447b7.mp3": [-22, -6.4, -21.73],
    "voice/af_bella/1a1542f1.mp3": [-22, -5.7, -21.16],
    "voice/af_bella/1a28caa9.mp3": [-22.5, -6.2, -21.28],
    "voice/af_bella/1c268f38.mp3": [-21.9, -7.1, -21.33],
    "voice/af_bella/1cfe715f.mp3": [-21.1, -9.4, -21.61],
    "voice/af_bella/1d180d44.mp3": [-22.6, -10.2, -22.58],
    "voice/af_bella/1d19c4d8.mp3": [-22.2, -5.4, -21.33],
    "voice/af_bella/1d245234.mp3": [-22.5, -4.3, -21.51],
    "voice/af_bella/1d2690cb.mp3": [-22.6, -5, -21.55],
    "voice/af_bella/1d38dcfb.mp3": [-21.9, -8.8, -21.03],
    "voice/af_bella/1e19c66b.mp3": [-21.8, -6.3, -20.87],
    "voice/af_bella/1e2453c7.mp3": [-22.1, -5.8, -21.07],
    "voice/af_bella/1e252162.mp3": [-22.1, -6.9, -21.44],
    "voice/af_bella/1e26925e.mp3": [-21.7, -4.5, -20.92],
    "voice/af_bella/1f13e175.mp3": [-21.7, -8.6, -21.72],
    "voice/af_bella/1f19c7fe.mp3": [-22, -5.2, -20.96],
    "voice/af_bella/1f2693f1.mp3": [-22, -5.6, -20.93],
    "voice/af_bella/1f28d288.mp3": [-22, -5.6, -20.92],
    "voice/af_bella/1f838a40.mp3": [-22, -10.3, -22.68],
    "voice/af_bella/1f9d0af4.mp3": [-22, -4, -22.24],
    "voice/af_bella/20178afa.mp3": [-22.3, -6.4, -21.14],
    "voice/af_bella/2019c991.mp3": [-22.1, -5.2, -21.06],
    "voice/af_bella/201b6ef4.mp3": [-21.4, -10.3, -20.54],
    "voice/af_bella/2020773e.mp3": [-21.7, -8.3, -20.8],
    "voice/af_bella/20269584.mp3": [-21.9, -5.2, -20.95],
    "voice/af_bella/2028d41b.mp3": [-21.9, -5.3, -20.95],
    "voice/af_bella/205b0978.mp3": [-21.9, -4.5, -21.7],
    "voice/af_bella/20838bd3.mp3": [-22, -8.3, -21.37],
    "voice/af_bella/2098e470.mp3": [-21.7, -5.1, -21.6],
    "voice/af_bella/20a105ef.mp3": [-22.1, -5.6, -21.24],
    "voice/af_bella/21178c8d.mp3": [-22.4, -5.2, -21.51],
    "voice/af_bella/2119cb24.mp3": [-22.4, -4.9, -21.36],
    "voice/af_bella/21269717.mp3": [-22.5, -5.4, -21.35],
    "voice/af_bella/2128d5ae.mp3": [-22.3, -5.1, -21.74],
    "voice/af_bella/21427d0e.mp3": [-22, -6.4, -21.78],
    "voice/af_bella/21838d66.mp3": [-21.5, -5.4, -21.94],
    "voice/af_bella/219297f0.mp3": [-20.8, -7.7, -21.22],
    "voice/af_bella/219cb70c.mp3": [-21.9, -9.4, -22.65],
    "voice/af_bella/21e3f4e7.mp3": [-20.5, -6.6, -21.24],
    "voice/af_bella/2219ccb7.mp3": [-22.1, -5.5, -21.07],
    "voice/af_bella/222698aa.mp3": [-22, -5.4, -20.74],
    "voice/af_bella/2228d741.mp3": [-21.9, -6.4, -21.28],
    "voice/af_bella/22838ef9.mp3": [-21.1, -6.7, -21.37],
    "voice/af_bella/22929983.mp3": [-20.3, -6.8, -20.77],
    "voice/af_bella/229ca184.mp3": [-22.7, -3.1, -21.7],
    "voice/af_bella/2319ce4a.mp3": [-22, -4.4, -20.91],
    "voice/af_bella/23269a3d.mp3": [-21.7, -4.4, -21.02],
    "voice/af_bella/2328d8d4.mp3": [-21.8, -4.6, -20.96],
    "voice/af_bella/2383908c.mp3": [-20.5, -5.8, -21],
    "voice/af_bella/23929b16.mp3": [-20.2, -8.7, -21.4],
    "voice/af_bella/23ac2f0d.mp3": [-21.6, -5.3, -21.67],
    "voice/af_bella/2419cfdd.mp3": [-22.1, -4.8, -20.75],
    "voice/af_bella/2428da67.mp3": [-22, -5.1, -20.99],
    "voice/af_bella/245793a6.mp3": [-22.9, -6.6, -21.85],
    "voice/af_bella/2483921f.mp3": [-20.9, -5.7, -21.5],
    "voice/af_bella/24929ca9.mp3": [-21.4, -7.9, -21.71],
    "voice/af_bella/2494db40.mp3": [-21.7, -5.6, -22.54],
    "voice/af_bella/2528dbfa.mp3": [-22.7, -5.1, -21.45],
    "voice/af_bella/2536b2b9.mp3": [-22.1, -5.3, -21.79],
    "voice/af_bella/254b95d3.mp3": [-21.5, -5.9, -21.73],
    "voice/af_bella/258393b2.mp3": [-21.5, -6.6, -22.08],
    "voice/af_bella/25929e3c.mp3": [-20.9, -6.5, -21.23],
    "voice/af_bella/2594dcd3.mp3": [-21.7, -6, -22.19],
    "voice/af_bella/2628dd8d.mp3": [-22.3, -4.9, -21.1],
    "voice/af_bella/26839545.mp3": [-20.6, -8.4, -21.39],
    "voice/af_bella/26929fcf.mp3": [-20.7, -6.4, -21.07],
    "voice/af_bella/2694de66.mp3": [-22.1, -5.5, -22.44],
    "voice/af_bella/273aa402.mp3": [-22.5, -10.5, -22.39],
    "voice/af_bella/278396d8.mp3": [-21.5, -3.5, -21.38],
    "voice/af_bella/2792a162.mp3": [-20.8, -7.7, -20.6],
    "voice/af_bella/2794dff9.mp3": [-22.1, -5.5, -22.03],
    "voice/af_bella/280067e8.mp3": [-22.4, -8.5, -22.45],
    "voice/af_bella/280740cf.mp3": [-21.6, -8.7, -21.04],
    "voice/af_bella/2883986b.mp3": [-20.9, -6.9, -20.47],
    "voice/af_bella/2892a2f5.mp3": [-21, -7.9, -21.05],
    "voice/af_bella/2894e18c.mp3": [-20.9, -6.6, -22.09],
    "voice/af_bella/2907ed40.mp3": [-23.6, -6.6, -23.35],
    "voice/af_bella/2920b1d6.mp3": [-23, -7.2, -22.29],
    "voice/af_bella/2989c954.mp3": [-20.9, -7.8, -21.99],
    "voice/af_bella/2994e31f.mp3": [-22.2, -7.3, -22.73],
    "voice/af_bella/29960080.mp3": [-22.4, -9.7, -22.27],
    "voice/af_bella/2a94e4b2.mp3": [-21.9, -6.6, -22.22],
    "voice/af_bella/2b92a7ae.mp3": [-21.2, -7, -21.12],
    "voice/af_bella/2b94e645.mp3": [-21.8, -6.4, -22.15],
    "voice/af_bella/2b97e705.mp3": [-21.3, -6.7, -21.66],
    "voice/af_bella/2be63e78.mp3": [-22.5, -7.2, -21.85],
    "voice/af_bella/2c92a941.mp3": [-21.3, -7, -21.5],
    "voice/af_bella/2cd16eb3.mp3": [-22.3, -7.6, -21.31],
    "voice/af_bella/2d725ac6.mp3": [-22.1, -4.6, -21.84],
    "voice/af_bella/2dc7fd13.mp3": [-21.4, -9.5, -21.42],
    "voice/af_bella/2e6828a6.mp3": [-22, -4.4, -21.72],
    "voice/af_bella/2eb8baca.mp3": [-21.1, -4.2, -21.6],
    "voice/af_bella/2ec7fea6.mp3": [-20, -9.4, -20.45],
    "voice/af_bella/2ec9ff69.mp3": [-21.5, -8.1, -22.11],
    "voice/af_bella/2f056233.mp3": [-20.9, -6.8, -21.24],
    "voice/af_bella/2fe365c9.mp3": [-21.9, -4.1, -21.63],
    "voice/af_bella/3039330c.mp3": [-21.5, -4.7, -21.62],
    "voice/af_bella/3094ee24.mp3": [-21, -5.9, -21.9],
    "voice/af_bella/30c74fd0.mp3": [-70, -11.7, -22.59],
    "voice/af_bella/3132b817.mp3": [-23, -7.2, -22.29],
    "voice/af_bella/3136ad64.mp3": [-21.6, -7.4, -21.49],
    "voice/af_bella/3194efb7.mp3": [-21.1, -6.6, -21.96],
    "voice/af_bella/32827db0.mp3": [-21.8, -8.2, -21.75],
    "voice/af_bella/335337b9.mp3": [-21.7, -11.1, -22.28],
    "voice/af_bella/3396103e.mp3": [-23.6, -11.3, -23.26],
    "voice/af_bella/33ed394e.mp3": [-20.5, -7.5, -20.88],
    "voice/af_bella/345d3700.mp3": [-70, -8.5, -22.87],
    "voice/af_bella/348e5854.mp3": [-21.4, -5.7, -21.67],
    "voice/af_bella/34907742.mp3": [-20.9, -7.3, -21.29],
    "voice/af_bella/359078d5.mp3": [-21.3, -7.6, -21.46],
    "voice/af_bella/35d0ed52.mp3": [-22.5, -6.3, -21],
    "voice/af_bella/36907a68.mp3": [-20.8, -6.6, -20.94],
    "voice/af_bella/36e576af.mp3": [-22.5, -3.9, -21.77],
    "voice/af_bella/37907bfb.mp3": [-21.9, -6.3, -21.12],
    "voice/af_bella/38907d8e.mp3": [-21.5, -7.1, -21],
    "voice/af_bella/38a15eec.mp3": [-22.1, -8.6, -21.88],
    "voice/af_bella/39907f21.mp3": [-21.2, -5.7, -20.76],
    "voice/af_bella/3a9080b4.mp3": [-21.7, -6.8, -21.45],
    "voice/af_bella/3b908247.mp3": [-21, -6.6, -21.23],
    "voice/af_bella/3c5007d8.mp3": [-22.1, -6, -20.59],
    "voice/af_bella/3c5d4398.mp3": [-23.5, -11.2, -23.19],
    "voice/af_bella/3c9083da.mp3": [-21.5, -7, -21.47],
    "voice/af_bella/3d60bc15.mp3": [-22.1, -6.4, -22],
    "voice/af_bella/3d90856d.mp3": [-20.7, -6.5, -21.59],
    "voice/af_bella/3dd720cd.mp3": [-22.3, -10.1, -21.34],
    "voice/af_bella/3e1e3d47.mp3": [-23.3, -10.4, -23.7],
    "voice/af_bella/3e938990.mp3": [-22.6, -7.1, -21.61],
    "voice/af_bella/3ec6e3cf.mp3": [-21.4, -4.2, -21.33],
    "voice/af_bella/3fa76c43.mp3": [-22.2, -9.5, -22.51],
    "voice/af_bella/404acf42.mp3": [-22.2, -3.3, -22.25],
    "voice/af_bella/42d5f0bf.mp3": [-22.3, -7.9, -21.75],
    "voice/af_bella/42f5baf2.mp3": [-22.7, -10.9, -22.83],
    "voice/af_bella/45079f65.mp3": [-22.7, -8.1, -22.13],
    "voice/af_bella/45e98a74.mp3": [-22.7, -4.1, -21.79],
    "voice/af_bella/45fbcfcc.mp3": [-22.5, -3.2, -21.86],
    "voice/af_bella/47faedd9.mp3": [-22, -1.2, -21.22],
    "voice/af_bella/486dcfba.mp3": [-21.4, -5.3, -21.23],
    "voice/af_bella/490b4e47.mp3": [-22.8, -10.4, -23.13],
    "voice/af_bella/49ab5c0f.mp3": [-22.1, -4.1, -21.84],
    "voice/af_bella/49f4cad3.mp3": [-21.7, -6.6, -21.07],
    "voice/af_bella/4a679ea4.mp3": [-20.9, -9.2, -21.1],
    "voice/af_bella/4a804dfd.mp3": [-23, -5.3, -21.7],
    "voice/af_bella/4a98c70d.mp3": [-23.4, -8.4, -21.69],
    "voice/af_bella/4cb1df83.mp3": [-21.8, -8.3, -22.52],
    "voice/af_bella/4de4a780.mp3": [-21.7, -3.1, -21.12],
    "voice/af_bella/4e1fca63.mp3": [-22.8, -5.6, -22.39],
    "voice/af_bella/4fb77518.mp3": [-22.3, -9.6, -21.56],
    "voice/af_bella/509c5b7b.mp3": [-21.8, -7.6, -21.86],
    "voice/af_bella/51753685.mp3": [-23.4, -4.8, -22.33],
    "voice/af_bella/51b4b8b8.mp3": [-22.3, -8.5, -22.17],
    "voice/af_bella/52025103.mp3": [-22.7, -8.8, -22.32],
    "voice/af_bella/5286b435.mp3": [-21.5, -6.3, -21.3],
    "voice/af_bella/532e0c86.mp3": [-21.3, -10.9, -21.67],
    "voice/af_bella/56455ed3.mp3": [-21.4, -9.2, -20.92],
    "voice/af_bella/565a0415.mp3": [-22.4, -9.3, -23],
    "voice/af_bella/56a433ea.mp3": [-22.4, -7.9, -21.61],
    "voice/af_bella/56f85253.mp3": [-22, -7.9, -22.31],
    "voice/af_bella/578ad4fa.mp3": [-20.6, -7.4, -21.76],
    "voice/af_bella/59005fc4.mp3": [-21.8, -5.1, -21.22],
    "voice/af_bella/5978a991.mp3": [-22.4, -10.1, -22.37],
    "voice/af_bella/59d25d3a.mp3": [-21.4, -5.1, -21.33],
    "voice/af_bella/5b076329.mp3": [-21.3, -7.4, -21.64],
    "voice/af_bella/5b5dcd17.mp3": [-22.8, -7.4, -22.18],
    "voice/af_bella/5c3f508d.mp3": [-22.2, -5, -21.78],
    "voice/af_bella/5f7d0c5d.mp3": [-21.1, -5.1, -21.17],
    "voice/af_bella/613159b4.mp3": [-19.8, -8.9, -19.6],
    "voice/af_bella/614a15a6.mp3": [-22.6, -9.6, -23.19],
    "voice/af_bella/61a8e2bd.mp3": [-22.6, -9.2, -22.38],
    "voice/af_bella/61b2ed8b.mp3": [-22.7, -5.1, -22.19],
    "voice/af_bella/61dbf8d2.mp3": [-22.1, -9.1, -22.57],
    "voice/af_bella/61f401a2.mp3": [-21.1, -4.7, -21.64],
    "voice/af_bella/625bfeec.mp3": [-21.2, -9.5, -20.33],
    "voice/af_bella/62931bef.mp3": [-22.5, -5.4, -21.95],
    "voice/af_bella/62ee55ce.mp3": [-21.6, -10.6, -21.85],
    "voice/af_bella/63090ac9.mp3": [-22, -5.6, -21.72],
    "voice/af_bella/66551211.mp3": [-22, -4.9, -21.26],
    "voice/af_bella/669545a4.mp3": [-21.2, -4.8, -21.65],
    "voice/af_bella/672dc411.mp3": [-22.6, -5.5, -20.76],
    "voice/af_bella/67876b5f.mp3": [-21.4, -7.9, -21.46],
    "voice/af_bella/67974735.mp3": [-21.4, -9.9, -20.59],
    "voice/af_bella/69c2ac30.mp3": [-21.8, -8, -22.24],
    "voice/af_bella/6a1eeea9.mp3": [-23.6, -5.5, -22.69],
    "voice/af_bella/6a1f6eab.mp3": [-22.6, -7.4, -21.59],
    "voice/af_bella/6a2cabab.mp3": [-21.1, -5.1, -21.15],
    "voice/af_bella/6a5759ec.mp3": [-21, -8.7, -21.36],
    "voice/af_bella/6a9ad7ec.mp3": [-21.9, -5.4, -21.7],
    "voice/af_bella/6bd0f265.mp3": [-21.8, -4.6, -20.48],
    "voice/af_bella/6c14778a.mp3": [-21.5, -10, -21.45],
    "voice/af_bella/6cad7184.mp3": [-22.8, -5.5, -22.47],
    "voice/af_bella/6d5bdbd3.mp3": [-21.9, -9.2, -21.61],
    "voice/af_bella/6df95e61.mp3": [-21.1, -7.3, -21.77],
    "voice/af_bella/6f8eb8f7.mp3": [-21.8, -8.6, -22.31],
    "voice/af_bella/6fa4d7c6.mp3": [-70, -10.7, -22.49],
    "voice/af_bella/6fc886ce.mp3": [-21.2, -2.9, -21.76],
    "voice/af_bella/707ce337.mp3": [-22, -7.8, -22.17],
    "voice/af_bella/70804c79.mp3": [-21.3, -6.1, -21.8],
    "voice/af_bella/71534044.mp3": [-21.9, -9.5, -22.55],
    "voice/af_bella/71be4f14.mp3": [-23.1, -4.8, -22.06],
    "voice/af_bella/72263a82.mp3": [-20.9, -7.1, -21.29],
    "voice/af_bella/745b3bd8.mp3": [-22.4, -6.3, -21.44],
    "voice/af_bella/762797d3.mp3": [-21.1, -9.5, -21.21],
    "voice/af_bella/7735c629.mp3": [-21, -9.4, -21.62],
    "voice/af_bella/784a03e9.mp3": [-22.5, -10.7, -22.93],
    "voice/af_bella/78756a44.mp3": [-22.2, -6.8, -21.75],
    "voice/af_bella/78783ab6.mp3": [-20.6, -8.8, -21.19],
    "voice/af_bella/79fa33ae.mp3": [-22.1, -8.4, -22.71],
    "voice/af_bella/7a8955a1.mp3": [-22.2, -2.4, -21.72],
    "voice/af_bella/7b299b3f.mp3": [-22.1, -6.3, -21.6],
    "voice/af_bella/7c344eb1.mp3": [-21.9, -9.2, -22.45],
    "voice/af_bella/7cb8eb2d.mp3": [-22.5, -7.7, -22.48],
    "voice/af_bella/7ded7677.mp3": [-22.5, -2.2, -22.24],
    "voice/af_bella/7e7169cf.mp3": [-22.2, -8.2, -22.23],
    "voice/af_bella/7f959d91.mp3": [-21.6, -4, -21.26],
    "voice/af_bella/8057f828.mp3": [-22.3, -5.5, -22],
    "voice/af_bella/81750ec2.mp3": [-22.1, -8.6, -22.46],
    "voice/af_bella/82535b07.mp3": [-21.8, -7.1, -22.16],
    "voice/af_bella/8347e16e.mp3": [-21.1, -7.8, -21.92],
    "voice/af_bella/842ee6ae.mp3": [-22.1, -5.6, -21.61],
    "voice/af_bella/843deaf4.mp3": [-22.6, -10.8, -22.08],
    "voice/af_bella/845db4f0.mp3": [-22.2, -10.6, -22.07],
    "voice/af_bella/855ae0ab.mp3": [-21.3, -9.7, -21.32],
    "voice/af_bella/855db683.mp3": [-21.8, -8.6, -22.7],
    "voice/af_bella/863372f9.mp3": [-22.4, -8.4, -21.91],
    "voice/af_bella/865db816.mp3": [-21.8, -9.6, -22.28],
    "voice/af_bella/87572640.mp3": [-21.5, -10.3, -20.58],
    "voice/af_bella/875db9a9.mp3": [-22.3, -10.5, -22.72],
    "voice/af_bella/8787c0d8.mp3": [-23.6, -8, -23],
    "voice/af_bella/88012993.mp3": [-21, -9.2, -21.96],
    "voice/af_bella/885dbb3c.mp3": [-22.4, -3.4, -22.52],
    "voice/af_bella/8881c9b8.mp3": [-21.8, -8.7, -22.38],
    "voice/af_bella/895dbccf.mp3": [-21.3, -6.1, -21.8],
    "voice/af_bella/8a5dbe62.mp3": [-21.8, -8.7, -22.84],
    "voice/af_bella/8b5dbff5.mp3": [-22.2, -8.2, -22.23],
    "voice/af_bella/8b9bec43.mp3": [-21.6, -5.8, -20.94],
    "voice/af_bella/8c2c5b55.mp3": [-21.6, -9, -22.57],
    "voice/af_bella/8c5dc188.mp3": [-22.3, -9.7, -21.44],
    "voice/af_bella/8c7fb52c.mp3": [-22.6, -8.5, -21.51],
    "voice/af_bella/8d01f7e0.mp3": [-22, -6, -22.08],
    "voice/af_bella/8d162755.mp3": [-20.9, -5, -21.17],
    "voice/af_bella/8d5dc31b.mp3": [-21.7, -10.3, -22.04],
    "voice/af_bella/8db2f326.mp3": [-22.3, -8.1, -20.68],
    "voice/af_bella/8e213280.mp3": [-22.1, -4.8, -20.88],
    "voice/af_bella/8e9617b3.mp3": [-23, -6, -22.49],
    "voice/af_bella/8ed700ad.mp3": [-22.8, -5.4, -21.33],
    "voice/af_bella/8f0ea2ef.mp3": [-22.1, -9.1, -21.02],
    "voice/af_bella/8f213413.mp3": [-21.6, -5.1, -20.7],
    "voice/af_bella/8f8e4c2e.mp3": [-22, -10.1, -22.1],
    "voice/af_bella/902135a6.mp3": [-21.7, -5.7, -20.57],
    "voice/af_bella/9079713d.mp3": [-21.4, -6.6, -21.4],
    "voice/af_bella/91213739.mp3": [-22, -4.8, -21.1],
    "voice/af_bella/922138cc.mp3": [-22.2, -4.7, -20.83],
    "voice/af_bella/924d5fb0.mp3": [-21.7, -4.2, -21.74],
    "voice/af_bella/9267daf6.mp3": [-23.5, -3.6, -22.75],
    "voice/af_bella/93213a5f.mp3": [-22.1, -4.4, -20.93],
    "voice/af_bella/9334bccc.mp3": [-21.8, -10, -22.46],
    "voice/af_bella/933a0a7a.mp3": [-21.4, -3.7, -21.34],
    "voice/af_bella/940ee464.mp3": [-21.7, -8.3, -22.02],
    "voice/af_bella/94213bf2.mp3": [-22, -5.1, -20.83],
    "voice/af_bella/95213d85.mp3": [-22.2, -5.1, -21.16],
    "voice/af_bella/980142c3.mp3": [-21.1, -8.6, -21.7],
    "voice/af_bella/9821423e.mp3": [-21.8, -5.8, -20.79],
    "voice/af_bella/98b8b9d3.mp3": [-20.8, -5.4, -21.46],
    "voice/af_bella/992143d1.mp3": [-22, -4.2, -21.39],
    "voice/af_bella/994fee5a.mp3": [-21.3, -5.4, -21.38],
    "voice/af_bella/9aed588f.mp3": [-22.5, -5.9, -22.31],
    "voice/af_bella/9bdb4258.mp3": [-23.4, -5.1, -22.1],
    "voice/af_bella/9c1ccb5c.mp3": [-22.7, -6, -21.14],
    "voice/af_bella/9c83e081.mp3": [-22.9, -4.8, -21.87],
    "voice/af_bella/9d1cccef.mp3": [-22.8, -5.1, -21.69],
    "voice/af_bella/9d226df8.mp3": [-21.7, -6.7, -21.49],
    "voice/af_bella/9dfa15ed.mp3": [-21, -7.3, -21.46],
    "voice/af_bella/9e909431.mp3": [-22.8, -11.9, -23.15],
    "voice/af_bella/9ed49faa.mp3": [-22.2, -9.4, -22.33],
    "voice/af_bella/9fb8800a.mp3": [-22, -5.2, -21.5],
    "voice/af_bella/a01cd1a8.mp3": [-22.5, -4.3, -21.07],
    "voice/af_bella/a05cb44a.mp3": [-21.5, -4.6, -21.67],
    "voice/af_bella/a0c772bc.mp3": [-21, -5.3, -21.19],
    "voice/af_bella/a11cd33b.mp3": [-22.5, -5.1, -21.18],
    "voice/af_bella/a11f11d2.mp3": [-22.5, -4.6, -21.46],
    "voice/af_bella/a122f534.mp3": [-22.6, -6.2, -21.98],
    "voice/af_bella/a1280619.mp3": [-23, -6.2, -20.27],
    "voice/af_bella/a21b4fe1.mp3": [-21.5, -5.3, -21.44],
    "voice/af_bella/a21cd4ce.mp3": [-22.3, -5.4, -20.95],
    "voice/af_bella/a21f1365.mp3": [-22.3, -6, -21.04],
    "voice/af_bella/a2ef9283.mp3": [-20.9, -8.9, -21.13],
    "voice/af_bella/a31cd661.mp3": [-21.9, -4.9, -20.94],
    "voice/af_bella/a31f14f8.mp3": [-21.9, -4.4, -20.9],
    "voice/af_bella/a3e0bfcc.mp3": [-70, -11, -24.35],
    "voice/af_bella/a41cd7f4.mp3": [-21.9, -5.8, -20.91],
    "voice/af_bella/a41f168b.mp3": [-22.5, -5.3, -20.93],
    "voice/af_bella/a51cd987.mp3": [-22.4, -5.1, -21.36],
    "voice/af_bella/a51f181e.mp3": [-22.7, -4.9, -21.18],
    "voice/af_bella/a57eea53.mp3": [-22.2, -8.5, -21.74],
    "voice/af_bella/a57ff4f3.mp3": [-21.7, -5.7, -21.15],
    "voice/af_bella/a588da60.mp3": [-21.4, -6, -20.91],
    "voice/af_bella/a5e474c9.mp3": [-23.2, -10.7, -22.94],
    "voice/af_bella/a61cdb1a.mp3": [-22.2, -5.1, -20.88],
    "voice/af_bella/a61f19b1.mp3": [-22.4, -5, -20.97],
    "voice/af_bella/a688dbf3.mp3": [-21, -7.1, -20.88],
    "voice/af_bella/a6acb2e2.mp3": [-21.7, -10.9, -22.06],
    "voice/af_bella/a6bc12f4.mp3": [-22.2, -2.1, -22.07],
    "voice/af_bella/a71cdcad.mp3": [-22.1, -4.8, -20.82],
    "voice/af_bella/a71f1b44.mp3": [-22.3, -5.1, -20.85],
    "voice/af_bella/a788dd86.mp3": [-21.7, -7.5, -20.94],
    "voice/af_bella/a78dddea.mp3": [-21.6, -5.8, -20.98],
    "voice/af_bella/a797e810.mp3": [-21.7, -7.2, -20.63],
    "voice/af_bella/a81f1cd7.mp3": [-22, -4.7, -20.79],
    "voice/af_bella/a888df19.mp3": [-22.5, -6.6, -21.05],
    "voice/af_bella/a88b1db0.mp3": [-20.5, -5.4, -20.76],
    "voice/af_bella/a897e9a3.mp3": [-22.2, -5.8, -21.08],
    "voice/af_bella/a8bd2b4f.mp3": [-21.8, -9.6, -22.28],
    "voice/af_bella/a91f1e6a.mp3": [-22.4, -4.6, -21.1],
    "voice/af_bella/a93882c0.mp3": [-70, -10.5, -22.37],
    "voice/af_bella/a988e0ac.mp3": [-21.1, -5.9, -21.14],
    "voice/af_bella/a98b1f43.mp3": [-21.3, -6.3, -20.93],
    "voice/af_bella/aa1f1ffd.mp3": [-21.6, -5.1, -20.64],
    "voice/af_bella/aa88e23f.mp3": [-22.1, -6.4, -21.34],
    "voice/af_bella/aa94755e.mp3": [-21.5, -6.2, -21.7],
    "voice/af_bella/ab311149.mp3": [-22, -3.7, -21.89],
    "voice/af_bella/ab88e3d2.mp3": [-21.1, -7.2, -21.58],
    "voice/af_bella/abe28de6.mp3": [-20.3, -7.6, -20.4],
    "voice/af_bella/ac0222d4.mp3": [-22.1, -7.4, -21.98],
    "voice/af_bella/ac88e565.mp3": [-21.9, -7.3, -21.51],
    "voice/af_bella/ac9a2e86.mp3": [-22.5, -5.1, -21.79],
    "voice/af_bella/acd9b798.mp3": [-22.6, -8.3, -22.97],
    "voice/af_bella/ad59b86d.mp3": [-22.7, -5.9, -21.7],
    "voice/af_bella/ad94d274.mp3": [-70, -9.6, -22.45],
    "voice/af_bella/ad9a3019.mp3": [-22.9, -9.6, -21.61],
    "voice/af_bella/ada4d63e.mp3": [-21.2, -8.1, -21],
    "voice/af_bella/ae8674b7.mp3": [-22, -8.6, -22.75],
    "voice/af_bella/af8d674c.mp3": [-21.4, -5.9, -21.72],
    "voice/af_bella/af97f4a8.mp3": [-21.3, -7.8, -20.69],
    "voice/af_bella/afcc7fa1.mp3": [-23.4, -11.8, -23.56],
    "voice/af_bella/aff64466.mp3": [-21.8, -5.8, -22.22],
    "voice/af_bella/b002cd46.mp3": [-23.2, -11.4, -23.2],
    "voice/af_bella/b08b2a48.mp3": [-21.3, -6.9, -21.38],
    "voice/af_bella/b08d68df.mp3": [-20.7, -5.6, -21.45],
    "voice/af_bella/b097f63b.mp3": [-21.7, -7.2, -20.73],
    "voice/af_bella/b18b2bdb.mp3": [-20.7, -7.2, -21.38],
    "voice/af_bella/b197f7ce.mp3": [-22.1, -6.4, -20.58],
    "voice/af_bella/b28b2d6e.mp3": [-21.4, -6.7, -21.1],
    "voice/af_bella/b297f961.mp3": [-21.7, -5.7, -20.16],
    "voice/af_bella/b29a37f8.mp3": [-23.1, -6.5, -21.48],
    "voice/af_bella/b361e085.mp3": [-22.3, -10.5, -22.72],
    "voice/af_bella/b373156b.mp3": [-22.4, -5.7, -21.73],
    "voice/af_bella/b388f06a.mp3": [-20.6, -6.7, -20.98],
    "voice/af_bella/b38b2f01.mp3": [-21.1, -6.6, -21.21],
    "voice/af_bella/b38d6d98.mp3": [-21.8, -5.5, -21.57],
    "voice/af_bella/b397faf4.mp3": [-22.4, -6.3, -20.38],
    "voice/af_bella/b39a398b.mp3": [-22.4, -8.5, -21.36],
    "voice/af_bella/b3a1be2b.mp3": [-21, -8.1, -20.04],
    "voice/af_bella/b3d9fd77.mp3": [-23.5, -9.3, -23.73],
    "voice/af_bella/b3e5e664.mp3": [-21.8, -7.6, -21.62],
    "voice/af_bella/b413cfc7.mp3": [-22.2, -4.6, -21.97],
    "voice/af_bella/b488f1fd.mp3": [-21.3, -6.8, -21.25],
    "voice/af_bella/b48b3094.mp3": [-20.9, -5.3, -20.9],
    "voice/af_bella/b48d6f2b.mp3": [-22.5, -5.2, -21.99],
    "voice/af_bella/b48ef7c8.mp3": [-21.9, -9.2, -22.31],
    "voice/af_bella/b497fc87.mp3": [-22.7, -5.9, -20.78],
    "voice/af_bella/b49a3b1e.mp3": [-22.5, -6.6, -22.14],
    "voice/af_bella/b5096267.mp3": [-21.5, -9.5, -22.21],
    "voice/af_bella/b58b3227.mp3": [-20.9, -7.5, -20.67],
    "voice/af_bella/b58d70be.mp3": [-22.5, -5.2, -21.49],
    "voice/af_bella/b597fe1a.mp3": [-22.1, -6.8, -20.68],
    "voice/af_bella/b59a3cb1.mp3": [-23.3, -7.3, -22.19],
    "voice/af_bella/b66b418a.mp3": [-21.5, -7.6, -22.23],
    "voice/af_bella/b68b33ba.mp3": [-20, -6.1, -20.44],
    "voice/af_bella/b68d7251.mp3": [-21.8, -5.4, -21.71],
    "voice/af_bella/b697ffad.mp3": [-21.4, -6.7, -20.25],
    "voice/af_bella/b69a3e44.mp3": [-21.5, -7.6, -21.22],
    "voice/af_bella/b6ed97b5.mp3": [-21.8, -9.9, -20.9],
    "voice/af_bella/b73e428d.mp3": [-21.4, -8.5, -21.15],
    "voice/af_bella/b785aaf4.mp3": [-22.4, -9.4, -22.2],
    "voice/af_bella/b78b354d.mp3": [-20.4, -6.9, -20.3],
    "voice/af_bella/b78d73e4.mp3": [-21.9, -6.9, -21.91],
    "voice/af_bella/b79a3fd7.mp3": [-22.1, -9.1, -21.3],
    "voice/af_bella/b845709f.mp3": [-22.8, -5.8, -22.08],
    "voice/af_bella/b88d7577.mp3": [-21.3, -5.7, -21.76],
    "voice/af_bella/b89a416a.mp3": [-22.7, -7.8, -21.24],
    "voice/af_bella/b8d30eb7.mp3": [-21.4, -10, -21.93],
    "voice/af_bella/b9612eb2.mp3": [-20.8, -8.5, -20.23],
    "voice/af_bella/b98d770a.mp3": [-21.9, -6.2, -21.7],
    "voice/af_bella/b99a42fd.mp3": [-22.7, -3.3, -21.08],
    "voice/af_bella/ba8d185a.mp3": [-21.7, -3.5, -21.77],
    "voice/af_bella/ba8d789d.mp3": [-22.8, -6.2, -21.96],
    "voice/af_bella/bb2808b6.mp3": [-22.8, -8.3, -20.68],
    "voice/af_bella/bbdcf0eb.mp3": [-21.4, -6.2, -21.5],
    "voice/af_bella/bc1d6430.mp3": [-21.9, -5.5, -20.32],
    "voice/af_bella/bcffe2e5.mp3": [-22.1, -9.1, -21.47],
    "voice/af_bella/bd2ebb8e.mp3": [-21, -8.6, -21.78],
    "voice/af_bella/be51a73d.mp3": [-21.2, -8, -21.89],
    "voice/af_bella/beedca2b.mp3": [-22.3, -10.7, -22.12],
    "voice/af_bella/bfac0575.mp3": [-21.5, -7.8, -22.31],
    "voice/af_bella/bfafb705.mp3": [-22.5, -6.3, -21.95],
    "voice/af_bella/bfff14df.mp3": [-21.5, -10.7, -21.85],
    "voice/af_bella/c0ce7712.mp3": [-21.6, -7.8, -20.84],
    "voice/af_bella/c0da11ee.mp3": [-23.8, -11.7, -23.55],
    "voice/af_bella/c1199c19.mp3": [-21, -6.1, -21.58],
    "voice/af_bella/c17dd0b8.mp3": [-70, -8.4, -22.48],
    "voice/af_bella/c1b3a998.mp3": [-21.7, -7.8, -20.38],
    "voice/af_bella/c1eb9010.mp3": [-21.9, -2.9, -21.62],
    "voice/af_bella/c31c81e0.mp3": [-22.2, -6.4, -21.35],
    "voice/af_bella/c3c2a3e0.mp3": [-22.1, -6.7, -21.69],
    "voice/af_bella/c4ab4cef.mp3": [-21.5, -6.7, -21.52],
    "voice/af_bella/c51a3bdd.mp3": [-21.9, -9.9, -22.75],
    "voice/af_bella/c5740e2f.mp3": [-21.8, -9.8, -21.08],
    "voice/af_bella/c5f24f58.mp3": [-21.4, -6.5, -21.42],
    "voice/af_bella/c67e74d8.mp3": [-20.6, -8.3, -21.38],
    "voice/af_bella/c6a24ff5.mp3": [-22, -10.7, -22.32],
    "voice/af_bella/c7923c07.mp3": [-21, -9, -21.65],
    "voice/af_bella/c7e77640.mp3": [-22.1, -6.1, -21.91],
    "voice/af_bella/c7ed2d1c.mp3": [-22.6, -6.3, -21.7],
    "voice/af_bella/c89222e2.mp3": [-21.9, -6.6, -21.29],
    "voice/af_bella/c968c298.mp3": [-23.6, -11.3, -23.3],
    "voice/af_bella/c9e66a54.mp3": [-21.3, -5.6, -21.18],
    "voice/af_bella/ca5a6166.mp3": [-23.3, -12, -22.77],
    "voice/af_bella/ca7001d5.mp3": [-22.3, -9.4, -21.31],
    "voice/af_bella/caf95f3d.mp3": [-21.9, -7.2, -21.71],
    "voice/af_bella/cb2e749c.mp3": [-22.5, -4.3, -21.84],
    "voice/af_bella/cc45cc88.mp3": [-21.6, -7.6, -21.75],
    "voice/af_bella/cc4bcc86.mp3": [-21.2, -7.7, -22.14],
    "voice/af_bella/cc72d6b2.mp3": [-22.4, -11.1, -22.29],
    "voice/af_bella/cc74dd9c.mp3": [-22.4, -9.4, -21.56],
    "voice/af_bella/cce7580d.mp3": [-21.5, -9.5, -20.72],
    "voice/af_bella/cd0a8941.mp3": [-23, -11.7, -23.75],
    "voice/af_bella/cd69eb13.mp3": [-21.4, -5.7, -20.81],
    "voice/af_bella/cd8260ca.mp3": [-70, -11.8, -22.66],
    "voice/af_bella/cd840fa4.mp3": [-22.4, -4.8, -21.72],
    "voice/af_bella/ce23eea5.mp3": [-21.7, -5.4, -21.79],
    "voice/af_bella/d030cadb.mp3": [-22.6, -8.9, -22.62],
    "voice/af_bella/d1902179.mp3": [-22.4, -9.4, -22.59],
    "voice/af_bella/d1c37e23.mp3": [-21.7, -4.6, -21.9],
    "voice/af_bella/d20d2e7b.mp3": [-21.1, -7.8, -22.02],
    "voice/af_bella/d22fff7f.mp3": [-21.6, -5.2, -21.14],
    "voice/af_bella/d23f7f10.mp3": [-22, -10.3, -22.68],
    "voice/af_bella/d28268a9.mp3": [-22, -8.4, -21.81],
    "voice/af_bella/d28fb7b1.mp3": [-22.2, -10.2, -22.12],
    "voice/af_bella/d2b076b7.mp3": [-22.4, -9.4, -22.59],
    "voice/af_bella/d3dab613.mp3": [-21.4, -12.1, -21.52],
    "voice/af_bella/d43d0d1f.mp3": [-21.6, -5.4, -21.25],
    "voice/af_bella/d4e21b48.mp3": [-21.9, -6.2, -21.51],
    "voice/af_bella/d4e7fcf2.mp3": [-21.9, -6.6, -21.77],
    "voice/af_bella/d6943b2b.mp3": [-21.8, -8.5, -21.65],
    "voice/af_bella/d699969b.mp3": [-22.6, -5.6, -21.53],
    "voice/af_bella/d723495a.mp3": [-21.9, -2.9, -22.01],
    "voice/af_bella/d7d283f3.mp3": [-21.9, -3.1, -21.32],
    "voice/af_bella/d7f45445.mp3": [-23.1, -9.8, -22.62],
    "voice/af_bella/d8bcaa7c.mp3": [-23, -6.9, -22.05],
    "voice/af_bella/d90c833f.mp3": [-22, -4.3, -21.54],
    "voice/af_bella/d92d5dee.mp3": [-22.3, -6.9, -22.55],
    "voice/af_bella/d9ab683a.mp3": [-21.7, -5.7, -22.22],
    "voice/af_bella/d9ba72c4.mp3": [-22.1, -7.5, -22.06],
    "voice/af_bella/d9e63cc8.mp3": [-22, -3.3, -21.51],
    "voice/af_bella/da378b28.mp3": [-22, -8, -21.55],
    "voice/af_bella/db0594af.mp3": [-22.1, -8.1, -21.6],
    "voice/af_bella/db227d2c.mp3": [-23.5, -5.8, -22.2],
    "voice/af_bella/db8e808f.mp3": [-20.6, -8.3, -21.57],
    "voice/af_bella/dbbe4097.mp3": [-70, -10.9, -23.94],
    "voice/af_bella/dbcb362c.mp3": [-22.6, -3.5, -22.06],
    "voice/af_bella/dbd406e6.mp3": [-23.3, -10.2, -23.39],
    "voice/af_bella/dc164301.mp3": [-22.3, -6.2, -21.76],
    "voice/af_bella/dc8e1212.mp3": [-22.5, -9.3, -22.55],
    "voice/af_bella/dce0d46c.mp3": [-23.2, -10.2, -22.96],
    "voice/af_bella/ddf21f20.mp3": [-22.4, -10.9, -22.86],
    "voice/af_bella/de8b75e9.mp3": [-70, -7.8, -22.91],
    "voice/af_bella/de94e525.mp3": [-22.6, -11.9, -22.61],
    "voice/af_bella/df609db2.mp3": [-22.4, -5.4, -21.79],
    "voice/af_bella/dfa658ab.mp3": [-21.9, -6.3, -21.37],
    "voice/af_bella/e11e9c42.mp3": [-21.9, -5.5, -21.56],
    "voice/af_bella/e13f96ad.mp3": [-22.3, -11.1, -22.85],
    "voice/af_bella/e182dd82.mp3": [-22.5, -5.3, -21.89],
    "voice/af_bella/e192129f.mp3": [-21.9, -3.1, -21.71],
    "voice/af_bella/e1eafac7.mp3": [-21.9, -4.4, -21.75],
    "voice/af_bella/e22b40c9.mp3": [-22, -4.8, -21.71],
    "voice/af_bella/e2be4b9c.mp3": [-70, -12.8, -24.72],
    "voice/af_bella/e2d9fc58.mp3": [-22.1, -3.7, -21.65],
    "voice/af_bella/e3496d50.mp3": [-21.1, -6.3, -21.46],
    "voice/af_bella/e364b85d.mp3": [-21.8, -6.7, -22.14],
    "voice/af_bella/e4da9ca9.mp3": [-22.7, -8.3, -22.25],
    "voice/af_bella/e5837502.mp3": [-22.5, -9, -22.27],
    "voice/af_bella/e5ffcf95.mp3": [-21.1, -4.6, -21.15],
    "voice/af_bella/e60d0223.mp3": [-21.3, -7.8, -21.28],
    "voice/af_bella/e6ba873b.mp3": [-21.9, -4.9, -22.38],
    "voice/af_bella/e6ecf0c3.mp3": [-22.6, -5.1, -22.02],
    "voice/af_bella/e6fc72ed.mp3": [-22.4, -2.9, -22.19],
    "voice/af_bella/e7a5e8e6.mp3": [-21.3, -8.4, -21.98],
    "voice/af_bella/e7bb27bb.mp3": [-21.4, -4.1, -21.49],
    "voice/af_bella/e7c50f40.mp3": [-22.1, -4, -22.15],
    "voice/af_bella/e84e19be.mp3": [-21.4, -8, -22.33],
    "voice/af_bella/eb6a8d11.mp3": [-21.6, -5.1, -21.76],
    "voice/af_bella/ebf36c99.mp3": [-70, -7.4, -21.44],
    "voice/af_bella/ec2cc2a6.mp3": [-21.8, -4.4, -21.55],
    "voice/af_bella/ed4df9c4.mp3": [-21.5, -5.1, -21.35],
    "voice/af_bella/ed59cfcd.mp3": [-21.2, -6.8, -20.9],
    "voice/af_bella/ed7ee2f7.mp3": [-22, -9, -22.37],
    "voice/af_bella/edfb9ed4.mp3": [-22.1, -9.8, -22.41],
    "voice/af_bella/efdae227.mp3": [-21.1, -9.2, -21.03],
    "voice/af_bella/f0089712.mp3": [-22.8, -10.8, -22.05],
    "voice/af_bella/f0e0f3e8.mp3": [-70, -7.5, -22.25],
    "voice/af_bella/f1a1bad9.mp3": [-22.6, -8.6, -22.73],
    "voice/af_bella/f1d1eaf1.mp3": [-24.4, -11.5, -24.36],
    "voice/af_bella/f1f6c583.mp3": [-21.9, -4.1, -21.65],
    "voice/af_bella/f1fbf28e.mp3": [-22, -7.4, -22.38],
    "voice/af_bella/f2d1ec84.mp3": [-70, -12.3, -23.63],
    "voice/af_bella/f30f8893.mp3": [-22.2, -5.9, -21.14],
    "voice/af_bella/f33a19bd.mp3": [-21.5, -6.6, -21.48],
    "voice/af_bella/f354bb04.mp3": [-21.4, -6.2, -20.25],
    "voice/af_bella/f3562fd2.mp3": [-21.6, -11.3, -21.45],
    "voice/af_bella/f3aee9b5.mp3": [-21.7, -2.8, -21.71],
    "voice/af_bella/f3fe63a7.mp3": [-22.1, -4.1, -21.87],
    "voice/af_bella/f5728119.mp3": [-22, -8.6, -22.33],
    "voice/af_bella/f653c635.mp3": [-22.6, -10.9, -22.65],
    "voice/af_bella/f66c5e3f.mp3": [-22.8, -9.8, -22.2],
    "voice/af_bella/f6b253e9.mp3": [-21.3, -7.9, -21.46],
    "voice/af_bella/f6ee74e4.mp3": [-70, -10, -21.57],
    "voice/af_bella/f742e79e.mp3": [-70, -6.5, -21.05],
    "voice/af_bella/f7bbba91.mp3": [-21.8, -7.1, -22.05],
    "voice/af_bella/f8da71b3.mp3": [-21.6, -10.6, -22.43],
    "voice/af_bella/f91e8a98.mp3": [-21.1, -4.4, -21.65],
    "voice/af_bella/f976e66a.mp3": [-21.3, -8.3, -22.13],
    "voice/af_bella/f9c2f0e1.mp3": [-21.7, -5.4, -21.82],
    "voice/af_bella/f9ee799d.mp3": [-22.2, -9.4, -22.15],
    "voice/af_bella/fa64af68.mp3": [-21.8, -10.8, -22.01],
    "voice/af_bella/fb1d0eca.mp3": [-20.5, -7.5, -21.69],
    "voice/af_bella/fb98dddb.mp3": [-22, -10.7, -22.43],
    "voice/af_bella/fb9aa856.mp3": [-21.2, -6.9, -21.67],
    "voice/af_bella/fbaf0c35.mp3": [-21.6, -6.4, -21.37],
    "voice/af_bella/fc9e0233.mp3": [-21.6, -5.9, -22.09],
    "voice/af_bella/fcd1fc42.mp3": [-23.1, -11, -22.63],
    "voice/af_bella/fd0b9469.mp3": [-20.9, -7.2, -21.56],
    "voice/af_bella/fdc9af10.mp3": [-22, -7.7, -22.47],
    "voice/af_bella/fde346f6.mp3": [-21.6, -10.6, -21.85],
    "voice/af_bella/fdea02bb.mp3": [-21.8, -8.8, -22.73],
    "voice/af_bella/fe473d6e.mp3": [-22.4, -9.2, -21.12],
    "voice/af_bella/fe986188.mp3": [-21, -5.1, -21.16],
    "voice/af_bella/fec010b0.mp3": [-23.2, -10.4, -22.74],
    "voice/af_bella/ff263c5e.mp3": [-70, -10.3, -22.32],
    "voice/af_bella/ff9097cb.mp3": [-22.4, -7.4, -22.11],
    "voice/af_bella/fff5bd3e.mp3": [-21.2, -9.5, -20.67],
    "voice/af8d674c.mp3": [-21.1, -5, -21.53],
    "voice/af97f4a8.mp3": [-20.9, -6.2, -21.07],
    "voice/afcc7fa1.mp3": [-24.9, -5.8, -25.64],
    "voice/aff64466.mp3": [-22.3, -5.2, -23.55],
    "voice/b002cd46.mp3": [-21.3, -4.7, -22.03],
    "voice/b08b2a48.mp3": [-22.3, -6.7, -22.58],
    "voice/b08d68df.mp3": [-21.7, -5.9, -21.94],
    "voice/b097f63b.mp3": [-21.2, -5.4, -21.07],
    "voice/b18b2bdb.mp3": [-21.8, -4.7, -22.64],
    "voice/b197f7ce.mp3": [-20.5, -6.1, -20.68],
    "voice/b28b2d6e.mp3": [-21.5, -6.7, -21.51],
    "voice/b297f961.mp3": [-23.4, -5.2, -23.07],
    "voice/b29a37f8.mp3": [-23.4, -6.4, -23.11],
    "voice/b361e085.mp3": [-20.1, -5.6, -20.26],
    "voice/b373156b.mp3": [-22.7, -5.9, -22.62],
    "voice/b388f06a.mp3": [-19.4, -5.3, -19.49],
    "voice/b38b2f01.mp3": [-21.5, -7.9, -22.29],
    "voice/b38d6d98.mp3": [-24.4, -5.2, -23.41],
    "voice/b397faf4.mp3": [-22.9, -6.3, -23.05],
    "voice/b39a398b.mp3": [-22.2, -5.2, -22.64],
    "voice/b3a1be2b.mp3": [-21.9, -9, -22.26],
    "voice/b3d9fd77.mp3": [-22.7, -4.7, -23.85],
    "voice/b3e5e664.mp3": [-22.2, -7.3, -22.69],
    "voice/b413cfc7.mp3": [-23.6, -5.2, -23.49],
    "voice/b488f1fd.mp3": [-18.8, -5.5, -18.73],
    "voice/b48b3094.mp3": [-21.4, -5.6, -22.08],
    "voice/b48d6f2b.mp3": [-23.7, -5.6, -23.3],
    "voice/b48ef7c8.mp3": [-23.7, -4.7, -24.17],
    "voice/b497fc87.mp3": [-22.8, -5.8, -23.07],
    "voice/b49a3b1e.mp3": [-22, -6.2, -21.74],
    "voice/b5096267.mp3": [-19.3, -7.2, -19.82],
    "voice/b58b3227.mp3": [-24.5, -5.7, -24.58],
    "voice/b58d70be.mp3": [-24.2, -6.3, -25.52],
    "voice/b597fe1a.mp3": [-23.8, -5.4, -24.16],
    "voice/b59a3cb1.mp3": [-20.5, -5.4, -21.89],
    "voice/b66b418a.mp3": [-22.8, -4.3, -24],
    "voice/b68b33ba.mp3": [-21.5, -6, -22.04],
    "voice/b68d7251.mp3": [-22, -5.5, -22.42],
    "voice/b697ffad.mp3": [-20.4, -4.9, -21.34],
    "voice/b69a3e44.mp3": [-20, -5.3, -20.85],
    "voice/b6ed97b5.mp3": [-20.7, -5.6, -21.56],
    "voice/b73e428d.mp3": [-21.1, -6.2, -21.75],
    "voice/b749f04c.mp3": [-23.8, -4.8, -23.17],
    "voice/b785aaf4.mp3": [-18.5, -5.6, -18.37],
    "voice/b78b354d.mp3": [-21.3, -5.7, -22.01],
    "voice/b78d73e4.mp3": [-22.1, -5.3, -23.05],
    "voice/b79a3fd7.mp3": [-22.3, -5.6, -23.35],
    "voice/b845709f.mp3": [-23.3, -6.3, -23.3],
    "voice/b88d7577.mp3": [-19.9, -5.8, -20.69],
    "voice/b89a416a.mp3": [-24.6, -5.8, -24.59],
    "voice/b8d30eb7.mp3": [-18.1, -5.9, -19.3],
    "voice/b9612eb2.mp3": [-22.1, -4.7, -22.58],
    "voice/b98d770a.mp3": [-22.6, -6, -23.15],
    "voice/b99a42fd.mp3": [-23.1, -5.7, -22.16],
    "voice/ba25b79c.mp3": [-23.6, -6.1, -23.61],
    "voice/ba8d185a.mp3": [-22.6, -4.8, -22.49],
    "voice/ba8d789d.mp3": [-22.7, -5.5, -22.61],
    "voice/bb2808b6.mp3": [-21.4, -7.1, -21.82],
    "voice/bb90c751.mp3": [-19.8, -5.8, -19],
    "voice/bbdcf0eb.mp3": [-24, -5.6, -23.75],
    "voice/bc1d6430.mp3": [-20, -5.4, -20.33],
    "voice/bc2a9531.mp3": [-19.3, -5.9, -19.3],
    "voice/bcffe2e5.mp3": [-18.4, -4.9, -18.69],
    "voice/bd2ebb8e.mp3": [-21.9, -5.6, -23.63],
    "voice/be51a73d.mp3": [-21.7, -6.7, -23.11],
    "voice/beedca2b.mp3": [-20.8, -6.5, -21.12],
    "voice/bf9e26da.mp3": [-22.6, -5.6, -22.12],
    "voice/bfac0575.mp3": [-23.4, -6.1, -24.67],
    "voice/bfafb705.mp3": [-23.9, -5.8, -23.93],
    "voice/bfff14df.mp3": [-19.6, -4.9, -20.24],
    "voice/c0ce2b3d.mp3": [-20.5, -5.5, -20.32],
    "voice/c0ce7712.mp3": [-21.1, -6.5, -21.68],
    "voice/c0da11ee.mp3": [-22.8, -6.1, -23.69],
    "voice/c1199c19.mp3": [-20.9, -6.1, -21.01],
    "voice/c17329e7.mp3": [-20.9, -6.2, -20.86],
    "voice/c17dd0b8.mp3": [-22.3, -6.4, -22.13],
    "voice/c1b3a998.mp3": [-21, -4.9, -22.76],
    "voice/c1eb9010.mp3": [-23.8, -5.8, -23.81],
    "voice/c22b1122.mp3": [-23.2, -7.1, -23.3],
    "voice/c31c81e0.mp3": [-22.1, -6.9, -22.89],
    "voice/c36d92d2.mp3": [-22.9, -5.5, -23.25],
    "voice/c3f21e13.mp3": [-22.2, -5.3, -22.14],
    "voice/c4ab4cef.mp3": [-22.6, -6.1, -22.43],
    "voice/c51a3bdd.mp3": [-22.2, -4.3, -23.76],
    "voice/c5740e2f.mp3": [-22.6, -7.6, -23.65],
    "voice/c5f24f58.mp3": [-21.6, -5.8, -22.3],
    "voice/c67e74d8.mp3": [-20, -7, -21.56],
    "voice/c6a24ff5.mp3": [-24.1, -9.8, -24.47],
    "voice/c748222f.mp3": [-23.1, -5.7, -23.22],
    "voice/c7923c07.mp3": [-25.1, -5.6, -25.01],
    "voice/c7e77640.mp3": [-20.7, -6.8, -21.03],
    "voice/c7ed2d1c.mp3": [-23.1, -5.3, -23.26],
    "voice/c85858f8.mp3": [-19.4, -5.3, -19.04],
    "voice/c968c298.mp3": [-21.8, -5.4, -21.96],
    "voice/c96ecf1a.mp3": [-20.7, -5.1, -22.11],
    "voice/c9e66a54.mp3": [-23.3, -6.8, -23.14],
    "voice/ca5a6166.mp3": [-19.1, -6, -19.23],
    "voice/ca7001d5.mp3": [-21.2, -5.9, -21.83],
    "voice/ca8a4156.mp3": [-24.5, -5.7, -24.27],
    "voice/caf95f3d.mp3": [-25.8, -8.9, -27.07],
    "voice/cb24e257.mp3": [-21.1, -5.8, -21.02],
    "voice/cb2e749c.mp3": [-23.9, -6.4, -23.76],
    "voice/cbfa8ae3.mp3": [-23.7, -5.9, -23.71],
    "voice/cc45cc88.mp3": [-21.9, -5.5, -22.53],
    "voice/cc4bcc86.mp3": [-22.1, -6, -23.45],
    "voice/cc72d6b2.mp3": [-18.5, -8.3, -18.92],
    "voice/cc74dd9c.mp3": [-23, -6.4, -23.07],
    "voice/cce7580d.mp3": [-19.5, -5.5, -19.44],
    "voice/cd0a8941.mp3": [-24.1, -7.4, -25.26],
    "voice/cd69eb13.mp3": [-21.3, -6, -21.11],
    "voice/cd8260ca.mp3": [-22.8, -8.7, -22.88],
    "voice/cd840fa4.mp3": [-23.9, -5.1, -24.1],
    "voice/d030cadb.mp3": [-21.3, -5.2, -21.37],
    "voice/d1902179.mp3": [-20.6, -8.8, -21.27],
    "voice/d1c37e23.mp3": [-24, -5.2, -24.7],
    "voice/d20d2e7b.mp3": [-20.5, -5.1, -21.62],
    "voice/d22fff7f.mp3": [-22, -5.4, -23.03],
    "voice/d23f7f10.mp3": [-23.8, -5.6, -24.58],
    "voice/d28268a9.mp3": [-20.6, -6.2, -21.04],
    "voice/d28fb7b1.mp3": [-19.4, -5.7, -19.73],
    "voice/d2b076b7.mp3": [-21.2, -5.5, -21.75],
    "voice/d3dab613.mp3": [-18.2, -6.5, -18.66],
    "voice/d412fa71.mp3": [-22.7, -5.8, -22.48],
    "voice/d4e21b48.mp3": [-23.4, -4.8, -23.05],
    "voice/d4e23074.mp3": [-23.6, -5.5, -23.6],
    "voice/d4e7fcf2.mp3": [-24.4, -6.2, -25.75],
    "voice/d68aa22b.mp3": [-23.5, -5.5, -23.69],
    "voice/d6943b2b.mp3": [-19.9, -6.3, -20.92],
    "voice/d7d283f3.mp3": [-21.2, -5.8, -20.97],
    "voice/d7d6e8c5.mp3": [-21.9, -5.6, -21.78],
    "voice/d7f45445.mp3": [-20.5, -7.7, -21.67],
    "voice/d8bcaa7c.mp3": [-23.1, -6.5, -22.94],
    "voice/d92d5dee.mp3": [-23.6, -6, -24.03],
    "voice/d980825c.mp3": [-20.3, -5.9, -20.24],
    "voice/d9ab683a.mp3": [-24.4, -6.9, -25.53],
    "voice/d9ba72c4.mp3": [-21.5, -6.6, -21.66],
    "voice/d9cba173.mp3": [-19, -5.7, -19.45],
    "voice/d9e63cc8.mp3": [-23.2, -5.9, -22.85],
    "voice/da378b28.mp3": [-21, -5.5, -21.06],
    "voice/db0594af.mp3": [-20.1, -5.2, -19.95],
    "voice/db227d2c.mp3": [-19.2, -6.8, -19.58],
    "voice/db8e808f.mp3": [-23.7, -5.4, -25.44],
    "voice/dbbe4097.mp3": [-20.1, -5, -19.99],
    "voice/dbcb362c.mp3": [-21.6, -6.2, -21.45],
    "voice/dbd406e6.mp3": [-21.3, -5.5, -22],
    "voice/dbf8164f.mp3": [-23.8, -6.6, -24.03],
    "voice/dc164301.mp3": [-23.6, -4.6, -23.56],
    "voice/dc6f77da.mp3": [-22, -5.4, -21.77],
    "voice/dc778856.mp3": [-20.7, -5.4, -20.49],
    "voice/dc8e1212.mp3": [-19.2, -5.4, -19.42],
    "voice/dce0d46c.mp3": [-22.4, -5.8, -22.17],
    "voice/ddf21f20.mp3": [-21.8, -8.4, -22.59],
    "voice/de8b75e9.mp3": [-20.2, -5.5, -20.25],
    "voice/de94e525.mp3": [-22.3, -5.3, -22.54],
    "voice/df609db2.mp3": [-17.6, -5.9, -16.85],
    "voice/dfa658ab.mp3": [-23.7, -6.1, -23.14],
    "voice/e11e9c42.mp3": [-23.2, -6.1, -23.07],
    "voice/e13f96ad.mp3": [-20.6, -7.3, -21.81],
    "voice/e182dd82.mp3": [-23.6, -4.6, -23.54],
    "voice/e192129f.mp3": [-22.3, -6.8, -22.16],
    "voice/e1eafac7.mp3": [-20, -7.4, -20.23],
    "voice/e24efe71.mp3": [-22.6, -6.6, -22.33],
    "voice/e2be4b9c.mp3": [-22.6, -4.8, -23.5],
    "voice/e2d9fc58.mp3": [-21.8, -6.8, -21.7],
    "voice/e2ebad3e.mp3": [-20.8, -5.8, -20.53],
    "voice/e3496d50.mp3": [-21.3, -6.7, -21.19],
    "voice/e364b85d.mp3": [-22.2, -7.7, -23.9],
    "voice/e4da9ca9.mp3": [-20.9, -6, -21.63],
    "voice/e5837502.mp3": [-21.7, -6.2, -21.99],
    "voice/e5ffcf95.mp3": [-22.6, -6.2, -22.6],
    "voice/e60d0223.mp3": [-22.4, -7.5, -22.85],
    "voice/e6497f27.mp3": [-21.3, -6.3, -21.14],
    "voice/e6ba873b.mp3": [-22.9, -5.8, -23.52],
    "voice/e6ecf0c3.mp3": [-23, -6, -22.85],
    "voice/e6fc72ed.mp3": [-19.7, -6.4, -19.79],
    "voice/e7a5e8e6.mp3": [-21.6, -7.7, -22.94],
    "voice/e7bb27bb.mp3": [-20.9, -5.6, -20.97],
    "voice/e7c50f40.mp3": [-20, -5.5, -20.9],
    "voice/e84e19be.mp3": [-22.4, -5.8, -23.24],
    "voice/e8d1a82e.mp3": [-21.2, -6.3, -21.31],
    "voice/eb6a8d11.mp3": [-22.4, -6.2, -22.48],
    "voice/ebf36c99.mp3": [-21.1, -5.6, -21.77],
    "voice/ec2cc2a6.mp3": [-24, -6.4, -24.6],
    "voice/ecb77587.mp3": [-22.4, -5.6, -21.98],
    "voice/ed59cfcd.mp3": [-20.9, -5.5, -21.09],
    "voice/ed7ee2f7.mp3": [-20.2, -5.5, -20.94],
    "voice/edfb9ed4.mp3": [-19.6, -6.3, -21.05],
    "voice/efdae227.mp3": [-20.8, -5.9, -21.87],
    "voice/efe3465f.mp3": [-23.7, -6.3, -23.82],
    "voice/f0089712.mp3": [-20.8, -5.7, -21.61],
    "voice/f0e0f3e8.mp3": [-70, -8, -23.72],
    "voice/f1a1bad9.mp3": [-20.9, -6.3, -21.76],
    "voice/f1d1eaf1.mp3": [-21.4, -8.9, -22.18],
    "voice/f1f6c583.mp3": [-23.1, -4.7, -23.07],
    "voice/f1fbf28e.mp3": [-22.3, -6.9, -23.26],
    "voice/f2d1ec84.mp3": [-21.7, -5.9, -22.42],
    "voice/f30f8893.mp3": [-19.4, -6.5, -19.91],
    "voice/f354bb04.mp3": [-23.5, -7.1, -23.32],
    "voice/f3562fd2.mp3": [-20.2, -7.4, -20.9],
    "voice/f3aee9b5.mp3": [-22.1, -6.1, -22.15],
    "voice/f3e68807.mp3": [-21.3, -6, -21.47],
    "voice/f3fe63a7.mp3": [-23.7, -6.1, -23.41],
    "voice/f5728119.mp3": [-22.8, -6, -23.49],
    "voice/f653c635.mp3": [-70, -5.8, -23.33],
    "voice/f66c5e3f.mp3": [-20.7, -4.3, -21.88],
    "voice/f674979f.mp3": [-21.4, -5.9, -21.27],
    "voice/f6b1db0e.mp3": [-21.7, -6, -21.48],
    "voice/f6b253e9.mp3": [-24.6, -7.6, -24.92],
    "voice/f6ee74e4.mp3": [-70, -5, -21.94],
    "voice/f70fbfbc.mp3": [-21.7, -8.2, -21.62],
    "voice/f742e79e.mp3": [-23.4, -5.9, -24.06],
    "voice/f7bbba91.mp3": [-21, -5.6, -22.08],
    "voice/f88e063c.mp3": [-23.1, -6.3, -23.74],
    "voice/f8da71b3.mp3": [-21.4, -6, -22.65],
    "voice/f976e66a.mp3": [-19.4, -5.8, -20.63],
    "voice/f9ee799d.mp3": [-23.2, -8.2, -24.36],
    "voice/fa64af68.mp3": [-21, -8.8, -22.21],
    "voice/fb1d0eca.mp3": [-21.8, -5.3, -22.84],
    "voice/fb98dddb.mp3": [-22.2, -7.6, -22.96],
    "voice/fb9aa856.mp3": [-23.6, -6.2, -23.62],
    "voice/fbaf0c35.mp3": [-20.7, -5.6, -20.9],
    "voice/fc9e0233.mp3": [-21.1, -5.6, -22.3],
    "voice/fcd1fc42.mp3": [-17.9, -5.1, -17.98],
    "voice/fd0b9469.mp3": [-20.5, -5.7, -21.01],
    "voice/fd4c05e9.mp3": [-22.2, -6.1, -22.2],
    "voice/fdc9af10.mp3": [-20.8, -6.8, -21.69],
    "voice/fde346f6.mp3": [-19.5, -5.9, -19.92],
    "voice/fdea02bb.mp3": [-21.8, -6.3, -22.87],
    "voice/fe473d6e.mp3": [-23, -11.4, -23.01],
    "voice/fe986188.mp3": [-23.8, -5, -23.85],
    "voice/fec010b0.mp3": [-20.7, -7.7, -21.08],
    "voice/ff263c5e.mp3": [-23.6, -4.9, -25.33],
    "voice/ff9097cb.mp3": [-20.3, -6, -20.85],
    "voice/fff5bd3e.mp3": [-22.8, -6.1, -22.97],
    "voice/7621bd96.mp3": [-22.6, -5.6, -24.56],
    "voice/1b6ea642.mp3": [-21.4, -5.9, -21.34],
    "voice/c4e005b2.mp3": [-24.2, -6.7, -24.81],
    "voice/842aa816.mp3": [-23.8, -5.3, -22.72],
    "voice/cb003411.mp3": [-23.6, -6.4, -23.91],
    "voice/754879e5.mp3": [-20.5, -5.6, -20.59],
    "voice/e684c2df.mp3": [-24.9, -6.7, -25.18],
    "voice/9769616f.mp3": [-21.4, -8.6, -21.39],
    "voice/5a8fba55.mp3": [-20.8, -5.4, -21.22],
    "voice/bdb8327b.mp3": [-22, -6.3, -22.51],
    "voice/95e49de8.mp3": [-22.6, -5.3, -21.75],
    "voice/3c70a595.mp3": [-23.1, -5.8, -23.02],
    "voice/8575c7e8.mp3": [-22.1, -8.2, -21.71],
    "voice/dd931c4d.mp3": [-22.4, -6.2, -22.95],
    "voice/003a6a70.mp3": [-22.4, -7.6, -22.29],
    "voice/003b3ffc.mp3": [-22.5, -6.2, -22.16],
    "voice/0048f352.mp3": [-22.5, -5.6, -22.07],
    "voice/00572ee0.mp3": [-25.9, -5.5, -24.74],
    "voice/005b2dbc.mp3": [-23.4, -6.9, -23.47],
    "voice/009d604d.mp3": [-21.9, -5, -21.84],
    "voice/00a998fd.mp3": [-23.3, -5, -23.07],
    "voice/01592959.mp3": [-24.7, -6.4, -24.6],
    "voice/0196c014.mp3": [-22.6, -7.8, -22.5],
    "voice/01ae65da.mp3": [-23, -6.6, -23.37],
    "voice/01aea0e0.mp3": [-25.1, -6.6, -24.72],
    "voice/01e9e01e.mp3": [-20.4, -5.5, -20.53],
    "voice/0201bffb.mp3": [-21.3, -5.8, -21.23],
    "voice/02cd93d1.mp3": [-23.2, -5.5, -22.69],
    "voice/02cebc5f.mp3": [-22.6, -6.2, -22.59],
    "voice/02ffcee9.mp3": [-22.6, -5.3, -22.21],
    "voice/03611bde.mp3": [-22.5, -6.6, -22.96],
    "voice/04642555.mp3": [-22.6, -6.4, -22.46],
    "voice/04b1062c.mp3": [-22.2, -5.5, -21.94],
    "voice/04c922d8.mp3": [-23.2, -4.8, -22.99],
    "voice/04f694a4.mp3": [-22.9, -7.6, -22.5],
    "voice/053bdbba.mp3": [-22.3, -5.5, -22.25],
    "voice/05ba2808.mp3": [-22.8, -6.5, -22.76],
    "voice/05c33651.mp3": [-23.6, -6.1, -23.18],
    "voice/05e34d1e.mp3": [-22.5, -4.8, -22.53],
    "voice/06035c18.mp3": [-20.9, -6.3, -20.98],
    "voice/0622dc47.mp3": [-23.6, -5.8, -23],
    "voice/0650c589.mp3": [-25.4, -4.9, -24.35],
    "voice/0665757f.mp3": [-26.6, -6.2, -26.98],
    "voice/06a46ccc.mp3": [-22.7, -6.6, -22.28],
    "voice/0829f7e5.mp3": [-25.5, -5.3, -25.03],
    "voice/08318c82.mp3": [-21.5, -7, -21.8],
    "voice/08a21b03.mp3": [-24.4, -6.9, -24.27],
    "voice/09040808.mp3": [-20.6, -6.6, -21.12],
    "voice/09b22fe4.mp3": [-24.2, -6.9, -24.04],
    "voice/09e02148.mp3": [-21.8, -5.6, -21.81],
    "voice/0a05d454.mp3": [-22.3, -6.6, -22.18],
    "voice/0a2f8500.mp3": [-22.7, -5.8, -22.19],
    "voice/0a827107.mp3": [-22.1, -7.7, -22.09],
    "voice/0b35c558.mp3": [-25.4, -5.3, -25.74],
    "voice/0b5d4551.mp3": [-21.8, -6.8, -22.02],
    "voice/0b6575c6.mp3": [-22.8, -5.1, -23.03],
    "voice/0b97fe80.mp3": [-20, -6.6, -19.93],
    "voice/0c018158.mp3": [-23.6, -6, -23.27],
    "voice/0c219c0e.mp3": [-21.1, -5.3, -21.41],
    "voice/0ca72653.mp3": [-22.3, -5.3, -22.15],
    "voice/0ccd0b93.mp3": [-22.9, -6.8, -22.92],
    "voice/0cdd7741.mp3": [-20.8, -8.4, -21.08],
    "voice/0d4a82fa.mp3": [-23.3, -6.7, -22.72],
    "voice/0d4e6336.mp3": [-22.1, -5.1, -22.32],
    "voice/0d5a7281.mp3": [-21.8, -5.6, -21.6],
    "voice/0d73f662.mp3": [-21.1, -6.3, -21.37],
    "voice/0d74f1c0.mp3": [-23.2, -5.1, -23.18],
    "voice/0dcac25f.mp3": [-20.6, -5.1, -20.84],
    "voice/0de9ab16.mp3": [-22.8, -5.1, -22.84],
    "voice/0e00ef7e.mp3": [-20.7, -5.7, -20.64],
    "voice/0e31b2ad.mp3": [-22.5, -5.6, -21.94],
    "voice/0e670355.mp3": [-22.5, -6.9, -21.99],
    "voice/0eb814aa.mp3": [-21.4, -5.9, -21.49],
    "voice/0ebe6059.mp3": [-21.7, -5.6, -21.24],
    "voice/0ec584fe.mp3": [-24.1, -5.9, -24.35],
    "voice/0f260d28.mp3": [-25.3, -5.8, -25.56],
    "voice/0fe483e5.mp3": [-22.2, -4.9, -22.27],
    "voice/104479fd.mp3": [-22.3, -5.7, -21.94],
    "voice/105ada36.mp3": [-21.7, -6.2, -21.11],
    "voice/105c9e4d.mp3": [-21.8, -5.4, -21.92],
    "voice/107724c6.mp3": [-21.4, -7, -21.51],
    "voice/11325099.mp3": [-23, -6.2, -23.14],
    "voice/11441433.mp3": [-24.6, -7.3, -24.29],
    "voice/11ebba4f.mp3": [-22.5, -5.3, -22.64],
    "voice/11f20e40.mp3": [-23, -6.6, -23.24],
    "voice/121dc58b.mp3": [-22.8, -6.8, -22.69],
    "voice/12535470.mp3": [-22.1, -6, -22.54],
    "voice/12b61d02.mp3": [-20.9, -6.8, -20.84],
    "voice/12c42057.mp3": [-21.9, -6.1, -21.73],
    "voice/12e0f0ac.mp3": [-25, -6, -24.57],
    "voice/137934c5.mp3": [-21.5, -5.6, -21.52],
    "voice/14494ee2.mp3": [-21.6, -7.1, -21.76],
    "voice/144ee128.mp3": [-22.1, -5.8, -21.63],
    "voice/144f183d.mp3": [-20.5, -7.5, -21],
    "voice/1472471d.mp3": [-19.8, -6.1, -19.96],
    "voice/14b24881.mp3": [-21, -5.6, -21.13],
    "voice/14c4bd72.mp3": [-22.4, -7.4, -22.47],
    "voice/1539bce1.mp3": [-21.5, -7, -21.21],
    "voice/154ea79b.mp3": [-21.3, -7, -20.86],
    "voice/15c352d1.mp3": [-20.9, -8.3, -20.24],
    "voice/15f33008.mp3": [-22.3, -5.7, -22.46],
    "voice/161d79e0.mp3": [-20.4, -5.2, -20.39],
    "voice/1632ef05.mp3": [-22.7, -6.8, -21.79],
    "voice/166d4d36.mp3": [-22.4, -5.8, -22.48],
    "voice/1682420d.mp3": [-21.5, -5.6, -21.11],
    "voice/169064db.mp3": [-22.9, -6, -22.63],
    "voice/16a155a9.mp3": [-22.9, -6.9, -22.74],
    "voice/16f4de63.mp3": [-21.5, -6, -21.53],
    "voice/174c3c7a.mp3": [-21.1, -5.3, -21.57],
    "voice/174c7325.mp3": [-22.2, -5.8, -21.89],
    "voice/17544491.mp3": [-22.8, -5.9, -23.27],
    "voice/17a4082e.mp3": [-22.5, -5.8, -22.72],
    "voice/17d84ff4.mp3": [-22.9, -5.6, -22.56],
    "voice/17eb163f.mp3": [-22.8, -5.1, -22.73],
    "voice/17ee4fc2.mp3": [-22.6, -5.9, -22.72],
    "voice/180f5110.mp3": [-22.6, -6, -22.54],
    "voice/18276194.mp3": [-25.1, -5.7, -24.9],
    "voice/186055f3.mp3": [-23.3, -7.3, -23.38],
    "voice/189620b4.mp3": [-22.4, -5.7, -22.35],
    "voice/18ad6b34.mp3": [-23.2, -5.1, -23.11],
    "voice/19779f5d.mp3": [-22, -4.7, -21.47],
    "voice/199320f6.mp3": [-22.4, -5.7, -22.81],
    "voice/1a2e2068.mp3": [-23.2, -6.7, -23.11],
    "voice/1aad76a8.mp3": [-22.5, -6.3, -22.54],
    "voice/1ac34f9d.mp3": [-22.7, -7.5, -22.77],
    "voice/1b1878d7.mp3": [-23.1, -5.3, -23.2],
    "voice/1bc1b243.mp3": [-23.7, -6.3, -23.77],
    "voice/1c110d67.mp3": [-21.4, -6.7, -20.72],
    "voice/1c3e69e2.mp3": [-22.6, -5.2, -22.23],
    "voice/1c58b580.mp3": [-23.3, -6.1, -22.91],
    "voice/1c5c1eb4.mp3": [-22, -5.9, -22.04],
    "voice/1cd6f72b.mp3": [-23, -6.3, -23.51],
    "voice/1d11d410.mp3": [-23.1, -5.5, -23.6],
    "voice/1d43daa5.mp3": [-20.6, -7.1, -20.74],
    "voice/1d5c8532.mp3": [-23.7, -6.5, -23.63],
    "voice/1dbff411.mp3": [-23.1, -7.6, -22.97],
    "voice/1defdfa3.mp3": [-24.2, -6.2, -24.02],
    "voice/1e0a3e57.mp3": [-24, -6.9, -23.63],
    "voice/1e2a24ec.mp3": [-23.4, -5.3, -23.14],
    "voice/1e6d123d.mp3": [-22.4, -6.1, -22.27],
    "voice/1ebe3d2f.mp3": [-22.1, -5.8, -21.91],
    "voice/1ef7e14e.mp3": [-22.4, -5.8, -22.56],
    "voice/1f33722d.mp3": [-25.2, -6.4, -25.59],
    "voice/1f4a2e1e.mp3": [-21.3, -5.7, -21.59],
    "voice/1fa514c2.mp3": [-23.9, -5.2, -23.59],
    "voice/1fc730c7.mp3": [-21.4, -5.8, -21.44],
    "voice/1fca3c22.mp3": [-20.7, -4.6, -20.6],
    "voice/202b4b07.mp3": [-21.1, -6.2, -21.37],
    "voice/20431cdf.mp3": [-22.2, -6.3, -22.08],
    "voice/20534697.mp3": [-22.8, -6.2, -22.24],
    "voice/20851f0e.mp3": [-23.6, -6.2, -22.72],
    "voice/20a73755.mp3": [-22.6, -8.6, -22.93],
    "voice/21242fce.mp3": [-21.5, -6.9, -21.49],
    "voice/21aea3c2.mp3": [-24.5, -5.4, -24.44],
    "voice/21c2ad99.mp3": [-23.8, -4.9, -23.6],
    "voice/21f9e116.mp3": [-21.8, -6.5, -21.69],
    "voice/22359c04.mp3": [-23.7, -6.7, -22.88],
    "voice/2260fea0.mp3": [-22.5, -6, -22.85],
    "voice/22806d8d.mp3": [-24.5, -5, -24.28],
    "voice/22b25bed.mp3": [-20.8, -6.6, -20.09],
    "voice/22d92c8f.mp3": [-22.7, -5.1, -23.1],
    "voice/2332ed1a.mp3": [-22, -5, -22.22],
    "voice/23ac1edb.mp3": [-22.9, -5.1, -22.86],
    "voice/23b9e37d.mp3": [-22.2, -6.8, -21.23],
    "voice/23e9aab5.mp3": [-22.2, -6.7, -22.24],
    "voice/24307d57.mp3": [-22.4, -6.3, -22.11],
    "voice/249bb543.mp3": [-22.9, -5.9, -23.03],
    "voice/24bcf068.mp3": [-21.4, -5.9, -21.58],
    "voice/24dbdb45.mp3": [-23.4, -4.9, -23.09],
    "voice/24fad3cb.mp3": [-20.9, -5.4, -20.79],
    "voice/255e843b.mp3": [-23.6, -5.7, -23.56],
    "voice/26384838.mp3": [-24.5, -5.2, -23.56],
    "voice/2668a1d3.mp3": [-24.3, -5.9, -23.38],
    "voice/269650cf.mp3": [-19.9, -6.8, -19.99],
    "voice/26f06193.mp3": [-21, -6.3, -21.04],
    "voice/27869fda.mp3": [-25, -5.6, -25.17],
    "voice/27cad565.mp3": [-21.9, -5.8, -22.42],
    "voice/27f38835.mp3": [-23, -6.4, -23.08],
    "voice/27f7e027.mp3": [-21, -5.6, -21.63],
    "voice/28128bd9.mp3": [-22, -5, -21.89],
    "voice/2843063f.mp3": [-22.6, -6.5, -22.43],
    "voice/287457f4.mp3": [-22.9, -6.7, -23.12],
    "voice/28d889d3.mp3": [-20.8, -5.3, -20.8],
    "voice/299c9e82.mp3": [-23, -6, -23.4],
    "voice/29d8b824.mp3": [-21.1, -6, -21],
    "voice/29f12774.mp3": [-25.1, -4.9, -24.59],
    "voice/2a0e7ed2.mp3": [-21.4, -5.8, -20.82],
    "voice/2a18972f.mp3": [-25.6, -5.4, -25.35],
    "voice/2a4598d0.mp3": [-23.1, -6.5, -23.29],
    "voice/2a735d73.mp3": [-22.6, -6.5, -22.02],
    "voice/2abaf2f3.mp3": [-21.5, -6, -21.67],
    "voice/2aee9a4b.mp3": [-23.8, -5.7, -23.53],
    "voice/2af8d6cc.mp3": [-24.5, -6, -23.61],
    "voice/2b0546ff.mp3": [-23.2, -7, -22.77],
    "voice/2c2da967.mp3": [-21.8, -5.8, -21.83],
    "voice/2c42c69d.mp3": [-24.5, -5.6, -24.16],
    "voice/2ca909ea.mp3": [-25, -5.4, -25.04],
    "voice/2cc6358f.mp3": [-20.7, -4.9, -20.59],
    "voice/2cc65fb2.mp3": [-23.4, -5.2, -23.97],
    "voice/2d41ca07.mp3": [-23.3, -7.3, -23.63],
    "voice/2d45cfaa.mp3": [-22.6, -5.3, -22.5],
    "voice/2d663f58.mp3": [-23.2, -7.4, -23.26],
    "voice/2d696b05.mp3": [-21.5, -6.5, -21.43],
    "voice/2db238e5.mp3": [-23, -6.2, -22.52],
    "voice/2ddc4155.mp3": [-22.7, -5.6, -22.74],
    "voice/2debe8fb.mp3": [-21.4, -5.9, -20.53],
    "voice/2e01cda9.mp3": [-23.5, -7.2, -23.01],
    "voice/2e104ff0.mp3": [-21.9, -6.6, -21.94],
    "voice/2e4d6617.mp3": [-22.9, -5.6, -23.17],
    "voice/2ea9116b.mp3": [-21.1, -5.9, -21.49],
    "voice/2eed421e.mp3": [-25.6, -5.7, -25.21],
    "voice/2f828534.mp3": [-22.2, -6.6, -22.54],
    "voice/2fd3b3cd.mp3": [-22.5, -5.4, -22.43],
    "voice/302b1e22.mp3": [-21.7, -6.1, -21.97],
    "voice/30859b26.mp3": [-23.1, -6.4, -22.99],
    "voice/30875be1.mp3": [-24.9, -5.9, -25.06],
    "voice/30905693.mp3": [-23.8, -5.6, -23.13],
    "voice/30b2e65e.mp3": [-24.6, -5.7, -24.59],
    "voice/30e15a28.mp3": [-21.2, -5.5, -21.24],
    "voice/3163e0ee.mp3": [-22.4, -6.1, -22.57],
    "voice/3237d720.mp3": [-24.2, -5.8, -23.52],
    "voice/323d053c.mp3": [-23.1, -6.9, -23.27],
    "voice/3256c914.mp3": [-22.1, -6, -22.15],
    "voice/3301ae5a.mp3": [-21.5, -6.5, -21.29],
    "voice/33223e8d.mp3": [-22.6, -5.7, -22.22],
    "voice/33430cd6.mp3": [-20.2, -6.5, -20.47],
    "voice/335c9c8e.mp3": [-23.4, -5.9, -22.86],
    "voice/335ea211.mp3": [-23.6, -6.6, -23.62],
    "voice/33945a7f.mp3": [-23.7, -5.9, -23.48],
    "voice/33aa3b43.mp3": [-21.1, -6.9, -21.23],
    "voice/33acd174.mp3": [-22.8, -5.9, -23.03],
    "voice/33c99a5d.mp3": [-23.4, -7.9, -23.19],
    "voice/3450db0b.mp3": [-22.3, -6.1, -22.5],
    "voice/34ac46c8.mp3": [-22.9, -5.7, -22.55],
    "voice/34b5b078.mp3": [-23.7, -7.3, -23.49],
    "voice/34be1b90.mp3": [-23.3, -6.2, -22.65],
    "voice/34ca46f2.mp3": [-22.6, -4.6, -22.48],
    "voice/34fe096f.mp3": [-22.1, -6.6, -22.26],
    "voice/3518ea46.mp3": [-21.8, -5.2, -21.29],
    "voice/351f2ff2.mp3": [-27, -7.1, -26.78],
    "voice/3533e845.mp3": [-21.3, -5, -20.97],
    "voice/356aa347.mp3": [-26.7, -6.5, -26.35],
    "voice/3585c156.mp3": [-21.4, -6.6, -21.64],
    "voice/35db6e1a.mp3": [-23.9, -7.1, -23.84],
    "voice/35deb5ef.mp3": [-22.5, -6.2, -22.51],
    "voice/364a02bd.mp3": [-22.5, -6.9, -22.68],
    "voice/3659cd7f.mp3": [-22.6, -5.7, -22.58],
    "voice/3681139b.mp3": [-22.7, -5.7, -22.24],
    "voice/36834594.mp3": [-22.8, -5.1, -22.96],
    "voice/36f7e0c8.mp3": [-19.2, -6.1, -18.7],
    "voice/37170388.mp3": [-23.8, -6.2, -23.52],
    "voice/374258ff.mp3": [-22.2, -6, -22.03],
    "voice/374c5e5f.mp3": [-23.8, -6.6, -22.8],
    "voice/3756125b.mp3": [-21.3, -5, -21.28],
    "voice/375d5268.mp3": [-24.2, -6.8, -23.91],
    "voice/37fdf48c.mp3": [-23.4, -6.2, -23.67],
    "voice/3849134e.mp3": [-21.4, -5, -20.86],
    "voice/3854b31e.mp3": [-20.9, -6.5, -20.45],
    "voice/38d400a8.mp3": [-19.9, -4.6, -20.01],
    "voice/38f6f819.mp3": [-23.4, -5.4, -22.78],
    "voice/3a0ac800.mp3": [-27.4, -4.8, -26.89],
    "voice/3a5df629.mp3": [-21.9, -6.7, -21.36],
    "voice/3b0128c3.mp3": [-21.1, -6.2, -21.08],
    "voice/3b198e13.mp3": [-21.4, -5.5, -21.18],
    "voice/3b2e3ee4.mp3": [-23, -6.6, -22.83],
    "voice/3b4ff113.mp3": [-23.4, -5.9, -23.03],
    "voice/3b66efc3.mp3": [-21.5, -5.6, -21.72],
    "voice/3b8fc63f.mp3": [-21, -5.8, -21.45],
    "voice/3c427401.mp3": [-24.2, -8.3, -24.21],
    "voice/3ccc8b1d.mp3": [-23, -6.3, -22.78],
    "voice/3cf97bd9.mp3": [-25.8, -5.4, -25.25],
    "voice/3d226de7.mp3": [-24, -6.9, -23.7],
    "voice/3eb3a40b.mp3": [-23.4, -6.7, -23.12],
    "voice/3ed8fa8e.mp3": [-21, -6.4, -21.12],
    "voice/3f1a06f1.mp3": [-22.9, -7, -23.14],
    "voice/3f674e9e.mp3": [-23.7, -6.1, -23.34],
    "voice/3f6b5ad9.mp3": [-22.2, -5, -22.2],
    "voice/3f7a0733.mp3": [-24.4, -6, -24.24],
    "voice/3fa18d88.mp3": [-24, -4.4, -24.31],
    "voice/3fa9d1f2.mp3": [-23.6, -5.8, -23.6],
    "voice/3faefcdf.mp3": [-23.1, -6, -23.37],
    "voice/3feea8d1.mp3": [-21.4, -6.5, -21.45],
    "voice/40120eb5.mp3": [-21.1, -4.4, -20.97],
    "voice/406fc3c1.mp3": [-25.3, -7.7, -25.44],
    "voice/407e9866.mp3": [-22.4, -5.3, -22.09],
    "voice/40a41c7a.mp3": [-23.6, -6.2, -23.27],
    "voice/40c3f6ab.mp3": [-22, -5.7, -22.01],
    "voice/40db0fe3.mp3": [-23.2, -5.8, -23.22],
    "voice/40de4553.mp3": [-24.3, -6, -24.39],
    "voice/41715688.mp3": [-21.8, -5.6, -21.84],
    "voice/41941349.mp3": [-25.1, -5.5, -24.91],
    "voice/4216c772.mp3": [-22.4, -5.5, -22.37],
    "voice/4228eb02.mp3": [-21, -5.8, -20.8],
    "voice/4253349d.mp3": [-24.9, -5.4, -24.46],
    "voice/42c89a0c.mp3": [-23.9, -5.6, -23.57],
    "voice/42d89942.mp3": [-21.6, -5.3, -21.62],
    "voice/43048fd6.mp3": [-22.5, -5.8, -22.24],
    "voice/43339230.mp3": [-22.6, -6.7, -23.14],
    "voice/435b53ec.mp3": [-22.3, -5.1, -22.44],
    "voice/43cc645b.mp3": [-21.7, -5.6, -21.66],
    "voice/43d447ef.mp3": [-22.2, -5.7, -21.33],
    "voice/43f489bc.mp3": [-22.5, -6.9, -22.68],
    "voice/442b9ac3.mp3": [-22.7, -4.8, -22.7],
    "voice/44aabdf9.mp3": [-22.8, -7.8, -22.69],
    "voice/44f4eb98.mp3": [-25.9, -5, -24.21],
    "voice/45275592.mp3": [-21.8, -5.7, -21.14],
    "voice/4554869a.mp3": [-20.3, -6.3, -20.46],
    "voice/45cd00fc.mp3": [-24, -6, -23.89],
    "voice/45e87259.mp3": [-23.3, -6.8, -23.41],
    "voice/463420da.mp3": [-22.6, -4.6, -21.81],
    "voice/46924cdf.mp3": [-20.8, -5.4, -20.76],
    "voice/46a1623c.mp3": [-20.3, -6.5, -20.43],
    "voice/470482fe.mp3": [-21.2, -5.9, -20.99],
    "voice/4753d97a.mp3": [-21.7, -5.7, -21.67],
    "voice/47797236.mp3": [-22.2, -5, -22.35],
    "voice/484c9b7c.mp3": [-25.6, -5.5, -25.48],
    "voice/487bd81f.mp3": [-22.5, -6.9, -22.75],
    "voice/48aff46d.mp3": [-23, -5.7, -22.99],
    "voice/48e9cb34.mp3": [-25.4, -6.5, -25.59],
    "voice/4934b6f2.mp3": [-23.5, -7.1, -23.62],
    "voice/495544fe.mp3": [-23, -5.7, -23.07],
    "voice/496b08c0.mp3": [-23.3, -5.3, -23.21],
    "voice/49d800ac.mp3": [-21.5, -5.8, -21.41],
    "voice/4a139b68.mp3": [-23.1, -6.1, -22.91],
    "voice/4a5d4d14.mp3": [-21.3, -7.3, -21.49],
    "voice/4ae40bfb.mp3": [-23.5, -5.7, -23.44],
    "voice/4b05e2e7.mp3": [-21.9, -5.9, -21.92],
    "voice/4c3a1fb1.mp3": [-22.4, -6.1, -22.65],
    "voice/4c3c5102.mp3": [-23.3, -7.1, -23.76],
    "voice/4d01c224.mp3": [-23.6, -6.3, -23.62],
    "voice/4d60c683.mp3": [-25.8, -6.1, -25.92],
    "voice/4d9056d5.mp3": [-23.1, -5.1, -22.95],
    "voice/4e27e645.mp3": [-20.4, -5.5, -20.29],
    "voice/4e2bdef1.mp3": [-21.8, -5.9, -22.05],
    "voice/4e59972d.mp3": [-25.7, -6.4, -25.39],
    "voice/4e737558.mp3": [-20.4, -5.5, -21.03],
    "voice/4ec7a89f.mp3": [-23.6, -7.3, -23.61],
    "voice/4f25c29a.mp3": [-20.5, -5.3, -20.39],
    "voice/4f2de061.mp3": [-22.8, -7.4, -22.31],
    "voice/4f35373c.mp3": [-22.7, -6.3, -22.69],
    "voice/4f73631d.mp3": [-24.3, -6.1, -24.45],
    "voice/4f82f49b.mp3": [-20.7, -5.9, -20.75],
    "voice/4fcd4e42.mp3": [-22.6, -5.9, -21.97],
    "voice/4ff1d219.mp3": [-22.4, -6.7, -22.3],
    "voice/4ff8a756.mp3": [-23.4, -5.9, -23.61],
    "voice/5022fb8b.mp3": [-23.9, -5.7, -23.99],
    "voice/50ad36e4.mp3": [-21.9, -7.1, -22.13],
    "voice/50cebe7d.mp3": [-24.3, -7, -24.1],
    "voice/50f394b7.mp3": [-21.4, -6.1, -21.32],
    "voice/50f60203.mp3": [-23.9, -6, -23.89],
    "voice/511b2510.mp3": [-22.7, -5.2, -22.46],
    "voice/512fcff0.mp3": [-23.7, -7.6, -23.42],
    "voice/517cdee7.mp3": [-22.8, -6, -22.61],
    "voice/5181e938.mp3": [-21.5, -7.4, -21.62],
    "voice/51d59999.mp3": [-22.2, -6.9, -22.01],
    "voice/5296d400.mp3": [-22.5, -5, -22.29],
    "voice/52bb1544.mp3": [-23.3, -6.1, -23.36],
    "voice/5329cf1a.mp3": [-23.9, -6, -23.98],
    "voice/536bc6e0.mp3": [-22, -5.9, -21.84],
    "voice/53843611.mp3": [-22.6, -5.3, -22.15],
    "voice/538cc4c7.mp3": [-19.8, -5.9, -20.01],
    "voice/53a499ea.mp3": [-22.6, -5.3, -22.73],
    "voice/53ec0ae3.mp3": [-23.8, -6.3, -23.51],
    "voice/54412316.mp3": [-23.2, -5.5, -23.41],
    "voice/5467321b.mp3": [-23.1, -7.2, -22.86],
    "voice/549852fb.mp3": [-21.1, -7.5, -20.98],
    "voice/550db9aa.mp3": [-20.8, -6.1, -20.85],
    "voice/55545471.mp3": [-24, -7.3, -24.03],
    "voice/55887eec.mp3": [-23, -5.6, -22.75],
    "voice/55cc29b7.mp3": [-21.4, -7.8, -21.21],
    "voice/55efaa4f.mp3": [-21.3, -6.4, -21.06],
    "voice/5633a7b3.mp3": [-23.3, -5.3, -23.35],
    "voice/5663607c.mp3": [-22.4, -6.5, -22.22],
    "voice/56993e56.mp3": [-24.2, -7.4, -23.95],
    "voice/56b41b3a.mp3": [-22.2, -6.4, -22.02],
    "voice/573edf2a.mp3": [-24.8, -7.3, -24.65],
    "voice/574e2d11.mp3": [-21.9, -5.5, -21.83],
    "voice/576d9fc6.mp3": [-21.4, -5.5, -21.13],
    "voice/57be0d3e.mp3": [-22.2, -6.7, -22.38],
    "voice/58027ebb.mp3": [-22, -6.2, -21.7],
    "voice/580d2fdf.mp3": [-23.3, -5.6, -22.91],
    "voice/581d805b.mp3": [-21.3, -5.6, -21.09],
    "voice/5889d6db.mp3": [-22.1, -6.5, -22.49],
    "voice/58ed3df2.mp3": [-22.6, -5.7, -22.6],
    "voice/5905b76d.mp3": [-22.7, -5.7, -22.63],
    "voice/59527ecb.mp3": [-25.5, -6.6, -24.78],
    "voice/59604001.mp3": [-22.7, -6.1, -22.37],
    "voice/59a6b9e6.mp3": [-22.3, -6.1, -22.07],
    "voice/5a004960.mp3": [-24.4, -5.1, -24.02],
    "voice/5ad30309.mp3": [-20.2, -5.6, -19.74],
    "voice/5b1dc1f9.mp3": [-23.3, -6.5, -22.26],
    "voice/5b25394a.mp3": [-22.8, -5.7, -22.94],
    "voice/5b2a6745.mp3": [-22.5, -5, -22.41],
    "voice/5b2c671f.mp3": [-22.7, -6, -22.53],
    "voice/5b4289f1.mp3": [-19.6, -7.4, -19.29],
    "voice/5b4f2f54.mp3": [-22, -5.5, -21.45],
    "voice/5bccdb20.mp3": [-23.1, -5, -22.66],
    "voice/5bfca17c.mp3": [-24, -6.5, -24.07],
    "voice/5c2e3cf6.mp3": [-23.2, -5.5, -23.44],
    "voice/5c48286a.mp3": [-22.8, -5.5, -23.04],
    "voice/5c9b14e3.mp3": [-25, -5.7, -24.21],
    "voice/5ccf3c3f.mp3": [-22.3, -6.8, -21.11],
    "voice/5cdfaf8d.mp3": [-20.8, -6, -20.77],
    "voice/5cfc4ce7.mp3": [-23.8, -8.3, -23.15],
    "voice/5d09f963.mp3": [-22.5, -5.5, -22.5],
    "voice/5d22befd.mp3": [-22.6, -5.4, -22.21],
    "voice/5d572b55.mp3": [-23.4, -6.5, -23.41],
    "voice/5d73fd28.mp3": [-22.8, -6.1, -22.75],
    "voice/5d93fc98.mp3": [-22.6, -5.6, -22.55],
    "voice/5d9f84e4.mp3": [-20.9, -5.8, -20.94],
    "voice/5e535323.mp3": [-21.1, -6.5, -20.87],
    "voice/5eb4f124.mp3": [-24.2, -5.4, -23.31],
    "voice/5ee85fd7.mp3": [-24.2, -5.9, -24.17],
    "voice/5ef9fa7f.mp3": [-22, -6, -21.27],
    "voice/5f666662.mp3": [-22.1, -5.5, -21.98],
    "voice/5fb870da.mp3": [-20.8, -5.1, -20.38],
    "voice/5fc3e634.mp3": [-21, -8.4, -20.94],
    "voice/5ff6ca87.mp3": [-20.1, -5.1, -18.95],
    "voice/6042a1ec.mp3": [-22.3, -7.7, -22.4],
    "voice/6082dedb.mp3": [-22.5, -5.1, -22.43],
    "voice/609bf86d.mp3": [-21.5, -6.4, -21.86],
    "voice/60aebb19.mp3": [-21.1, -6.1, -21.37],
    "voice/60dc3464.mp3": [-23.1, -5.9, -22.93],
    "voice/60e70283.mp3": [-23.8, -6.3, -23.62],
    "voice/612f6ef1.mp3": [-22.3, -5.4, -22.29],
    "voice/61a173cd.mp3": [-21.4, -6.4, -21.67],
    "voice/61f44fa1.mp3": [-21.8, -6, -21.9],
    "voice/62799594.mp3": [-22.5, -5.8, -22.48],
    "voice/62a0babc.mp3": [-22.8, -6.1, -22.88],
    "voice/62b667d9.mp3": [-24.6, -5.7, -25],
    "voice/62cbd920.mp3": [-22, -5.4, -22.16],
    "voice/63134c23.mp3": [-23.2, -6.1, -23.58],
    "voice/632f8bea.mp3": [-19.3, -5.6, -19.59],
    "voice/633becb4.mp3": [-22.8, -6.6, -22.85],
    "voice/63480fee.mp3": [-21.8, -6.4, -21.72],
    "voice/63550743.mp3": [-22.1, -5.5, -22.17],
    "voice/63890c3e.mp3": [-22.8, -5.5, -22.81],
    "voice/63c3e2cf.mp3": [-21.7, -7, -21.64],
    "voice/63f871a5.mp3": [-23.2, -5.9, -23.57],
    "voice/641b39f6.mp3": [-24.4, -5.7, -24.51],
    "voice/641ba08f.mp3": [-22.9, -5.8, -22.96],
    "voice/645286e8.mp3": [-22.1, -6.6, -21.63],
    "voice/645ec897.mp3": [-23.4, -6.2, -23.21],
    "voice/64db504f.mp3": [-22.3, -5.8, -22.16],
    "voice/6518dd69.mp3": [-23, -5.7, -23.17],
    "voice/6566248d.mp3": [-21.8, -7.8, -21.73],
    "voice/6595603c.mp3": [-23.6, -6.4, -23.51],
    "voice/659b43fa.mp3": [-23.5, -5.8, -23.39],
    "voice/65e73bc2.mp3": [-23.9, -5.2, -23.31],
    "voice/65f63c9e.mp3": [-23, -7.1, -22.67],
    "voice/6626a9d0.mp3": [-20.7, -8.5, -20.01],
    "voice/66339c9c.mp3": [-24.4, -4.8, -24.29],
    "voice/664f9a87.mp3": [-20.5, -7.3, -19.97],
    "voice/66714431.mp3": [-22.8, -6.2, -23.32],
    "voice/66786c6f.mp3": [-22.8, -6.4, -22.96],
    "voice/6685d9bd.mp3": [-20.2, -5.3, -19.95],
    "voice/66895c55.mp3": [-21.3, -6.4, -21.13],
    "voice/66e3f0cb.mp3": [-23.4, -5.5, -22.7],
    "voice/6744d946.mp3": [-22.6, -5.7, -22.63],
    "voice/6765348e.mp3": [-22.6, -6.6, -22.43],
    "voice/67d9bcb1.mp3": [-24.5, -7.4, -24.14],
    "voice/68037032.mp3": [-21.6, -5.5, -21.49],
    "voice/6831548f.mp3": [-22.6, -5.5, -22.82],
    "voice/683cfb8f.mp3": [-24.4, -5.2, -23.64],
    "voice/68c7c742.mp3": [-21.7, -5.6, -21.78],
    "voice/68f328e9.mp3": [-22.2, -6, -21.75],
    "voice/69484a03.mp3": [-22.5, -5.9, -22.17],
    "voice/695f7639.mp3": [-23.8, -5.6, -24.05],
    "voice/6995d7b1.mp3": [-22.6, -5.7, -22.72],
    "voice/69e1b1e4.mp3": [-23.9, -5, -24.12],
    "voice/69f033bb.mp3": [-23.4, -5.6, -23.13],
    "voice/6a2167ea.mp3": [-22.3, -7.3, -22.57],
    "voice/6a22dbb2.mp3": [-22.1, -5.8, -22.21],
    "voice/6a8345b0.mp3": [-23.1, -6.9, -23.25],
    "voice/6af842e9.mp3": [-24.1, -6.3, -24.21],
    "voice/6b1c924c.mp3": [-21.5, -5.5, -21.5],
    "voice/6b2ed215.mp3": [-23.3, -5.3, -22.79],
    "voice/6bb0ee79.mp3": [-22.9, -5.8, -22.65],
    "voice/6c693ef0.mp3": [-20.5, -6.6, -20.34],
    "voice/6c6cd738.mp3": [-24.7, -5, -24.11],
    "voice/6d33dab2.mp3": [-20.7, -5.6, -20.77],
    "voice/6d3ab7c4.mp3": [-22.9, -5.7, -23.02],
    "voice/6d5e781e.mp3": [-24.2, -5.2, -23.74],
    "voice/6e0f35d3.mp3": [-21.2, -5.5, -20.61],
    "voice/6e520190.mp3": [-22.4, -6.3, -22.46],
    "voice/6e5482aa.mp3": [-21.2, -5.8, -21.39],
    "voice/6e822984.mp3": [-23.5, -5.1, -23.05],
    "voice/6ee8e5ad.mp3": [-23.1, -6.6, -23.01],
    "voice/6f4d8b5f.mp3": [-23.8, -6.5, -23.34],
    "voice/6f9c5156.mp3": [-24.6, -5.2, -24.53],
    "voice/6ff3080c.mp3": [-22.3, -6, -22.73],
    "voice/700c359b.mp3": [-21.6, -5, -21.97],
    "voice/7010e3c0.mp3": [-21.1, -5.6, -21.1],
    "voice/7069bfdc.mp3": [-24.1, -6.3, -23.73],
    "voice/70b0a734.mp3": [-21.7, -5.8, -21.99],
    "voice/70dcd373.mp3": [-24.5, -5.7, -23.97],
    "voice/70e5cd1c.mp3": [-22.3, -5.7, -22],
    "voice/70ece445.mp3": [-23.6, -5.2, -23.43],
    "voice/70f8ed26.mp3": [-20.5, -4.7, -20.56],
    "voice/70f9242c.mp3": [-22.5, -5.8, -22.15],
    "voice/713b02bc.mp3": [-22.4, -5.6, -22.56],
    "voice/71479d77.mp3": [-22.4, -6.6, -22.29],
    "voice/7159bc22.mp3": [-25, -5.5, -25.26],
    "voice/71739f0c.mp3": [-23, -5.1, -23.32],
    "voice/7181d136.mp3": [-23.7, -7.2, -23.84],
    "voice/71bc7646.mp3": [-21.2, -5.4, -21.24],
    "voice/71d22791.mp3": [-21.1, -6.1, -21.15],
    "voice/72952606.mp3": [-22.3, -5, -22.1],
    "voice/72c3ae82.mp3": [-21.2, -5.6, -20.93],
    "voice/72e36d9e.mp3": [-22, -6, -22.1],
    "voice/731f726e.mp3": [-23, -5.8, -23.19],
    "voice/73a1e8dc.mp3": [-21.3, -7.1, -21.3],
    "voice/7410ff8e.mp3": [-23.3, -6.3, -23.35],
    "voice/74bd4d72.mp3": [-23, -6.4, -23.5],
    "voice/74c0a162.mp3": [-22.8, -7, -22.36],
    "voice/74c12df4.mp3": [-21.8, -6.2, -21.64],
    "voice/74c38b62.mp3": [-24.7, -5.5, -24.04],
    "voice/75422863.mp3": [-22.3, -5.4, -22.11],
    "voice/75a5f533.mp3": [-23.6, -5.5, -23.39],
    "voice/7603ac4d.mp3": [-23.4, -6.9, -23.06],
    "voice/765fa492.mp3": [-20.8, -5.6, -20.74],
    "voice/76638a15.mp3": [-23.5, -6.5, -23.19],
    "voice/76b42afb.mp3": [-22.7, -5.8, -22.76],
    "voice/76c62618.mp3": [-24, -5.7, -23.63],
    "voice/76cee219.mp3": [-21.4, -6.9, -21.47],
    "voice/76d7b8e6.mp3": [-20, -5.3, -20.19],
    "voice/773c0fd4.mp3": [-21.5, -6.5, -21.6],
    "voice/776e4990.mp3": [-22.1, -6.7, -22.26],
    "voice/77a04557.mp3": [-22.6, -5.7, -22.17],
    "voice/77dcebe9.mp3": [-22.8, -4.7, -23.17],
    "voice/78068c57.mp3": [-22.3, -4.9, -22.32],
    "voice/781e6859.mp3": [-23.6, -5.8, -23.65],
    "voice/7848315c.mp3": [-22.5, -6.5, -22.02],
    "voice/7902be60.mp3": [-26.6, -5.7, -25.07],
    "voice/793780f2.mp3": [-22.3, -6.8, -22.26],
    "voice/795dfbed.mp3": [-23.7, -5.2, -23.52],
    "voice/799c2709.mp3": [-22.9, -5.7, -23.27],
    "voice/79b588da.mp3": [-22.5, -5.5, -22.54],
    "voice/7a138bd7.mp3": [-20.5, -6, -20.78],
    "voice/7a528d47.mp3": [-24.1, -6.2, -23.56],
    "voice/7a55b392.mp3": [-21.4, -5.7, -21.5],
    "voice/7a57e5c2.mp3": [-23.6, -8.5, -22.78],
    "voice/7a7e8730.mp3": [-25.7, -5.9, -25.61],
    "voice/7ab98d9b.mp3": [-21.5, -5.9, -21.27],
    "voice/7ac396b5.mp3": [-22.5, -6.3, -22.27],
    "voice/7b3f8d2a.mp3": [-22.9, -5.1, -23.08],
    "voice/7b63c296.mp3": [-24, -5.5, -24.36],
    "voice/7c19c985.mp3": [-21.7, -6.1, -21.95],
    "voice/7c380ea4.mp3": [-24.4, -4.5, -23.89],
    "voice/7cd01834.mp3": [-22, -6.2, -22.23],
    "voice/7d5251d8.mp3": [-23.1, -6.6, -23.24],
    "voice/7dfff067.mp3": [-23.9, -6.1, -23.86],
    "voice/7e9414dd.mp3": [-23.1, -7.1, -23.36],
    "voice/7ebf43fc.mp3": [-23, -8.5, -23.03],
    "voice/7f0ed05b.mp3": [-24.2, -5.7, -23.6],
    "voice/7f162fa4.mp3": [-20.9, -6.4, -21.17],
    "voice/7f1ed62f.mp3": [-22, -6.4, -22.35],
    "voice/804f7f86.mp3": [-24.8, -5.7, -24.43],
    "voice/807e9750.mp3": [-23, -5.6, -22.69],
    "voice/813f8be0.mp3": [-22.1, -6.9, -22.15],
    "voice/817a0421.mp3": [-22, -5.8, -21.78],
    "voice/819a48ab.mp3": [-23.7, -7.4, -23.47],
    "voice/81b7c165.mp3": [-24, -6.4, -24.16],
    "voice/81c80876.mp3": [-23.9, -5.9, -23.43],
    "voice/81fe1ad6.mp3": [-21.9, -6.4, -21.75],
    "voice/82478250.mp3": [-20.7, -7.9, -20.17],
    "voice/824ab98a.mp3": [-22.6, -7, -22.73],
    "voice/8283d2c5.mp3": [-24, -4.6, -24.15],
    "voice/8307af71.mp3": [-21.9, -6.7, -21.5],
    "voice/833e0ee0.mp3": [-24.2, -7.2, -24.29],
    "voice/834e6043.mp3": [-22.3, -6.4, -22.06],
    "voice/8385edf2.mp3": [-22.6, -5.8, -21.46],
    "voice/840ea4fc.mp3": [-22.8, -6, -22.9],
    "voice/843b89e0.mp3": [-21.7, -6, -21.5],
    "voice/843d1911.mp3": [-21.1, -5.4, -21.24],
    "voice/8450a195.mp3": [-21.7, -5.5, -21.49],
    "voice/845ff11f.mp3": [-22.6, -6.3, -22.51],
    "voice/846103d1.mp3": [-24.9, -6.8, -24.31],
    "voice/8490057d.mp3": [-23.6, -5.4, -23.46],
    "voice/84bc7bfb.mp3": [-20.9, -5.2, -20.74],
    "voice/84e888a6.mp3": [-22.2, -5.8, -22.47],
    "voice/84f73f18.mp3": [-22.5, -6, -22.22],
    "voice/8512581e.mp3": [-21.4, -5.5, -21.29],
    "voice/851d26aa.mp3": [-22.6, -4.7, -21.68],
    "voice/855c204f.mp3": [-22.4, -5.6, -22.11],
    "voice/8573286c.mp3": [-21.1, -6, -21],
    "voice/85b57a84.mp3": [-21.7, -7.4, -21.64],
    "voice/85fc8a0b.mp3": [-24, -6.4, -23.96],
    "voice/862c3d21.mp3": [-21.7, -5.9, -21.57],
    "voice/8656939e.mp3": [-23.6, -5.6, -23.28],
    "voice/86acdc8a.mp3": [-22.5, -5.9, -22.13],
    "voice/871d3240.mp3": [-22.5, -5.9, -22.06],
    "voice/871f7677.mp3": [-22.1, -7.6, -22.26],
    "voice/87754fba.mp3": [-22.7, -6, -22.73],
    "voice/877c5e36.mp3": [-22.5, -5.3, -22.56],
    "voice/87f87682.mp3": [-22.9, -4.6, -23.2],
    "voice/88231852.mp3": [-22.5, -5.9, -22.41],
    "voice/8837af76.mp3": [-23.1, -7.9, -22.63],
    "voice/888ebc9b.mp3": [-23, -7.6, -22.71],
    "voice/88be99bd.mp3": [-24.3, -6.3, -24.37],
    "voice/88de425d.mp3": [-25.1, -5.2, -24.9],
    "voice/88eb1fb9.mp3": [-23.8, -5.7, -23.79],
    "voice/890c20d0.mp3": [-21.3, -5.6, -20.57],
    "voice/8921996b.mp3": [-22.6, -5.9, -22.63],
    "voice/8985d9ef.mp3": [-23.6, -6.3, -22.38],
    "voice/89f733fb.mp3": [-23, -5.6, -23.18],
    "voice/8a22d25d.mp3": [-21.5, -5.4, -20.86],
    "voice/8a5c50a7.mp3": [-21.1, -5.8, -20.91],
    "voice/8ae9856c.mp3": [-23.3, -6.5, -23.39],
    "voice/8b72172a.mp3": [-25.4, -9, -26.13],
    "voice/8b78c9af.mp3": [-24.5, -6.4, -24.32],
    "voice/8b83ff9c.mp3": [-21.6, -5.9, -21.81],
    "voice/8c0f8f6c.mp3": [-20.3, -5.1, -20.63],
    "voice/8c19c9de.mp3": [-22.7, -6.2, -22.39],
    "voice/8c577cb0.mp3": [-22.3, -5.9, -22.28],
    "voice/8c6014e9.mp3": [-20.3, -5.1, -20.17],
    "voice/8c9900b2.mp3": [-21.9, -7.2, -21.93],
    "voice/8deef5fa.mp3": [-25.3, -5.8, -25.51],
    "voice/8e03ad39.mp3": [-23.3, -5.3, -23.22],
    "voice/8e448c27.mp3": [-24.4, -5.4, -24.06],
    "voice/8e58795f.mp3": [-23.4, -5.9, -23.67],
    "voice/8f17ad58.mp3": [-22.6, -6.5, -22.45],
    "voice/8f1f49d3.mp3": [-21.7, -5.6, -21.93],
    "voice/8f2c228b.mp3": [-21.4, -6.7, -21.47],
    "voice/8f8113a3.mp3": [-20.4, -6.4, -20.59],
    "voice/8f90887c.mp3": [-21.7, -5.6, -21.66],
    "voice/8f9ca495.mp3": [-24.3, -5.1, -24.17],
    "voice/8faac7ee.mp3": [-22.7, -5.9, -22.58],
    "voice/8fbaec71.mp3": [-21.6, -5.3, -21.77],
    "voice/8ff98cfb.mp3": [-23.7, -6.1, -22.9],
    "voice/90900fc6.mp3": [-22.2, -5, -22.11],
    "voice/90e816d7.mp3": [-22.5, -6.1, -21.84],
    "voice/90e9c4f4.mp3": [-22.3, -7.4, -22.65],
    "voice/91307a46.mp3": [-22.6, -7.1, -22.84],
    "voice/9131d410.mp3": [-22.7, -4.8, -22.75],
    "voice/9141a843.mp3": [-25, -5.5, -24.73],
    "voice/915fdd13.mp3": [-20.8, -6.1, -20.64],
    "voice/917bf9c1.mp3": [-22.9, -7.1, -22.87],
    "voice/91907259.mp3": [-21.5, -6.1, -21.53],
    "voice/91a3186e.mp3": [-23.8, -6, -23.59],
    "voice/91c0c2f4.mp3": [-21.2, -6.5, -21.21],
    "voice/91eff0f5.mp3": [-23.3, -5.4, -22.24],
    "voice/91fd5c47.mp3": [-23.1, -6.5, -22.87],
    "voice/92f1ae7e.mp3": [-21.5, -5.3, -19.96],
    "voice/92f28019.mp3": [-24.1, -5.9, -23.91],
    "voice/9335df14.mp3": [-20.2, -7.5, -20.46],
    "voice/934bd1e8.mp3": [-20.3, -5, -20.07],
    "voice/9387df39.mp3": [-24.2, -7.5, -24.24],
    "voice/93946dc7.mp3": [-22.3, -6.2, -22.43],
    "voice/93eb1a20.mp3": [-23.9, -5.5, -24.08],
    "voice/93f33917.mp3": [-23.2, -6.1, -23.03],
    "voice/9414ab81.mp3": [-22.6, -6.5, -22.79],
    "voice/94568a78.mp3": [-24.3, -6.2, -24.36],
    "voice/94bc56a2.mp3": [-23.1, -6.7, -22.56],
    "voice/94cf30c7.mp3": [-25.6, -7.6, -26.49],
    "voice/9529a61a.mp3": [-23.8, -5.6, -23.07],
    "voice/95950905.mp3": [-23.5, -5.6, -23.55],
    "voice/95e5b4e8.mp3": [-20.8, -6.1, -20.84],
    "voice/95e88af2.mp3": [-22.2, -6.1, -22.1],
    "voice/9613fa96.mp3": [-22.7, -5.5, -22.53],
    "voice/964016e1.mp3": [-22.1, -5.8, -22.17],
    "voice/96469277.mp3": [-21.2, -5.9, -21.12],
    "voice/966e5313.mp3": [-22.4, -6.1, -22.73],
    "voice/9725590a.mp3": [-24.5, -5.9, -24.29],
    "voice/973c69e7.mp3": [-23.1, -6, -23.17],
    "voice/97ae14be.mp3": [-22.7, -6.3, -22.78],
    "voice/97c42e83.mp3": [-23.3, -7.1, -22.71],
    "voice/987698d3.mp3": [-21.2, -5.7, -21.28],
    "voice/98c47684.mp3": [-20, -6.8, -20.24],
    "voice/98df8dd4.mp3": [-23.1, -5.9, -23.4],
    "voice/98fce002.mp3": [-23, -5.9, -23.34],
    "voice/99179c32.mp3": [-22, -5.5, -22.3],
    "voice/995ab7d4.mp3": [-18.8, -5.2, -19.25],
    "voice/99bcd89f.mp3": [-22.4, -5.5, -22.68],
    "voice/99edd43f.mp3": [-21.8, -6.4, -21.64],
    "voice/9a440e7e.mp3": [-21.9, -5.5, -21.77],
    "voice/9a4971f1.mp3": [-24.3, -6.1, -24],
    "voice/9a589aba.mp3": [-24.9, -6.8, -24.86],
    "voice/9a5baa0b.mp3": [-22.6, -5.9, -22.12],
    "voice/9afb0796.mp3": [-22.3, -6, -22.3],
    "voice/9b306ea6.mp3": [-21.4, -8.1, -20.88],
    "voice/9b782f41.mp3": [-24.1, -5.1, -24.05],
    "voice/9c6f938b.mp3": [-24.3, -5, -24.51],
    "voice/9c75de30.mp3": [-22.8, -5.6, -22.85],
    "voice/9c886dd9.mp3": [-22.7, -5.3, -22.69],
    "voice/9c966f06.mp3": [-19.9, -8.6, -20.02],
    "voice/9cc3fd42.mp3": [-22.2, -6, -22.05],
    "voice/9d1444a9.mp3": [-25.1, -5.8, -25.77],
    "voice/9d88b871.mp3": [-23.5, -5, -23.59],
    "voice/9e48d73c.mp3": [-23.4, -5.6, -22.97],
    "voice/9e773e60.mp3": [-22.9, -7.1, -22.85],
    "voice/9f04d41f.mp3": [-22.3, -6.2, -21.89],
    "voice/9f3cf125.mp3": [-21.6, -5.7, -21.7],
    "voice/9f74535e.mp3": [-22.9, -5.9, -23],
    "voice/9fa22c68.mp3": [-23.4, -5.4, -23.24],
    "voice/9fba057c.mp3": [-24.6, -6.9, -24.28],
    "voice/9fcd9772.mp3": [-24.1, -5.4, -23.71],
    "voice/9fd26a5e.mp3": [-22.8, -6.6, -23.03],
    "voice/9fd55afc.mp3": [-22.5, -5.3, -22.33],
    "voice/9ff33cce.mp3": [-23.7, -6, -23.22],
    "voice/a04c1c1a.mp3": [-23.2, -7.3, -23.68],
    "voice/a06022e0.mp3": [-23.9, -7, -24.4],
    "voice/a08cfa62.mp3": [-23.6, -5.8, -23.79],
    "voice/a09ae4df.mp3": [-24.2, -5.6, -24.8],
    "voice/a0cbbfcf.mp3": [-26.6, -6, -26.66],
    "voice/a0f97d42.mp3": [-21.8, -4.9, -21.75],
    "voice/a110642d.mp3": [-23.6, -5.2, -23.27],
    "voice/a18678df.mp3": [-24.5, -6.6, -24.58],
    "voice/a18785c0.mp3": [-23.3, -6.9, -23.13],
    "voice/a1fc8c91.mp3": [-20.7, -5.9, -21.05],
    "voice/a214e8ce.mp3": [-24.6, -6.9, -24.89],
    "voice/a2154303.mp3": [-21.6, -5.9, -21.99],
    "voice/a237d341.mp3": [-24.7, -8.9, -25.1],
    "voice/a2732a7a.mp3": [-26.3, -6, -26.43],
    "voice/a2dcd797.mp3": [-22.8, -5.9, -22.8],
    "voice/a3161cef.mp3": [-22.1, -5.5, -22.46],
    "voice/a361fcec.mp3": [-23.4, -5.9, -23.18],
    "voice/a38409c2.mp3": [-22.8, -6.4, -22.97],
    "voice/a43f8723.mp3": [-23.6, -5.7, -22.86],
    "voice/a49d6e10.mp3": [-22, -6.3, -22.32],
    "voice/a4b80189.mp3": [-20.9, -5.3, -20.97],
    "voice/a4ecfee1.mp3": [-22, -5.3, -22.16],
    "voice/a53f80d9.mp3": [-22.6, -6.2, -22.22],
    "voice/a54b004e.mp3": [-22.2, -6, -22.39],
    "voice/a5541846.mp3": [-22.6, -4.7, -22.61],
    "voice/a5641a68.mp3": [-21.6, -5.1, -21.72],
    "voice/a5919946.mp3": [-22.9, -5.6, -23.07],
    "voice/a5d9f46e.mp3": [-22.7, -5.2, -21.4],
    "voice/a5fb0d05.mp3": [-25.4, -5.7, -24.72],
    "voice/a60235cd.mp3": [-22.6, -5.5, -22.52],
    "voice/a60f5752.mp3": [-24.9, -5.2, -24.3],
    "voice/a6554591.mp3": [-24.4, -7.4, -24.9],
    "voice/a669a864.mp3": [-24.1, -6.4, -24.03],
    "voice/a68e1678.mp3": [-25, -5, -24.89],
    "voice/a6b21884.mp3": [-22.5, -5.7, -21.92],
    "voice/a6b2c1d3.mp3": [-20.6, -6.2, -20.52],
    "voice/a712b4fc.mp3": [-22.9, -6.8, -22.78],
    "voice/a7c04575.mp3": [-24, -6.7, -24.28],
    "voice/a803bedc.mp3": [-21.8, -6.2, -22.02],
    "voice/a85b04e0.mp3": [-22.7, -5.9, -23.01],
    "voice/a885cb55.mp3": [-22.7, -5.5, -22.49],
    "voice/a8c85a38.mp3": [-22.9, -5.3, -22.95],
    "voice/a8d241c6.mp3": [-21.6, -5.5, -21.77],
    "voice/a8d3741e.mp3": [-22.9, -6.1, -23.03],
    "voice/a90186a1.mp3": [-22.3, -6.1, -22],
    "voice/a90e2597.mp3": [-22.7, -6.2, -22.9],
    "voice/a930976d.mp3": [-23.3, -6, -23.35],
    "voice/a9662954.mp3": [-23.8, -6.4, -23.29],
    "voice/a9c669cf.mp3": [-23.9, -5.6, -23.26],
    "voice/a9eb0784.mp3": [-23.1, -4.9, -22.83],
    "voice/aa32ed86.mp3": [-21.9, -5.8, -22.21],
    "voice/aa9c6409.mp3": [-23.8, -6.6, -24.07],
    "voice/aabc22e3.mp3": [-22.1, -5.5, -22.53],
    "voice/ab657619.mp3": [-23.2, -8, -22.44],
    "voice/ab6ad03d.mp3": [-22.8, -5.1, -22.53],
    "voice/ab770edd.mp3": [-23.1, -6.2, -22.93],
    "voice/abe5d867.mp3": [-21.8, -5.9, -21.94],
    "voice/ac3487bc.mp3": [-24.5, -5.6, -24.97],
    "voice/ac3ccddb.mp3": [-22.9, -5.7, -22.97],
    "voice/ac52d064.mp3": [-25.2, -7, -24.28],
    "voice/aca78f26.mp3": [-22, -6.9, -21.31],
    "voice/acace226.mp3": [-21.5, -5.2, -21.14],
    "voice/ad46f5c6.mp3": [-22.5, -6.5, -22.58],
    "voice/ae2a873f.mp3": [-23.1, -5.8, -22.69],
    "voice/ae3076ea.mp3": [-25.2, -6.7, -24.42],
    "voice/aebbb473.mp3": [-22.6, -5.4, -22.74],
    "voice/aebcf2f8.mp3": [-24.4, -6.8, -24.05],
    "voice/aed5de8b.mp3": [-25.4, -5, -25.31],
    "voice/af86f652.mp3": [-20.7, -6.3, -20.8],
    "voice/af9fe9ac.mp3": [-22.5, -7.1, -22.48],
    "voice/afb86895.mp3": [-21.7, -5.6, -21.14],
    "voice/b0013a30.mp3": [-22, -5, -22.11],
    "voice/b047a3e4.mp3": [-22.8, -6.9, -22.88],
    "voice/b063a931.mp3": [-22.1, -7.5, -21.97],
    "voice/b0a90a7b.mp3": [-23.3, -9.1, -23.54],
    "voice/b0fe678b.mp3": [-22.3, -6.6, -22.09],
    "voice/b10040b7.mp3": [-20.6, -5.4, -20.64],
    "voice/b11d6b67.mp3": [-25.4, -5.4, -25.17],
    "voice/b13af60c.mp3": [-25.2, -6.2, -24.91],
    "voice/b14a212a.mp3": [-22.4, -5.6, -21.79],
    "voice/b174d05c.mp3": [-25.6, -5.2, -25.21],
    "voice/b17c9192.mp3": [-24.3, -5.5, -24.84],
    "voice/b1d36baf.mp3": [-25.3, -5.6, -24.83],
    "voice/b29942af.mp3": [-22.7, -6, -22.68],
    "voice/b302b837.mp3": [-23.1, -6.2, -22.63],
    "voice/b3115420.mp3": [-22.4, -5.5, -22.13],
    "voice/b33c7aa9.mp3": [-22.2, -6.4, -22.2],
    "voice/b3512868.mp3": [-23.2, -6.1, -23.33],
    "voice/b356d6c9.mp3": [-21.6, -6.6, -21.67],
    "voice/b376e80a.mp3": [-22.3, -6.1, -22.04],
    "voice/b3ddcb6b.mp3": [-20.5, -5.9, -20.51],
    "voice/b4061094.mp3": [-23.7, -8.2, -23.48],
    "voice/b40691b7.mp3": [-22.1, -6.4, -22.13],
    "voice/b43254b4.mp3": [-23.6, -6.8, -23.39],
    "voice/b4825d5b.mp3": [-22.1, -5.7, -22.24],
    "voice/b49736ea.mp3": [-20.6, -5.7, -20.9],
    "voice/b4a72cb0.mp3": [-21.3, -5.6, -21.22],
    "voice/b4a76f4b.mp3": [-24.2, -5.8, -24.24],
    "voice/b4e7ad07.mp3": [-19.8, -7.8, -19.86],
    "voice/b4fca3f8.mp3": [-24, -6.4, -23.62],
    "voice/b526853b.mp3": [-22.4, -5.1, -22.15],
    "voice/b5955b62.mp3": [-22.7, -7, -22.7],
    "voice/b5beddb8.mp3": [-23.4, -5.4, -23.36],
    "voice/b5c73f83.mp3": [-24.3, -5.2, -23.24],
    "voice/b5ccc5e4.mp3": [-23.4, -5.9, -23.66],
    "voice/b63b3ea4.mp3": [-23.2, -5.6, -22.82],
    "voice/b6431bf0.mp3": [-21.6, -6.2, -21.75],
    "voice/b6b5d2d1.mp3": [-24.7, -5.9, -24.59],
    "voice/b70f6e5f.mp3": [-22.4, -5.8, -22.09],
    "voice/b76b9698.mp3": [-20.2, -5.4, -20.32],
    "voice/b7d10d84.mp3": [-21.9, -6.3, -21.99],
    "voice/b80e3c82.mp3": [-24.6, -5.1, -24.63],
    "voice/b8247da6.mp3": [-22.2, -6.6, -22.07],
    "voice/b82a332c.mp3": [-22.2, -5.6, -22.17],
    "voice/b83e6e3e.mp3": [-21, -6.4, -20.93],
    "voice/b83efac7.mp3": [-24.7, -5.6, -24.03],
    "voice/b861b947.mp3": [-23.1, -5.9, -23.28],
    "voice/b88c464e.mp3": [-23.1, -5.8, -23.22],
    "voice/b9173cb1.mp3": [-22.7, -7.8, -22.64],
    "voice/b99d3d64.mp3": [-23, -7.5, -23.17],
    "voice/b9a08034.mp3": [-21.4, -7.1, -21.08],
    "voice/ba0f240c.mp3": [-23.4, -5, -23.12],
    "voice/ba72b955.mp3": [-22.7, -5.3, -22.81],
    "voice/baf3121a.mp3": [-20.2, -5.5, -20.39],
    "voice/bb2fe545.mp3": [-25.4, -7.2, -24.51],
    "voice/bb3ede5d.mp3": [-22.5, -6.3, -22.6],
    "voice/bb65590b.mp3": [-20.7, -6.9, -21.07],
    "voice/bbb771a0.mp3": [-26.8, -7, -25.85],
    "voice/bbd55e40.mp3": [-22, -6, -22.28],
    "voice/bc43aff2.mp3": [-24.3, -6.8, -24.48],
    "voice/bcc860e1.mp3": [-23.8, -5.5, -23.29],
    "voice/bd039629.mp3": [-23.3, -6, -23.59],
    "voice/bd1164d7.mp3": [-23.3, -6, -23.15],
    "voice/bd3abcfb.mp3": [-21.7, -5.5, -21.3],
    "voice/bd4ce7fe.mp3": [-21.9, -5.5, -20.9],
    "voice/bd71dd38.mp3": [-23.5, -5.5, -23.07],
    "voice/bd800bd4.mp3": [-25, -9.2, -24.93],
    "voice/bd829803.mp3": [-21, -6.1, -20.47],
    "voice/bdb4edde.mp3": [-22.5, -4.8, -22.48],
    "voice/bdc65884.mp3": [-20.9, -4.8, -21.3],
    "voice/bdee17be.mp3": [-23.5, -6.1, -23.38],
    "voice/be72ad8f.mp3": [-21.7, -6, -21.44],
    "voice/be81280f.mp3": [-20.7, -6.2, -20.64],
    "voice/be8f699a.mp3": [-24.5, -8, -24.96],
    "voice/bf58461e.mp3": [-25.2, -4.8, -25.54],
    "voice/bf7a4d1d.mp3": [-21.3, -6, -21.29],
    "voice/bf7e6b14.mp3": [-20.6, -4.9, -20.75],
    "voice/bf8e5f4b.mp3": [-21.3, -6.4, -20.7],
    "voice/bfb21fb2.mp3": [-21.2, -5.9, -21.14],
    "voice/bfc2cd73.mp3": [-24.8, -5.3, -24.4],
    "voice/c00a92cb.mp3": [-21.9, -6.7, -21.84],
    "voice/c02e760f.mp3": [-23.2, -6.7, -23.35],
    "voice/c0a54177.mp3": [-23.6, -5, -23.36],
    "voice/c15af346.mp3": [-21, -5.5, -21.1],
    "voice/c1c145cd.mp3": [-23.7, -6.2, -22.85],
    "voice/c1d0a234.mp3": [-23.7, -5.7, -23.25],
    "voice/c1fe278e.mp3": [-18.5, -4.6, -18.3],
    "voice/c203e748.mp3": [-22.2, -6.2, -21.95],
    "voice/c214cafb.mp3": [-25.8, -6.1, -25.75],
    "voice/c242c5a0.mp3": [-22.9, -5.4, -22.99],
    "voice/c299acde.mp3": [-22.7, -6.1, -22.47],
    "voice/c29f0d91.mp3": [-23.1, -8.9, -23.57],
    "voice/c2b300d9.mp3": [-23, -6.9, -22.64],
    "voice/c2d87a88.mp3": [-22.2, -8, -21.88],
    "voice/c2e45fc6.mp3": [-22.6, -7.1, -22.22],
    "voice/c337db48.mp3": [-23.2, -6.3, -23.1],
    "voice/c36620f6.mp3": [-22.2, -5, -22.38],
    "voice/c37a70a6.mp3": [-21.9, -5.1, -20.89],
    "voice/c3bd94fc.mp3": [-23.1, -6.5, -23.11],
    "voice/c43f9ed4.mp3": [-22.4, -6.2, -22.36],
    "voice/c4529b4e.mp3": [-21, -5.8, -20.94],
    "voice/c4e57dbb.mp3": [-22.2, -7.1, -21.62],
    "voice/c50fa9f5.mp3": [-22.7, -6.4, -22.82],
    "voice/c539afcc.mp3": [-23.6, -5.8, -23.62],
    "voice/c58e4288.mp3": [-23.3, -6.6, -23.21],
    "voice/c5a33daa.mp3": [-22.8, -6.2, -23.2],
    "voice/c5c0d791.mp3": [-25.6, -6.8, -26.03],
    "voice/c5e36122.mp3": [-21.6, -5.3, -21.51],
    "voice/c60e98e8.mp3": [-22, -5.4, -22.08],
    "voice/c692440f.mp3": [-23.2, -5.3, -22.79],
    "voice/c6a7a5e4.mp3": [-25, -4.8, -23.9],
    "voice/c701f6d7.mp3": [-21.7, -5.8, -22.04],
    "voice/c7501967.mp3": [-22.8, -7.5, -22.93],
    "voice/c7574d5f.mp3": [-23.2, -6.5, -22.49],
    "voice/c785747d.mp3": [-22.5, -6.4, -22.85],
    "voice/c86af5c6.mp3": [-22.5, -6, -22.48],
    "voice/c88b8abd.mp3": [-23.4, -5.8, -23.51],
    "voice/c8b7dbb9.mp3": [-24.1, -6.8, -23.71],
    "voice/c94cb4c8.mp3": [-21.8, -5.7, -21.78],
    "voice/c9621671.mp3": [-23.9, -6.7, -24.24],
    "voice/cb23e919.mp3": [-21.7, -6.5, -21.51],
    "voice/cb8a282b.mp3": [-21.8, -5.1, -22.21],
    "voice/cbaa16b7.mp3": [-23.1, -6.1, -23.13],
    "voice/cbacab4d.mp3": [-19.4, -6, -19.53],
    "voice/cbfee015.mp3": [-20.8, -6.1, -20.83],
    "voice/cc283404.mp3": [-21.7, -5.7, -21.01],
    "voice/cc4650aa.mp3": [-22.3, -7.3, -22.66],
    "voice/ccc6d39e.mp3": [-23.3, -5.6, -23.05],
    "voice/cd18a751.mp3": [-23.9, -6, -23.27],
    "voice/cd26fd47.mp3": [-23.8, -5.9, -23.9],
    "voice/cd56eed4.mp3": [-23, -4.9, -22.85],
    "voice/cdb2c244.mp3": [-24.3, -5.1, -23.58],
    "voice/ce5a0025.mp3": [-24.1, -6.2, -23.9],
    "voice/ceaeecf8.mp3": [-23.2, -6.4, -22.69],
    "voice/cee019b7.mp3": [-26, -5.8, -25.23],
    "voice/cf0f05d7.mp3": [-22.4, -5.2, -22.32],
    "voice/cf42f478.mp3": [-22.5, -6.2, -22.22],
    "voice/cfef338c.mp3": [-22.6, -6.4, -22.01],
    "voice/d038fdf2.mp3": [-22.6, -6.2, -22.38],
    "voice/d049b8ed.mp3": [-20.8, -5.7, -21.45],
    "voice/d06b5e82.mp3": [-24.9, -6.2, -23.6],
    "voice/d073c51b.mp3": [-20.4, -5.3, -20.08],
    "voice/d0c9185b.mp3": [-20.7, -5.5, -20.79],
    "voice/d1841917.mp3": [-24.3, -5.3, -24.44],
    "voice/d26a6a96.mp3": [-24.3, -5.3, -24.07],
    "voice/d279d40e.mp3": [-20.5, -7.4, -20.66],
    "voice/d2e34ae6.mp3": [-20.9, -6, -20.61],
    "voice/d2ecc100.mp3": [-23, -6.3, -22.5],
    "voice/d2fdfb30.mp3": [-22.2, -5.7, -22.35],
    "voice/d341787b.mp3": [-24.3, -5, -24.21],
    "voice/d356bb61.mp3": [-24.4, -5.3, -24.6],
    "voice/d3638ebb.mp3": [-21.6, -6.4, -21.68],
    "voice/d37e9cbb.mp3": [-21.9, -6.3, -22.14],
    "voice/d3a37988.mp3": [-25.2, -5.8, -24.84],
    "voice/d4480155.mp3": [-25.3, -5.9, -24.94],
    "voice/d4996749.mp3": [-23.5, -5.3, -23.85],
    "voice/d5099ad8.mp3": [-23.7, -5.5, -23.69],
    "voice/d51fa16d.mp3": [-22.1, -6.7, -21.54],
    "voice/d55a311e.mp3": [-24.1, -5.3, -23.87],
    "voice/d57c6ffb.mp3": [-20.6, -5.7, -20.74],
    "voice/d57d49a7.mp3": [-21.9, -5.5, -21.66],
    "voice/d5b565bf.mp3": [-20.7, -4.6, -21.1],
    "voice/d6bc3505.mp3": [-24.7, -5.1, -24.66],
    "voice/d6ea5941.mp3": [-21, -5.2, -20.89],
    "voice/d6f19889.mp3": [-24.4, -5.7, -24.07],
    "voice/d7038ac7.mp3": [-22.3, -5.3, -23.06],
    "voice/d75de177.mp3": [-22.4, -6, -22.66],
    "voice/d7b553db.mp3": [-22.5, -5.4, -22.4],
    "voice/d7d2026d.mp3": [-23.2, -6, -23.11],
    "voice/d80f84f9.mp3": [-20.6, -5.6, -20.58],
    "voice/d939d02a.mp3": [-21.5, -6.1, -21.54],
    "voice/d94f8a68.mp3": [-22.1, -6.6, -21.93],
    "voice/d95dad07.mp3": [-25.8, -7.1, -24.65],
    "voice/d9dd3ec5.mp3": [-22, -6.5, -22.11],
    "voice/da75a15a.mp3": [-19.3, -7.1, -19.25],
    "voice/dacf6143.mp3": [-22.5, -5.4, -22.27],
    "voice/daedeebf.mp3": [-24.4, -6, -22.91],
    "voice/db3d20f3.mp3": [-24.4, -6.1, -24.35],
    "voice/db457121.mp3": [-24.9, -5.9, -24.49],
    "voice/db5f1b3c.mp3": [-21.9, -4.7, -21.61],
    "voice/dc180e1b.mp3": [-23.2, -6.3, -22.96],
    "voice/dc2cca2a.mp3": [-24, -5.4, -23.41],
    "voice/dc90663f.mp3": [-23, -7.4, -23.26],
    "voice/dc96ed93.mp3": [-22.3, -5.8, -22.21],
    "voice/dcbbd8ce.mp3": [-23.5, -4.8, -23.58],
    "voice/dcee4cbf.mp3": [-20.8, -6.2, -20.77],
    "voice/dd47f3d6.mp3": [-22.5, -5.8, -23.01],
    "voice/dd49a92d.mp3": [-25, -6, -24.69],
    "voice/ddc73b5d.mp3": [-22.4, -5.2, -22.1],
    "voice/dde3f9ec.mp3": [-23.4, -6.7, -23.13],
    "voice/de030e49.mp3": [-24, -6.6, -23.45],
    "voice/de085df8.mp3": [-23.2, -6.3, -23.91],
    "voice/de34d641.mp3": [-23.9, -5.9, -23.65],
    "voice/de693352.mp3": [-20.2, -6, -20.07],
    "voice/de8a2563.mp3": [-26.2, -5.4, -25.28],
    "voice/de9bf123.mp3": [-21.4, -5.3, -21.38],
    "voice/df1f69b5.mp3": [-23.3, -5.8, -23.05],
    "voice/df20b4bc.mp3": [-22.9, -6.4, -22.98],
    "voice/df54c793.mp3": [-23.2, -5.2, -23.54],
    "voice/df726301.mp3": [-22.2, -6.5, -21.99],
    "voice/dfa2443f.mp3": [-23.3, -5.4, -23.01],
    "voice/e00a9150.mp3": [-22.6, -6.8, -22.75],
    "voice/e021bf55.mp3": [-22.4, -4.9, -22.22],
    "voice/e0993262.mp3": [-23, -6.3, -21.89],
    "voice/e12d1779.mp3": [-23.4, -5.2, -23.52],
    "voice/e131b022.mp3": [-22.8, -5.4, -22.74],
    "voice/e15300e1.mp3": [-22.1, -6.4, -21.87],
    "voice/e16c5c1d.mp3": [-22.2, -5.2, -22.64],
    "voice/e16e5e74.mp3": [-22.7, -4.9, -21.9],
    "voice/e1c0b869.mp3": [-22.2, -6.2, -22.02],
    "voice/e1d3777d.mp3": [-20.9, -6.2, -20.84],
    "voice/e1db2d06.mp3": [-23.3, -6.1, -23.3],
    "voice/e1e4cfcc.mp3": [-24.7, -5.9, -24.37],
    "voice/e21e961f.mp3": [-20.4, -6.6, -20.64],
    "voice/e246a7b1.mp3": [-23, -5.8, -23.07],
    "voice/e26598ce.mp3": [-24.9, -5.6, -24.59],
    "voice/e29e97d2.mp3": [-21.6, -6.5, -22.07],
    "voice/e2c63751.mp3": [-22.8, -5.6, -23.15],
    "voice/e365ad9a.mp3": [-23.1, -6.7, -21.98],
    "voice/e36891ff.mp3": [-21.2, -7.3, -21.08],
    "voice/e3a02da8.mp3": [-23.4, -6.6, -23.25],
    "voice/e3ee42da.mp3": [-22.6, -5.1, -23.25],
    "voice/e3f9a34e.mp3": [-22.8, -5.9, -22.57],
    "voice/e46435a1.mp3": [-22.2, -5.8, -22.02],
    "voice/e46c1023.mp3": [-22.6, -7, -22.66],
    "voice/e48839af.mp3": [-23.5, -6.9, -23.71],
    "voice/e49db9a1.mp3": [-23.4, -5.8, -23.16],
    "voice/e57e89e5.mp3": [-23.1, -6.1, -23.06],
    "voice/e5848a03.mp3": [-22.3, -6.1, -22.52],
    "voice/e5bd48e0.mp3": [-23.4, -6.2, -22.99],
    "voice/e60d1571.mp3": [-22.6, -5.7, -22.5],
    "voice/e683cd4f.mp3": [-22.3, -6.6, -21.98],
    "voice/e698b812.mp3": [-21, -5.1, -20.63],
    "voice/e6b9c482.mp3": [-22.3, -5.7, -22.34],
    "voice/e6bb913c.mp3": [-21.6, -6.9, -21.64],
    "voice/e7371cde.mp3": [-23.3, -5.4, -23.25],
    "voice/e761a26d.mp3": [-22.9, -6.1, -22.62],
    "voice/e7633d36.mp3": [-23.4, -6.9, -23.44],
    "voice/e7e5ecd3.mp3": [-22.2, -6.7, -22.09],
    "voice/e7ea29d0.mp3": [-23.6, -5.4, -23.58],
    "voice/e893fb47.mp3": [-23.8, -6.9, -23.7],
    "voice/e8bf37a4.mp3": [-22, -6.2, -21.79],
    "voice/e8d4489e.mp3": [-20.6, -6.5, -20.23],
    "voice/e8e364c6.mp3": [-22, -5.9, -21.59],
    "voice/e9104075.mp3": [-23.2, -6.8, -22.27],
    "voice/e917afbc.mp3": [-24.1, -5.7, -23.85],
    "voice/e92a1a2b.mp3": [-24.1, -8, -23.32],
    "voice/e9882f59.mp3": [-22, -6.3, -21.84],
    "voice/e990bd35.mp3": [-20.5, -5.3, -20.87],
    "voice/ea36612b.mp3": [-22.5, -5.8, -22.8],
    "voice/ea436d14.mp3": [-24.3, -5.7, -24.09],
    "voice/ea669d13.mp3": [-24.2, -5.7, -23.92],
    "voice/ea93e467.mp3": [-22.2, -6.5, -22.03],
    "voice/eaf99787.mp3": [-21, -5.2, -20.89],
    "voice/eb1cc170.mp3": [-20.8, -5.5, -20.85],
    "voice/eb1e8ca1.mp3": [-20.4, -5.6, -20.55],
    "voice/eb6d2471.mp3": [-21.7, -5.2, -21.67],
    "voice/eb700faf.mp3": [-24.5, -6.2, -23.55],
    "voice/eb9dac9c.mp3": [-22.8, -5.2, -22.54],
    "voice/eba02d6d.mp3": [-22.9, -6.6, -22.95],
    "voice/ebc40dab.mp3": [-21.8, -5.7, -21.06],
    "voice/ebec4f9f.mp3": [-25.7, -7.6, -25.99],
    "voice/ed319477.mp3": [-21.4, -6, -21.33],
    "voice/ed895fe8.mp3": [-23.2, -5.3, -23.07],
    "voice/ee329b9c.mp3": [-22.1, -6.2, -22.18],
    "voice/ee6558fd.mp3": [-21.5, -6.3, -21.7],
    "voice/ee91e315.mp3": [-18.7, -5.1, -18.77],
    "voice/eece24fa.mp3": [-23.5, -6.3, -23.56],
    "voice/eef3c184.mp3": [-23.3, -6.5, -23.43],
    "voice/ef42424e.mp3": [-22.3, -6.1, -22.44],
    "voice/ef4f83d3.mp3": [-24.6, -6, -24.71],
    "voice/ef7aa3bd.mp3": [-23.6, -5.5, -23.67],
    "voice/ef8047d9.mp3": [-21.7, -6.3, -21.57],
    "voice/f0450b75.mp3": [-23.6, -5.1, -23.63],
    "voice/f0462a8b.mp3": [-22.1, -5.4, -21.72],
    "voice/f07ee97e.mp3": [-21.6, -6.8, -22.11],
    "voice/f0f66868.mp3": [-22.5, -5.7, -22.68],
    "voice/f108d8f9.mp3": [-22.7, -5.4, -22.7],
    "voice/f10d1ff1.mp3": [-23.3, -6.5, -23.18],
    "voice/f10fdc50.mp3": [-23.6, -7.8, -23.99],
    "voice/f19b45a1.mp3": [-23.7, -7.1, -24.17],
    "voice/f1b1c9a0.mp3": [-19.5, -6.1, -19.6],
    "voice/f1e5b392.mp3": [-23, -6.8, -22.62],
    "voice/f2513b4f.mp3": [-20.8, -5.6, -20.51],
    "voice/f26cb923.mp3": [-23.6, -6.2, -23.82],
    "voice/f2ccbe64.mp3": [-23.3, -5.6, -23.42],
    "voice/f32860f5.mp3": [-23.2, -8.3, -22.91],
    "voice/f3651e24.mp3": [-21, -5.8, -20.82],
    "voice/f3a7c05c.mp3": [-23.5, -6.3, -23.98],
    "voice/f3cbb65b.mp3": [-21.9, -5.8, -22.7],
    "voice/f433320d.mp3": [-23.2, -7, -22.45],
    "voice/f48afeac.mp3": [-21.7, -6.5, -21.94],
    "voice/f49b2df8.mp3": [-22.2, -6.1, -21.94],
    "voice/f56207fc.mp3": [-22.4, -5.1, -22.27],
    "voice/f56a0786.mp3": [-19.9, -6, -20.18],
    "voice/f5763f97.mp3": [-23.6, -5.6, -23.05],
    "voice/f57758ff.mp3": [-22.3, -5.6, -22.09],
    "voice/f5c2b23d.mp3": [-24.5, -5.7, -24.28],
    "voice/f5c40bc6.mp3": [-21.5, -5.7, -21.03],
    "voice/f5df07d0.mp3": [-22.9, -7.1, -22.91],
    "voice/f62c3b3e.mp3": [-24.3, -5.2, -23.65],
    "voice/f631176f.mp3": [-22.7, -6, -22.9],
    "voice/f6efcd05.mp3": [-23.7, -7.1, -23.47],
    "voice/f70afc19.mp3": [-26.5, -6.4, -26.35],
    "voice/f70e1611.mp3": [-23.4, -5.1, -23.5],
    "voice/f72a78c2.mp3": [-21.5, -5.9, -21.25],
    "voice/f733c3be.mp3": [-21, -7.2, -20.88],
    "voice/f74c38f6.mp3": [-25.4, -5.1, -24],
    "voice/f767a667.mp3": [-21.9, -5.2, -22.26],
    "voice/f78601f7.mp3": [-22, -5.7, -21.91],
    "voice/f7c92d29.mp3": [-24.4, -7.5, -24.43],
    "voice/f7d8d088.mp3": [-23.3, -6.2, -23.28],
    "voice/f81b3a3e.mp3": [-23.7, -8.4, -24.04],
    "voice/f828ba30.mp3": [-24.1, -5.6, -23.79],
    "voice/f83723c5.mp3": [-23.5, -5.7, -23.32],
    "voice/f8628a3e.mp3": [-24.6, -6.5, -24.76],
    "voice/f870eea8.mp3": [-23.5, -6.3, -23.38],
    "voice/f881abc6.mp3": [-22.2, -7.8, -22.18],
    "voice/f8fb8934.mp3": [-22.5, -5.6, -22.72],
    "voice/f9178c70.mp3": [-24, -5.6, -23.74],
    "voice/f971567f.mp3": [-24, -5.6, -23.9],
    "voice/f993dde0.mp3": [-21.4, -5.5, -21.95],
    "voice/f9dbb61e.mp3": [-21.2, -6.1, -21.11],
    "voice/f9ede468.mp3": [-26.1, -6.7, -25.42],
    "voice/fa4eaa58.mp3": [-21.4, -6.4, -21.07],
    "voice/fb4e9344.mp3": [-20.9, -6, -21.03],
    "voice/fb603465.mp3": [-23.7, -5.8, -23.88],
    "voice/fb8424d2.mp3": [-20.1, -6.1, -20.39],
    "voice/fba86cdf.mp3": [-22.9, -6.7, -23.08],
    "voice/fbbb4964.mp3": [-19.2, -5.4, -18.94],
    "voice/fc591ac0.mp3": [-21.5, -5.5, -21.85],
    "voice/fcb41bc1.mp3": [-25.2, -7.8, -24.63],
    "voice/fccb64eb.mp3": [-25, -5, -24.72],
    "voice/fcff3b59.mp3": [-21.3, -6, -21.24],
    "voice/fd034a14.mp3": [-21, -5.3, -20.85],
    "voice/fd297977.mp3": [-22.4, -6.1, -22.47],
    "voice/fd3ecf88.mp3": [-23.7, -6.2, -23.78],
    "voice/fda2ec6d.mp3": [-20.9, -7.1, -20.68],
    "voice/fdb9bbe1.mp3": [-21.9, -5.4, -21.9],
    "voice/fdd5ce6b.mp3": [-22.3, -6.4, -22.6],
    "voice/fdee2aaa.mp3": [-21.9, -6.2, -21.64],
    "voice/fdf72ac7.mp3": [-21.3, -5.5, -21.48],
    "voice/fe2e71e4.mp3": [-23.9, -6.1, -23.05],
    "voice/fe9ba561.mp3": [-21.4, -5.6, -21.36],
    "voice/feb1bc0c.mp3": [-22.1, -6.1, -22.2],
    "voice/ff63b9ce.mp3": [-19.8, -5.8, -20.57],
    "voice/ff648179.mp3": [-22.3, -5.4, -22.27],
    "voice/ff76e0a6.mp3": [-20.7, -7, -20.34],
    "voice/0063a41b.mp3": [-22.5, -5.1, -22.32],
    "voice/00699214.mp3": [-21.7, -5.9, -21.68],
    "voice/00775c94.mp3": [-21.9, -5.9, -21.1],
    "voice/007cbdbf.mp3": [-23.4, -6.5, -23.25],
    "voice/00af8ad5.mp3": [-23.7, -5.1, -23.56],
    "voice/00b6c26f.mp3": [-21.4, -6.2, -21.34],
    "voice/00d6d6c4.mp3": [-22.3, -6, -21.17],
    "voice/00d99e4b.mp3": [-19.8, -5.7, -19.7],
    "voice/00ee5c06.mp3": [-22.9, -5.8, -23.71],
    "voice/00faa596.mp3": [-20.7, -6.4, -20.91],
    "voice/012ab12a.mp3": [-21.5, -7.5, -21.8],
    "voice/0137a8f0.mp3": [-21.9, -6.6, -21.96],
    "voice/0140502a.mp3": [-21.8, -5.8, -22.26],
    "voice/01a8f3aa.mp3": [-21.6, -5.9, -21.58],
    "voice/01d0a100.mp3": [-21.8, -5.6, -22.24],
    "voice/01d7d62e.mp3": [-20.7, -5.5, -20.84],
    "voice/0254705a.mp3": [-21.4, -5.7, -21.38],
    "voice/0306d020.mp3": [-22.2, -6.2, -22.37],
    "voice/0318086f.mp3": [-21.2, -5.4, -21.18],
    "voice/031effa8.mp3": [-20.5, -5, -20.83],
    "voice/03418598.mp3": [-21, -5.4, -20.65],
    "voice/034a523d.mp3": [-22.1, -5.6, -22.3],
    "voice/035279b8.mp3": [-21.3, -7.1, -21.68],
    "voice/03644391.mp3": [-20.7, -5.8, -20.61],
    "voice/037942c3.mp3": [-23.9, -6.7, -24.05],
    "voice/03817823.mp3": [-21.7, -4.9, -21.77],
    "voice/0392420a.mp3": [-22.7, -7.6, -23.03],
    "voice/03c8f79a.mp3": [-21.5, -5.8, -21.98],
    "voice/03d444f9.mp3": [-22.4, -6.4, -23.12],
    "voice/03d5c1b6.mp3": [-22.3, -5.5, -22.02],
    "voice/03dd4370.mp3": [-21.8, -6.2, -21.87],
    "voice/041dc93b.mp3": [-22.5, -5.6, -22.39],
    "voice/041e4311.mp3": [-22.5, -5.2, -22.61],
    "voice/041eb047.mp3": [-21, -5.4, -20.81],
    "voice/04564a95.mp3": [-20.5, -5.6, -20.93],
    "voice/045d50ef.mp3": [-23.2, -6.1, -23.29],
    "voice/04d88fa7.mp3": [-22.4, -6.5, -22.63],
    "voice/04eedf63.mp3": [-21.2, -4.6, -21.78],
    "voice/04f59e70.mp3": [-22.6, -6, -22.8],
    "voice/0501f8be.mp3": [-22.2, -6.1, -22.27],
    "voice/054f7b70.mp3": [-22.1, -6.4, -22.62],
    "voice/05a839aa.mp3": [-21.9, -5.6, -21.81],
    "voice/05c7791c.mp3": [-23.5, -8, -22.68],
    "voice/05d98e87.mp3": [-24.4, -6.2, -24.44],
    "voice/05df4538.mp3": [-21, -5, -21.21],
    "voice/0640d679.mp3": [-21.5, -5.5, -21.62],
    "voice/06f880d3.mp3": [-21.6, -5.5, -21.1],
    "voice/075ae11f.mp3": [-23.3, -5.1, -22.83],
    "voice/07c878b0.mp3": [-23.4, -5.5, -22.57],
    "voice/07ed4d62.mp3": [-22, -6.8, -21.98],
    "voice/08987d22.mp3": [-23.2, -6.6, -23.14],
    "voice/08c183e9.mp3": [-22.1, -7, -21.61],
    "voice/08f6e10a.mp3": [-22.3, -4.7, -22.44],
    "voice/08fa910c.mp3": [-19.7, -5.8, -19.36],
    "voice/09591934.mp3": [-22.3, -5.5, -22.44],
    "voice/095cea93.mp3": [-23.5, -5.5, -23.72],
    "voice/09a28f0a.mp3": [-21.5, -5.7, -21.46],
    "voice/09a44ec1.mp3": [-22, -5.2, -22.51],
    "voice/09b9dd45.mp3": [-21, -5, -20.98],
    "voice/09bcd919.mp3": [-21.8, -7.2, -21.36],
    "voice/09df715c.mp3": [-22.5, -6.3, -22.81],
    "voice/0a184ae0.mp3": [-22.8, -8.7, -22.74],
    "voice/0a2b0e8f.mp3": [-25.1, -6.2, -25.41],
    "voice/0a9fcaef.mp3": [-22.5, -5.6, -22.04],
    "voice/0aafe65a.mp3": [-21, -6.8, -21.34],
    "voice/0ac095bc.mp3": [-22.4, -5.2, -22.26],
    "voice/0b20d22e.mp3": [-22.1, -5.2, -22.6],
    "voice/0b561443.mp3": [-19.4, -6.1, -18.62],
    "voice/0b789705.mp3": [-22.8, -6.6, -23],
    "voice/0b7cd6c1.mp3": [-21.5, -5.8, -21.48],
    "voice/0b7ddf9b.mp3": [-23.8, -6.3, -23.61],
    "voice/0ba658fd.mp3": [-20.2, -6, -20.03],
    "voice/0bae4c78.mp3": [-22.9, -5.6, -22.84],
    "voice/0bc7a49a.mp3": [-20.8, -7.8, -21.05],
    "voice/0bd0a00b.mp3": [-20.7, -5.4, -20.55],
    "voice/0bd53821.mp3": [-20.7, -5.7, -21.21],
    "voice/0bdd2c1a.mp3": [-23.3, -5.3, -23.5],
    "voice/0be564c3.mp3": [-22.1, -5.9, -22.14],
    "voice/0c187d1d.mp3": [-23.2, -7, -23.34],
    "voice/0c29fd71.mp3": [-21.1, -5.8, -20.4],
    "voice/0cd21a9d.mp3": [-22.2, -5.6, -22.46],
    "voice/0cdfd2d0.mp3": [-18.9, -5.1, -19.01],
    "voice/0ce6375a.mp3": [-18.7, -5.6, -18.91],
    "voice/0cf9672b.mp3": [-22.9, -6.2, -22.61],
    "voice/0d8ae5c1.mp3": [-21.8, -5.4, -22.51],
    "voice/0dd13a40.mp3": [-22.6, -7.2, -23.37],
    "voice/0dfe6048.mp3": [-22.5, -7.7, -22.38],
    "voice/0e29ee8d.mp3": [-21.5, -8.2, -22.16],
    "voice/0e555a9e.mp3": [-21.6, -6.4, -22.1],
    "voice/0ebc5fa8.mp3": [-20.8, -6, -22.58],
    "voice/0ed52a2e.mp3": [-23, -7.1, -23.42],
    "voice/0ef7d0a2.mp3": [-21.6, -6.3, -21.29],
    "voice/0f03e58e.mp3": [-21.8, -5.1, -22.01],
    "voice/0f86256c.mp3": [-20.1, -5.6, -20.05],
    "voice/1007b684.mp3": [-22.7, -6.7, -22.63],
    "voice/10196cda.mp3": [-21.3, -5.9, -21.5],
    "voice/1019ee92.mp3": [-22.7, -6.5, -22.9],
    "voice/103ccb3c.mp3": [-19.4, -7.1, -19.31],
    "voice/104afcbe.mp3": [-22.1, -6.5, -21.98],
    "voice/10840fb1.mp3": [-20.9, -5.2, -20.87],
    "voice/10ba8025.mp3": [-21.6, -5.4, -21.96],
    "voice/10eabcba.mp3": [-22.1, -5.6, -21.88],
    "voice/10f136eb.mp3": [-21.6, -5.8, -21.81],
    "voice/10f3c170.mp3": [-21.7, -6.2, -21.93],
    "voice/113b2bb5.mp3": [-22.6, -5.3, -22.77],
    "voice/1155da1b.mp3": [-21.2, -5.1, -23.13],
    "voice/118188ef.mp3": [-21.7, -6.1, -22.11],
    "voice/11cf568f.mp3": [-20.8, -6.4, -20.44],
    "voice/11e5c2dd.mp3": [-21, -7.1, -21.41],
    "voice/11ea3bbb.mp3": [-22.5, -5.2, -22.5],
    "voice/1206eba5.mp3": [-23, -5.5, -22.81],
    "voice/1253f90d.mp3": [-21.3, -7.8, -21.6],
    "voice/127288fc.mp3": [-21.3, -5.3, -21.75],
    "voice/12731dbd.mp3": [-21.8, -7.4, -22.92],
    "voice/12c6824d.mp3": [-22.7, -5.1, -22.3],
    "voice/134021e4.mp3": [-20.8, -7.3, -20.95],
    "voice/13602c5d.mp3": [-22.3, -5.3, -23.2],
    "voice/138e1d13.mp3": [-21.7, -5.9, -22.11],
    "voice/13b6d14a.mp3": [-23, -6.9, -22.27],
    "voice/13ce8c43.mp3": [-21.4, -6.1, -21.52],
    "voice/13f7e3e7.mp3": [-21.5, -5.8, -21.3],
    "voice/13fd443c.mp3": [-22.7, -5.7, -22.79],
    "voice/1434ada5.mp3": [-22.4, -5.1, -21.62],
    "voice/144e58d9.mp3": [-20.3, -6.2, -20.22],
    "voice/145ad68f.mp3": [-23.6, -6, -24.05],
    "voice/148f2e26.mp3": [-24.1, -5.2, -24.15],
    "voice/14a45d04.mp3": [-22.5, -5.8, -22.84],
    "voice/15164627.mp3": [-22.1, -5.7, -23.11],
    "voice/152ab4d8.mp3": [-22.1, -5.4, -22.89],
    "voice/1563c687.mp3": [-23.1, -6.1, -22.86],
    "voice/1595e296.mp3": [-22.5, -5.8, -22.8],
    "voice/15c21fb9.mp3": [-21.6, -5.8, -21.95],
    "voice/16192d97.mp3": [-21.7, -6.1, -21.75],
    "voice/161a9c96.mp3": [-22.9, -5.8, -22.74],
    "voice/162d83ef.mp3": [-20.9, -5.6, -21.12],
    "voice/162fa390.mp3": [-23.3, -5.9, -23.08],
    "voice/164ce1be.mp3": [-22.9, -7.2, -23.34],
    "voice/165b939d.mp3": [-22.8, -5.4, -22.75],
    "voice/167845f1.mp3": [-23.8, -6.4, -24.35],
    "voice/16811307.mp3": [-21.3, -7.7, -21.52],
    "voice/16a54b18.mp3": [-23, -6.5, -22.16],
    "voice/16d93780.mp3": [-22.7, -5.8, -22.61],
    "voice/16e32be6.mp3": [-21.4, -6.1, -21.35],
    "voice/1735845b.mp3": [-22.8, -5.3, -22.97],
    "voice/173e56cb.mp3": [-23.4, -5, -24.82],
    "voice/17e96e7f.mp3": [-23.2, -7.2, -22.76],
    "voice/17ebd3bc.mp3": [-21.5, -6.3, -21.57],
    "voice/181039b7.mp3": [-22.6, -7.5, -23.51],
    "voice/1836166b.mp3": [-20.7, -6.5, -20.3],
    "voice/18562c5c.mp3": [-22.6, -5.6, -22.86],
    "voice/18952ac6.mp3": [-21.4, -6.5, -21.76],
    "voice/1896a83e.mp3": [-24.3, -5.8, -24.55],
    "voice/18d4fd83.mp3": [-20.1, -6.4, -19.76],
    "voice/19244f4e.mp3": [-20.9, -7.1, -21.09],
    "voice/1928236a.mp3": [-22.7, -6.3, -22.52],
    "voice/19468252.mp3": [-21.5, -5.1, -22.26],
    "voice/195155fa.mp3": [-22.9, -8.1, -23.58],
    "voice/1969d599.mp3": [-22, -6, -21.88],
    "voice/19be2e1b.mp3": [-20.9, -6.2, -20.76],
    "voice/19e86a02.mp3": [-22.5, -6.6, -22.05],
    "voice/1a1debf0.mp3": [-21, -7.1, -20.74],
    "voice/1a632ef6.mp3": [-23, -5.2, -22.4],
    "voice/1a6f316e.mp3": [-20.7, -5.1, -19.77],
    "voice/1a8a3e25.mp3": [-22.9, -6.5, -23.07],
    "voice/1a9b1fd8.mp3": [-21.6, -5.5, -21.9],
    "voice/1abe7d6b.mp3": [-24.4, -5.8, -22.89],
    "voice/1afad010.mp3": [-23.1, -6.1, -23.05],
    "voice/1b292695.mp3": [-21.7, -5.9, -21.17],
    "voice/1b38dffa.mp3": [-23, -8.6, -22.85],
    "voice/1ba0c26c.mp3": [-24.5, -5.9, -23.17],
    "voice/1bf575fe.mp3": [-22.6, -6.5, -22.47],
    "voice/1c25c752.mp3": [-23.4, -6.6, -22.99],
    "voice/1c4f9c08.mp3": [-21.5, -8.8, -20.85],
    "voice/1c615a20.mp3": [-22, -6.3, -22.04],
    "voice/1c755f06.mp3": [-22.3, -6.6, -22.33],
    "voice/1c84ac44.mp3": [-23.1, -5.9, -23.12],
    "voice/1c87cc23.mp3": [-21.7, -6, -21.8],
    "voice/1ca4925e.mp3": [-21.8, -6.3, -21.71],
    "voice/1cc851db.mp3": [-24.5, -7.2, -24.71],
    "voice/1cca4860.mp3": [-22.5, -5, -22.62],
    "voice/1d133c5a.mp3": [-21.4, -5.6, -21.83],
    "voice/1d3493a4.mp3": [-22.2, -5.8, -22.07],
    "voice/1d900feb.mp3": [-22, -5.5, -22.13],
    "voice/1d90ac58.mp3": [-22.1, -5.9, -22.13],
    "voice/1d941039.mp3": [-21.5, -6.7, -21.8],
    "voice/1da402cc.mp3": [-21.9, -5.7, -21.98],
    "voice/1deb9891.mp3": [-22.2, -7.4, -22.26],
    "voice/1df592b9.mp3": [-23.4, -5.3, -23.87],
    "voice/1e3463eb.mp3": [-22.8, -6.2, -22.95],
    "voice/1e483c6f.mp3": [-23.2, -5.9, -23.05],
    "voice/1e49f400.mp3": [-22.7, -7.4, -23.24],
    "voice/1ef3a435.mp3": [-21.1, -7.5, -21.3],
    "voice/1f2f6391.mp3": [-23.2, -7.7, -22.99],
    "voice/1f44e4cb.mp3": [-23.8, -5.7, -23.69],
    "voice/1f607451.mp3": [-22.7, -5.5, -22.72],
    "voice/1fa02a4b.mp3": [-19.1, -5.7, -19.01],
    "voice/1fcaa056.mp3": [-23.2, -5.4, -23.16],
    "voice/2059064d.mp3": [-21.6, -6.4, -22.06],
    "voice/2060ab53.mp3": [-21.3, -7.7, -21.56],
    "voice/2073abf0.mp3": [-23.4, -5.2, -22.6],
    "voice/2078b6ee.mp3": [-21.6, -6, -21.67],
    "voice/2091d905.mp3": [-21.7, -6, -22.18],
    "voice/20931328.mp3": [-21.4, -6.2, -21.01],
    "voice/20f95afa.mp3": [-21.8, -5.4, -21.27],
    "voice/210c9f39.mp3": [-21, -6.9, -21.24],
    "voice/211fc03a.mp3": [-22.7, -5.3, -22.59],
    "voice/214f3215.mp3": [-21.2, -6.5, -20.96],
    "voice/2157b1e3.mp3": [-22.3, -6.1, -22.21],
    "voice/21c3dd47.mp3": [-20.5, -5.3, -21.91],
    "voice/2204af24.mp3": [-22.5, -7.7, -22.67],
    "voice/224ea3ef.mp3": [-22.7, -6.5, -23.08],
    "voice/228b46a4.mp3": [-20.3, -6.6, -20.62],
    "voice/22c06fdb.mp3": [-21.5, -5.8, -21.61],
    "voice/23367e10.mp3": [-21.8, -8.8, -21.73],
    "voice/233c057f.mp3": [-20.6, -6.1, -20.21],
    "voice/2345096a.mp3": [-22.1, -5.5, -21.66],
    "voice/236fe2cf.mp3": [-22.3, -5.6, -22.46],
    "voice/239091db.mp3": [-21.8, -6.2, -21.73],
    "voice/23a1f7b4.mp3": [-22.5, -5.8, -22.34],
    "voice/23ac4dcd.mp3": [-22.1, -7, -22.01],
    "voice/23e389db.mp3": [-20.3, -6.8, -20.36],
    "voice/2412e692.mp3": [-22.2, -5.8, -21.34],
    "voice/24171210.mp3": [-22.3, -6.1, -22],
    "voice/248affcf.mp3": [-23.1, -6.3, -23.08],
    "voice/24b9030f.mp3": [-22.1, -5.7, -22.22],
    "voice/251d2fff.mp3": [-22.6, -4.5, -22.55],
    "voice/252793a9.mp3": [-19.8, -6.1, -19.58],
    "voice/252d65bf.mp3": [-21.6, -5.3, -21.94],
    "voice/258e5d8f.mp3": [-22.7, -4.9, -22.77],
    "voice/25af00a9.mp3": [-23.1, -5.9, -22.94],
    "voice/25be3844.mp3": [-21.6, -5.7, -20.98],
    "voice/25f7e1b9.mp3": [-20.8, -4.6, -21.25],
    "voice/2616d53f.mp3": [-21.4, -5.8, -21.76],
    "voice/26743b71.mp3": [-22.1, -6.7, -23.11],
    "voice/268278b6.mp3": [-22.8, -5.8, -23.01],
    "voice/26a63226.mp3": [-22.4, -5.5, -22.75],
    "voice/26b940cc.mp3": [-21.9, -5.1, -21.7],
    "voice/26fd29c2.mp3": [-22.3, -5.4, -23.15],
    "voice/27446614.mp3": [-21.6, -5.4, -21.54],
    "voice/27748dbe.mp3": [-21.8, -5.6, -21.74],
    "voice/2784c5d3.mp3": [-19.6, -6.1, -19.29],
    "voice/278d718e.mp3": [-22, -5.6, -22.35],
    "voice/27af2b0b.mp3": [-21.3, -5.4, -21.49],
    "voice/27f3e59f.mp3": [-22.7, -5.7, -22.89],
    "voice/28343662.mp3": [-20.7, -4.9, -20.28],
    "voice/2842727f.mp3": [-21.1, -7.3, -20.87],
    "voice/2859b2e9.mp3": [-21.6, -6, -21.95],
    "voice/286612ca.mp3": [-20.8, -5.4, -20.57],
    "voice/286e1ddc.mp3": [-23.6, -8, -23.38],
    "voice/28bf18f6.mp3": [-21.7, -6, -21.2],
    "voice/28d62a2a.mp3": [-22.9, -5.3, -23.05],
    "voice/291c583a.mp3": [-22.6, -5.6, -22.82],
    "voice/2943a072.mp3": [-21.4, -6.9, -21.64],
    "voice/2951f654.mp3": [-22.2, -5.9, -21.75],
    "voice/2982c0bf.mp3": [-21.5, -5.7, -21.55],
    "voice/29f035c9.mp3": [-22.7, -5.4, -22.29],
    "voice/2a11fa69.mp3": [-22.7, -5.6, -24.23],
    "voice/2a899b61.mp3": [-21.3, -6.3, -21.11],
    "voice/2a945475.mp3": [-20, -5.4, -19.84],
    "voice/2a9fbac9.mp3": [-22.6, -6, -22.98],
    "voice/2ab5a807.mp3": [-21, -5.2, -21.1],
    "voice/2adbeac3.mp3": [-21, -5.5, -20.99],
    "voice/2b130ede.mp3": [-22, -6, -21.5],
    "voice/2b324884.mp3": [-21.8, -7.4, -22.33],
    "voice/2b5f8cda.mp3": [-22.9, -6.2, -22.88],
    "voice/2b7fd10e.mp3": [-22.7, -6.8, -22.65],
    "voice/2bb1e7f2.mp3": [-20.7, -5.5, -20.55],
    "voice/2bb52048.mp3": [-21.2, -5.2, -21.35],
    "voice/2c20eed6.mp3": [-20.3, -6.9, -19.86],
    "voice/2c4b0ba2.mp3": [-22.9, -5.3, -22.76],
    "voice/2c89d40f.mp3": [-19.6, -6.5, -20.16],
    "voice/2ca05f20.mp3": [-21.9, -6.2, -22.57],
    "voice/2cc6ca73.mp3": [-21.8, -4.7, -22.08],
    "voice/2cd08eda.mp3": [-22.3, -6.3, -22.18],
    "voice/2cdd74a9.mp3": [-19.8, -5.3, -20.58],
    "voice/2cfb5361.mp3": [-20.1, -7, -20.25],
    "voice/2d0f30d9.mp3": [-24.9, -5.4, -24.42],
    "voice/2d1b7e79.mp3": [-22.3, -6.3, -22.18],
    "voice/2d57afdf.mp3": [-21.6, -8.2, -21.41],
    "voice/2d57d81c.mp3": [-22.2, -7.6, -22.66],
    "voice/2dae2d31.mp3": [-22.2, -5.9, -22.14],
    "voice/2dd891a9.mp3": [-23, -5.8, -22.22],
    "voice/2e05d9db.mp3": [-21.2, -4.9, -21.48],
    "voice/2e1d4eb2.mp3": [-22.1, -5.1, -22.12],
    "voice/2e36992c.mp3": [-20.2, -6.7, -20.27],
    "voice/2e45212c.mp3": [-23.8, -5.2, -24.35],
    "voice/2e4e3a21.mp3": [-20.8, -5.6, -21.07],
    "voice/2e78da01.mp3": [-21.6, -7.7, -21.69],
    "voice/2e7f07c1.mp3": [-24.8, -6, -24.6],
    "voice/2e92d7ce.mp3": [-21.6, -6, -21.13],
    "voice/2ec5e30e.mp3": [-22.1, -5.8, -22.05],
    "voice/2eeb0329.mp3": [-22.8, -5, -22.75],
    "voice/2ef098a4.mp3": [-20.6, -7.7, -20.92],
    "voice/2ef78bb7.mp3": [-20.6, -5.9, -20.56],
    "voice/2f306b74.mp3": [-22.1, -8.5, -23.05],
    "voice/2f31dc80.mp3": [-21.4, -4.8, -21.34],
    "voice/2f329b4e.mp3": [-23, -5.8, -23.15],
    "voice/2f5fc831.mp3": [-19, -6.2, -20.09],
    "voice/2f8f0713.mp3": [-23, -5.9, -23.65],
    "voice/2ff79f6c.mp3": [-22.1, -6.3, -21.77],
    "voice/300a17cb.mp3": [-21, -5.1, -20.78],
    "voice/305f2ba1.mp3": [-22.6, -5.9, -22.56],
    "voice/30a799bb.mp3": [-22.6, -5.5, -22.82],
    "voice/30c43fff.mp3": [-20.4, -6.5, -20.76],
    "voice/30e2cc44.mp3": [-19.8, -5.3, -19.29],
    "voice/30ef87b4.mp3": [-21.4, -7.7, -22.01],
    "voice/3123446b.mp3": [-23.1, -5.2, -22.95],
    "voice/3126c0d3.mp3": [-22.1, -5.4, -22.2],
    "voice/3126c143.mp3": [-21.9, -5.4, -21.79],
    "voice/313c32f6.mp3": [-21.1, -5.9, -21.02],
    "voice/31450186.mp3": [-20.5, -5.7, -20.96],
    "voice/31634fc0.mp3": [-21.4, -5.3, -21.64],
    "voice/316e7ef8.mp3": [-23.2, -6.2, -22.8],
    "voice/3187120b.mp3": [-23.3, -5.7, -23.17],
    "voice/323c606a.mp3": [-22.6, -6.1, -22.22],
    "voice/32466dc8.mp3": [-21.4, -6.1, -21.02],
    "voice/32923767.mp3": [-22.8, -6.1, -22.87],
    "voice/32975be2.mp3": [-20.6, -8.7, -20.72],
    "voice/3298b0a7.mp3": [-23.1, -5.3, -23.6],
    "voice/3298f47a.mp3": [-20.9, -5.2, -20.97],
    "voice/32a40fe0.mp3": [-21.9, -5.8, -21.79],
    "voice/32bffba5.mp3": [-19.8, -5.7, -20.18],
    "voice/33120c34.mp3": [-21.4, -7, -21.59],
    "voice/33262e97.mp3": [-20.2, -5.2, -21.11],
    "voice/332b6db8.mp3": [-21.8, -5.8, -21.96],
    "voice/33360707.mp3": [-21.5, -6, -21.3],
    "voice/33738963.mp3": [-22.5, -5.4, -22.25],
    "voice/3397c025.mp3": [-21.5, -5.9, -21.96],
    "voice/33a859df.mp3": [-21.9, -4.8, -21.7],
    "voice/33a95d17.mp3": [-22.6, -5.3, -22.42],
    "voice/33b59f16.mp3": [-22.7, -5.5, -22.87],
    "voice/33e459b6.mp3": [-22.5, -5.8, -23.01],
    "voice/33f84456.mp3": [-21.2, -5, -21.28],
    "voice/340ab292.mp3": [-20.9, -5.4, -21.16],
    "voice/342deda9.mp3": [-22.8, -5.5, -22.91],
    "voice/343f9f69.mp3": [-21.7, -8.1, -21.94],
    "voice/34febd79.mp3": [-22.8, -6.4, -23.13],
    "voice/3555ea53.mp3": [-20.9, -5.3, -21.3],
    "voice/35a17840.mp3": [-23.4, -5.3, -22.82],
    "voice/35a75c85.mp3": [-21.9, -8.3, -22.24],
    "voice/35e33128.mp3": [-20, -6.7, -20.23],
    "voice/35fc60d7.mp3": [-23.3, -5.7, -23.37],
    "voice/365e8f11.mp3": [-22, -7, -21.89],
    "voice/3662144c.mp3": [-21.9, -5.7, -22.5],
    "voice/36667648.mp3": [-22.7, -5.2, -22.86],
    "voice/3672a323.mp3": [-22.4, -5.3, -22.53],
    "voice/36d0e6d2.mp3": [-24.3, -6.2, -23.97],
    "voice/36fb0400.mp3": [-21.8, -10.6, -22.99],
    "voice/370209e2.mp3": [-21.7, -6.7, -21.91],
    "voice/37035354.mp3": [-22.2, -5.6, -21.17],
    "voice/3703735e.mp3": [-20.6, -6.7, -20.91],
    "voice/371f30f0.mp3": [-22.2, -8.4, -22],
    "voice/3725ad9f.mp3": [-20.6, -5.3, -20.94],
    "voice/3728dbbe.mp3": [-21.3, -6.2, -21.42],
    "voice/375ba22b.mp3": [-22.1, -7, -22.15],
    "voice/375e2168.mp3": [-22, -6.2, -21.49],
    "voice/378f8d79.mp3": [-18.5, -6.8, -18.25],
    "voice/37a75e01.mp3": [-21.9, -6.1, -21.45],
    "voice/37c0ec79.mp3": [-23, -6.9, -23.1],
    "voice/37ca921a.mp3": [-20.8, -7.1, -21.13],
    "voice/37e0f938.mp3": [-21.8, -6.3, -22.18],
    "voice/37fccc88.mp3": [-20.4, -7.3, -20.44],
    "voice/389b65f1.mp3": [-24.4, -5.4, -23.74],
    "voice/391cc528.mp3": [-22.7, -7.8, -22.91],
    "voice/394970a9.mp3": [-21.4, -5.5, -21.77],
    "voice/39521ba8.mp3": [-22.5, -6.5, -22.52],
    "voice/3964ea51.mp3": [-22.8, -6.2, -22.92],
    "voice/39a126ee.mp3": [-23.5, -5.3, -23.69],
    "voice/39e9ee8d.mp3": [-21.8, -6, -22.53],
    "voice/39f760bf.mp3": [-21.5, -6.1, -21.44],
    "voice/3a2ec1f1.mp3": [-21.3, -6.1, -21.18],
    "voice/3a6393e1.mp3": [-20.9, -4.6, -21.46],
    "voice/3a6c8fed.mp3": [-22.4, -6, -22.66],
    "voice/3a80cedd.mp3": [-22, -6.3, -22.08],
    "voice/3a8d5d1e.mp3": [-21.7, -6, -21.67],
    "voice/3b5506cc.mp3": [-22.3, -5.4, -22.15],
    "voice/3b5e6e16.mp3": [-22.4, -6.2, -22.21],
    "voice/3b81d117.mp3": [-21.1, -6.4, -21.85],
    "voice/3ba8eabe.mp3": [-22.4, -5.2, -22.25],
    "voice/3bac68a1.mp3": [-23.5, -5.5, -23.79],
    "voice/3bf33b78.mp3": [-23, -6.8, -23.43],
    "voice/3c394682.mp3": [-21.8, -5.2, -22.18],
    "voice/3c3b8cf9.mp3": [-24, -6.1, -24.26],
    "voice/3c436546.mp3": [-22.1, -7, -21.63],
    "voice/3d0b3bbb.mp3": [-20.9, -5.1, -20.87],
    "voice/3d1f9918.mp3": [-21.4, -6.5, -22.39],
    "voice/3d5badec.mp3": [-21, -6.9, -21.07],
    "voice/3d96d773.mp3": [-21.4, -5.6, -21.37],
    "voice/3dfc5396.mp3": [-19.5, -6.5, -20.38],
    "voice/3e3d4330.mp3": [-22.1, -6.8, -21.77],
    "voice/3e46c78d.mp3": [-22.5, -5.6, -22.72],
    "voice/3e4b6d90.mp3": [-21.3, -5.8, -21.44],
    "voice/3e93aab3.mp3": [-21.3, -6.9, -21.36],
    "voice/3ec21370.mp3": [-23.5, -5.8, -23.31],
    "voice/3eef935c.mp3": [-23.8, -7, -24.13],
    "voice/3f098aa9.mp3": [-20.7, -5.9, -20.58],
    "voice/3f275322.mp3": [-22.3, -5.7, -22.3],
    "voice/3f2ad157.mp3": [-21.6, -6.7, -21.48],
    "voice/3f38500a.mp3": [-21, -7.4, -21.36],
    "voice/3f4935da.mp3": [-23.1, -5.5, -23.3],
    "voice/3f6ff2e8.mp3": [-21.9, -6.7, -21.59],
    "voice/3fe730fc.mp3": [-22.1, -6.9, -22.14],
    "voice/4016e386.mp3": [-22.8, -5.4, -22.54],
    "voice/403b4bc8.mp3": [-19.7, -7.7, -19.47],
    "voice/406476ec.mp3": [-21, -5.7, -20.63],
    "voice/40787cea.mp3": [-21.9, -5.4, -20.85],
    "voice/408cfad7.mp3": [-20.5, -5.4, -20.88],
    "voice/40c08c28.mp3": [-20.8, -5.1, -20.79],
    "voice/40f5a1d4.mp3": [-23.8, -7.3, -23.77],
    "voice/41299c18.mp3": [-22, -5.8, -22.54],
    "voice/415e3501.mp3": [-22.4, -5.7, -22.34],
    "voice/416bccef.mp3": [-20, -6.8, -20.87],
    "voice/41d6cff2.mp3": [-19.9, -6.8, -20.65],
    "voice/427552e5.mp3": [-21.7, -5.7, -21.23],
    "voice/4277dad5.mp3": [-22.9, -6.1, -24.12],
    "voice/42789eed.mp3": [-21.8, -6.5, -22.05],
    "voice/429e4eca.mp3": [-22.4, -5.6, -22.21],
    "voice/42eb35f4.mp3": [-23.4, -8, -23.81],
    "voice/431b0c11.mp3": [-22, -5.8, -21.76],
    "voice/431c0e1b.mp3": [-24.3, -6, -24.04],
    "voice/43597052.mp3": [-21.5, -4.9, -21.48],
    "voice/43799431.mp3": [-21.8, -5.3, -21.96],
    "voice/439fab22.mp3": [-22.1, -4.9, -20.58],
    "voice/43ac4d03.mp3": [-20.8, -5.4, -20.73],
    "voice/43af2eac.mp3": [-21.7, -5.3, -21.75],
    "voice/43be510d.mp3": [-22.1, -6.6, -22.19],
    "voice/43c27cd7.mp3": [-21.1, -4.7, -21.67],
    "voice/43f08563.mp3": [-23.1, -5.7, -22.24],
    "voice/4404a6b8.mp3": [-24, -6.6, -25.84],
    "voice/440e1c0a.mp3": [-22.6, -5.3, -23.35],
    "voice/4439d1a1.mp3": [-24.1, -7.5, -23.95],
    "voice/44c52672.mp3": [-22.3, -5.7, -23.24],
    "voice/450c1b24.mp3": [-22.7, -5.5, -22.61],
    "voice/4514182a.mp3": [-21.7, -6.7, -21.75],
    "voice/458bf851.mp3": [-21.7, -5.7, -21.93],
    "voice/45a52eec.mp3": [-21, -6.5, -21.07],
    "voice/45c0030c.mp3": [-21.7, -5.3, -21.36],
    "voice/45c13a9f.mp3": [-22.9, -7.2, -22.66],
    "voice/4629722e.mp3": [-21.3, -5.9, -20.77],
    "voice/463249f9.mp3": [-21.2, -5.6, -21.44],
    "voice/46618295.mp3": [-21.4, -5.2, -21.94],
    "voice/4682d9cb.mp3": [-22.7, -6.1, -22.67],
    "voice/46beadbc.mp3": [-22.6, -6, -23.17],
    "voice/46d4868c.mp3": [-21.7, -7, -21.42],
    "voice/46ea7a80.mp3": [-23.5, -5.2, -23.01],
    "voice/47313f70.mp3": [-22.2, -5.4, -21.14],
    "voice/4748ccd2.mp3": [-22.4, -5.6, -22.49],
    "voice/4752c980.mp3": [-22.9, -5.7, -22.92],
    "voice/478e9ad9.mp3": [-21.8, -5.9, -21.34],
    "voice/47c39ceb.mp3": [-21.9, -5.2, -22.09],
    "voice/47ed4e08.mp3": [-20.8, -5.1, -20.93],
    "voice/48143c8a.mp3": [-23.6, -6, -23.53],
    "voice/481fad65.mp3": [-22.1, -5.6, -22.29],
    "voice/4830dcbb.mp3": [-20.3, -6.7, -20.71],
    "voice/484a7892.mp3": [-21, -4.9, -21.42],
    "voice/4861b267.mp3": [-24.1, -5.6, -24.08],
    "voice/48835371.mp3": [-22.3, -6.7, -22.07],
    "voice/48a1f42f.mp3": [-22.2, -5.1, -22.06],
    "voice/49241fdd.mp3": [-22.9, -5.3, -23.52],
    "voice/49531bf0.mp3": [-20.2, -5.9, -20.68],
    "voice/495dcd53.mp3": [-20.8, -5.5, -21.2],
    "voice/49948bf9.mp3": [-24.5, -6.2, -24.6],
    "voice/49dbf12e.mp3": [-21.7, -7.5, -21.53],
    "voice/49f03deb.mp3": [-21.7, -5.6, -22.16],
    "voice/4a11fb98.mp3": [-20.5, -6.2, -21.12],
    "voice/4a3ac852.mp3": [-20.6, -6.4, -20.64],
    "voice/4a50025a.mp3": [-23.2, -5.8, -23.02],
    "voice/4a699c8f.mp3": [-22.3, -5.4, -22.39],
    "voice/4a9f74c0.mp3": [-22.8, -5.7, -22.32],
    "voice/4b626f25.mp3": [-23.2, -5.8, -23.27],
    "voice/4bd283b1.mp3": [-20.7, -6, -20.24],
    "voice/4bd42841.mp3": [-22.9, -5.1, -22.55],
    "voice/4bff63f7.mp3": [-22.5, -5.3, -22.33],
    "voice/4c10a648.mp3": [-21.6, -5.6, -21.83],
    "voice/4c72c11c.mp3": [-21.9, -6.2, -20.97],
    "voice/4c8d2d39.mp3": [-23.3, -6.1, -23.34],
    "voice/4cd43154.mp3": [-21.6, -6.6, -22.04],
    "voice/4cf774e3.mp3": [-22, -7.8, -21.4],
    "voice/4d24c894.mp3": [-19.8, -7.9, -19.97],
    "voice/4d5710c8.mp3": [-21.7, -6.4, -21.46],
    "voice/4d67101b.mp3": [-23.5, -5.8, -23.89],
    "voice/4d7e600b.mp3": [-23.4, -5.5, -23.32],
    "voice/4d823fd5.mp3": [-21.7, -5.6, -21.69],
    "voice/4d982732.mp3": [-22.2, -5.7, -22.31],
    "voice/4d9c7bbd.mp3": [-22.6, -5.3, -23.06],
    "voice/4db7e631.mp3": [-23.6, -7.5, -23.31],
    "voice/4de85194.mp3": [-22.1, -5.5, -22.27],
    "voice/4e012b2d.mp3": [-19.7, -5.9, -19.95],
    "voice/4e0b75f2.mp3": [-22.4, -6.6, -22.23],
    "voice/4e1e1c7e.mp3": [-22, -5.9, -21.39],
    "voice/4e491a92.mp3": [-22.6, -5.1, -22.84],
    "voice/4e57c789.mp3": [-22.3, -7.7, -23.3],
    "voice/4e5b4352.mp3": [-24.5, -6.2, -24.72],
    "voice/4e701da2.mp3": [-21.3, -6.4, -21.44],
    "voice/4e8d863b.mp3": [-21.1, -5.8, -22.17],
    "voice/4f01af86.mp3": [-22.7, -8, -22.81],
    "voice/4f78fd3a.mp3": [-21.4, -6.4, -20.98],
    "voice/4f97368a.mp3": [-21.2, -5.3, -21.07],
    "voice/4faf2c4d.mp3": [-21.3, -7.1, -21.13],
    "voice/50290e76.mp3": [-21.5, -6.5, -22.03],
    "voice/504c3909.mp3": [-20.6, -5.8, -21.31],
    "voice/507fd96b.mp3": [-21.1, -6.1, -21.29],
    "voice/50b8ab68.mp3": [-21.1, -6.8, -20.96],
    "voice/50bec8ee.mp3": [-20.3, -6.2, -19.53],
    "voice/50f21f81.mp3": [-20.7, -5.3, -21.67],
    "voice/50f2b660.mp3": [-22, -5.7, -21.75],
    "voice/510115e3.mp3": [-21.3, -6.4, -21.22],
    "voice/51439e7d.mp3": [-20, -5.9, -19.8],
    "voice/51a17730.mp3": [-21.6, -5.3, -21.9],
    "voice/51b82890.mp3": [-21.9, -5.8, -21.99],
    "voice/51d14da5.mp3": [-24.7, -6.5, -25.43],
    "voice/51fbac7b.mp3": [-22, -6.5, -22.43],
    "voice/52ac9534.mp3": [-22.4, -5.3, -22.04],
    "voice/52deac2e.mp3": [-21.9, -4.8, -21.78],
    "voice/535b759e.mp3": [-24, -5.7, -24.02],
    "voice/537b26e3.mp3": [-21.6, -5.7, -22.19],
    "voice/53a28ed8.mp3": [-21.8, -6.1, -21.1],
    "voice/53f3945d.mp3": [-22.8, -5.1, -22.77],
    "voice/53f51df5.mp3": [-20.4, -5.4, -20.44],
    "voice/53fcba1f.mp3": [-21.9, -5.8, -22.41],
    "voice/54141150.mp3": [-22.7, -5.6, -22.63],
    "voice/541a2d4b.mp3": [-22.4, -7.5, -22.94],
    "voice/543e758a.mp3": [-22.7, -5.9, -23.26],
    "voice/544bf656.mp3": [-22, -7.7, -21.95],
    "voice/545e8fec.mp3": [-22.7, -5.7, -22.75],
    "voice/5472310c.mp3": [-22, -5.4, -21.41],
    "voice/54e039b0.mp3": [-22.1, -5.6, -21.81],
    "voice/550b6600.mp3": [-21.3, -5.6, -21.04],
    "voice/55247069.mp3": [-23.3, -5.9, -23.53],
    "voice/55308d5d.mp3": [-21.7, -6.2, -21.73],
    "voice/5549058c.mp3": [-22.6, -5.2, -22.09],
    "voice/554917d4.mp3": [-21.4, -6.4, -21.37],
    "voice/556ec225.mp3": [-21.6, -5.2, -21.91],
    "voice/55756273.mp3": [-21, -5.7, -21.34],
    "voice/557bc1ea.mp3": [-20.9, -6.1, -20.38],
    "voice/557d9bfa.mp3": [-21.5, -5.2, -21.21],
    "voice/55940c4a.mp3": [-19.6, -7.3, -19.78],
    "voice/5599ad09.mp3": [-23.9, -5.9, -22.95],
    "voice/55a20338.mp3": [-22, -7.7, -21.81],
    "voice/55ca459a.mp3": [-21.3, -4.9, -20.97],
    "voice/55d4e8fd.mp3": [-23.3, -5.8, -22.75],
    "voice/55da8f1f.mp3": [-24.2, -6.9, -23.59],
    "voice/5605850c.mp3": [-22.4, -8.2, -22.55],
    "voice/56dd608c.mp3": [-21.8, -6.4, -21.2],
    "voice/56e095f9.mp3": [-21, -6.9, -21.62],
    "voice/56fe9803.mp3": [-21.9, -7.4, -22.25],
    "voice/57199a81.mp3": [-20.5, -5.7, -20.94],
    "voice/5768ed7f.mp3": [-21.9, -5.4, -22.46],
    "voice/5783929b.mp3": [-23.2, -5.2, -22.92],
    "voice/57879079.mp3": [-20.6, -6.5, -20.84],
    "voice/57938662.mp3": [-21.7, -6.9, -21.51],
    "voice/57c62018.mp3": [-21.2, -5.5, -21.09],
    "voice/58179f31.mp3": [-22.7, -5.6, -22.27],
    "voice/582b4cf9.mp3": [-20.4, -7.3, -20.72],
    "voice/58566605.mp3": [-20.4, -6, -21.22],
    "voice/5893efef.mp3": [-23.3, -6.3, -24.02],
    "voice/58a24010.mp3": [-22.7, -5.2, -22.6],
    "voice/5989c083.mp3": [-22.3, -5.5, -22.08],
    "voice/59b06d39.mp3": [-23.3, -5.8, -23.65],
    "voice/5a36de41.mp3": [-22.6, -5.8, -22.79],
    "voice/5a734e00.mp3": [-24.1, -7.2, -23.63],
    "voice/5a779d36.mp3": [-23, -5.9, -23.34],
    "voice/5a7f68f6.mp3": [-23.5, -6.2, -22.65],
    "voice/5a829b2b.mp3": [-21.1, -5.4, -21.5],
    "voice/5a964fad.mp3": [-20.3, -7, -20.55],
    "voice/5aa8a0f0.mp3": [-21.8, -7.5, -21.66],
    "voice/5acb45bb.mp3": [-22.7, -5.9, -23.03],
    "voice/5aeeb1bd.mp3": [-22, -5.6, -22.31],
    "voice/5b3cc24c.mp3": [-22.2, -8.3, -22.25],
    "voice/5b640377.mp3": [-22.7, -5.1, -22.68],
    "voice/5bc058fd.mp3": [-20.5, -6.9, -20.12],
    "voice/5bd87ead.mp3": [-22.7, -5.8, -23.08],
    "voice/5c17e33f.mp3": [-23, -5.3, -23.24],
    "voice/5c21f1e4.mp3": [-21.6, -5.2, -21.5],
    "voice/5c31c9a2.mp3": [-21.5, -6.6, -22.23],
    "voice/5c4fa914.mp3": [-22.6, -6.2, -22.88],
    "voice/5c7511ba.mp3": [-22.5, -6.2, -22.8],
    "voice/5c848e40.mp3": [-21.5, -6.8, -21.94],
    "voice/5ca0360f.mp3": [-21.7, -5.3, -21.42],
    "voice/5cb00970.mp3": [-20.8, -5.9, -21.03],
    "voice/5ccfd850.mp3": [-23.1, -5.5, -22.26],
    "voice/5cee7a4e.mp3": [-22.6, -5.6, -23.03],
    "voice/5d0be219.mp3": [-21.5, -4.8, -21.63],
    "voice/5d26d3b7.mp3": [-21.3, -5.3, -21.66],
    "voice/5d40ca00.mp3": [-21.1, -5.7, -21.74],
    "voice/5d44bade.mp3": [-21.5, -5.3, -21.44],
    "voice/5d4e605c.mp3": [-22.9, -6.8, -23.06],
    "voice/5d726786.mp3": [-22, -5.3, -22.34],
    "voice/5d76f993.mp3": [-22, -6, -22.12],
    "voice/5dc3e08a.mp3": [-22.9, -6.1, -23.38],
    "voice/5dcb523b.mp3": [-22, -5.8, -22.37],
    "voice/5deebfab.mp3": [-21.6, -5.6, -21.62],
    "voice/5e3dfa63.mp3": [-21.9, -6.3, -22.26],
    "voice/5e4ef3ae.mp3": [-22.9, -5.5, -23.28],
    "voice/5e5db805.mp3": [-18.9, -7.8, -18.95],
    "voice/5e8a491d.mp3": [-20.7, -5.5, -20.37],
    "voice/5e92ef23.mp3": [-21.6, -5.8, -21.06],
    "voice/5ebcc8b6.mp3": [-21.9, -7.8, -22.03],
    "voice/5ee13f6f.mp3": [-22.9, -5.7, -22.9],
    "voice/5f27d7d9.mp3": [-22.5, -5.7, -22.36],
    "voice/5f4f979a.mp3": [-22.3, -7.5, -22.7],
    "voice/5f545088.mp3": [-21.6, -5.4, -22.03],
    "voice/5f68db41.mp3": [-23.1, -6.2, -22.95],
    "voice/5fa24415.mp3": [-21.2, -5.4, -21.36],
    "voice/5fefdf5e.mp3": [-22.2, -5.7, -22.27],
    "voice/5ff9ac7b.mp3": [-22.3, -7.7, -21.31],
    "voice/5ffc1935.mp3": [-22.5, -5.2, -22.44],
    "voice/601ac69f.mp3": [-20.9, -4.9, -22.22],
    "voice/602a5d31.mp3": [-22.3, -5.2, -22.37],
    "voice/60360415.mp3": [-21.9, -6.2, -21.83],
    "voice/604b608e.mp3": [-21.7, -5.9, -21.73],
    "voice/6071d865.mp3": [-23.1, -5.9, -24.65],
    "voice/608bdd3c.mp3": [-22.5, -6.1, -22.74],
    "voice/609fba86.mp3": [-23.6, -5.6, -23.44],
    "voice/60a9601b.mp3": [-20.1, -6.6, -20.55],
    "voice/60cddac2.mp3": [-22, -5.4, -22.09],
    "voice/610d3e48.mp3": [-21.7, -5, -21.38],
    "voice/61180391.mp3": [-22.1, -5.9, -22.47],
    "voice/6175576d.mp3": [-20.8, -7.1, -21.02],
    "voice/61d06c8b.mp3": [-21.8, -6.2, -21.53],
    "voice/62154e5e.mp3": [-21.6, -7.8, -21.54],
    "voice/62284e03.mp3": [-21, -7.1, -21.21],
    "voice/62452b8a.mp3": [-19.1, -8.2, -19.44],
    "voice/627bcf35.mp3": [-22.9, -5.6, -22.47],
    "voice/629d994d.mp3": [-21.6, -5.3, -21.83],
    "voice/62adda18.mp3": [-20.9, -8, -21.8],
    "voice/62b65610.mp3": [-21.7, -7.9, -21.91],
    "voice/62d8058a.mp3": [-22.9, -5.8, -23.01],
    "voice/62e84900.mp3": [-21.6, -8.5, -21.76],
    "voice/62ea6614.mp3": [-20.3, -7.2, -20.81],
    "voice/62f04243.mp3": [-20.3, -5.3, -20.66],
    "voice/637774cb.mp3": [-21.7, -5.5, -22.03],
    "voice/637ec9a8.mp3": [-22.9, -6.1, -22.71],
    "voice/63a40b38.mp3": [-22.2, -6.1, -22.09],
    "voice/63c0e647.mp3": [-21.4, -6.7, -21.28],
    "voice/63ea5c9b.mp3": [-21.5, -5.3, -21.91],
    "voice/63fb01d5.mp3": [-23.3, -5.9, -22.72],
    "voice/641616b1.mp3": [-22.1, -5.5, -22.68],
    "voice/6419f7f3.mp3": [-22.8, -6.6, -22.48],
    "voice/6424ae89.mp3": [-20.4, -6.5, -20.14],
    "voice/64253db5.mp3": [-22.6, -6.4, -22.54],
    "voice/646a4148.mp3": [-21.5, -6, -21.85],
    "voice/646b143a.mp3": [-21.8, -5.4, -21.57],
    "voice/64979568.mp3": [-23.3, -7.3, -23.66],
    "voice/64a6208a.mp3": [-22.7, -7.3, -23.33],
    "voice/64abbe43.mp3": [-21.3, -6.2, -21.42],
    "voice/64b73cf2.mp3": [-19.2, -5.3, -19],
    "voice/652df2ca.mp3": [-18.7, -4.8, -18.02],
    "voice/65706709.mp3": [-24.1, -7.4, -24.57],
    "voice/658c3e58.mp3": [-23.7, -5.7, -23.51],
    "voice/65d131be.mp3": [-21.3, -5.3, -21.56],
    "voice/65fed964.mp3": [-23.8, -5.7, -24.32],
    "voice/66702fed.mp3": [-23.4, -6.4, -23.63],
    "voice/66845e03.mp3": [-19.7, -5.6, -20.16],
    "voice/66cfc855.mp3": [-21.6, -5.4, -21.71],
    "voice/66f651a2.mp3": [-22.3, -5.8, -22.47],
    "voice/67040afd.mp3": [-21.7, -4.9, -21.04],
    "voice/67231edf.mp3": [-19.9, -5.8, -19.9],
    "voice/6731de76.mp3": [-21.7, -5.5, -21.39],
    "voice/67804b19.mp3": [-21.6, -7.6, -21.64],
    "voice/67972f8b.mp3": [-20.8, -5.2, -21.31],
    "voice/67c045fa.mp3": [-22.8, -6, -22.66],
    "voice/67d60cf9.mp3": [-22.9, -6.8, -22.98],
    "voice/680aaa29.mp3": [-22.4, -6.6, -22.86],
    "voice/684e6063.mp3": [-21.6, -5.4, -21.33],
    "voice/6870e3f2.mp3": [-20.8, -5.2, -21.25],
    "voice/68ae514f.mp3": [-23.5, -7.9, -24.31],
    "voice/68c922b1.mp3": [-22.1, -5.2, -21.99],
    "voice/68eee983.mp3": [-22.7, -7.7, -22.67],
    "voice/68f4d954.mp3": [-21.9, -6, -23.04],
    "voice/690258d0.mp3": [-21.4, -6.5, -21.69],
    "voice/695d2953.mp3": [-23.1, -6.6, -22.59],
    "voice/695f5a1c.mp3": [-21.9, -6.6, -22.35],
    "voice/69ac13f8.mp3": [-22.1, -6.5, -22.1],
    "voice/69ea4d8b.mp3": [-22.3, -5.4, -23.44],
    "voice/69ec0689.mp3": [-21.8, -5, -21.87],
    "voice/69fbf058.mp3": [-25.4, -6.1, -25.64],
    "voice/6a30c425.mp3": [-21, -6.8, -21.31],
    "voice/6a328dd5.mp3": [-22.2, -5.8, -22.19],
    "voice/6a730ce0.mp3": [-21.8, -5.7, -21.89],
    "voice/6a761aa0.mp3": [-22.8, -5.4, -21.98],
    "voice/6a9f57bf.mp3": [-22.5, -5.4, -22.89],
    "voice/6acb2782.mp3": [-21.1, -5.3, -21.29],
    "voice/6ae2f5be.mp3": [-23.7, -6.3, -23.92],
    "voice/6af314db.mp3": [-21.5, -5.4, -21.3],
    "voice/6af31b10.mp3": [-21.3, -4.9, -21.55],
    "voice/6b082588.mp3": [-22.5, -5.5, -22.85],
    "voice/6b107e5d.mp3": [-23.4, -5.7, -23.08],
    "voice/6b1a8611.mp3": [-21.8, -6.5, -21.96],
    "voice/6b28559d.mp3": [-22.5, -5.9, -22.76],
    "voice/6b341982.mp3": [-23.8, -6.6, -24.52],
    "voice/6b4b134b.mp3": [-22.3, -8.6, -22.27],
    "voice/6b51e514.mp3": [-21.7, -5.3, -22.54],
    "voice/6b657d43.mp3": [-21.8, -6.5, -22.28],
    "voice/6ba636d4.mp3": [-19.9, -6, -19.94],
    "voice/6bb35c85.mp3": [-22.2, -5.7, -21.93],
    "voice/6bb7ec4a.mp3": [-22.7, -5.8, -22.8],
    "voice/6bece3cd.mp3": [-23.6, -6.5, -23.85],
    "voice/6c2a1b9c.mp3": [-20.4, -7.3, -21.43],
    "voice/6c346a07.mp3": [-22.9, -5.6, -23.09],
    "voice/6c3bdb9e.mp3": [-21.8, -4.9, -21.71],
    "voice/6cb0852f.mp3": [-23.3, -4.9, -23.21],
    "voice/6cd3b61d.mp3": [-21.6, -5.8, -21.73],
    "voice/6ce1ca07.mp3": [-23.2, -5.9, -23.33],
    "voice/6ce8b29f.mp3": [-21.8, -5.4, -22.15],
    "voice/6d5896ce.mp3": [-23.8, -6, -24.45],
    "voice/6db6f92a.mp3": [-20.6, -5.9, -20.85],
    "voice/6db99524.mp3": [-23.5, -7.1, -24.04],
    "voice/6deb0baf.mp3": [-21.9, -5.5, -22.1],
    "voice/6e04ee5e.mp3": [-21.7, -5.9, -21.88],
    "voice/6e0c4862.mp3": [-21.5, -5.9, -21.61],
    "voice/6e251429.mp3": [-21.7, -5.9, -22.04],
    "voice/6e3da63d.mp3": [-20.8, -5.6, -20.75],
    "voice/6e598c0c.mp3": [-22.2, -6.1, -22.23],
    "voice/6e6dcebf.mp3": [-22.6, -5.1, -23.25],
    "voice/6eab405b.mp3": [-20.6, -5.2, -20.43],
    "voice/6ee333a3.mp3": [-23, -5.5, -23.18],
    "voice/6ef0a129.mp3": [-23, -5.7, -23.38],
    "voice/6f002a88.mp3": [-20.4, -5.9, -20.01],
    "voice/6f099676.mp3": [-22.3, -6, -22.19],
    "voice/6f1a4405.mp3": [-23.8, -5.5, -23.83],
    "voice/6f40d7cb.mp3": [-23.2, -5.5, -23.24],
    "voice/7014b1be.mp3": [-23.1, -5.5, -23.01],
    "voice/702823fb.mp3": [-23.1, -5.9, -23.11],
    "voice/70767cbe.mp3": [-21.1, -7.9, -21.29],
    "voice/70d421b2.mp3": [-21.4, -5.3, -21.79],
    "voice/70d5145d.mp3": [-21.8, -6, -22.21],
    "voice/711e9276.mp3": [-21.1, -8.3, -20.91],
    "voice/71203f9b.mp3": [-24.5, -5.9, -24.69],
    "voice/715bf96f.mp3": [-19.4, -5.1, -19.27],
    "voice/716996a1.mp3": [-22.9, -5.8, -22.73],
    "voice/71dbe665.mp3": [-20.9, -5.1, -20.89],
    "voice/725dcf33.mp3": [-22.9, -6, -24.48],
    "voice/725e8b82.mp3": [-20.6, -5.5, -21.25],
    "voice/727c1253.mp3": [-22.6, -7.2, -23.23],
    "voice/728019ad.mp3": [-21.3, -5.3, -21.62],
    "voice/72bfb674.mp3": [-21.3, -6.3, -21.12],
    "voice/72f8c26e.mp3": [-21.1, -5.5, -21.27],
    "voice/73267bef.mp3": [-22.2, -6.2, -22.7],
    "voice/734845c8.mp3": [-21.3, -5.4, -21.19],
    "voice/73bd7cde.mp3": [-23.1, -5.7, -23.04],
    "voice/73d4d1e7.mp3": [-21.8, -5.4, -22.01],
    "voice/73d756ce.mp3": [-22.2, -5.7, -21.82],
    "voice/73ff515c.mp3": [-23.7, -6.7, -23.3],
    "voice/74267181.mp3": [-21.5, -5.3, -21.56],
    "voice/7447bacf.mp3": [-21.8, -7, -22.25],
    "voice/7476594c.mp3": [-18.3, -7.1, -18.36],
    "voice/7481bf60.mp3": [-21.7, -4.9, -21.51],
    "voice/749d163a.mp3": [-22.8, -5.5, -23.5],
    "voice/74e77504.mp3": [-19.5, -6.9, -19.45],
    "voice/750c56ca.mp3": [-24.1, -5.8, -23.53],
    "voice/7533d2a1.mp3": [-21.5, -5.9, -21.46],
    "voice/754bbaf0.mp3": [-22.1, -6.4, -22.93],
    "voice/7552de95.mp3": [-20, -6.3, -19.69],
    "voice/75bb88e0.mp3": [-22.3, -5.5, -22.29],
    "voice/760bdaaf.mp3": [-19.5, -5.3, -19.06],
    "voice/76142fcf.mp3": [-22.6, -6.3, -22.84],
    "voice/76236f13.mp3": [-21.2, -6, -21.34],
    "voice/7628612d.mp3": [-22.7, -6, -23.41],
    "voice/76835c07.mp3": [-22, -7.3, -22.34],
    "voice/76a918af.mp3": [-23.3, -7.2, -22.99],
    "voice/76e7c581.mp3": [-21.8, -6.4, -21.65],
    "voice/76fc91e6.mp3": [-23.5, -6.1, -23.77],
    "voice/77a17b84.mp3": [-23.3, -5.7, -23.19],
    "voice/77b1ffbb.mp3": [-22.7, -5.4, -23.59],
    "voice/77b8bd68.mp3": [-21.2, -6, -21.95],
    "voice/77f256b1.mp3": [-22.8, -5.2, -22.81],
    "voice/78364747.mp3": [-23.2, -5.5, -23.04],
    "voice/7895a10e.mp3": [-22.6, -6.2, -22.25],
    "voice/789fcb9a.mp3": [-21.5, -5.4, -21.79],
    "voice/78aa7117.mp3": [-20.6, -6.6, -21.06],
    "voice/7910e71c.mp3": [-21.6, -8.4, -21.94],
    "voice/7930feec.mp3": [-20.4, -5.7, -20.55],
    "voice/7937c4f6.mp3": [-22.3, -6, -22.33],
    "voice/7973cbf9.mp3": [-22.5, -6.3, -22.68],
    "voice/7973ef46.mp3": [-21.8, -5.8, -21.67],
    "voice/79754c2b.mp3": [-21.9, -5.9, -22.1],
    "voice/797bf178.mp3": [-20.8, -5.6, -21.22],
    "voice/797ce356.mp3": [-23.3, -6.1, -23.83],
    "voice/79cd4766.mp3": [-20.9, -4.9, -21.31],
    "voice/79dc5e30.mp3": [-22.1, -5.5, -21.98],
    "voice/79fea788.mp3": [-23.3, -5.9, -23.89],
    "voice/7a071add.mp3": [-22.9, -7.6, -22.8],
    "voice/7a0efd31.mp3": [-22.3, -6, -22.23],
    "voice/7a1ccd38.mp3": [-23, -5.5, -23.24],
    "voice/7af08235.mp3": [-23.2, -5.9, -22.46],
    "voice/7af46bb7.mp3": [-22.3, -5.6, -22.16],
    "voice/7b56a879.mp3": [-22.2, -5.7, -22.51],
    "voice/7b7b1872.mp3": [-21.3, -6.2, -21.73],
    "voice/7b878adb.mp3": [-24.4, -7.9, -24.31],
    "voice/7baef364.mp3": [-22.5, -6, -22.07],
    "voice/7c46d804.mp3": [-23.2, -5.6, -22.8],
    "voice/7c508735.mp3": [-21.9, -5.5, -21.97],
    "voice/7c721324.mp3": [-21.1, -5, -21.28],
    "voice/7c7ad121.mp3": [-21.4, -5, -21.69],
    "voice/7ca13223.mp3": [-22.4, -5.7, -22.24],
    "voice/7caf5ff4.mp3": [-23.8, -4.9, -23.13],
    "voice/7cec0f2a.mp3": [-21.9, -6.2, -22.6],
    "voice/7cf30b0f.mp3": [-22.5, -5.6, -22.48],
    "voice/7d2a4733.mp3": [-23, -5.3, -23.02],
    "voice/7d81bbca.mp3": [-19.5, -5.9, -19.38],
    "voice/7e0d9798.mp3": [-22.2, -6.2, -22.03],
    "voice/7e1806e4.mp3": [-21.9, -6.1, -22.14],
    "voice/7e613e03.mp3": [-19.5, -7.3, -19.47],
    "voice/7e63aed2.mp3": [-22.3, -6, -23.12],
    "voice/7e78131a.mp3": [-22.1, -5.1, -21.88],
    "voice/7eab06ea.mp3": [-22.2, -5.2, -22.02],
    "voice/7ec2313e.mp3": [-20.9, -6.1, -21.25],
    "voice/7f154f34.mp3": [-19.3, -6, -18.95],
    "voice/7f291ff1.mp3": [-22, -6, -22.59],
    "voice/7f5034b1.mp3": [-20.3, -5.9, -21.22],
    "voice/7f640437.mp3": [-22.2, -7, -22.7],
    "voice/7f8f501c.mp3": [-23.3, -7.3, -23.33],
    "voice/7fcbce19.mp3": [-23.2, -5.7, -23.15],
    "voice/7fe9339c.mp3": [-25.6, -5.5, -24.9],
    "voice/7ffca770.mp3": [-22.4, -6.3, -23.01],
    "voice/8007321f.mp3": [-22.4, -5.5, -22.16],
    "voice/800a734e.mp3": [-23.3, -6.3, -23.9],
    "voice/801af9ec.mp3": [-22.1, -5.5, -21.99],
    "voice/80577f18.mp3": [-22.2, -6.3, -22.53],
    "voice/807938ec.mp3": [-22.1, -5.9, -21.28],
    "voice/807ad760.mp3": [-21.9, -6.5, -21.17],
    "voice/80cb1501.mp3": [-22.2, -7.9, -22.11],
    "voice/80e25ef2.mp3": [-21.5, -4.5, -21.68],
    "voice/80ee58bc.mp3": [-21.7, -6.4, -22],
    "voice/818894d6.mp3": [-22.5, -5.4, -22.24],
    "voice/82696138.mp3": [-22.1, -6.1, -21.94],
    "voice/827ac5ae.mp3": [-21.1, -5.7, -20.26],
    "voice/829083ac.mp3": [-22.3, -6.5, -23.36],
    "voice/82c19430.mp3": [-21.6, -6.4, -22.12],
    "voice/82c1e677.mp3": [-20.6, -6.3, -20.99],
    "voice/82d7908b.mp3": [-22.2, -5.9, -22.48],
    "voice/82f82c8a.mp3": [-22, -6.1, -21.84],
    "voice/83123899.mp3": [-21.3, -5.6, -21.67],
    "voice/8355b543.mp3": [-23.2, -5.8, -23.42],
    "voice/839c056a.mp3": [-22.2, -5.3, -22.45],
    "voice/83cdf149.mp3": [-21.6, -6.1, -21.62],
    "voice/83fb0f01.mp3": [-25, -5.9, -24.12],
    "voice/8407205f.mp3": [-21.6, -5.6, -21.31],
    "voice/8431e837.mp3": [-21.2, -5.7, -21.49],
    "voice/843cdd07.mp3": [-22.6, -5, -22.45],
    "voice/844e3e06.mp3": [-21.2, -6.4, -20.76],
    "voice/84564643.mp3": [-22.3, -5.3, -22.43],
    "voice/848ae65e.mp3": [-22.1, -6, -22.06],
    "voice/849fd263.mp3": [-22.8, -6.2, -22.55],
    "voice/84aba509.mp3": [-22.3, -6.2, -22.37],
    "voice/84ad939c.mp3": [-22, -5.4, -22.27],
    "voice/84b4e16a.mp3": [-23.1, -5.8, -22.9],
    "voice/84ce9b67.mp3": [-22.8, -6.8, -22.31],
    "voice/84d53cf5.mp3": [-22.1, -6.4, -20.73],
    "voice/851e1f51.mp3": [-22, -5.8, -22.11],
    "voice/85529a18.mp3": [-22.5, -5.3, -22.4],
    "voice/85564445.mp3": [-21.9, -6.1, -21.8],
    "voice/8560ef63.mp3": [-22, -4.9, -22.12],
    "voice/858236a9.mp3": [-22.3, -5, -22.82],
    "voice/85872ec6.mp3": [-22, -5.8, -22.13],
    "voice/85954941.mp3": [-21.8, -5.9, -21.78],
    "voice/8596c4e7.mp3": [-22.4, -6.1, -22.55],
    "voice/85a57dd1.mp3": [-21.1, -6.4, -21.66],
    "voice/86427f00.mp3": [-21.5, -7, -21.85],
    "voice/864792ff.mp3": [-21.7, -5, -21.74],
    "voice/86593669.mp3": [-21.7, -5.7, -22.97],
    "voice/8678a1ae.mp3": [-20.3, -8, -20.18],
    "voice/86fd5dc1.mp3": [-23.1, -6.1, -23.54],
    "voice/870cd20b.mp3": [-20.2, -6.5, -19.89],
    "voice/873e9326.mp3": [-21.5, -6.4, -21.87],
    "voice/87777a96.mp3": [-23.1, -6.2, -23.35],
    "voice/87a0c255.mp3": [-22.2, -5.1, -22.04],
    "voice/87ff0673.mp3": [-22.1, -5.6, -21.56],
    "voice/881351bb.mp3": [-21.6, -7.2, -21.83],
    "voice/883581b8.mp3": [-22.3, -5.9, -22.15],
    "voice/88477ded.mp3": [-22.4, -5.6, -22.24],
    "voice/884d5ad5.mp3": [-21.2, -6.1, -21.2],
    "voice/8867a554.mp3": [-23.2, -5.5, -23.24],
    "voice/886d812c.mp3": [-24.4, -6, -24.85],
    "voice/886e836d.mp3": [-21.4, -5.8, -21.75],
    "voice/8870b28e.mp3": [-23.9, -5.8, -22.18],
    "voice/888540a8.mp3": [-22.3, -5.8, -22.45],
    "voice/88cbfb3b.mp3": [-22.1, -6, -21.9],
    "voice/88f23d60.mp3": [-21.5, -5.5, -21.2],
    "voice/893a23bc.mp3": [-21.1, -5.9, -21.28],
    "voice/8956e4de.mp3": [-21.9, -6.9, -22.05],
    "voice/8971d9ff.mp3": [-24.3, -7.7, -25.47],
    "voice/899ea08a.mp3": [-21.7, -6, -22.04],
    "voice/89ae040d.mp3": [-21.7, -5.2, -22.02],
    "voice/89c037b0.mp3": [-20.4, -6.9, -20.74],
    "voice/8a05bd4b.mp3": [-19, -5.5, -19.52],
    "voice/8a11aa3a.mp3": [-22.5, -6, -22.76],
    "voice/8a2bd595.mp3": [-20.4, -6, -20.01],
    "voice/8a4f8196.mp3": [-22.1, -7.3, -22.25],
    "voice/8a6f98fc.mp3": [-21.9, -5.7, -22.1],
    "voice/8a7439ca.mp3": [-21, -5.7, -20.93],
    "voice/8b24dd77.mp3": [-22.2, -5.6, -21.94],
    "voice/8b524ad3.mp3": [-21.7, -6, -20.94],
    "voice/8b564ccd.mp3": [-23.3, -5.5, -22.77],
    "voice/8b6b5a3a.mp3": [-19.9, -5.1, -19.74],
    "voice/8b80e8a9.mp3": [-21.4, -5.8, -21.56],
    "voice/8bb819c1.mp3": [-20.8, -5.5, -20.67],
    "voice/8bfaa5f9.mp3": [-22.7, -10, -22.58],
    "voice/8c20cbaa.mp3": [-22.5, -5.5, -22.64],
    "voice/8c522b75.mp3": [-21.8, -5.8, -21.95],
    "voice/8c6236f6.mp3": [-23.2, -5.4, -23.01],
    "voice/8c8779d3.mp3": [-21.4, -8.9, -21.86],
    "voice/8c96fbb3.mp3": [-20.4, -5.4, -20.62],
    "voice/8cbe2f8b.mp3": [-22.2, -4.7, -22.33],
    "voice/8cc7cd7d.mp3": [-23.4, -6, -23.71],
    "voice/8cf20846.mp3": [-21.8, -5.8, -22.2],
    "voice/8d19dbfc.mp3": [-23.1, -6, -22.85],
    "voice/8d4b83f9.mp3": [-20.8, -7.9, -21.27],
    "voice/8de14ce0.mp3": [-21.2, -4.7, -21.2],
    "voice/8de81db7.mp3": [-19.5, -5.4, -18.84],
    "voice/8e181ee2.mp3": [-21.5, -5.9, -22.03],
    "voice/8e297f8a.mp3": [-24.1, -4.8, -23.74],
    "voice/8e3d5b79.mp3": [-22.5, -6.5, -22.59],
    "voice/8e6c41c8.mp3": [-23.9, -5.9, -23.28],
    "voice/8eb6560a.mp3": [-21.2, -6.2, -21.38],
    "voice/8ee8a09d.mp3": [-22, -5.9, -22.43],
    "voice/8f2a1cf3.mp3": [-23.9, -5.6, -23.98],
    "voice/8fa57edb.mp3": [-23.8, -6.1, -23.82],
    "voice/902f244a.mp3": [-20.6, -5.7, -21.02],
    "voice/90518716.mp3": [-21.2, -7.3, -20.81],
    "voice/9054a5ad.mp3": [-21.5, -5.2, -22.05],
    "voice/907d9c3d.mp3": [-21.6, -7.6, -21.91],
    "voice/90a658bf.mp3": [-21.1, -5.8, -21.36],
    "voice/91093e66.mp3": [-21.6, -5.8, -21.95],
    "voice/9151ad2d.mp3": [-23.6, -7.6, -23.08],
    "voice/918ab697.mp3": [-23.7, -6.3, -24.18],
    "voice/91aee399.mp3": [-22.8, -5.8, -23.82],
    "voice/920f0cb1.mp3": [-21.9, -5.3, -21.95],
    "voice/924c0730.mp3": [-20.7, -5.6, -21.34],
    "voice/9251cbd2.mp3": [-21.8, -5.6, -22.01],
    "voice/92b79fd1.mp3": [-21.9, -5.3, -22.08],
    "voice/93720b19.mp3": [-23.1, -5.9, -22.86],
    "voice/9419d336.mp3": [-21.6, -5.2, -22.1],
    "voice/943ea3ca.mp3": [-23.6, -10.7, -25.43],
    "voice/947d4c0f.mp3": [-21.8, -6.8, -21.74],
    "voice/9486c2e2.mp3": [-23, -5.3, -22.89],
    "voice/9494c5ee.mp3": [-24, -5.2, -23.37],
    "voice/94a2c651.mp3": [-23.1, -5.9, -23.5],
    "voice/94c01c9c.mp3": [-21.4, -8.1, -21.71],
    "voice/94ca1de3.mp3": [-22.3, -6.2, -22.45],
    "voice/951e9255.mp3": [-22.9, -6.6, -22.96],
    "voice/952029d3.mp3": [-23.7, -5.4, -23.38],
    "voice/955190a2.mp3": [-23.3, -5.3, -23.04],
    "voice/955f9180.mp3": [-22.7, -5.4, -23.27],
    "voice/95c9197f.mp3": [-22.1, -5.4, -22.15],
    "voice/95d882a6.mp3": [-21.5, -5.2, -21.18],
    "voice/960644e1.mp3": [-22.6, -5.5, -23.07],
    "voice/96083ee4.mp3": [-24.4, -6.1, -24.16],
    "voice/961bc455.mp3": [-22, -5.1, -21.95],
    "voice/962d12bb.mp3": [-21.9, -7.3, -21.16],
    "voice/966e1512.mp3": [-22, -5.8, -22.25],
    "voice/96be8d6a.mp3": [-20.7, -4.9, -20.85],
    "voice/96e1507b.mp3": [-23, -7.3, -22.9],
    "voice/96ea6469.mp3": [-22.8, -5.6, -22.68],
    "voice/96f4c859.mp3": [-21.1, -5.8, -21.3],
    "voice/970b68ef.mp3": [-22.6, -6.5, -22.84],
    "voice/976095da.mp3": [-22.2, -7.7, -22.36],
    "voice/977c81ed.mp3": [-22.2, -5.7, -22.44],
    "voice/9784a979.mp3": [-22.1, -7.6, -21.83],
    "voice/97a3d26f.mp3": [-23.4, -6.2, -23.63],
    "voice/97a41190.mp3": [-21.8, -5.8, -22.21],
    "voice/97ec2143.mp3": [-19.9, -7.3, -20.08],
    "voice/982c1111.mp3": [-23.1, -5.5, -22.72],
    "voice/98366ddb.mp3": [-22.7, -7.5, -22.51],
    "voice/985eac17.mp3": [-23.1, -6.8, -23.09],
    "voice/98b1cb49.mp3": [-23.5, -5.5, -24.18],
    "voice/98fa80c1.mp3": [-21.1, -7.2, -21.3],
    "voice/9975f7e2.mp3": [-21.5, -4.9, -21.77],
    "voice/99766889.mp3": [-22.4, -5.5, -22.41],
    "voice/99a6bdb1.mp3": [-22.8, -6.8, -22.92],
    "voice/99af17e6.mp3": [-21.4, -5.8, -21.76],
    "voice/99cb208b.mp3": [-22.9, -6.8, -22.7],
    "voice/9a3ea903.mp3": [-20.6, -5.7, -20.45],
    "voice/9a486d56.mp3": [-22.6, -6.3, -22.47],
    "voice/9a51e499.mp3": [-23.3, -6.3, -23.46],
    "voice/9a62cb75.mp3": [-22.5, -6.4, -22.45],
    "voice/9aaaf17e.mp3": [-19.5, -6.1, -19.62],
    "voice/9b2737fb.mp3": [-18.7, -6.7, -18.87],
    "voice/9b3bb706.mp3": [-20.4, -6.1, -19.99],
    "voice/9b4909e7.mp3": [-21, -6.6, -21.17],
    "voice/9b6b431b.mp3": [-25, -6.6, -25.2],
    "voice/9be854a7.mp3": [-22.4, -5.3, -21.71],
    "voice/9c103c6b.mp3": [-20.4, -5.9, -21.02],
    "voice/9c866c57.mp3": [-23.1, -5.2, -23.19],
    "voice/9ca0ecfc.mp3": [-21.8, -5.4, -21.98],
    "voice/9cb6a53c.mp3": [-21.4, -5.1, -21.54],
    "voice/9cbf94a6.mp3": [-20.7, -6.7, -21.14],
    "voice/9cc745da.mp3": [-21.1, -4.8, -21.1],
    "voice/9cfc9ee5.mp3": [-21.9, -6.2, -21.94],
    "voice/9d2b9e30.mp3": [-23.2, -7, -22.99],
    "voice/9d55e1ed.mp3": [-21.6, -6.5, -22.07],
    "voice/9d6c4e02.mp3": [-21, -7.9, -21.39],
    "voice/9d8de9c9.mp3": [-22, -8.3, -22.97],
    "voice/9db3d631.mp3": [-23.6, -6.2, -23.3],
    "voice/9e1e2b9d.mp3": [-23.7, -6.2, -23.82],
    "voice/9e5d2098.mp3": [-21.8, -6, -21.57],
    "voice/9e677e8e.mp3": [-21.1, -7.1, -21.63],
    "voice/9e6dc433.mp3": [-20, -5.3, -20.86],
    "voice/9ed2bd62.mp3": [-22.4, -6.8, -22.82],
    "voice/9f3cd679.mp3": [-22, -6.5, -22.19],
    "voice/9f6b24b5.mp3": [-20.8, -5.2, -21.14],
    "voice/9fbf765a.mp3": [-21.8, -8.4, -21.93],
    "voice/a0049dac.mp3": [-21.2, -6, -20.99],
    "voice/a04ccdbd.mp3": [-20.6, -5.7, -20.82],
    "voice/a056306f.mp3": [-20.9, -4.6, -21.1],
    "voice/a0ca3fb4.mp3": [-24.1, -5.3, -23.52],
    "voice/a10a5f6d.mp3": [-21.6, -6.4, -21.86],
    "voice/a1486ccb.mp3": [-24, -6.2, -23.51],
    "voice/a1a7efad.mp3": [-21.9, -5.6, -22.31],
    "voice/a1b78918.mp3": [-23.6, -6.9, -23.47],
    "voice/a1be166e.mp3": [-23.9, -7.6, -23.36],
    "voice/a1c7f2d5.mp3": [-22.8, -6.9, -24.97],
    "voice/a20fc41c.mp3": [-21.9, -6.4, -22.12],
    "voice/a23570fe.mp3": [-20.5, -5.7, -21.32],
    "voice/a23fb996.mp3": [-23.2, -6.5, -23.33],
    "voice/a25acb4c.mp3": [-22.3, -5.4, -22.62],
    "voice/a29bde30.mp3": [-21.6, -5, -21.89],
    "voice/a2a7e374.mp3": [-22.2, -5.1, -22.25],
    "voice/a3048dcf.mp3": [-21.6, -7.1, -21.7],
    "voice/a3391a15.mp3": [-21, -7.1, -21.23],
    "voice/a339deb4.mp3": [-17.9, -5.2, -18.68],
    "voice/a3772af0.mp3": [-22.6, -5.1, -22.66],
    "voice/a3967e74.mp3": [-22.6, -5.5, -22.33],
    "voice/a3b6b492.mp3": [-22.8, -6.3, -22.97],
    "voice/a3c20dad.mp3": [-22.9, -5.9, -23.38],
    "voice/a4598f8f.mp3": [-24, -5.6, -23.72],
    "voice/a46b357b.mp3": [-21.6, -6.2, -21.51],
    "voice/a49365a1.mp3": [-18.8, -4.8, -18.47],
    "voice/a4ad8a2b.mp3": [-22.8, -5.6, -22.67],
    "voice/a4cb93c9.mp3": [-21.6, -5.4, -21.89],
    "voice/a4e3dd3d.mp3": [-23.9, -5.8, -23.67],
    "voice/a4ed66b8.mp3": [-23.1, -7.4, -22.48],
    "voice/a5193fa7.mp3": [-21.5, -7.4, -21.98],
    "voice/a5327b5e.mp3": [-23.3, -7.7, -23.01],
    "voice/a595bef7.mp3": [-20.5, -5.5, -20.69],
    "voice/a5e69028.mp3": [-21.3, -6.3, -21.43],
    "voice/a6490422.mp3": [-22.1, -6.6, -21.81],
    "voice/a66ead8a.mp3": [-22.7, -7.4, -24.78],
    "voice/a67465fc.mp3": [-22.3, -5.7, -22.3],
    "voice/a6882fbc.mp3": [-22.2, -5.9, -22.36],
    "voice/a68ac1fd.mp3": [-21.8, -5, -22.42],
    "voice/a6a25063.mp3": [-20.1, -5.4, -19.64],
    "voice/a6d8f645.mp3": [-23, -6, -23.37],
    "voice/a6fb3c30.mp3": [-22.3, -4, -22.03],
    "voice/a753b382.mp3": [-23.6, -6, -23.99],
    "voice/a7587b8a.mp3": [-22, -5.7, -21.61],
    "voice/a7660e05.mp3": [-21.7, -5.1, -21.94],
    "voice/a7712925.mp3": [-22.7, -5.8, -22.77],
    "voice/a79376fa.mp3": [-21.8, -5.4, -21.64],
    "voice/a7b0043b.mp3": [-22.2, -4.9, -22.5],
    "voice/a7ef62cc.mp3": [-20.2, -5.6, -21.31],
    "voice/a801a89b.mp3": [-23.5, -6.1, -24.03],
    "voice/a8030de1.mp3": [-18.1, -5.7, -19.34],
    "voice/a8313285.mp3": [-20.8, -5.8, -20.8],
    "voice/a83a5359.mp3": [-21.8, -5.7, -22.02],
    "voice/a85a6f1b.mp3": [-23, -5.1, -22.9],
    "voice/a88b0cb3.mp3": [-24.7, -5.9, -24.28],
    "voice/a892d664.mp3": [-22.4, -7.6, -22.28],
    "voice/a89766c1.mp3": [-22.9, -6.2, -23.33],
    "voice/a8a056a8.mp3": [-19.5, -5.7, -19.86],
    "voice/a902710d.mp3": [-22.6, -7.2, -23.5],
    "voice/a9283a8c.mp3": [-22.7, -5.8, -22.55],
    "voice/a96a412a.mp3": [-20.8, -5.9, -20.88],
    "voice/a985b5b7.mp3": [-20.6, -6.6, -20.32],
    "voice/a9c3209e.mp3": [-22.1, -4.8, -22.18],
    "voice/aa04baf3.mp3": [-23, -6.8, -22.74],
    "voice/aa23e42f.mp3": [-21.9, -6.1, -22.41],
    "voice/aa2aac15.mp3": [-22.5, -5.4, -22.53],
    "voice/aa63c571.mp3": [-21.2, -5.8, -21.31],
    "voice/aaa336d9.mp3": [-19.8, -8.4, -20.01],
    "voice/aaa6dc87.mp3": [-23.3, -5.3, -22.49],
    "voice/aab35686.mp3": [-20.9, -6.1, -20.42],
    "voice/aab775e6.mp3": [-23, -5.9, -22.86],
    "voice/aab9a17b.mp3": [-21.7, -6.8, -21.65],
    "voice/aaed4f9b.mp3": [-23.1, -5.8, -23.27],
    "voice/ab020a4e.mp3": [-21.8, -6.2, -21.07],
    "voice/ab537a91.mp3": [-22.6, -6.2, -22.95],
    "voice/ab718d6e.mp3": [-22.4, -6.2, -22.95],
    "voice/abc31ce9.mp3": [-22.2, -5.9, -22.48],
    "voice/abf57a96.mp3": [-22, -7.6, -23.09],
    "voice/ac3324ef.mp3": [-21.5, -5.6, -22.13],
    "voice/ac51b006.mp3": [-23.1, -6.4, -23.82],
    "voice/ac68cdb1.mp3": [-22.8, -6.4, -22.64],
    "voice/aca3f7bb.mp3": [-20.5, -5.2, -21.08],
    "voice/ad3ae3e7.mp3": [-23.4, -6, -25.03],
    "voice/ad5620c9.mp3": [-22.4, -5.1, -22.73],
    "voice/ad58e8b2.mp3": [-21.5, -7.8, -21.81],
    "voice/adb919e8.mp3": [-22.7, -6.2, -22.21],
    "voice/aeac89ba.mp3": [-20.9, -6.2, -20.91],
    "voice/af2c8477.mp3": [-21.6, -5.6, -21.72],
    "voice/af7c410b.mp3": [-24.7, -7.5, -25.2],
    "voice/af7ddc38.mp3": [-24, -5.4, -24.01],
    "voice/af8c9246.mp3": [-21.5, -5.9, -21.91],
    "voice/afb06c45.mp3": [-21, -7.8, -20.73],
    "voice/afb5ebcd.mp3": [-22.9, -5.7, -23.04],
    "voice/b01cb190.mp3": [-21.4, -5.6, -21.61],
    "voice/b01fb04e.mp3": [-22.1, -5.5, -22.47],
    "voice/b0446513.mp3": [-22.4, -6.6, -22.33],
    "voice/b081fca2.mp3": [-21.8, -6.2, -22.08],
    "voice/b0d70bed.mp3": [-23.1, -5.8, -23.17],
    "voice/b0f877b1.mp3": [-22.4, -6.2, -22.36],
    "voice/b100e21b.mp3": [-21.9, -6.9, -21.76],
    "voice/b14b1bee.mp3": [-22.7, -6.1, -22.39],
    "voice/b2144d28.mp3": [-21.7, -5.6, -21.85],
    "voice/b25b6e21.mp3": [-22.2, -6.8, -22.05],
    "voice/b26d7c15.mp3": [-22.3, -5.5, -22.31],
    "voice/b277dfe0.mp3": [-21.7, -6.2, -21.62],
    "voice/b29fbed6.mp3": [-23.5, -6, -23.5],
    "voice/b2c5308c.mp3": [-22.3, -7.8, -22.6],
    "voice/b2d06377.mp3": [-21.8, -6, -21.73],
    "voice/b2eab573.mp3": [-22.9, -5.3, -23.25],
    "voice/b2feb7e1.mp3": [-21.7, -5.2, -21.6],
    "voice/b386a908.mp3": [-22.2, -7.7, -21.23],
    "voice/b3a102cc.mp3": [-19.6, -8.8, -19.75],
    "voice/b3af8dd2.mp3": [-21.7, -5.5, -21.03],
    "voice/b4553169.mp3": [-21.3, -6, -21.49],
    "voice/b45a2b83.mp3": [-21.9, -7.2, -22.14],
    "voice/b4e440dd.mp3": [-21.1, -5.6, -21.29],
    "voice/b5076d38.mp3": [-21.4, -5.1, -21.17],
    "voice/b51c88d5.mp3": [-21.4, -5.7, -21.34],
    "voice/b51f4194.mp3": [-20.7, -5.4, -21.23],
    "voice/b54106a5.mp3": [-22.7, -5.9, -23.04],
    "voice/b54ece70.mp3": [-22.1, -5.8, -22.08],
    "voice/b5640d8f.mp3": [-21.2, -6, -21.38],
    "voice/b56e3f2f.mp3": [-21.3, -5.4, -21.59],
    "voice/b5cdf1d6.mp3": [-19.9, -6.2, -19.97],
    "voice/b5d9346b.mp3": [-21.1, -5.3, -21.35],
    "voice/b5d98c67.mp3": [-22.4, -6, -22.99],
    "voice/b605794f.mp3": [-22.7, -5.7, -22.55],
    "voice/b6163d90.mp3": [-21.7, -5.7, -21.77],
    "voice/b6381d81.mp3": [-22.6, -7.4, -22.32],
    "voice/b67d5fac.mp3": [-22.4, -6.5, -22.53],
    "voice/b698b7ad.mp3": [-23.9, -5.6, -23.6],
    "voice/b6a97589.mp3": [-23.8, -5.7, -23.55],
    "voice/b6c2be41.mp3": [-23, -6.2, -22.93],
    "voice/b6d36812.mp3": [-22, -6.6, -22.37],
    "voice/b6f5a6dc.mp3": [-24.6, -5.4, -24.43],
    "voice/b70fbd3b.mp3": [-21.8, -6.4, -22.13],
    "voice/b7296b39.mp3": [-21.7, -5.7, -21.34],
    "voice/b72e8f60.mp3": [-20.5, -6.3, -20.48],
    "voice/b73c19af.mp3": [-22.4, -6.5, -22.65],
    "voice/b7705f5e.mp3": [-22.4, -5.3, -22.18],
    "voice/b7897d6e.mp3": [-22.8, -6.2, -22.46],
    "voice/b81e0eac.mp3": [-24.3, -5.7, -23.85],
    "voice/b83d05bd.mp3": [-21.5, -6.5, -21.78],
    "voice/b84393db.mp3": [-22.6, -8, -23.23],
    "voice/b853f4d3.mp3": [-20.5, -5.9, -20.55],
    "voice/b85cac0b.mp3": [-25.1, -6.2, -24.41],
    "voice/b85cbd4d.mp3": [-19.4, -5.8, -19.82],
    "voice/b85dd995.mp3": [-20.5, -5.1, -20.64],
    "voice/b86553b1.mp3": [-22.3, -6.7, -21.83],
    "voice/b870a184.mp3": [-22.4, -6, -21.77],
    "voice/b88aa2d8.mp3": [-21.8, -5.1, -21.72],
    "voice/b8a5e184.mp3": [-21, -6.2, -21.19],
    "voice/b8bea354.mp3": [-22.5, -5.8, -22.83],
    "voice/b8f354d8.mp3": [-22.9, -7.6, -22.57],
    "voice/b901d991.mp3": [-21.1, -6.4, -20.3],
    "voice/b9506290.mp3": [-21.2, -7.5, -21.32],
    "voice/b9628169.mp3": [-21.3, -6.7, -20.83],
    "voice/b99a67d5.mp3": [-21.6, -6, -21.25],
    "voice/b9e79ddf.mp3": [-21.2, -5.8, -21.25],
    "voice/ba39c41c.mp3": [-20.8, -5.8, -21.39],
    "voice/ba6899da.mp3": [-22.3, -6, -22.11],
    "voice/ba7cae38.mp3": [-21.5, -5.8, -20.75],
    "voice/baa6d4e6.mp3": [-22.6, -8, -22.45],
    "voice/bab64f72.mp3": [-23.4, -4.8, -23.15],
    "voice/bab9827a.mp3": [-20.8, -5.9, -20.86],
    "voice/babf2a5c.mp3": [-22.8, -5.9, -23.27],
    "voice/bad26175.mp3": [-23, -5.7, -22.6],
    "voice/bad46b5a.mp3": [-23, -6, -23.09],
    "voice/badd87b5.mp3": [-23, -4.8, -23.36],
    "voice/bb262453.mp3": [-21.3, -5.9, -21.48],
    "voice/bb3a22c5.mp3": [-19.9, -5.7, -19.63],
    "voice/bc054a1f.mp3": [-21.8, -6.2, -22.14],
    "voice/bc31cc7d.mp3": [-23.5, -6, -23.81],
    "voice/bc44cb74.mp3": [-21.9, -5.7, -21.83],
    "voice/bc883779.mp3": [-22.9, -5, -22.75],
    "voice/bcac9b49.mp3": [-21.1, -6.8, -20.83],
    "voice/bcb42527.mp3": [-21, -7.7, -21.34],
    "voice/bcc9cbd4.mp3": [-22.4, -5.8, -21.82],
    "voice/bcd1193e.mp3": [-22.6, -5.4, -22.76],
    "voice/bd03a697.mp3": [-20.3, -5.1, -20.74],
    "voice/bd739085.mp3": [-23.5, -5.9, -23.24],
    "voice/bda0e122.mp3": [-21.8, -6.1, -21.57],
    "voice/bdf05e4b.mp3": [-23.5, -5.7, -23.72],
    "voice/be322005.mp3": [-21, -5.4, -21.13],
    "voice/be39537c.mp3": [-23.9, -6.6, -24.76],
    "voice/be3abfc0.mp3": [-21.1, -8.1, -21.35],
    "voice/be8f8e89.mp3": [-20.7, -5.7, -21.13],
    "voice/be98e0fc.mp3": [-20.2, -5.9, -19.64],
    "voice/beb9900b.mp3": [-22.3, -6.5, -22.37],
    "voice/bebb547c.mp3": [-20.9, -5, -21.57],
    "voice/bf7334da.mp3": [-21.5, -5.2, -20.95],
    "voice/bf756832.mp3": [-22.3, -6.2, -22.42],
    "voice/bfc256b4.mp3": [-23.6, -5.6, -23.01],
    "voice/bfd6057b.mp3": [-21.5, -4.9, -21.48],
    "voice/c00b45d7.mp3": [-23.4, -5.6, -23.15],
    "voice/c0941c8b.mp3": [-22.6, -6.8, -22.56],
    "voice/c0a109dd.mp3": [-23.9, -7.7, -24.39],
    "voice/c0b4ed45.mp3": [-22.9, -5.2, -22.62],
    "voice/c14cb744.mp3": [-21.3, -5.8, -21.7],
    "voice/c1609794.mp3": [-20.8, -5.8, -20.36],
    "voice/c1860d3a.mp3": [-21.2, -6.4, -20.95],
    "voice/c19dfed4.mp3": [-21.9, -5.2, -21.75],
    "voice/c1c7cf6e.mp3": [-22, -5.4, -21.51],
    "voice/c1ded46e.mp3": [-23.9, -6, -24.17],
    "voice/c1eded91.mp3": [-21.8, -6.5, -21.45],
    "voice/c1f4f2f3.mp3": [-21.5, -5.7, -20.98],
    "voice/c25dffca.mp3": [-21, -4.9, -21.14],
    "voice/c2a87554.mp3": [-24.5, -5.7, -24.6],
    "voice/c3a80b41.mp3": [-22.8, -5.3, -22.52],
    "voice/c3daf561.mp3": [-20.5, -6.9, -20.34],
    "voice/c469082a.mp3": [-23.5, -7.4, -23.55],
    "voice/c478d1d9.mp3": [-20.4, -6, -20.51],
    "voice/c513b38c.mp3": [-22.3, -5, -22.64],
    "voice/c5161e1d.mp3": [-24.1, -5.3, -24.25],
    "voice/c5753a85.mp3": [-21.6, -6.3, -21.93],
    "voice/c58532a3.mp3": [-19.7, -6.3, -19.24],
    "voice/c5864371.mp3": [-22, -4.8, -20.61],
    "voice/c598ba5b.mp3": [-20.2, -7.4, -20.27],
    "voice/c5d7dee8.mp3": [-21.8, -5.4, -21.25],
    "voice/c5f32121.mp3": [-22.9, -7.1, -22.89],
    "voice/c6286181.mp3": [-21.5, -5.3, -21.36],
    "voice/c64e1d23.mp3": [-21.8, -7, -22.06],
    "voice/c676823f.mp3": [-22.2, -5.7, -22.01],
    "voice/c69b9818.mp3": [-21.7, -6.7, -22.4],
    "voice/c6e4fe8d.mp3": [-17.7, -6.2, -17],
    "voice/c73d9c5f.mp3": [-23, -5.5, -23.88],
    "voice/c7726a14.mp3": [-24.9, -5.9, -24.7],
    "voice/c7e1d62f.mp3": [-22.4, -6.7, -22.43],
    "voice/c8092d52.mp3": [-22.2, -6.9, -22.44],
    "voice/c84644a9.mp3": [-22.3, -7, -22.17],
    "voice/c89748dc.mp3": [-23.7, -7, -23.68],
    "voice/c8ae4699.mp3": [-21, -4.6, -21.91],
    "voice/c8e7e6d5.mp3": [-20, -5.3, -19.88],
    "voice/c9d8840e.mp3": [-22, -4.9, -22.23],
    "voice/ca2d1e56.mp3": [-23.1, -7.8, -23.44],
    "voice/ca4ba621.mp3": [-21.5, -6.1, -21.23],
    "voice/ca9f27cf.mp3": [-24.6, -5.6, -23.85],
    "voice/cad10120.mp3": [-21.3, -5.5, -20.53],
    "voice/cb444824.mp3": [-22.9, -5.3, -23.03],
    "voice/cb52e510.mp3": [-22.5, -5.4, -22.65],
    "voice/cb801509.mp3": [-21, -5.6, -20.85],
    "voice/cb827f85.mp3": [-22.5, -5.8, -22.93],
    "voice/cbbd0b27.mp3": [-22.5, -6.5, -22.72],
    "voice/cbd160ea.mp3": [-22, -5.7, -22.3],
    "voice/cbd26802.mp3": [-24.1, -6, -25.28],
    "voice/cbdebc64.mp3": [-22, -5.8, -22.52],
    "voice/cbf984bc.mp3": [-20.7, -5.2, -20.49],
    "voice/cc1609bd.mp3": [-21.9, -6.2, -21.81],
    "voice/cc28ddeb.mp3": [-23.7, -5.7, -23.78],
    "voice/cc348a21.mp3": [-22.7, -5.7, -22.52],
    "voice/cc456969.mp3": [-22, -6.6, -22.27],
    "voice/cca9c800.mp3": [-20.9, -6.7, -21.09],
    "voice/ccb4e3e7.mp3": [-20.3, -5.4, -21.04],
    "voice/ccc7ae18.mp3": [-22, -6.1, -21.72],
    "voice/cd52a921.mp3": [-22.3, -5.6, -22.01],
    "voice/cd5d55d4.mp3": [-22.2, -7.4, -22.11],
    "voice/cd8491dc.mp3": [-22.5, -5.4, -22.72],
    "voice/cd85f209.mp3": [-23.6, -6.9, -22.34],
    "voice/cdad7ea0.mp3": [-22.9, -7, -22.21],
    "voice/cdb6ecf4.mp3": [-21.4, -6.7, -21.48],
    "voice/cddc5eec.mp3": [-22, -6.3, -22.97],
    "voice/ce1488a4.mp3": [-21.3, -6.2, -22.15],
    "voice/ce1c5bb0.mp3": [-22.1, -6.9, -22.58],
    "voice/ce4ff89d.mp3": [-22.1, -8.8, -22.67],
    "voice/ce726b14.mp3": [-22.3, -6, -22.42],
    "voice/ce739b9e.mp3": [-21.6, -5.5, -21.76],
    "voice/ce7d0ba0.mp3": [-21.6, -6.5, -21.68],
    "voice/ce889c51.mp3": [-22.5, -5.5, -22.91],
    "voice/ce8a546d.mp3": [-21.1, -6, -20.72],
    "voice/ce8b8348.mp3": [-21.1, -8.2, -21.17],
    "voice/ce970aa0.mp3": [-20.3, -5.7, -21.05],
    "voice/ceac43b5.mp3": [-22.5, -8.4, -22.73],
    "voice/cefdd776.mp3": [-24, -5.6, -23.4],
    "voice/cf187680.mp3": [-21.6, -5.1, -21.38],
    "voice/cf1f5157.mp3": [-23.4, -5.4, -23.26],
    "voice/cf8adb10.mp3": [-20.6, -6.3, -21.93],
    "voice/cff1987f.mp3": [-20.7, -6.6, -20.17],
    "voice/d0777a47.mp3": [-21.2, -7.8, -21.52],
    "voice/d08af894.mp3": [-24.4, -6, -24.27],
    "voice/d09c8ccb.mp3": [-19.4, -5.5, -19.39],
    "voice/d0abc1bf.mp3": [-20.9, -5.5, -20.32],
    "voice/d0bd94ec.mp3": [-21.4, -5.4, -21.53],
    "voice/d11c2054.mp3": [-20.1, -5.9, -20.6],
    "voice/d19c0fe5.mp3": [-22.7, -7.3, -22.34],
    "voice/d1c3526d.mp3": [-22.8, -5.8, -22.5],
    "voice/d1e608de.mp3": [-23.9, -5.7, -23.39],
    "voice/d219e637.mp3": [-23.4, -5.9, -23.11],
    "voice/d272e253.mp3": [-24.2, -7.3, -24.12],
    "voice/d274a8f1.mp3": [-21.5, -5, -21.74],
    "voice/d2b645ba.mp3": [-20.2, -6.3, -20.11],
    "voice/d2c16111.mp3": [-22.7, -5.1, -22.46],
    "voice/d3342104.mp3": [-20.9, -6.6, -20.97],
    "voice/d334c20f.mp3": [-21.7, -5.9, -21.4],
    "voice/d3667614.mp3": [-23.5, -5.5, -22.68],
    "voice/d3cfc23b.mp3": [-23.3, -5.3, -24.94],
    "voice/d3d4bb8d.mp3": [-21.3, -6.9, -21.3],
    "voice/d4056aa4.mp3": [-23.3, -5.8, -23.77],
    "voice/d41babd9.mp3": [-21.5, -6.4, -21.13],
    "voice/d4441df8.mp3": [-20.6, -6.1, -20.64],
    "voice/d464e5d0.mp3": [-23.1, -6.5, -23.26],
    "voice/d46f60bf.mp3": [-21.5, -6.2, -21.68],
    "voice/d4acdc89.mp3": [-22.2, -5.3, -22.22],
    "voice/d4d337cb.mp3": [-22.2, -6.3, -21.96],
    "voice/d5141e30.mp3": [-20.3, -6.1, -20.47],
    "voice/d577249f.mp3": [-21.8, -5.5, -21.91],
    "voice/d5836619.mp3": [-22.2, -4.8, -22.19],
    "voice/d58bd2f7.mp3": [-22.7, -5.4, -22.5],
    "voice/d59c38b9.mp3": [-21.9, -6.9, -21.79],
    "voice/d5a8efc0.mp3": [-21.2, -6.6, -21.72],
    "voice/d5cf8b1e.mp3": [-22.3, -5.7, -22.28],
    "voice/d60f176f.mp3": [-21.4, -5.6, -21.12],
    "voice/d6127ef3.mp3": [-22.8, -6.4, -22.92],
    "voice/d630d44d.mp3": [-20.8, -5.8, -21.2],
    "voice/d669c000.mp3": [-21.4, -5.3, -21.84],
    "voice/d6b643ca.mp3": [-19.8, -6.3, -19.4],
    "voice/d705f4f0.mp3": [-24, -7, -25.12],
    "voice/d743826b.mp3": [-22.6, -5.9, -22.74],
    "voice/d7bda65e.mp3": [-21.1, -5.8, -21.25],
    "voice/d85db411.mp3": [-21.9, -5.7, -22.26],
    "voice/d86e665a.mp3": [-22.2, -5.8, -22.43],
    "voice/d8851321.mp3": [-21.7, -6.6, -21.83],
    "voice/d89e5cf0.mp3": [-19.4, -5.1, -19.98],
    "voice/d9193a94.mp3": [-22, -5.9, -21.9],
    "voice/d929fb3e.mp3": [-23.1, -6, -23.25],
    "voice/d9341400.mp3": [-22.6, -5.6, -22.7],
    "voice/d9365e16.mp3": [-19.9, -5.1, -19.48],
    "voice/d9607bc6.mp3": [-19.7, -6.9, -20.15],
    "voice/d961efb3.mp3": [-21.4, -5.3, -21.4],
    "voice/d9c01373.mp3": [-24.2, -5.3, -23.69],
    "voice/da19122e.mp3": [-21.4, -5.1, -20.29],
    "voice/da210db2.mp3": [-23.9, -5.2, -23.58],
    "voice/da221dbd.mp3": [-22.6, -5.9, -24.37],
    "voice/da33ca44.mp3": [-21.4, -5.1, -21.55],
    "voice/da3e57ec.mp3": [-20.2, -5.8, -20.72],
    "voice/da98e40d.mp3": [-22.2, -5.1, -22.67],
    "voice/dacf5f33.mp3": [-22, -6.6, -21.74],
    "voice/dae0d146.mp3": [-40, -5.9, -20.65],
    "voice/dae6b912.mp3": [-23.3, -5.7, -23.1],
    "voice/daea0f6c.mp3": [-20.9, -5.2, -20.93],
    "voice/dafcf8d1.mp3": [-21.1, -5.8, -20.99],
    "voice/db2e9611.mp3": [-20.9, -7.2, -21.1],
    "voice/db51c528.mp3": [-21.2, -5.4, -21.55],
    "voice/dbb04c5f.mp3": [-22, -5.4, -21.85],
    "voice/dbc9d823.mp3": [-20.9, -5.6, -20.07],
    "voice/dc64b7bc.mp3": [-18.8, -6.3, -18.98],
    "voice/dc6528fa.mp3": [-21.6, -6.1, -21.14],
    "voice/dc684dab.mp3": [-21.5, -6.2, -21.5],
    "voice/dc6a2bb3.mp3": [-22, -6.2, -21.7],
    "voice/dc75711d.mp3": [-23.4, -6.9, -22.61],
    "voice/dcb46feb.mp3": [-19.3, -6.5, -20.05],
    "voice/dd07464c.mp3": [-22.9, -6.9, -22.93],
    "voice/dd0c8c5e.mp3": [-21.6, -7.1, -21.65],
    "voice/dd1b8cc8.mp3": [-23.3, -6.6, -23.09],
    "voice/dd4350b1.mp3": [-22.3, -6.1, -21.98],
    "voice/dd50b1ef.mp3": [-24.5, -5.4, -24.28],
    "voice/dd767827.mp3": [-22.7, -6.3, -22.97],
    "voice/ddd849a6.mp3": [-22, -5.2, -22.2],
    "voice/debebe48.mp3": [-21.6, -5.9, -22.02],
    "voice/dec60ef1.mp3": [-18.8, -6.2, -19.12],
    "voice/deed8deb.mp3": [-22.8, -6.2, -22.54],
    "voice/df3bfaf3.mp3": [-22.4, -6.1, -22.02],
    "voice/dfa0ecec.mp3": [-22.7, -5.4, -23.57],
    "voice/dfbebc10.mp3": [-22.5, -7.9, -22.29],
    "voice/dfe44374.mp3": [-21.3, -6.4, -21.37],
    "voice/dffd7d86.mp3": [-21.7, -5.8, -21.79],
    "voice/e021d856.mp3": [-21.1, -5.8, -21.6],
    "voice/e02c780b.mp3": [-22, -6.2, -22.36],
    "voice/e073a994.mp3": [-22.2, -6.7, -22.25],
    "voice/e077b8c3.mp3": [-23.3, -5.6, -23.03],
    "voice/e0c7b300.mp3": [-22.7, -5.5, -22.66],
    "voice/e101bbf1.mp3": [-22.5, -6.8, -22],
    "voice/e10a1de5.mp3": [-22, -5.2, -22.45],
    "voice/e11ef202.mp3": [-21, -5.8, -20.83],
    "voice/e13fbac2.mp3": [-21.8, -5.6, -22.11],
    "voice/e15a3b6d.mp3": [-22, -6.5, -22.08],
    "voice/e18433df.mp3": [-22.3, -6.5, -22.7],
    "voice/e292b49e.mp3": [-20.3, -6.8, -20.37],
    "voice/e2c6529c.mp3": [-21.1, -5.4, -21.13],
    "voice/e2d80f86.mp3": [-21.4, -7.4, -20.97],
    "voice/e2da99c4.mp3": [-21.7, -6.6, -21.69],
    "voice/e2f6302d.mp3": [-20.7, -5.3, -21.15],
    "voice/e33d3a4b.mp3": [-20.5, -6.3, -20.03],
    "voice/e3d6b595.mp3": [-22.1, -5.2, -22.47],
    "voice/e3e75749.mp3": [-22.2, -4.5, -22.02],
    "voice/e4217555.mp3": [-21, -5.7, -21.01],
    "voice/e4242be1.mp3": [-21.5, -5.7, -21.55],
    "voice/e4422308.mp3": [-20.1, -6.9, -20.48],
    "voice/e48b5bda.mp3": [-23.2, -6.4, -23.87],
    "voice/e48dcb03.mp3": [-23.3, -6, -22.82],
    "voice/e49ab9af.mp3": [-22, -5.5, -22.27],
    "voice/e4d8f210.mp3": [-22.7, -5.8, -22.69],
    "voice/e4e0e104.mp3": [-20.3, -6.4, -20.79],
    "voice/e4f58ad7.mp3": [-20.7, -5.7, -20.69],
    "voice/e50fe0e1.mp3": [-22, -5.6, -23.26],
    "voice/e51084a5.mp3": [-21.1, -5.3, -21.31],
    "voice/e51ca0f1.mp3": [-23.3, -5.5, -23.18],
    "voice/e5251780.mp3": [-23.3, -7.6, -23.14],
    "voice/e53f5c2d.mp3": [-20.4, -5.1, -20.78],
    "voice/e551a888.mp3": [-23.1, -5.7, -22.85],
    "voice/e56e5128.mp3": [-22.1, -7.8, -22.16],
    "voice/e57e435d.mp3": [-21.4, -6, -21.68],
    "voice/e580cb10.mp3": [-23.9, -6.1, -24.31],
    "voice/e59c29c7.mp3": [-21.6, -5.7, -21.81],
    "voice/e5a9bcc1.mp3": [-22, -5.3, -22.06],
    "voice/e5d985b7.mp3": [-22.5, -6.5, -22.14],
    "voice/e6248103.mp3": [-23.5, -6.1, -23],
    "voice/e639d3fa.mp3": [-22.1, -6.9, -21.9],
    "voice/e63aaf18.mp3": [-21.4, -4.3, -22.13],
    "voice/e645f022.mp3": [-21.4, -6.4, -21.48],
    "voice/e65e6963.mp3": [-21.5, -6, -21.34],
    "voice/e69c023a.mp3": [-21.8, -5.9, -22.01],
    "voice/e6af6079.mp3": [-23.1, -5.6, -23.6],
    "voice/e6ba8c53.mp3": [-22.2, -5.6, -22.89],
    "voice/e6ee9415.mp3": [-23.5, -5.8, -23.8],
    "voice/e7278c61.mp3": [-21, -4.9, -21.16],
    "voice/e7478a78.mp3": [-23.7, -5.3, -23.74],
    "voice/e77573d2.mp3": [-22.7, -5.3, -23.13],
    "voice/e78a8e89.mp3": [-21.6, -5.7, -21.81],
    "voice/e7e96220.mp3": [-20, -6.1, -20.12],
    "voice/e7eeacd5.mp3": [-23.8, -5.7, -23.38],
    "voice/e8328296.mp3": [-21.1, -8.2, -21.18],
    "voice/e86adebf.mp3": [-20.8, -5.9, -21.4],
    "voice/e875d152.mp3": [-20.6, -5.5, -21.02],
    "voice/e8795499.mp3": [-20.4, -7.5, -20.04],
    "voice/e8878e6f.mp3": [-25, -5.6, -24.78],
    "voice/e88a7efe.mp3": [-22.2, -7, -22.21],
    "voice/e89ecacf.mp3": [-23, -9.2, -23.25],
    "voice/e8b0cded.mp3": [-21, -4.9, -21.07],
    "voice/e8c68a6f.mp3": [-21.9, -5.2, -22.35],
    "voice/e8df1fac.mp3": [-21.8, -5.6, -22.04],
    "voice/e9162311.mp3": [-22.9, -6, -23.05],
    "voice/e9216e7f.mp3": [-22, -7.6, -21.99],
    "voice/e94b0cfb.mp3": [-23.2, -5.3, -23.28],
    "voice/e97cd6ad.mp3": [-40, -6.9, -22.78],
    "voice/e980d29a.mp3": [-22.1, -5.7, -22],
    "voice/e98c69d3.mp3": [-21.9, -4.6, -21.97],
    "voice/e9928cb2.mp3": [-23.2, -5.3, -22.56],
    "voice/e995f6c6.mp3": [-22.5, -6.4, -22.28],
    "voice/e9a008f7.mp3": [-20.9, -5.6, -20.9],
    "voice/ea11ed09.mp3": [-23, -6.3, -23.55],
    "voice/ea5840f2.mp3": [-21.9, -5.7, -23.04],
    "voice/ea7d974b.mp3": [-22.3, -7.4, -22.2],
    "voice/ea99b19e.mp3": [-22.1, -4.9, -21.64],
    "voice/eabcdff8.mp3": [-22.3, -4.9, -22.07],
    "voice/eac31231.mp3": [-22.9, -5.9, -22.88],
    "voice/eb3ca5c0.mp3": [-20.9, -5.8, -21.43],
    "voice/eb4cdf11.mp3": [-22.1, -5.1, -22.04],
    "voice/eb54264a.mp3": [-21.3, -4.9, -21.54],
    "voice/eb916076.mp3": [-20.9, -4.7, -21.02],
    "voice/ebb821d7.mp3": [-26.2, -6.8, -26.39],
    "voice/ebcf3735.mp3": [-23.8, -7.8, -24.43],
    "voice/ebda180c.mp3": [-24.3, -6.3, -24.28],
    "voice/ec2df367.mp3": [-23.6, -6.9, -23.71],
    "voice/ec40d371.mp3": [-23.7, -6.2, -22.63],
    "voice/eca4b445.mp3": [-19.6, -5.2, -19.19],
    "voice/ecc9f593.mp3": [-22.2, -6.5, -22.02],
    "voice/ecfcda82.mp3": [-23.2, -5.7, -23.43],
    "voice/ecfe3427.mp3": [-22.3, -5, -22.77],
    "voice/ed3f1b66.mp3": [-22.2, -7.7, -21.98],
    "voice/ed4c88a0.mp3": [-21.6, -5.9, -21.92],
    "voice/ed556543.mp3": [-21.5, -6.5, -21.35],
    "voice/ed5bc3c3.mp3": [-23.1, -7.3, -23.24],
    "voice/edc4c39b.mp3": [-22.7, -5.3, -22.71],
    "voice/eddbf00c.mp3": [-22.5, -6.5, -22.16],
    "voice/edfd2581.mp3": [-22.7, -7.2, -21.83],
    "voice/ee24289c.mp3": [-21, -5.3, -20.92],
    "voice/ee5b9076.mp3": [-20.8, -7.6, -21],
    "voice/eeac7ec4.mp3": [-21.7, -4.8, -21.92],
    "voice/eeb7b9d3.mp3": [-21.9, -5.4, -21.94],
    "voice/ef7dae1f.mp3": [-21.8, -6, -22.18],
    "voice/ef9a1eb9.mp3": [-24.7, -6.7, -24.92],
    "voice/f0045f56.mp3": [-22.3, -5.5, -22.32],
    "voice/f028f7a1.mp3": [-21.8, -5, -21.87],
    "voice/f066ba0b.mp3": [-20.8, -7.9, -20.99],
    "voice/f066d6ca.mp3": [-21.9, -5.7, -22.12],
    "voice/f08087a7.mp3": [-22.1, -6.5, -22.87],
    "voice/f0a13729.mp3": [-22, -6, -22.47],
    "voice/f0c7d72c.mp3": [-22.7, -5.9, -23],
    "voice/f11bf0b2.mp3": [-23.7, -5.8, -23.16],
    "voice/f15aa134.mp3": [-23.1, -6.1, -23.68],
    "voice/f16280df.mp3": [-23.7, -6.7, -23.72],
    "voice/f1dcce5e.mp3": [-23, -6.1, -23.11],
    "voice/f1e5c5a2.mp3": [-21.3, -5.7, -21.26],
    "voice/f1e925ac.mp3": [-22.3, -6.1, -21.5],
    "voice/f205bd9b.mp3": [-21.1, -6, -21.06],
    "voice/f23d3545.mp3": [-21, -5.9, -20.97],
    "voice/f243ff15.mp3": [-21.1, -5.2, -21.25],
    "voice/f256d999.mp3": [-21, -5.6, -21.31],
    "voice/f27831c7.mp3": [-22.8, -5.2, -24.19],
    "voice/f2811c96.mp3": [-20.5, -5.4, -20.59],
    "voice/f291ef19.mp3": [-21.2, -5.2, -20.96],
    "voice/f293a083.mp3": [-21.5, -5.5, -21.51],
    "voice/f2c87ae2.mp3": [-22.2, -5.8, -22.52],
    "voice/f32cd41a.mp3": [-23.5, -6.3, -22.74],
    "voice/f32ee78a.mp3": [-19.3, -5.9, -19.12],
    "voice/f428cd8b.mp3": [-22.3, -8, -22.68],
    "voice/f440efea.mp3": [-22.1, -4.8, -22.82],
    "voice/f484256c.mp3": [-18.9, -6.8, -19.37],
    "voice/f4d825ce.mp3": [-22.9, -7.1, -22.78],
    "voice/f4f37ac4.mp3": [-21.6, -6, -22.74],
    "voice/f5079992.mp3": [-20.8, -7.5, -21.17],
    "voice/f5128f59.mp3": [-21.7, -5.3, -21.77],
    "voice/f561e61f.mp3": [-19.8, -5.4, -19.47],
    "voice/f5694205.mp3": [-22.2, -5.6, -22],
    "voice/f56f209d.mp3": [-21.1, -7.5, -20.7],
    "voice/f5809003.mp3": [-23, -6.7, -23.44],
    "voice/f58d6609.mp3": [-21.5, -4.9, -22.15],
    "voice/f5ce98c3.mp3": [-22.6, -5.1, -22.68],
    "voice/f5f15919.mp3": [-21.3, -5.7, -21.62],
    "voice/f6083160.mp3": [-22.5, -5.7, -22.11],
    "voice/f64f7491.mp3": [-20.1, -5.8, -20.51],
    "voice/f653b95c.mp3": [-22.3, -6.9, -21.8],
    "voice/f6a2ad7b.mp3": [-22.6, -6.4, -22.57],
    "voice/f6ad4fce.mp3": [-23.2, -6.2, -23.54],
    "voice/f6bf6dde.mp3": [-20.3, -5.7, -20.12],
    "voice/f6c79b7e.mp3": [-21.7, -7.5, -21.82],
    "voice/f720f6fc.mp3": [-22.4, -5.7, -22.42],
    "voice/f735454f.mp3": [-22.2, -5.4, -21.85],
    "voice/f74fab18.mp3": [-22, -6.6, -21.85],
    "voice/f753435b.mp3": [-22.9, -6.6, -23.42],
    "voice/f7634bd5.mp3": [-23, -6.5, -23.11],
    "voice/f79a8310.mp3": [-21.1, -6.8, -20.95],
    "voice/f79e01fb.mp3": [-23.1, -5.9, -23.56],
    "voice/f79e7127.mp3": [-21.4, -6, -21.75],
    "voice/f7c57eba.mp3": [-22.6, -5.8, -23.16],
    "voice/f7dee44a.mp3": [-24.2, -5.2, -24.29],
    "voice/f7f93dab.mp3": [-21.9, -5.1, -21.95],
    "voice/f7fa5ad7.mp3": [-22.9, -5.3, -23.41],
    "voice/f80b702b.mp3": [-23.1, -5, -23.58],
    "voice/f82d14fb.mp3": [-22.1, -7.2, -21.97],
    "voice/f84c96cc.mp3": [-23.1, -5.9, -22.98],
    "voice/f8622c55.mp3": [-22.1, -7.8, -22.11],
    "voice/f8638143.mp3": [-21.2, -6.3, -21.37],
    "voice/f86b6377.mp3": [-22.9, -6.4, -22.82],
    "voice/f87debbc.mp3": [-19.7, -5.4, -19.49],
    "voice/f8b11fca.mp3": [-23, -5.8, -22.47],
    "voice/f8d82454.mp3": [-22.2, -5.8, -22.58],
    "voice/f8ddc061.mp3": [-21.8, -6.6, -21.52],
    "voice/f944b792.mp3": [-22, -5.9, -22.55],
    "voice/f9745e38.mp3": [-22.7, -9.1, -23.35],
    "voice/f97a0850.mp3": [-20.7, -6.6, -21.52],
    "voice/f97af45f.mp3": [-23.1, -6.4, -24.03],
    "voice/f97f9b34.mp3": [-23.7, -5.3, -23.38],
    "voice/f9ad9c0f.mp3": [-20.9, -5.8, -20.55],
    "voice/f9ec97bd.mp3": [-21.8, -6.7, -22.19],
    "voice/fa22e53a.mp3": [-22.4, -6, -22.43],
    "voice/fa2af9a6.mp3": [-22.9, -5.5, -22.96],
    "voice/fa54329b.mp3": [-20.9, -6, -21.58],
    "voice/fa549799.mp3": [-22.8, -5.9, -22.59],
    "voice/fa62caf8.mp3": [-21.6, -6.9, -21.24],
    "voice/fa9ae7f6.mp3": [-24.2, -6.6, -23.72],
    "voice/faa89503.mp3": [-23.2, -6, -22.93],
    "voice/facb6b08.mp3": [-22.1, -8.2, -23.32],
    "voice/fb8a33f4.mp3": [-22.3, -6.2, -22.4],
    "voice/fbb13367.mp3": [-21.1, -8, -21.63],
    "voice/fbc23175.mp3": [-23.1, -5.1, -22.93],
    "voice/fbe19157.mp3": [-23.1, -5.4, -22.66],
    "voice/fbfbd953.mp3": [-21.6, -8.1, -22.01],
    "voice/fc4bc74f.mp3": [-22.9, -5.7, -23.25],
    "voice/fc5b5c2f.mp3": [-21.4, -6, -21.72],
    "voice/fc603600.mp3": [-22.4, -6.2, -22.82],
    "voice/fc64fd63.mp3": [-21.3, -8.6, -21.7],
    "voice/fc70330c.mp3": [-20.1, -6.1, -20.07],
    "voice/fc82f991.mp3": [-20.1, -6, -19.36],
    "voice/fcaed091.mp3": [-21, -6.2, -20.65],
    "voice/fcd13cca.mp3": [-21.2, -6.5, -20.78],
    "voice/fd159abe.mp3": [-22.8, -6.6, -22.63],
    "voice/fd672d5a.mp3": [-22.5, -6.7, -22.38],
    "voice/fd8aede7.mp3": [-21.7, -5.5, -21.43],
    "voice/fdf83ee5.mp3": [-20.5, -4.8, -20.76],
    "voice/fdfa0308.mp3": [-21.6, -6.9, -21.65],
    "voice/fe11da06.mp3": [-20.9, -5.5, -21.23],
    "voice/fe1421ad.mp3": [-21.6, -5.2, -21.88],
    "voice/fe170af4.mp3": [-23, -5.6, -22.89],
    "voice/fe564123.mp3": [-19.2, -6.8, -19.02],
    "voice/fe66044a.mp3": [-22.5, -6.6, -22.66],
    "voice/fe80c01f.mp3": [-21.9, -6.2, -22.25],
    "voice/fe86f040.mp3": [-23, -6.3, -23.29],
    "voice/febc18f2.mp3": [-21.2, -6.4, -21.08],
    "voice/febf9c82.mp3": [-23, -8, -23.29],
    "voice/ff0340fe.mp3": [-22.9, -6.1, -23.03],
    "voice/ff0406ea.mp3": [-21.7, -6.2, -21.48],
    "voice/ff0945b0.mp3": [-22.2, -5.3, -22.65],
    "voice/ff242692.mp3": [-22.1, -5.6, -21.82],
    "voice/ff6c8f2e.mp3": [-23.5, -6.4, -23.19],
    "voice/ffea0566.mp3": [-22.6, -5.8, -22.62],
    "voice/fffa8b8f.mp3": [-21.8, -6.1, -22.42],
    "voice/fffcaf7c.mp3": [-22.1, -5.6, -22.42]
  };

  // drive-clip-gains.js
  var SPEECH_TARGET_LUFS = -23;
  var TRUE_PEAK_CEILING_DBTP = -3;
  var GAIN_BOOST_BELOW_DB = 3;
  var LUFS_GATE_FLOOR = -40;
  var DEVICE_SPEECH_MAP_LUFS = -20;
  function linearFromDb(db) {
    return 10 ** (db / 20);
  }
  function playbackGainDb({ lufs, truePeakDb, rmsDb } = {}) {
    const gated = Number.isFinite(lufs) && lufs > LUFS_GATE_FLOOR;
    const estimate = gated ? lufs : Number.isFinite(rmsDb) ? rmsDb + RMS_TO_LUFS_OFFSET : SPEECH_TARGET_LUFS;
    let gainDb = SPEECH_TARGET_LUFS - estimate;
    const mayBoost = estimate < SPEECH_TARGET_LUFS - GAIN_BOOST_BELOW_DB;
    if (!mayBoost && gainDb > 0) gainDb = 0;
    if (Number.isFinite(truePeakDb)) {
      const peaked = truePeakDb + gainDb;
      if (peaked > TRUE_PEAK_CEILING_DBTP) gainDb -= peaked - TRUE_PEAK_CEILING_DBTP;
    }
    return gainDb;
  }
  function clipPlaybackGain(path) {
    const row = CLIP_LEVELS[path];
    if (!row) return 1;
    return linearFromDb(playbackGainDb({ lufs: row[0], truePeakDb: row[1], rmsDb: row[2] }));
  }
  var DEVICE_SPEECH_VOLUME = linearFromDb(
    TRUE_PEAK_CEILING_DBTP + (SPEECH_TARGET_LUFS - DEVICE_SPEECH_MAP_LUFS)
  );

  // drive-voice-clips.js
  var VOICE_CLIPS = {
    "hum the next word, and bring the pitch up to where i say it.": "voice/ecb77587.mp3",
    "lift the end of the word the way i do.": "voice/70d4865e.mp3",
    "keep breath flowing through the last word, and lift the pitch a little so the end stays as clear as mine.": "voice/88cf22f2.mp3",
    "move the tongue more forward, toward the front of the mouth, so it matches my sound.": "voice/b749f04c.mp3",
    "use a little less air so the tone stays as clear as mine.": "voice/4eb1ebb3.mp3",
    "this one is too noisy to coach.": "voice/59005fc4.mp3",
    "lift the end of the word so it finishes the way i do, and the last sound does not fall.": "voice/ba25b79c.mp3",
    "say that word once more, and keep the end up the way i just did.": "voice/7d77bf9e.mp3",
    "finish the word while the sound is still moving up, the same way mine does.": "voice/9e865863.mp3",
    "bring your tongue more forward, toward your top teeth, so the vowel matches mine.": "voice/0accea5f.mp3",
    "smile slightly, keep the tongue forward, and say it again the way i do.": "voice/243602dd.mp3",
    "whisper hee, then the word, with the tongue staying forward like mine.": "voice/9536c940.mp3",
    "lift your larynx a little, like a whispered hee, then say the word with your tongue forward so the size matches mine.": "voice/d4e23074.mp3",
    "bring the tongue toward the front of the mouth, then say the word again the way i do.": "voice/8d101d9f.mp3",
    "start from a light sigh, then say the word with less buzz in your chest, closer to my weight.": "voice/ca8a4156.mp3",
    "start from a gentle hm at the front of the face, only as loud as i am.": "voice/10983f65.mp3",
    "sigh the word out lightly, then say it again at the same easy weight i use.": "voice/2b852b5b.mp3",
    "take a breath before the last words, and keep air flowing so the end stays as clear as mine.": "voice/7dafa650.mp3",
    "put a little airflow under the last word so it does not fall into fry below my pitch.": "voice/1e3bf6aa.mp3",
    "breathe, then finish the word while the air is still moving, the way i do.": "voice/dbf8164f.mp3",
    "bring the pitch up to where i say it, and keep it there.": "voice/82309a39.mp3",
    "let the pitch sit with mine through the whole word.": "voice/04a4d757.mp3",
    "keep the tone connected, with less air leaking, the way i say it.": "voice/d68aa22b.mp3",
    "ease off, and start from a light hum, mm, then the word, without pressing past my voice.": "voice/ab18929b.mp3",
    "use less push. let it start as softly as i do.": "voice/9f6267fa.mp3",
    "hum mm, then slide into the word without pressing.": "voice/8bc34f25.mp3",
    "this one is too noisy to coach. try it a little closer, or wait for a quieter stretch of road.": "voice/59d25d3a.mp3",
    "i am hearing the road more than your voice, so i will not guess. try that line again when it is quieter.": "voice/49ab5c0f.mp3",
    "that one matched. keep going.": "voice/338a7075.mp3",
    "nothing to fix there.": "voice/bc1d6430.mp3",
    "that stayed with my voice.": "voice/5a9b26d6.mp3",
    "the coach is paused. say resume when you want to continue.": "voice/2b97e705.mp3",
    "the coach is listening again.": "voice/9aed588f.mp3",
    "stopping. i saved this drive.": "voice/d1c37e23.mp3",
    "next line.": "voice/f354bb04.mp3",
    "say that once more.": "voice/21e3f4e7.mp3",
    "free talk. i will coach whatever you say. say lines when you want the prompts back.": "voice/2eb8baca.mp3",
    "back to lines.": "voice/e182dd82.mp3",
    "nothing to report yet.": "voice/672dc411.mp3",
    "i am listening again.": "voice/e1eafac7.mp3",
    "next.": "voice/b9612eb2.mp3",
    "again.": "voice/8e9617b3.mp3",
    "mmm\u2014maybe we meet near noon.": "voice/e6fc72ed.mp3",
    "who is arriving? we are ready whenever you are.": "voice/1f9d0af4.mp3",
    "nina needs a minute to finish the lemon tea.": "voice/2cd16eb3.mp3",
    "minnie and nina may meet me in the morning.": "voice/229ca184.mp3",
    "i finished the message, checked the address, and sent it this morning.": "voice/c1eb9010.mp3",
    "maybe i can call you a little later.": "voice/04102efe.mp3",
    "really? i thought we were meeting after lunch!": "voice/404acf42.mp3",
    "tessa set the tiny silver tray beside the tea.": "voice/9267daf6.mp3",
    "hey, i\u2019m on my way now. do you need me to pick anything up?": "voice/c7e77640.mp3",
    "hi! it\u2019s good to see you. how has your day been?": "voice/aa94755e.mp3",
    "hi, i\u2019m calling to check whether my appointment is still at three.": "voice/19f447b7.mp3",
    "could i get the vegetable sandwich, please, with iced tea and no lemon?": "voice/7ded7677.mp3",
    "i finished the first draft. i\u2019m waiting on one answer, and then i can send the final version.": "voice/8d162755.mp3",
    "the weather finally changed. have you had a chance to get outside today?": "voice/2d725ac6.mp3",
    "this is the voice i\u2019m choosing today, and i know how to find it comfortably.": "voice/924d5fb0.mp3",
    "hey, it is good to see you.": "voice/da378b28.mp3",
    "good morning. how has your morning been so far?": "voice/e7bb27bb.mp3",
    "hi. i am glad you made it.": "voice/32827db0.mp3",
    "hey, i just got in. how are you doing?": "voice/669545a4.mp3",
    "hi there. it is nice to hear your voice.": "voice/348e5854.mp3",
    "hello. i hope your day is going all right.": "voice/a6bc12f4.mp3",
    "i need to stop by the store on the way home.": "voice/45e98a74.mp3",
    "could you pick up some milk and bread?": "voice/8057f828.mp3",
    "i am heading to the post office after this.": "voice/9bdb4258.mp3",
    "do we still need coffee, or did you already get some?": "voice/e3496d50.mp3",
    "i will drop the package off before dinner.": "voice/71be4f14.mp3",
    "can you grab the dry cleaning if you are nearby?": "voice/ad59b86d.mp3",
    "i sent the notes from the meeting this morning.": "voice/dbcb362c.mp3",
    "i can take a call in about ten minutes.": "voice/45fbcfcc.mp3",
    "the update is ready whenever you want to look at it.": "voice/f3aee9b5.mp3",
    "i moved the meeting to three, so we have a little more time.": "voice/47faedd9.mp3",
    "i will finish this email, and then i am free.": "voice/fe986188.mp3",
    "let me know if you need anything else from me today.": "voice/d7d283f3.mp3",
    "it looks like rain later, so i am bringing a jacket.": "voice/eb6a8d11.mp3",
    "the sun is out, but the wind is pretty strong.": "voice/c4ab4cef.mp3",
    "it is colder than i expected this morning.": "voice/e6ecf0c3.mp3",
    "traffic is slow, and the fog has not lifted yet.": "voice/994fee5a.mp3",
    "it should warm up by the afternoon.": "voice/18d9afcd.mp3",
    "are we still on for dinner tonight?": "voice/36e576af.mp3",
    "i can meet you there a little after six.": "voice/20a105ef.mp3",
    "let us leave around four, so we are not rushing.": "voice/9079713d.mp3",
    "i was thinking we could walk over if the weather holds.": "voice/6a1eeea9.mp3",
    "saturday works better for me than friday.": "voice/4e1fca63.mp3",
    "i will text you when i am about ten minutes away.": "voice/d4e21b48.mp3",
    "hi, i am calling to check whether my appointment is still at two.": "voice/e192129f.mp3",
    "hi, this is june. i am returning your call.": "voice/fb9aa856.mp3",
    "sorry i missed you. call me when you have a minute.": "voice/c1199c19.mp3",
    "i am on the road, so i will keep this short.": "voice/486dcfba.mp3",
    "can i call you back in a few minutes?": "voice/3e938990.mp3",
    "hi, i wanted to confirm that we are still meeting at noon.": "voice/061f98a4.mp3",
    "could i get a coffee with oat milk, please?": "voice/d8bcaa7c.mp3",
    "i will have the vegetable soup and a side salad.": "voice/b413cfc7.mp3",
    "can i add a tea to that order?": "voice/6a1f6eab.mp3",
    "for here, please, and no ice in the water.": "voice/c9e66a54.mp3",
    "could we get the check when you have a minute?": "voice/78756a44.mp3",
    "i would like the sandwich on the lunch special, please.": "voice/f3fe63a7.mp3",
    "work has been busy, but the weekend helped.": "voice/d9e63cc8.mp3",
    "i tried that new place on the corner, and it was really good.": "voice/ba8d185a.mp3",
    "my sister is visiting next week, so the house will be full.": "voice/083da73e.mp3",
    "i have been listening to the album you mentioned.": "voice/6cad7184.mp3",
    "the drive over was easy once i got past the bridge.": "voice/7a8955a1.mp3",
    "i finally finished the book, and the ending surprised me.": "voice/e5ffcf95.mp3",
    "how was your weekend? did you get any rest?": "voice/8d01f7e0.mp3",
    "i keep meaning to tell you about the trip.": "voice/e2d9fc58.mp3",
    "nothing much on my end. how about you?": "voice/745b3bd8.mp3",
    "nice.": "voice/7621bd96.mp3",
    "good.": "voice/1b6ea642.mp3",
    "nice one.": "voice/c4e005b2.mp3",
    "good one.": "voice/842aa816.mp3",
    "that is nice.": "voice/cb003411.mp3",
    "that is good.": "voice/754879e5.mp3",
    "that held.": "voice/e684c2df.mp3",
    "easy.": "voice/9769616f.mp3",
    "nice and easy.": "voice/5a8fba55.mp3",
    "that's it.": "voice/d9cba173.mp3",
    "beautiful resonance.": "voice/6dffff86.mp3",
    "lift the last stressed syllable.": "voice/32ff7038.mp3",
    "let the pitch sit up where mine does.": "voice/cbfa8ae3.mp3",
    "smile a little and keep the tongue forward.": "voice/230b3d40.mp3",
    "smile a little and place it forward.": "voice/9bfbcb80.mp3",
    "start from a light sigh, then the word.": "voice/841c193f.mp3",
    "less push and more air on the last word.": "voice/6feb4cfe.mp3",
    "less push and more air.": "voice/855211ec.mp3",
    "give each word a little more time.": "voice/557dc640.mp3",
    "pitch was right on target.": "voice/384b4806.mp3",
    "resonance was right on target.": "voice/0fac3fe4.mp3",
    "what did you have for breakfast?": "voice/0d7c8ffc.mp3",
    "tell me about your weekend.": "voice/9d0e5025.mp3",
    "what are you looking forward to today?": "voice/89ea3d9f.mp3",
    "how did you sleep last night?": "voice/1240f033.mp3",
    "what is the weather like where you are?": "voice/d980825c.mp3",
    "tell me about a meal you love.": "voice/3377d8b4.mp3",
    "what did you do yesterday?": "voice/11c67493.mp3",
    "who is someone you like talking to?": "voice/6fd9be65.mp3",
    "what is a song you have heard lately?": "voice/c22b1122.mp3",
    "tell me about your morning.": "voice/6edbeeaa.mp3",
    "what is something you want to do this week?": "voice/00627ceb.mp3",
    "how is your day going so far?": "voice/bf9e26da.mp3",
    "what did you wear today?": "voice/6741a572.mp3",
    "tell me about a place you like.": "voice/a9bbdd85.mp3",
    "what is a show you have been watching?": "voice/5f1bcf26.mp3",
    "how do you take your coffee or tea?": "voice/d412fa71.mp3",
    "what is on your mind right now?": "voice/dc778856.mp3",
    "tell me about a friend.": "voice/c85858f8.mp3",
    "what did you cook recently?": "voice/dc6f77da.mp3",
    "where would you like to go next?": "voice/e2ebad3e.mp3",
    "what made you smile today?": "voice/f674979f.mp3",
    "tell me about your evening plans.": "voice/22ca5fde.mp3",
    "what is a book or a story you like?": "voice/e24efe71.mp3",
    "how was the trip in today?": "voice/d7d6e8c5.mp3",
    "what is something you are learning?": "voice/c17329e7.mp3",
    "tell me about your favorite season.": "voice/c0ce2b3d.mp3",
    "what did you do for lunch?": "voice/70d84e6e.mp3",
    "who did you talk to today?": "voice/021adb20.mp3",
    "what is a small win from this week?": "voice/74662fae.mp3",
    "tell me about your home.": "voice/54596683.mp3",
    "what are you having for dinner?": "voice/bc2a9531.mp3",
    "how do you like to spend a sunday?": "voice/e6497f27.mp3",
    "what is a habit you are keeping?": "voice/64a05e3f.mp3",
    "tell me about a pet or a plant you like.": "voice/a0085b1a.mp3",
    "what is the last errand you ran?": "voice/9740bc25.mp3",
    "how are you feeling in your voice today?": "voice/9ce94cfa.mp3",
    "what would you tell a friend about your week?": "voice/83f36812.mp3",
    "tell me about a walk you took.": "voice/cb24e257.mp3",
    "what is something kind you noticed?": "voice/6ec483bb.mp3",
    "what are you grateful for today?": "voice/7ed0f053.mp3",
    "~today": "voice/9ed49faa.mp3",
    "~i'm": "voice/2907ed40.mp3",
    "~checking": "voice/4277dad5.mp3",
    "~in": "voice/fcd1fc42.mp3",
    "~with": "voice/f653c635.mp3",
    "~my": "voice/efdae227.mp3",
    "~voice": "voice/3d60bc15.mp3",
    "~i'll": "voice/e97cd6ad.mp3",
    "~speak": "voice/a1c7f2d5.mp3",
    "~naturally": "voice/a89766c1.mp3",
    "~notice": "voice/66702fed.mp3",
    "~what": "voice/77b1ffbb.mp3",
    "~i": "voice/3c5d4398.mp3",
    "~hear": "voice/d1902179.mp3",
    "~and": "voice/cd8260ca.mp3",
    "~stay": "voice/68f4d954.mp3",
    "~curious": "voice/9d8de9c9.mp3",
    "~mmm": "voice/df609db2.mp3",
    "~maybe": "voice/c5740e2f.mp3",
    "~we": "voice/d7f45445.mp3",
    "~meet": "voice/0494ff82.mp3",
    "~near": "voice/1072661b.mp3",
    "~noon": "voice/8f0ea2ef.mp3",
    "~voo": "voice/8c8779d3.mp3",
    "~glides": "voice/5768ed7f.mp3",
    "~gently": "voice/5c848e40.mp3",
    "~up": "voice/f6ee74e4.mp3",
    "~then": "voice/11f5b7ea.mp3",
    "~down": "voice/041e4311.mp3",
    "~who": "voice/3fa76c43.mp3",
    "~is": "voice/f1d1eaf1.mp3",
    "~arriving": "voice/8ed700ad.mp3",
    "~are": "voice/de8b75e9.mp3",
    "~ready": "voice/041adec8.mp3",
    "~whenever": "voice/b73e428d.mp3",
    "~you": "voice/fec010b0.mp3",
    "~how": "voice/afcc7fa1.mp3",
    "~doing": "voice/8881c9b8.mp3",
    "~all": "voice/c17dd0b8.mp3",
    "~right": "voice/863372f9.mp3",
    "~nina": "voice/67974735.mp3",
    "~needs": "voice/fe473d6e.mp3",
    "~a": "voice/345d3700.mp3",
    "~minute": "voice/cce7580d.mp3",
    "~to": "voice/ddf21f20.mp3",
    "~finish": "voice/bd2ebb8e.mp3",
    "~the": "voice/a93882c0.mp3",
    "~lemon": "voice/38a15eec.mp3",
    "~tea": "voice/e13f96ad.mp3",
    "~minnie": "voice/b6ed97b5.mp3",
    "~may": "voice/f3562fd2.mp3",
    "~me": "voice/d3dab613.mp3",
    "~morning": "voice/b3a1be2b.mp3",
    "~see": "voice/71534044.mp3",
    "~leave": "voice/ad94d274.mp3",
    "~green": "voice/36fb0400.mp3",
    "~key": "voice/0ebc5fa8.mp3",
    "~say": "voice/7d5de084.mp3",
    "~set": "voice/82535b07.mp3",
    "~sat": "voice/725dcf33.mp3",
    "~soft": "voice/2a11fa69.mp3",
    "~soon": "voice/3dfc5396.mp3",
    "~that": "voice/280067e8.mp3",
    "~was": "voice/3396103e.mp3",
    "~very": "voice/a902710d.mp3",
    "~good": "voice/b785aaf4.mp3",
    "~idea": "voice/af8c9246.mp3",
    "~did": "voice/dc8e1212.mp3",
    "~keys": "voice/0d8ae5c1.mp3",
    "~window": "voice/a49365a1.mp3",
    "~can": "voice/9e909431.mp3",
    "~give": "voice/cf8adb10.mp3",
    "~mah": "voice/04564a95.mp3",
    "~by": "voice/e7c50f40.mp3",
    "~stays": "voice/6071d865.mp3",
    "~easy": "voice/280740cf.mp3",
    "~middle": "voice/3d5badec.mp3",
    "~one": "voice/beedca2b.mp3",
    "~step": "voice/69ea4d8b.mp3",
    "~more": "voice/613159b4.mp3",
    "~back": "voice/d92d5dee.mp3",
    "~center": "voice/f97a0850.mp3",
    "~finished": "voice/db8e808f.mp3",
    "~message": "voice/3c5007d8.mp3",
    "~checked": "voice/81750ec2.mp3",
    "~address": "voice/42d5f0bf.mp3",
    "~sent": "voice/980142c3.mp3",
    "~it": "voice/f2d1ec84.mp3",
    "~this": "voice/1f13e175.mp3",
    "~call": "voice/de94e525.mp3",
    "~little": "voice/bcffe2e5.mp3",
    "~later": "voice/ca7001d5.mp3",
    "~already": "voice/f30f8893.mp3",
    "~asked": "voice/f27831c7.mp3",
    "~anna": "voice/33262e97.mp3",
    "~about": "voice/56a433ea.mp3",
    "~our": "voice/d630d44d.mp3",
    "~early": "voice/1a1debf0.mp3",
    "~appointment": "voice/ec2cc2a6.mp3",
    "~really": "voice/cc72d6b2.mp3",
    "~need": "voice/167b69e9.mp3",
    "~earlier": "voice/8de81db7.mp3",
    "~no": "voice/fde346f6.mp3",
    "~don't": "voice/ad5620c9.mp3",
    "~think": "voice/0a2b0e8f.mp3",
    "~belongs": "voice/037942c3.mp3",
    "~over": "voice/1033f263.mp3",
    "~there": "voice/e4da9ca9.mp3",
    "~could": "voice/42f5baf2.mp3",
    "~come": "voice/ceac43b5.mp3",
    "~here": "voice/d2b076b7.mp3",
    "~for": "voice/d9ba72c4.mp3",
    "~moment": "voice/83123899.mp3",
    "~thought": "voice/f742e79e.mp3",
    "~were": "voice/30c74fd0.mp3",
    "~meeting": "voice/0deede1e.mp3",
    "~after": "voice/45079f65.mp3",
    "~lunch": "voice/855ae0ab.mp3",
    "~wanted": "voice/c0ce7712.mp3",
    "~blue": "voice/7f5034b1.mp3",
    "~where": "voice/74e77504.mp3",
    "~still": "voice/be51a73d.mp3",
    "~on": "voice/dce0d46c.mp3",
    "~table": "voice/4e8d863b.mp3",
    "~found": "voice/173e56cb.mp3",
    "~brought": "voice/ea5840f2.mp3",
    "~tickets": "voice/b01fb04e.mp3",
    "~charger": "voice/a10a5f6d.mp3",
    "~sweater": "voice/829083ac.mp3",
    "~notebook": "voice/4c72c11c.mp3",
    "~oh": "voice/dae0d146.mp3",
    "~that's": "voice/f440efea.mp3",
    "~wonderful": "voice/3964ea51.mp3",
    "~genuinely": "voice/86593669.mp3",
    "~so": "voice/fdea02bb.mp3",
    "~happy": "voice/951e9255.mp3",
    "~understand": "voice/5ca0360f.mp3",
    "~concern": "voice/181039b7.mp3",
    "~recommend": "voice/a8030de1.mp3",
    "~do": "voice/fdc9af10.mp3",
    "~next": "voice/0083960c.mp3",
    "~tessa": "voice/ae8674b7.mp3",
    "~tiny": "voice/b8d30eb7.mp3",
    "~silver": "voice/2989c954.mp3",
    "~tray": "voice/7c344eb1.mp3",
    "~beside": "voice/d22fff7f.mp3",
    "~dana": "voice/21c3dd47.mp3",
    "~told": "voice/0dd13a40.mp3",
    "~lena": "voice/dcb46feb.mp3",
    "~red": "voice/cca9c800.mp3",
    "~note": "voice/67d60cf9.mp3",
    "~sasha": "voice/da221dbd.mp3",
    "~chose": "voice/e6ba8c53.mp3",
    "~scarf": "voice/a66ead8a.mp3",
    "~visit": "voice/d5141e30.mp3",
    "~schedule": "voice/d705f4f0.mp3",
    "~looks": "voice/1d38dcfb.mp3",
    "~like": "voice/f0089712.mp3",
    "~have": "voice/3e1e3d47.mp3",
    "~plenty": "voice/2f5fc831.mp3",
    "~of": "voice/e4e0e104.mp3",
    "~time": "voice/acd9b798.mp3",
    "~email": "voice/56455ed3.mp3",
    "~make": "voice/d3cfc23b.mp3",
    "~some": "voice/19009685.mp3",
    "~take": "voice/273aa402.mp3",
    "~short": "voice/2ec9ff69.mp3",
    "~break": "voice/f4f37ac4.mp3",
    "~hey": "voice/a5e474c9.mp3",
    "~way": "voice/29960080.mp3",
    "~now": "voice/2dc7fd13.mp3",
    "~pick": "voice/1d180d44.mp3",
    "~anything": "voice/8b9bec43.mp3",
    "~hi": "voice/dbd406e6.mp3",
    "~it's": "voice/ff263c5e.mp3",
    "~has": "voice/b3d9fd77.mp3",
    "~your": "voice/ca5a6166.mp3",
    "~day": "voice/f1a1bad9.mp3",
    "~been": "voice/707ce337.mp3",
    "~calling": "voice/fb98dddb.mp3",
    "~check": "voice/4cb1df83.mp3",
    "~whether": "voice/2920b1d6.mp3",
    "~at": "voice/e2be4b9c.mp3",
    "~three": "voice/a8bd2b4f.mp3",
    "~get": "voice/56f85253.mp3",
    "~vegetable": "voice/ac0222d4.mp3",
    "~sandwich": "voice/c67e74d8.mp3",
    "~please": "voice/6f8eb8f7.mp3",
    "~iced": "voice/51b4b8b8.mp3",
    "~first": "voice/bfac0575.mp3",
    "~draft": "voice/b48ef7c8.mp3",
    "~waiting": "voice/db227d2c.mp3",
    "~answer": "voice/762797d3.mp3",
    "~send": "voice/88012993.mp3",
    "~final": "voice/98b8b9d3.mp3",
    "~version": "voice/ff9097cb.mp3",
    "~weather": "voice/3132b817.mp3",
    "~finally": "voice/a0c772bc.mp3",
    "~changed": "voice/1cfe715f.mp3",
    "~had": "voice/c0da11ee.mp3",
    "~chance": "voice/c51a3bdd.mp3",
    "~outside": "voice/4de4a780.mp3",
    "~something": "voice/76142fcf.mp3",
    "~unexpectedly": "voice/b6a97589.mp3",
    "~funny": "voice/8971d9ff.mp3",
    "~happened": "voice/5c4fa914.mp3",
    "~while": "voice/e48b5bda.mp3",
    "~getting": "voice/1155da1b.mp3",
    "~when": "voice/61a8e2bd.mp3",
    "~rain": "voice/ed7ee2f7.mp3",
    "~stopped": "voice/cbd26802.mp3",
    "~street": "voice/943ea3ca.mp3",
    "~looked": "voice/9b6b431b.mp3",
    "~brighter": "voice/195155fa.mp3",
    "~everyone": "voice/2204af24.mp3",
    "~stepped": "voice/4404a6b8.mp3",
    "~once": "voice/fa64af68.mp3",
    "~left": "voice/dfa0ecec.mp3",
    "~bag": "voice/12731dbd.mp3",
    "~front": "voice/be39537c.mp3",
    "~door": "voice/2059064d.mp3",
    "~be": "voice/03c53b54.mp3",
    "~going": "voice/f7bbba91.mp3",
    "~pause": "voice/26743b71.mp3",
    "~reset": "voice/a7ef62cc.mp3",
    "~again": "voice/87529e43.mp3",
    "~easily": "voice/0cdfd2d0.mp3",
    "~thanks": "voice/886d812c.mp3",
    "~okay": "voice/a4e3dd3d.mp3",
    "~off": "voice/b002cd46.mp3",
    "~describe": "voice/6c2a1b9c.mp3",
    "~place": "voice/04ebaa90.mp3",
    "~feel": "voice/4e57c789.mp3",
    "~comfortable": "voice/7b878adb.mp3",
    "~explain": "voice/facb6b08.mp3",
    "~why": "voice/35a75c85.mp3",
    "~small": "voice/f9745e38.mp3",
    "~change": "voice/e50fe0e1.mp3",
    "~would": "voice/8f8e4c2e.mp3",
    "~improve": "voice/f9ad9c0f.mp3",
    "~everyday": "voice/82f82c8a.mp3",
    "~routine": "voice/2c89d40f.mp3",
    "~work": "voice/cc74dd9c.mp3",
    "~truth": "voice/64a6208a.mp3",
    "~universally": "voice/7552de95.mp3",
    "~acknowledged": "voice/ef9a1eb9.mp3",
    "~single": "voice/58566605.mp3",
    "~man": "voice/fe564123.mp3",
    "~possession": "voice/63c0e647.mp3",
    "~fortune": "voice/7e63aed2.mp3",
    "~must": "voice/cddc5eec.mp3",
    "~want": "voice/6d5bdbd3.mp3",
    "~wife": "voice/e580cb10.mp3",
    "~clear": "voice/abf57a96.mp3",
    "~expressive": "voice/ad3ae3e7.mp3",
    "~sounding": "voice/7ffca770.mp3",
    "~myself": "voice/98b1cb49.mp3",
    "~choosing": "voice/b5096267.mp3",
    "~know": "voice/62ee55ce.mp3",
    "~find": "voice/6fc886ce.mp3",
    "~comfortably": "voice/67876b5f.mp3",
    "~far": "voice/d9ab683a.mp3",
    "~am": "voice/dbbe4097.mp3",
    "~glad": "voice/f66c5e3f.mp3",
    "~made": "voice/a3e0bfcc.mp3",
    "~just": "voice/509c5b7b.mp3",
    "~got": "voice/5b076329.mp3",
    "~nice": "voice/4fb77518.mp3",
    "~hello": "voice/db0594af.mp3",
    "~hope": "voice/a2ef9283.mp3",
    "~stop": "voice/6df95e61.mp3",
    "~store": "voice/578ad4fa.mp3",
    "~home": "voice/a6acb2e2.mp3",
    "~milk": "voice/108ccade.mp3",
    "~bread": "voice/ebf36c99.mp3",
    "~heading": "voice/784a03e9.mp3",
    "~post": "voice/f8da71b3.mp3",
    "~office": "voice/4a98c70d.mp3",
    "~coffee": "voice/565a0415.mp3",
    "~or": "voice/f0e0f3e8.mp3",
    "~will": "voice/d28fb7b1.mp3",
    "~drop": "voice/cc45cc88.mp3",
    "~package": "voice/0d883abf.mp3",
    "~before": "voice/a78dddea.mp3",
    "~dinner": "voice/fd0b9469.mp3",
    "~grab": "voice/52025103.mp3",
    "~dry": "voice/f976e66a.mp3",
    "~cleaning": "voice/78783ab6.mp3",
    "~if": "voice/04d208da.mp3",
    "~nearby": "voice/8db2f326.mp3",
    "~notes": "voice/fff5bd3e.mp3",
    "~from": "voice/f5728119.mp3",
    "~ten": "voice/d23f7f10.mp3",
    "~minutes": "voice/0e304e5a.mp3",
    "~update": "voice/c31c81e0.mp3",
    "~look": "voice/6c14778a.mp3",
    "~moved": "voice/625bfeec.mp3",
    "~free": "voice/095a9baf.mp3",
    "~let": "voice/532e0c86.mp3",
    "~else": "voice/940ee464.mp3",
    "~bringing": "voice/7735c629.mp3",
    "~jacket": "voice/5b5dcd17.mp3",
    "~sun": "voice/8c2c5b55.mp3",
    "~out": "voice/d030cadb.mp3",
    "~but": "voice/0f5503f0.mp3",
    "~wind": "voice/d6943b2b.mp3",
    "~pretty": "voice/5978a991.mp3",
    "~strong": "voice/e7a5e8e6.mp3",
    "~colder": "voice/69c2ac30.mp3",
    "~than": "voice/12004546.mp3",
    "~expected": "voice/4a804dfd.mp3",
    "~traffic": "voice/d4e7fcf2.mp3",
    "~slow": "voice/9334bccc.mp3",
    "~fog": "voice/e6ba873b.mp3",
    "~not": "voice/2ec7fea6.mp3",
    "~lifted": "voice/1699c2e1.mp3",
    "~yet": "voice/03cf2319.mp3",
    "~should": "voice/614a15a6.mp3",
    "~warm": "voice/843deaf4.mp3",
    "~afternoon": "voice/254b95d3.mp3",
    "~tonight": "voice/abe28de6.mp3",
    "~six": "voice/7e7169cf.mp3",
    "~us": "voice/f9ee799d.mp3",
    "~around": "voice/9d226df8.mp3",
    "~four": "voice/70804c79.mp3",
    "~rushing": "voice/9c83e081.mp3",
    "~thinking": "voice/08b30fa9.mp3",
    "~walk": "voice/6a5759ec.mp3",
    "~holds": "voice/9dfa15ed.mp3",
    "~saturday": "voice/fb1d0eca.mp3",
    "~works": "voice/caf95f3d.mp3",
    "~better": "voice/61b2ed8b.mp3",
    "~friday": "voice/f1fbf28e.mp3",
    "~text": "voice/61dbf8d2.mp3",
    "~away": "voice/0eaf56bf.mp3",
    "~two": "voice/b361e085.mp3",
    "~june": "voice/335337b9.mp3",
    "~returning": "voice/5f7d0c5d.mp3",
    "~sorry": "voice/cc4bcc86.mp3",
    "~missed": "voice/201b6ef4.mp3",
    "~road": "voice/17e97777.mp3",
    "~keep": "voice/125950d4.mp3",
    "~few": "voice/c6a24ff5.mp3",
    "~confirm": "voice/cd69eb13.mp3",
    "~oat": "voice/bfff14df.mp3",
    "~soup": "voice/33ed394e.mp3",
    "~side": "voice/b66b418a.mp3",
    "~salad": "voice/e84e19be.mp3",
    "~add": "voice/c968c298.mp3",
    "~order": "voice/2f056233.mp3",
    "~ice": "voice/219cb70c.mp3",
    "~water": "voice/8c7fb52c.mp3",
    "~special": "voice/0c4f1094.mp3",
    "~busy": "voice/b3e5e664.mp3",
    "~weekend": "voice/0415cb16.mp3",
    "~helped": "voice/c7923c07.mp3",
    "~tried": "voice/d20d2e7b.mp3",
    "~new": "voice/3dd720cd.mp3",
    "~corner": "voice/4a679ea4.mp3",
    "~sister": "voice/e364b85d.mp3",
    "~visiting": "voice/c5f24f58.mp3",
    "~week": "voice/168d3b51.mp3",
    "~house": "voice/490b4e47.mp3",
    "~full": "voice/1634a5c8.mp3",
    "~listening": "voice/ada4d63e.mp3",
    "~album": "voice/8787c0d8.mp3",
    "~mentioned": "voice/177b2920.mp3",
    "~drive": "voice/fc9e0233.mp3",
    "~past": "voice/cd0a8941.mp3",
    "~bridge": "voice/edfb9ed4.mp3",
    "~book": "voice/0597f594.mp3",
    "~ending": "voice/094d4e8a.mp3",
    "~surprised": "voice/aff64466.mp3",
    "~any": "voice/d28268a9.mp3",
    "~rest": "voice/a57eea53.mp3",
    "~meaning": "voice/87572640.mp3",
    "~tell": "voice/79fa33ae.mp3",
    "~trip": "voice/8347e16e.mp3",
    "~nothing": "voice/bb2808b6.mp3",
    "~much": "voice/c1b3a998.mp3",
    "~end": "voice/6fa4d7c6.mp3",
    "~sounded pressed": "voice/49f4cad3.mp3",
    "~sounded pressed and fell into fry": "voice/a122f534.mp3",
    "~sounded pressed and dropped": "voice/2be63e78.mp3",
    "~sounded pressed and sat low in pitch": "voice/bfafb705.mp3",
    "~sounded pressed and went heavy": "voice/7b299b3f.mp3",
    "~sounded pressed and went chesty": "voice/cd840fa4.mp3",
    "~sounded pressed and sounded too big in the throat": "voice/e11e9c42.mp3",
    "~sounded pressed and went breathy": "voice/dc164301.mp3",
    "~fell into fry": "voice/ed59cfcd.mp3",
    "~fell into fry and dropped": "voice/245793a6.mp3",
    "~fell into fry and sat low in pitch": "voice/b373156b.mp3",
    "~fell into fry and went heavy": "voice/5286b435.mp3",
    "~fell into fry and went chesty": "voice/1e252162.mp3",
    "~fell into fry and sounded too big in the throat": "voice/2098e470.mp3",
    "~fell into fry and went breathy": "voice/dfa658ab.mp3",
    "~dropped": "voice/f6b253e9.mp3",
    "~dropped and sat low in pitch": "voice/b845709f.mp3",
    "~dropped and went heavy": "voice/0a7d1079.mp3",
    "~dropped and went chesty": "voice/842ee6ae.mp3",
    "~dropped and sounded too big in the throat": "voice/cb2e749c.mp3",
    "~dropped and went breathy": "voice/0250d61f.mp3",
    "~sat low in pitch": "voice/72263a82.mp3",
    "~sat low in pitch and went heavy": "voice/3136ad64.mp3",
    "~sat low in pitch and went chesty": "voice/63090ac9.mp3",
    "~sat low in pitch and sounded too big in the throat": "voice/f1f6c583.mp3",
    "~sat low in pitch and went breathy": "voice/21427d0e.mp3",
    "~went heavy": "voice/066660b8.mp3",
    "~went heavy and went chesty": "voice/09252333.mp3",
    "~went heavy and sounded too big in the throat": "voice/5c3f508d.mp3",
    "~went heavy and went breathy": "voice/c7ed2d1c.mp3",
    "~went chesty": "voice/6bd0f265.mp3",
    "~went chesty and sounded too big in the throat": "voice/205b0978.mp3",
    "~went chesty and went breathy": "voice/a57ff4f3.mp3",
    "~sounded too big in the throat": "voice/62931bef.mp3",
    "~sounded too big in the throat and went breathy": "voice/fbaf0c35.mp3",
    "~went breathy": "voice/35d0ed52.mp3",
    "~is closer to how i say it": "voice/51753685.mp3",
    "~moved toward my voice": "voice/a1280619.mp3",
    "~held this time": "voice/bbdcf0eb.mp3",
    "~keep the end up": "voice/bdb8327b.mp3",
    "~end up on": "voice/95e49de8.mp3",
    "~lift the end of": "voice/c3f21e13.mp3",
    "~up on": "voice/3c70a595.mp3",
    "~pitch up on": "voice/c748222f.mp3",
    "~higher on": "voice/5131ba67.mp3",
    "~ease down on": "voice/e8d1a82e.mp3",
    "~not so high on": "voice/0a7d3919.mp3",
    "~too high on": "voice/f70fbfbc.mp3",
    "~brighter on": "voice/f3e68807.mp3",
    "~more forward on": "voice/f6b1db0e.mp3",
    "~smaller on": "voice/741b88a8.mp3",
    "~easy on": "voice/8575c7e8.mp3",
    "~lighter on": "voice/20d5d081.mp3",
    "~clear the end of": "voice/aea73401.mp3",
    "~keep air through": "voice/9b833361.mp3",
    "~softer on": "voice/efe3465f.mp3",
    "~less air on": "voice/af0f3ed1.mp3",
    "~clearer on": "voice/4b7d292e.mp3",
    "~shape": "voice/ab384812.mp3",
    "~more melody on": "voice/bb90c751.mp3",
    "~not so flat on": "voice/43ad5964.mp3",
    "~louder on": "voice/a35ec70f.mp3",
    "~a little louder on": "voice/86bd474c.mp3",
    "~was quiet": "voice/a6bee1ce.mp3",
    "~slow on": "voice/dd931c4d.mp3",
    "~not so fast on": "voice/a3c1bf07.mp3",
    "~went fast": "voice/27123e97.mp3",
    "~try": "voice/c96ecf1a.mp3",
    "~did not land": "voice/6454e0d8.mp3",
    "~once more": "voice/fd4c05e9.mp3",
    "~phrases": "voice/7cb8eb2d.mp3",
    "~held": "voice/e5837502.mp3",
    "~had a note": "voice/e60d0223.mp3",
    "~too noisy to coach": "voice/2020773e.mp3",
    "~0": "voice/855db683.mp3",
    "~1": "voice/845db4f0.mp3",
    "~2": "voice/875db9a9.mp3",
    "~3": "voice/865db816.mp3",
    "~4": "voice/895dbccf.mp3",
    "~5": "voice/885dbb3c.mp3",
    "~6": "voice/8b5dbff5.mp3",
    "~7": "voice/8a5dbe62.mp3",
    "~8": "voice/8d5dc31b.mp3",
    "~9": "voice/8c5dc188.mp3",
    "~10": "voice/1f838a40.mp3",
    "~11": "voice/20838bd3.mp3",
    "~12": "voice/21838d66.mp3",
    "~13": "voice/22838ef9.mp3",
    "~14": "voice/2383908c.mp3",
    "~15": "voice/2483921f.mp3",
    "~16": "voice/258393b2.mp3",
    "~17": "voice/26839545.mp3",
    "~18": "voice/278396d8.mp3",
    "~19": "voice/2883986b.mp3",
    "~20": "voice/b18b2bdb.mp3",
    "~21": "voice/b08b2a48.mp3",
    "~22": "voice/b38b2f01.mp3",
    "~23": "voice/b28b2d6e.mp3",
    "~24": "voice/b58b3227.mp3",
    "~25": "voice/b48b3094.mp3",
    "~26": "voice/b78b354d.mp3",
    "~27": "voice/b68b33ba.mp3",
    "~28": "voice/a98b1f43.mp3",
    "~29": "voice/a88b1db0.mp3",
    "~30": "voice/ab88e3d2.mp3",
    "~31": "voice/ac88e565.mp3",
    "~32": "voice/a988e0ac.mp3",
    "~33": "voice/aa88e23f.mp3",
    "~34": "voice/a788dd86.mp3",
    "~35": "voice/a888df19.mp3",
    "~36": "voice/a588da60.mp3",
    "~37": "voice/a688dbf3.mp3",
    "~38": "voice/b388f06a.mp3",
    "~39": "voice/b488f1fd.mp3",
    "~40": "voice/3d90856d.mp3",
    "~41": "voice/3c9083da.mp3",
    "~42": "voice/3b908247.mp3",
    "~43": "voice/3a9080b4.mp3",
    "~44": "voice/39907f21.mp3",
    "~45": "voice/38907d8e.mp3",
    "~46": "voice/37907bfb.mp3",
    "~47": "voice/36907a68.mp3",
    "~48": "voice/359078d5.mp3",
    "~49": "voice/34907742.mp3",
    "~50": "voice/b78d73e4.mp3",
    "~51": "voice/b88d7577.mp3",
    "~52": "voice/b98d770a.mp3",
    "~53": "voice/ba8d789d.mp3",
    "~54": "voice/b38d6d98.mp3",
    "~55": "voice/b48d6f2b.mp3",
    "~56": "voice/b58d70be.mp3",
    "~57": "voice/b68d7251.mp3",
    "~58": "voice/af8d674c.mp3",
    "~59": "voice/b08d68df.mp3",
    "~60": "voice/2994e31f.mp3",
    "~61": "voice/2894e18c.mp3",
    "~62": "voice/2b94e645.mp3",
    "~63": "voice/2a94e4b2.mp3",
    "~64": "voice/2594dcd3.mp3",
    "~65": "voice/2494db40.mp3",
    "~66": "voice/2794dff9.mp3",
    "~67": "voice/2694de66.mp3",
    "~68": "voice/3194efb7.mp3",
    "~69": "voice/3094ee24.mp3",
    "~70": "voice/23929b16.mp3",
    "~71": "voice/24929ca9.mp3",
    "~72": "voice/219297f0.mp3",
    "~73": "voice/22929983.mp3",
    "~74": "voice/2792a162.mp3",
    "~75": "voice/2892a2f5.mp3",
    "~76": "voice/25929e3c.mp3",
    "~77": "voice/26929fcf.mp3",
    "~78": "voice/2b92a7ae.mp3",
    "~79": "voice/2c92a941.mp3",
    "~80": "voice/b59a3cb1.mp3",
    "~81": "voice/b49a3b1e.mp3",
    "~82": "voice/b39a398b.mp3",
    "~83": "voice/b29a37f8.mp3",
    "~84": "voice/b99a42fd.mp3",
    "~85": "voice/b89a416a.mp3",
    "~86": "voice/b79a3fd7.mp3",
    "~87": "voice/b69a3e44.mp3",
    "~88": "voice/ad9a3019.mp3",
    "~89": "voice/ac9a2e86.mp3",
    "~90": "voice/af97f4a8.mp3",
    "~91": "voice/b097f63b.mp3",
    "~92": "voice/b197f7ce.mp3",
    "~93": "voice/b297f961.mp3",
    "~94": "voice/b397faf4.mp3",
    "~95": "voice/b497fc87.mp3",
    "~96": "voice/b597fe1a.mp3",
    "~97": "voice/b697ffad.mp3",
    "~98": "voice/a797e810.mp3",
    "~99": "voice/a897e9a3.mp3",
    "~100": "voice/0c12ee50.mp3",
    "~101": "voice/0d12efe3.mp3",
    "~102": "voice/0e12f176.mp3",
    "~103": "voice/0f12f309.mp3",
    "~104": "voice/1012f49c.mp3",
    "~105": "voice/1112f62f.mp3",
    "~106": "voice/1212f7c2.mp3",
    "~107": "voice/1312f955.mp3",
    "~108": "voice/1412fae8.mp3",
    "~109": "voice/1512fc7b.mp3",
    "~110": "voice/12153659.mp3",
    "~111": "voice/111534c6.mp3",
    "~112": "voice/10153333.mp3",
    "~113": "voice/0f1531a0.mp3",
    "~114": "voice/16153ca5.mp3",
    "~115": "voice/15153b12.mp3",
    "~116": "voice/1415397f.mp3",
    "~117": "voice/131537ec.mp3",
    "~118": "voice/1a1542f1.mp3",
    "~119": "voice/1915415e.mp3",
    "~120": "voice/18177e62.mp3",
    "~121": "voice/19177ff5.mp3",
    "~122": "voice/16177b3c.mp3",
    "~123": "voice/17177ccf.mp3",
    "~124": "voice/14177816.mp3",
    "~125": "voice/151779a9.mp3",
    "~126": "voice/121774f0.mp3",
    "~127": "voice/13177683.mp3",
    "~128": "voice/20178afa.mp3",
    "~129": "voice/21178c8d.mp3",
    "~130": "voice/1e19c66b.mp3",
    "~131": "voice/1d19c4d8.mp3",
    "~132": "voice/2019c991.mp3",
    "~133": "voice/1f19c7fe.mp3",
    "~134": "voice/2219ccb7.mp3",
    "~135": "voice/2119cb24.mp3",
    "~136": "voice/2419cfdd.mp3",
    "~137": "voice/2319ce4a.mp3",
    "~138": "voice/1619b9d3.mp3",
    "~139": "voice/1519b840.mp3",
    "~140": "voice/a41cd7f4.mp3",
    "~141": "voice/a51cd987.mp3",
    "~142": "voice/a61cdb1a.mp3",
    "~143": "voice/a71cdcad.mp3",
    "~144": "voice/a01cd1a8.mp3",
    "~145": "voice/a11cd33b.mp3",
    "~146": "voice/a21cd4ce.mp3",
    "~147": "voice/a31cd661.mp3",
    "~148": "voice/9c1ccb5c.mp3",
    "~149": "voice/9d1cccef.mp3",
    "~150": "voice/aa1f1ffd.mp3",
    "~151": "voice/a91f1e6a.mp3",
    "~152": "voice/a81f1cd7.mp3",
    "~153": "voice/a71f1b44.mp3",
    "~154": "voice/a61f19b1.mp3",
    "~155": "voice/a51f181e.mp3",
    "~156": "voice/a41f168b.mp3",
    "~157": "voice/a31f14f8.mp3",
    "~158": "voice/a21f1365.mp3",
    "~159": "voice/a11f11d2.mp3",
    "~160": "voice/902135a6.mp3",
    "~161": "voice/91213739.mp3",
    "~162": "voice/8e213280.mp3",
    "~163": "voice/8f213413.mp3",
    "~164": "voice/94213bf2.mp3",
    "~165": "voice/95213d85.mp3",
    "~166": "voice/922138cc.mp3",
    "~167": "voice/93213a5f.mp3",
    "~168": "voice/9821423e.mp3",
    "~169": "voice/992143d1.mp3",
    "~170": "voice/1624472f.mp3",
    "~171": "voice/1524459c.mp3",
    "~172": "voice/18244a55.mp3",
    "~173": "voice/172448c2.mp3",
    "~174": "voice/122440e3.mp3",
    "~175": "voice/11243f50.mp3",
    "~176": "voice/14244409.mp3",
    "~177": "voice/13244276.mp3",
    "~178": "voice/1e2453c7.mp3",
    "~179": "voice/1d245234.mp3",
    "~180": "voice/1c268f38.mp3",
    "~181": "voice/1d2690cb.mp3",
    "~182": "voice/1e26925e.mp3",
    "~183": "voice/1f2693f1.mp3",
    "~184": "voice/20269584.mp3",
    "~185": "voice/21269717.mp3",
    "~186": "voice/222698aa.mp3",
    "~187": "voice/23269a3d.mp3",
    "~188": "voice/142682a0.mp3",
    "~189": "voice/15268433.mp3",
    "~190": "voice/2228d741.mp3",
    "~191": "voice/2128d5ae.mp3",
    "~192": "voice/2028d41b.mp3",
    "~193": "voice/1f28d288.mp3",
    "~194": "voice/2628dd8d.mp3",
    "~195": "voice/2528dbfa.mp3",
    "~196": "voice/2428da67.mp3",
    "~197": "voice/2328d8d4.mp3",
    "~198": "voice/1a28caa9.mp3",
    "~199": "voice/1928c916.mp3",
    "listen.": "voice/c69b9818.mp3",
    "try it again with me.": "voice/2cdd74a9.mp3",
    "keep the end up.": "voice/8a05bd4b.mp3",
    "'today' is closer to how i say it.": "voice/eddbf00c.mp3",
    "'i\u2019m' is closer to how i say it.": "voice/84f73f18.mp3",
    "'checking' is closer to how i say it.": "voice/c88b8abd.mp3",
    "'in' is closer to how i say it.": "voice/94bc56a2.mp3",
    "'with' is closer to how i say it.": "voice/df1f69b5.mp3",
    "'my' is closer to how i say it.": "voice/e48839af.mp3",
    "'voice' is closer to how i say it.": "voice/f16280df.mp3",
    "'i\u2019ll' is closer to how i say it.": "voice/3681139b.mp3",
    "'speak' is closer to how i say it.": "voice/2d41ca07.mp3",
    "'naturally' is closer to how i say it.": "voice/3b4ff113.mp3",
    "'notice' is closer to how i say it.": "voice/68f328e9.mp3",
    "'what' is closer to how i say it.": "voice/1bc1b243.mp3",
    "'i' is closer to how i say it.": "voice/6f099676.mp3",
    "'hear' is closer to how i say it.": "voice/d9dd3ec5.mp3",
    "'and' is closer to how i say it.": "voice/bcc9cbd4.mp3",
    "'stay' is closer to how i say it.": "voice/a85b04e0.mp3",
    "'curious' is closer to how i say it.": "voice/186055f3.mp3",
    "'maybe' is closer to how i say it.": "voice/3ccc8b1d.mp3",
    "'we' is closer to how i say it.": "voice/f23d3545.mp3",
    "'meet' is closer to how i say it.": "voice/105ada36.mp3",
    "'near' is closer to how i say it.": "voice/50f394b7.mp3",
    "'noon' is closer to how i say it.": "voice/a985b5b7.mp3",
    "'voo' is closer to how i say it.": "voice/51d59999.mp3",
    "'glides' is closer to how i say it.": "voice/aebbb473.mp3",
    "'gently' is closer to how i say it.": "voice/713b02bc.mp3",
    "'up' is closer to how i say it.": "voice/5296d400.mp3",
    "'then' is closer to how i say it.": "voice/88231852.mp3",
    "'down' is closer to how i say it.": "voice/61f44fa1.mp3",
    "'who' is closer to how i say it.": "voice/d51fa16d.mp3",
    "'is' is closer to how i say it.": "voice/dc75711d.mp3",
    "'arriving' is closer to how i say it.": "voice/a110642d.mp3",
    "'are' is closer to how i say it.": "voice/84ce9b67.mp3",
    "'ready' is closer to how i say it.": "voice/05e34d1e.mp3",
    "'whenever' is closer to how i say it.": "voice/f10d1ff1.mp3",
    "'you' is closer to how i say it.": "voice/0ef7d0a2.mp3",
    "'how' is closer to how i say it.": "voice/64db504f.mp3",
    "'doing' is closer to how i say it.": "voice/91307a46.mp3",
    "'all' is closer to how i say it.": "voice/8c19c9de.mp3",
    "'right' is closer to how i say it.": "voice/249bb543.mp3",
    "'nina' is closer to how i say it.": "voice/0e670355.mp3",
    "'needs' is closer to how i say it.": "voice/b9a08034.mp3",
    "'a' is closer to how i say it.": "voice/1bf575fe.mp3",
    "'minute' is closer to how i say it.": "voice/1a8a3e25.mp3",
    "'to' is closer to how i say it.": "voice/32a40fe0.mp3",
    "'finish' is closer to how i say it.": "voice/2d45cfaa.mp3",
    "'the' is closer to how i say it.": "voice/4f01af86.mp3",
    "'lemon' is closer to how i say it.": "voice/95d882a6.mp3",
    "'tea' is closer to how i say it.": "voice/c7e1d62f.mp3",
    "'minnie' is closer to how i say it.": "voice/76cee219.mp3",
    "'may' is closer to how i say it.": "voice/b6431bf0.mp3",
    "'me' is closer to how i say it.": "voice/ecc9f593.mp3",
    "'morning' is closer to how i say it.": "voice/b901d991.mp3",
    "'see' is closer to how i say it.": "voice/a04c1c1a.mp3",
    "'leave' is closer to how i say it.": "voice/b83e6e3e.mp3",
    "'green' is closer to how i say it.": "voice/6a2167ea.mp3",
    "'key' is closer to how i say it.": "voice/81fe1ad6.mp3",
    "'say' is closer to how i say it.": "voice/17ee4fc2.mp3",
    "'set' is closer to how i say it.": "voice/e246a7b1.mp3",
    "'sat' is closer to how i say it.": "voice/a930976d.mp3",
    "'soft' is closer to how i say it.": "voice/63f871a5.mp3",
    "'soon' is closer to how i say it.": "voice/14494ee2.mp3",
    "'that' is closer to how i say it.": "voice/36834594.mp3",
    "'was' is closer to how i say it.": "voice/74c12df4.mp3",
    "'very' is closer to how i say it.": "voice/2fd3b3cd.mp3",
    "'good' is closer to how i say it.": "voice/1007b684.mp3",
    "'idea' is closer to how i say it.": "voice/659b43fa.mp3",
    "'did' is closer to how i say it.": "voice/9e773e60.mp3",
    "'keys' is closer to how i say it.": "voice/e1d3777d.mp3",
    "'window' is closer to how i say it.": "voice/1682420d.mp3",
    "'can' is closer to how i say it.": "voice/d272e253.mp3",
    "'give' is closer to how i say it.": "voice/840ea4fc.mp3",
    "'mah' is closer to how i say it.": "voice/02cebc5f.mp3",
    "'by' is closer to how i say it.": "voice/f8fb8934.mp3",
    "'stays' is closer to how i say it.": "voice/22d92c8f.mp3",
    "'easy' is closer to how i say it.": "voice/2b0546ff.mp3",
    "'middle' is closer to how i say it.": "voice/fa4eaa58.mp3",
    "'one' is closer to how i say it.": "voice/862c3d21.mp3",
    "'step' is closer to how i say it.": "voice/ea36612b.mp3",
    "'more' is closer to how i say it.": "voice/49d800ac.mp3",
    "'back' is closer to how i say it.": "voice/7410ff8e.mp3",
    "'center' is closer to how i say it.": "voice/d2fdfb30.mp3",
    "'finished' is closer to how i say it.": "voice/3659cd7f.mp3",
    "'message' is closer to how i say it.": "voice/bdee17be.mp3",
    "'checked' is closer to how i say it.": "voice/c539afcc.mp3",
    "'address' is closer to how i say it.": "voice/406fc3c1.mp3",
    "'sent' is closer to how i say it.": "voice/75422863.mp3",
    "'it' is closer to how i say it.": "voice/3ec21370.mp3",
    "'this' is closer to how i say it.": "voice/305f2ba1.mp3",
    "'call' is closer to how i say it.": "voice/7a071add.mp3",
    "'little' is closer to how i say it.": "voice/5d22befd.mp3",
    "'later' is closer to how i say it.": "voice/7cf30b0f.mp3",
    "'already' is closer to how i say it.": "voice/2db238e5.mp3",
    "'asked' is closer to how i say it.": "voice/ef7aa3bd.mp3",
    "'anna' is closer to how i say it.": "voice/b526853b.mp3",
    "'about' is closer to how i say it.": "voice/a9eb0784.mp3",
    "'our' is closer to how i say it.": "voice/855c204f.mp3",
    "'early' is closer to how i say it.": "voice/c2e45fc6.mp3",
    "'appointment' is closer to how i say it.": "voice/180f5110.mp3",
    "'really' is closer to how i say it.": "voice/9fd26a5e.mp3",
    "'need' is closer to how i say it.": "voice/4ff1d219.mp3",
    "'earlier' is closer to how i say it.": "voice/4f2de061.mp3",
    "'no' is closer to how i say it.": "voice/c4529b4e.mp3",
    "'don\u2019t' is closer to how i say it.": "voice/e57e89e5.mp3",
    "'think' is closer to how i say it.": "voice/1e6d123d.mp3",
    "'belongs' is closer to how i say it.": "voice/0fe483e5.mp3",
    "'over' is closer to how i say it.": "voice/2a735d73.mp3",
    "'there' is closer to how i say it.": "voice/b29942af.mp3",
    "'could' is closer to how i say it.": "voice/5663607c.mp3",
    "'come' is closer to how i say it.": "voice/a53f80d9.mp3",
    "'here' is closer to how i say it.": "voice/4ec7a89f.mp3",
    "'for' is closer to how i say it.": "voice/e7633d36.mp3",
    "'moment' is closer to how i say it.": "voice/8a22d25d.mp3",
    "'thought' is closer to how i say it.": "voice/62a0babc.mp3",
    "'were' is closer to how i say it.": "voice/f3651e24.mp3",
    "'meeting' is closer to how i say it.": "voice/a5e69028.mp3",
    "'after' is closer to how i say it.": "voice/50f60203.mp3",
    "'lunch' is closer to how i say it.": "voice/7fcbce19.mp3",
    "'wanted' is closer to how i say it.": "voice/6765348e.mp3",
    "'blue' is closer to how i say it.": "voice/4e2bdef1.mp3",
    "'where' is closer to how i say it.": "voice/3585c156.mp3",
    "'still' is closer to how i say it.": "voice/abe5d867.mp3",
    "'on' is closer to how i say it.": "voice/7baef364.mp3",
    "'table' is closer to how i say it.": "voice/d7d2026d.mp3",
    "'found' is closer to how i say it.": "voice/95950905.mp3",
    "'brought' is closer to how i say it.": "voice/df20b4bc.mp3",
    "'tickets' is closer to how i say it.": "voice/375d5268.mp3",
    "'charger' is closer to how i say it.": "voice/5d09f963.mp3",
    "'sweater' is closer to how i say it.": "voice/ef42424e.mp3",
    "'notebook' is closer to how i say it.": "voice/06a46ccc.mp3",
    "'oh' is closer to how i say it.": "voice/f1e5b392.mp3",
    "'that\u2019s' is closer to how i say it.": "voice/f870eea8.mp3",
    "'wonderful' is closer to how i say it.": "voice/dacf6143.mp3",
    "'genuinely' is closer to how i say it.": "voice/96469277.mp3",
    "'so' is closer to how i say it.": "voice/d75de177.mp3",
    "'happy' is closer to how i say it.": "voice/cbaa16b7.mp3",
    "'understand' is closer to how i say it.": "voice/645ec897.mp3",
    "'concern' is closer to how i say it.": "voice/f32860f5.mp3",
    "'recommend' is closer to how i say it.": "voice/0ca72653.mp3",
    "'do' is closer to how i say it.": "voice/776e4990.mp3",
    "'next' is closer to how i say it.": "voice/0d74f1c0.mp3",
    "'tessa' is closer to how i say it.": "voice/7c19c985.mp3",
    "'tiny' is closer to how i say it.": "voice/12c42057.mp3",
    "'silver' is closer to how i say it.": "voice/f49b2df8.mp3",
    "'tray' is closer to how i say it.": "voice/364a02bd.mp3",
    "'beside' is closer to how i say it.": "voice/c7501967.mp3",
    "'dana' is closer to how i say it.": "voice/fdf72ac7.mp3",
    "'told' is closer to how i say it.": "voice/d94f8a68.mp3",
    "'lena' is closer to how i say it.": "voice/b0fe678b.mp3",
    "'red' is closer to how i say it.": "voice/90900fc6.mp3",
    "'note' is closer to how i say it.": "voice/e021bf55.mp3",
    "'sasha' is closer to how i say it.": "voice/f631176f.mp3",
    "'chose' is closer to how i say it.": "voice/91907259.mp3",
    "'scarf' is closer to how i say it.": "voice/b3512868.mp3",
    "'visit' is closer to how i say it.": "voice/e3f9a34e.mp3",
    "'schedule' is closer to how i say it.": "voice/5d93fc98.mp3",
    "'looks' is closer to how i say it.": "voice/f5c2b23d.mp3",
    "'like' is closer to how i say it.": "voice/30859b26.mp3",
    "'have' is closer to how i say it.": "voice/af2c8477.mp3",
    "'plenty' is closer to how i say it.": "voice/eba02d6d.mp3",
    "'of' is closer to how i say it.": "voice/9e48d73c.mp3",
    "'time' is closer to how i say it.": "voice/b7d10d84.mp3",
    "'email' is closer to how i say it.": "voice/1632ef05.mp3",
    "'make' is closer to how i say it.": "voice/69484a03.mp3",
    "'some' is closer to how i say it.": "voice/16a155a9.mp3",
    "'take' is closer to how i say it.": "voice/0b6575c6.mp3",
    "'short' is closer to how i say it.": "voice/eaf99787.mp3",
    "'break' is closer to how i say it.": "voice/c36620f6.mp3",
    "'hey' is closer to how i say it.": "voice/e5848a03.mp3",
    "'way' is closer to how i say it.": "voice/72952606.mp3",
    "'now' is closer to how i say it.": "voice/0ebe6059.mp3",
    "'pick' is closer to how i say it.": "voice/dde3f9ec.mp3",
    "'anything' is closer to how i say it.": "voice/f0462a8b.mp3",
    "'hi' is closer to how i say it.": "voice/4e0b75f2.mp3",
    "'it\u2019s' is closer to how i say it.": "voice/eef3c184.mp3",
    "'has' is closer to how i say it.": "voice/e12d1779.mp3",
    "'your' is closer to how i say it.": "voice/fd672d5a.mp3",
    "'day' is closer to how i say it.": "voice/fdd5ce6b.mp3",
    "'been' is closer to how i say it.": "voice/f293a083.mp3",
    "'calling' is closer to how i say it.": "voice/e1c0b869.mp3",
    "'check' is closer to how i say it.": "voice/9c886dd9.mp3",
    "'whether' is closer to how i say it.": "voice/f48afeac.mp3",
    "'at' is closer to how i say it.": "voice/37170388.mp3",
    "'three' is closer to how i say it.": "voice/8e3d5b79.mp3",
    "'get' is closer to how i say it.": "voice/27f38835.mp3",
    "'vegetable' is closer to how i say it.": "voice/34ca46f2.mp3",
    "'sandwich' is closer to how i say it.": "voice/60dc3464.mp3",
    "'please' is closer to how i say it.": "voice/985eac17.mp3",
    "'iced' is closer to how i say it.": "voice/511b2510.mp3",
    "'first' is closer to how i say it.": "voice/69f033bb.mp3",
    "'draft' is closer to how i say it.": "voice/72e36d9e.mp3",
    "'waiting' is closer to how i say it.": "voice/f881abc6.mp3",
    "'answer' is closer to how i say it.": "voice/71479d77.mp3",
    "'send' is closer to how i say it.": "voice/28d889d3.mp3",
    "'final' is closer to how i say it.": "voice/04642555.mp3",
    "'version' is closer to how i say it.": "voice/ddc73b5d.mp3",
    "'weather' is closer to how i say it.": "voice/e46435a1.mp3",
    "'finally' is closer to how i say it.": "voice/1c3e69e2.mp3",
    "'changed' is closer to how i say it.": "voice/40120eb5.mp3",
    "'had' is closer to how i say it.": "voice/c43f9ed4.mp3",
    "'chance' is closer to how i say it.": "voice/55545471.mp3",
    "'outside' is closer to how i say it.": "voice/21aea3c2.mp3",
    "'something' is closer to how i say it.": "voice/77dcebe9.mp3",
    "'unexpectedly' is closer to how i say it.": "voice/6b2ed215.mp3",
    "'funny' is closer to how i say it.": "voice/61a173cd.mp3",
    "'happened' is closer to how i say it.": "voice/1c5c1eb4.mp3",
    "'while' is closer to how i say it.": "voice/e00a9150.mp3",
    "'getting' is closer to how i say it.": "voice/612f6ef1.mp3",
    "'when' is closer to how i say it.": "voice/b33c7aa9.mp3",
    "'rain' is closer to how i say it.": "voice/de9bf123.mp3",
    "'stopped' is closer to how i say it.": "voice/2a4598d0.mp3",
    "'street' is closer to how i say it.": "voice/03611bde.mp3",
    "'looked' is closer to how i say it.": "voice/bd3abcfb.mp3",
    "'brighter' is closer to how i say it.": "voice/2332ed1a.mp3",
    "'everyone' is closer to how i say it.": "voice/cdb2c244.mp3",
    "'stepped' is closer to how i say it.": "voice/4ff8a756.mp3",
    "'once' is closer to how i say it.": "voice/5d73fd28.mp3",
    "'left' is closer to how i say it.": "voice/ed895fe8.mp3",
    "'bag' is closer to how i say it.": "voice/973c69e7.mp3",
    "'front' is closer to how i say it.": "voice/053bdbba.mp3",
    "'door' is closer to how i say it.": "voice/5cdfaf8d.mp3",
    "'be' is closer to how i say it.": "voice/6a8345b0.mp3",
    "'going' is closer to how i say it.": "voice/4f82f49b.mp3",
    "'pause' is closer to how i say it.": "voice/e893fb47.mp3",
    "'reset' is closer to how i say it.": "voice/a38409c2.mp3",
    "'again' is closer to how i say it.": "voice/b6b5d2d1.mp3",
    "'easily' is closer to how i say it.": "voice/22359c04.mp3",
    "'thanks' is closer to how i say it.": "voice/41715688.mp3",
    "'okay' is closer to how i say it.": "voice/02cd93d1.mp3",
    "'off' is closer to how i say it.": "voice/144ee128.mp3",
    "'describe' is closer to how i say it.": "voice/70b0a734.mp3",
    "'place' is closer to how i say it.": "voice/302b1e22.mp3",
    "'feel' is closer to how i say it.": "voice/44aabdf9.mp3",
    "'comfortable' is closer to how i say it.": "voice/8e03ad39.mp3",
    "'explain' is closer to how i say it.": "voice/1ef7e14e.mp3",
    "'why' is closer to how i say it.": "voice/c02e760f.mp3",
    "'small' is closer to how i say it.": "voice/57be0d3e.mp3",
    "'change' is closer to how i say it.": "voice/137934c5.mp3",
    "'would' is closer to how i say it.": "voice/813f8be0.mp3",
    "'improve' is closer to how i say it.": "voice/3a5df629.mp3",
    "'everyday' is closer to how i say it.": "voice/e1db2d06.mp3",
    "'routine' is closer to how i say it.": "voice/1539bce1.mp3",
    "'work' is closer to how i say it.": "voice/003a6a70.mp3",
    "'truth' is closer to how i say it.": "voice/0196c014.mp3",
    "'universally' is closer to how i say it.": "voice/c4e57dbb.mp3",
    "'acknowledged' is closer to how i say it.": "voice/28128bd9.mp3",
    "'single' is closer to how i say it.": "voice/a90186a1.mp3",
    "'man' is closer to how i say it.": "voice/009d604d.mp3",
    "'possession' is closer to how i say it.": "voice/33945a7f.mp3",
    "'fortune' is closer to how i say it.": "voice/536bc6e0.mp3",
    "'must' is closer to how i say it.": "voice/b3115420.mp3",
    "'want' is closer to how i say it.": "voice/dc180e1b.mp3",
    "'wife' is closer to how i say it.": "voice/c3bd94fc.mp3",
    "'clear' is closer to how i say it.": "voice/323d053c.mp3",
    "'expressive' is closer to how i say it.": "voice/3faefcdf.mp3",
    "'sounding' is closer to how i say it.": "voice/b0013a30.mp3",
    "'myself' is closer to how i say it.": "voice/f0450b75.mp3",
    "'choosing' is closer to how i say it.": "voice/2843063f.mp3",
    "'know' is closer to how i say it.": "voice/fdee2aaa.mp3",
    "'find' is closer to how i say it.": "voice/4753d97a.mp3",
    "'comfortably' is closer to how i say it.": "voice/795dfbed.mp3",
    "'far' is closer to how i say it.": "voice/a8c85a38.mp3",
    "'am' is closer to how i say it.": "voice/dd50b1ef.mp3",
    "'glad' is closer to how i say it.": "voice/c701f6d7.mp3",
    "'made' is closer to how i say it.": "voice/62cbd920.mp3",
    "'just' is closer to how i say it.": "voice/40db0fe3.mp3",
    "'got' is closer to how i say it.": "voice/a90e2597.mp3",
    "'nice' is closer to how i say it.": "voice/52bb1544.mp3",
    "'hello' is closer to how i say it.": "voice/2e01cda9.mp3",
    "'hope' is closer to how i say it.": "voice/6f4d8b5f.mp3",
    "'stop' is closer to how i say it.": "voice/30875be1.mp3",
    "'store' is closer to how i say it.": "voice/43f489bc.mp3",
    "'home' is closer to how i say it.": "voice/74c0a162.mp3",
    "'milk' is closer to how i say it.": "voice/65f63c9e.mp3",
    "'bread' is closer to how i say it.": "voice/78068c57.mp3",
    "'heading' is closer to how i say it.": "voice/35deb5ef.mp3",
    "'post' is closer to how i say it.": "voice/a18678df.mp3",
    "'office' is closer to how i say it.": "voice/21c2ad99.mp3",
    "'coffee' is closer to how i say it.": "voice/50cebe7d.mp3",
    "'or' is closer to how i say it.": "voice/a18785c0.mp3",
    "'will' is closer to how i say it.": "voice/37a75e01.mp3",
    "'drop' is closer to how i say it.": "voice/11f20e40.mp3",
    "'package' is closer to how i say it.": "voice/45e87259.mp3",
    "'before' is closer to how i say it.": "voice/5b25394a.mp3",
    "'dinner' is closer to how i say it.": "voice/99766889.mp3",
    "'grab' is closer to how i say it.": "voice/8f1f49d3.mp3",
    "'dry' is closer to how i say it.": "voice/b047a3e4.mp3",
    "'cleaning' is closer to how i say it.": "voice/21242fce.mp3",
    "'if' is closer to how i say it.": "voice/463420da.mp3",
    "'nearby' is closer to how i say it.": "voice/b8247da6.mp3",
    "'notes' is closer to how i say it.": "voice/e3a02da8.mp3",
    "'from' is closer to how i say it.": "voice/7ac396b5.mp3",
    "'ten' is closer to how i say it.": "voice/c299acde.mp3",
    "'minutes' is closer to how i say it.": "voice/ba7cae38.mp3",
    "'update' is closer to how i say it.": "voice/cd56eed4.mp3",
    "'look' is closer to how i say it.": "voice/9afb0796.mp3",
    "'moved' is closer to how i say it.": "voice/63480fee.mp3",
    "'free' is closer to how i say it.": "voice/5889d6db.mp3",
    "'let' is closer to how i say it.": "voice/18ad6b34.mp3",
    "'else' is closer to how i say it.": "voice/9fa22c68.mp3",
    "'bringing' is closer to how i say it.": "voice/bf7a4d1d.mp3",
    "'jacket' is closer to how i say it.": "voice/b4825d5b.mp3",
    "'sun' is closer to how i say it.": "voice/f78601f7.mp3",
    "'out' is closer to how i say it.": "voice/00a998fd.mp3",
    "'but' is closer to how i say it.": "voice/166d4d36.mp3",
    "'wind' is closer to how i say it.": "voice/915fdd13.mp3",
    "'pretty' is closer to how i say it.": "voice/23e9aab5.mp3",
    "'strong' is closer to how i say it.": "voice/0d73f662.mp3",
    "'colder' is closer to how i say it.": "voice/42c89a0c.mp3",
    "'than' is closer to how i say it.": "voice/47797236.mp3",
    "'expected' is closer to how i say it.": "voice/8283d2c5.mp3",
    "'traffic' is closer to how i say it.": "voice/b5beddb8.mp3",
    "'slow' is closer to how i say it.": "voice/287457f4.mp3",
    "'fog' is closer to how i say it.": "voice/917bf9c1.mp3",
    "'not' is closer to how i say it.": "voice/8f17ad58.mp3",
    "'lifted' is closer to how i say it.": "voice/6bb0ee79.mp3",
    "'yet' is closer to how i say it.": "voice/d7b553db.mp3",
    "'should' is closer to how i say it.": "voice/4934b6f2.mp3",
    "'warm' is closer to how i say it.": "voice/05ba2808.mp3",
    "'afternoon' is closer to how i say it.": "voice/ff648179.mp3",
    "'tonight' is closer to how i say it.": "voice/c58e4288.mp3",
    "'six' is closer to how i say it.": "voice/3f1a06f1.mp3",
    "'us' is closer to how i say it.": "voice/df726301.mp3",
    "'around' is closer to how i say it.": "voice/5bccdb20.mp3",
    "'four' is closer to how i say it.": "voice/b063a931.mp3",
    "'rushing' is closer to how i say it.": "voice/845ff11f.mp3",
    "'thinking' is closer to how i say it.": "voice/de030e49.mp3",
    "'walk' is closer to how i say it.": "voice/633becb4.mp3",
    "'holds' is closer to how i say it.": "voice/834e6043.mp3",
    "'saturday' is closer to how i say it.": "voice/a54b004e.mp3",
    "'works' is closer to how i say it.": "voice/5b2c671f.mp3",
    "'better' is closer to how i say it.": "voice/66786c6f.mp3",
    "'friday' is closer to how i say it.": "voice/bdb4edde.mp3",
    "'text' is closer to how i say it.": "voice/731f726e.mp3",
    "'away' is closer to how i say it.": "voice/888ebc9b.mp3",
    "'two' is closer to how i say it.": "voice/121dc58b.mp3",
    "'june' is closer to how i say it.": "voice/b356d6c9.mp3",
    "'returning' is closer to how i say it.": "voice/34fe096f.mp3",
    "'sorry' is closer to how i say it.": "voice/773c0fd4.mp3",
    "'missed' is closer to how i say it.": "voice/db5f1b3c.mp3",
    "'road' is closer to how i say it.": "voice/40c3f6ab.mp3",
    "'keep' is closer to how i say it.": "voice/843b89e0.mp3",
    "'few' is closer to how i say it.": "voice/55efaa4f.mp3",
    "'confirm' is closer to how i say it.": "voice/c2b300d9.mp3",
    "'oat' is closer to how i say it.": "voice/05c33651.mp3",
    "'soup' is closer to how i say it.": "voice/ad46f5c6.mp3",
    "'side' is closer to how i say it.": "voice/9f74535e.mp3",
    "'salad' is closer to how i say it.": "voice/4f35373c.mp3",
    "'add' is closer to how i say it.": "voice/91a3186e.mp3",
    "'order' is closer to how i say it.": "voice/8307af71.mp3",
    "'ice' is closer to how i say it.": "voice/a5541846.mp3",
    "'water' is closer to how i say it.": "voice/56b41b3a.mp3",
    "'special' is closer to how i say it.": "voice/3163e0ee.mp3",
    "'busy' is closer to how i say it.": "voice/7d5251d8.mp3",
    "'weekend' is closer to how i say it.": "voice/8573286c.mp3",
    "'helped' is closer to how i say it.": "voice/c0a54177.mp3",
    "'tried' is closer to how i say it.": "voice/9d88b871.mp3",
    "'new' is closer to how i say it.": "voice/1c110d67.mp3",
    "'corner' is closer to how i say it.": "voice/b4061094.mp3",
    "'sister' is closer to how i say it.": "voice/6af842e9.mp3",
    "'visiting' is closer to how i say it.": "voice/f5df07d0.mp3",
    "'week' is closer to how i say it.": "voice/a60235cd.mp3",
    "'house' is closer to how i say it.": "voice/bd039629.mp3",
    "'full' is closer to how i say it.": "voice/0a05d454.mp3",
    "'listening' is closer to how i say it.": "voice/3b2e3ee4.mp3",
    "'album' is closer to how i say it.": "voice/335c9c8e.mp3",
    "'mentioned' is closer to how i say it.": "voice/5f666662.mp3",
    "'drive' is closer to how i say it.": "voice/5905b76d.mp3",
    "'past' is closer to how i say it.": "voice/f70e1611.mp3",
    "'bridge' is closer to how i say it.": "voice/7cd01834.mp3",
    "'book' is closer to how i say it.": "voice/9c75de30.mp3",
    "'ending' is closer to how i say it.": "voice/20851f0e.mp3",
    "'surprised' is closer to how i say it.": "voice/62799594.mp3",
    "'any' is closer to how i say it.": "voice/a9c669cf.mp3",
    "'rest' is closer to how i say it.": "voice/ac3ccddb.mp3",
    "'meaning' is closer to how i say it.": "voice/aca78f26.mp3",
    "'tell' is closer to how i say it.": "voice/a0f97d42.mp3",
    "'trip' is closer to how i say it.": "voice/9613fa96.mp3",
    "'nothing' is closer to how i say it.": "voice/e8bf37a4.mp3",
    "'much' is closer to how i say it.": "voice/189620b4.mp3",
    "'end' is closer to how i say it.": "voice/645286e8.mp3",
    "that 'today' moved toward my voice.": "voice/9db3d631.mp3",
    "that 'voice' moved toward my voice.": "voice/2c4b0ba2.mp3",
    "that 'i' moved toward my voice.": "voice/6cb0852f.mp3",
    "that 'and' moved toward my voice.": "voice/c6286181.mp3",
    "that 'we' moved toward my voice.": "voice/60cddac2.mp3",
    "that 'noon' moved toward my voice.": "voice/cbf984bc.mp3",
    "that 'is' moved toward my voice.": "voice/3b5e6e16.mp3",
    "that 'are' moved toward my voice.": "voice/ff6c8f2e.mp3",
    "that 'you' moved toward my voice.": "voice/33a95d17.mp3",
    "that 'a' moved toward my voice.": "voice/78364747.mp3",
    "that 'minute' moved toward my voice.": "voice/7e78131a.mp3",
    "that 'to' moved toward my voice.": "voice/041eb047.mp3",
    "that 'the' moved toward my voice.": "voice/d219e637.mp3",
    "that 'lemon' moved toward my voice.": "voice/0bd0a00b.mp3",
    "that 'tea' moved toward my voice.": "voice/211fc03a.mp3",
    "that 'me' moved toward my voice.": "voice/734845c8.mp3",
    "that 'morning' moved toward my voice.": "voice/79dc5e30.mp3",
    "that 'good' moved toward my voice.": "voice/5989c083.mp3",
    "that 'can' moved toward my voice.": "voice/baa6d4e6.mp3",
    "that 'it' moved toward my voice.": "voice/e077b8c3.mp3",
    "that 'this' moved toward my voice.": "voice/36d0e6d2.mp3",
    "that 'call' moved toward my voice.": "voice/08987d22.mp3",
    "that 'later' moved toward my voice.": "voice/2bb1e7f2.mp3",
    "that 'meeting' moved toward my voice.": "voice/d1c3526d.mp3",
    "that 'lunch' moved toward my voice.": "voice/58a24010.mp3",
    "that 'on' moved toward my voice.": "voice/041dc93b.mp3",
    "that 'have' moved toward my voice.": "voice/7c46d804.mp3",
    "that 'hi' moved toward my voice.": "voice/627bcf35.mp3",
    "that 'your' moved toward my voice.": "voice/5ffc1935.mp3",
    "that 'been' moved toward my voice.": "voice/23a1f7b4.mp3",
    "that 'three' moved toward my voice.": "voice/17ebd3bc.mp3",
    "that 'please' moved toward my voice.": "voice/f97f9b34.mp3",
    "that 'am' moved toward my voice.": "voice/c19dfed4.mp3",
    "that 'will' moved toward my voice.": "voice/818894d6.mp3",
    "that 'dinner' moved toward my voice.": "voice/7895a10e.mp3",
    "that 'minutes' moved toward my voice.": "voice/e51ca0f1.mp3",
    "'today' held this time.": "voice/bfc256b4.mp3",
    "'i\u2019m' held this time.": "voice/34be1b90.mp3",
    "'checking' held this time.": "voice/9c6f938b.mp3",
    "'in' held this time.": "voice/92f1ae7e.mp3",
    "'with' held this time.": "voice/b5c73f83.mp3",
    "'my' held this time.": "voice/67d9bcb1.mp3",
    "'voice' held this time.": "voice/4439d1a1.mp3",
    "'i\u2019ll' held this time.": "voice/19779f5d.mp3",
    "'speak' held this time.": "voice/9d1444a9.mp3",
    "'naturally' held this time.": "voice/8f9ca495.mp3",
    "'notice' held this time.": "voice/90e816d7.mp3",
    "'what' held this time.": "voice/24dbdb45.mp3",
    "'i' held this time.": "voice/955190a2.mp3",
    "'hear' held this time.": "voice/0ccd0b93.mp3",
    "'and' held this time.": "voice/7fe9339c.mp3",
    "'stay' held this time.": "voice/de085df8.mp3",
    "'curious' held this time.": "voice/c50fa9f5.mp3",
    "'maybe' held this time.": "voice/b3ddcb6b.mp3",
    "'we' held this time.": "voice/76236f13.mp3",
    "'meet' held this time.": "voice/e0993262.mp3",
    "'near' held this time.": "voice/ab657619.mp3",
    "'noon' held this time.": "voice/09bcd919.mp3",
    "'voo' held this time.": "voice/0a827107.mp3",
    "'glides' held this time.": "voice/a7c04575.mp3",
    "'gently' held this time.": "voice/a669a864.mp3",
    "'up' held this time.": "voice/44f4eb98.mp3",
    "'then' held this time.": "voice/17a4082e.mp3",
    "'down' held this time.": "voice/683cfb8f.mp3",
    "'who' held this time.": "voice/2debe8fb.mp3",
    "'is' held this time.": "voice/1abe7d6b.mp3",
    "'arriving' held this time.": "voice/58027ebb.mp3",
    "'are' held this time.": "voice/5599ad09.mp3",
    "'ready' held this time.": "voice/5c48286a.mp3",
    "'whenever' held this time.": "voice/580d2fdf.mp3",
    "'you' held this time.": "voice/4e1e1c7e.mp3",
    "'how' held this time.": "voice/e2c63751.mp3",
    "'doing' held this time.": "voice/14c4bd72.mp3",
    "'all' held this time.": "voice/b14a212a.mp3",
    "'right' held this time.": "voice/70ece445.mp3",
    "'nina' held this time.": "voice/5e535323.mp3",
    "'needs' held this time.": "voice/003b3ffc.mp3",
    "'a' held this time.": "voice/f7dee44a.mp3",
    "'minute' held this time.": "voice/87ff0673.mp3",
    "'to' held this time.": "voice/316e7ef8.mp3",
    "'finish' held this time.": "voice/6744d946.mp3",
    "'the' held this time.": "voice/e9928cb2.mp3",
    "'lemon' held this time.": "voice/b3af8dd2.mp3",
    "'tea' held this time.": "voice/eac31231.mp3",
    "'minnie' held this time.": "voice/5ff6ca87.mp3",
    "'may' held this time.": "voice/c337db48.mp3",
    "'me' held this time.": "voice/214f3215.mp3",
    "'morning' held this time.": "voice/30c43fff.mp3",
    "'see' held this time.": "voice/877c5e36.mp3",
    "'leave' held this time.": "voice/86acdc8a.mp3",
    "'green' held this time.": "voice/aa32ed86.mp3",
    "'key' held this time.": "voice/4c3c5102.mp3",
    "'say' held this time.": "voice/bf58461e.mp3",
    "'set' held this time.": "voice/ebec4f9f.mp3",
    "'sat' held this time.": "voice/c214cafb.mp3",
    "'soft' held this time.": "voice/db3d20f3.mp3",
    "'soon' held this time.": "voice/f733c3be.mp3",
    "'that' held this time.": "voice/b174d05c.mp3",
    "'was' held this time.": "voice/e917afbc.mp3",
    "'very' held this time.": "voice/6082dedb.mp3",
    "'good' held this time.": "voice/45c0030c.mp3",
    "'idea' held this time.": "voice/d26a6a96.mp3",
    "'did' held this time.": "voice/94568a78.mp3",
    "'keys' held this time.": "voice/2aee9a4b.mp3",
    "'window' held this time.": "voice/d073c51b.mp3",
    "'can' held this time.": "voice/00af8ad5.mp3",
    "'give' held this time.": "voice/b63b3ea4.mp3",
    "'mah' held this time.": "voice/817a0421.mp3",
    "'by' held this time.": "voice/9fd55afc.mp3",
    "'stays' held this time.": "voice/a6554591.mp3",
    "'easy' held this time.": "voice/fcb41bc1.mp3",
    "'middle' held this time.": "voice/890c20d0.mp3",
    "'one' held this time.": "voice/c692440f.mp3",
    "'step' held this time.": "voice/1f33722d.mp3",
    "'more' held this time.": "voice/5b4f2f54.mp3",
    "'back' held this time.": "voice/5329cf1a.mp3",
    "'center' held this time.": "voice/f7d8d088.mp3",
    "'finished' held this time.": "voice/9b782f41.mp3",
    "'message' held this time.": "voice/9725590a.mp3",
    "'checked' held this time.": "voice/29f12774.mp3",
    "'address' held this time.": "voice/8b78c9af.mp3",
    "'sent' held this time.": "voice/81b7c165.mp3",
    "'it' held this time.": "voice/8e6c41c8.mp3",
    "'this' held this time.": "voice/a4598f8f.mp3",
    "'call' held this time.": "voice/0cf9672b.mp3",
    "'little' held this time.": "voice/66e3f0cb.mp3",
    "'later' held this time.": "voice/d2c16111.mp3",
    "'already' held this time.": "voice/11441433.mp3",
    "'asked' held this time.": "voice/aed5de8b.mp3",
    "'anna' held this time.": "voice/104479fd.mp3",
    "'about' held this time.": "voice/b13af60c.mp3",
    "'our' held this time.": "voice/cd18a751.mp3",
    "'early' held this time.": "voice/8385edf2.mp3",
    "'appointment' held this time.": "voice/f0f66868.mp3",
    "'really' held this time.": "voice/6e5482aa.mp3",
    "'need' held this time.": "voice/664f9a87.mp3",
    "'earlier' held this time.": "voice/e683cd4f.mp3",
    "'no' held this time.": "voice/5fb870da.mp3",
    "'don\u2019t' held this time.": "voice/3f7a0733.mp3",
    "'think' held this time.": "voice/9a5baa0b.mp3",
    "'belongs' held this time.": "voice/75a5f533.mp3",
    "'over' held this time.": "voice/e9104075.mp3",
    "'there' held this time.": "voice/6995d7b1.mp3",
    "'could' held this time.": "voice/5eb4f124.mp3",
    "'come' held this time.": "voice/0622dc47.mp3",
    "'here' held this time.": "voice/fe9ba561.mp3",
    "'for' held this time.": "voice/b5955b62.mp3",
    "'moment' held this time.": "voice/ebc40dab.mp3",
    "'thought' held this time.": "voice/ac52d064.mp3",
    "'were' held this time.": "voice/70f9242c.mp3",
    "'meeting' held this time.": "voice/cdad7ea0.mp3",
    "'after' held this time.": "voice/d6bc3505.mp3",
    "'lunch' held this time.": "voice/05d98e87.mp3",
    "'wanted' held this time.": "voice/35db6e1a.mp3",
    "'blue' held this time.": "voice/fba86cdf.mp3",
    "'where' held this time.": "voice/e6b9c482.mp3",
    "'still' held this time.": "voice/aa9c6409.mp3",
    "'on' held this time.": "voice/1ba0c26c.mp3",
    "'table' held this time.": "voice/4ae40bfb.mp3",
    "'found' held this time.": "voice/ef4f83d3.mp3",
    "'brought' held this time.": "voice/f2ccbe64.mp3",
    "'tickets' held this time.": "voice/01aea0e0.mp3",
    "'charger' held this time.": "voice/fb603465.mp3",
    "'sweater' held this time.": "voice/01ae65da.mp3",
    "'notebook' held this time.": "voice/e16e5e74.mp3",
    "'oh' held this time.": "voice/a5d9f46e.mp3",
    "'that\u2019s' held this time.": "voice/93eb1a20.mp3",
    "'wonderful' held this time.": "voice/3533e845.mp3",
    "'genuinely' held this time.": "voice/3f6b5ad9.mp3",
    "'so' held this time.": "voice/ef8047d9.mp3",
    "'happy' held this time.": "voice/f70afc19.mp3",
    "'understand' held this time.": "voice/5b1dc1f9.mp3",
    "'concern' held this time.": "voice/3b0128c3.mp3",
    "'recommend' held this time.": "voice/4d9056d5.mp3",
    "'do' held this time.": "voice/934bd1e8.mp3",
    "'next' held this time.": "voice/0b35c558.mp3",
    "'tessa' held this time.": "voice/40de4553.mp3",
    "'tiny' held this time.": "voice/c8b7dbb9.mp3",
    "'silver' held this time.": "voice/f9178c70.mp3",
    "'tray' held this time.": "voice/5022fb8b.mp3",
    "'beside' held this time.": "voice/799c2709.mp3",
    "'dana' held this time.": "voice/6518dd69.mp3",
    "'told' held this time.": "voice/e5bd48e0.mp3",
    "'lena' held this time.": "voice/6566248d.mp3",
    "'red' held this time.": "voice/d038fdf2.mp3",
    "'note' held this time.": "voice/a43f8723.mp3",
    "'sasha' held this time.": "voice/c9621671.mp3",
    "'chose' held this time.": "voice/1fc730c7.mp3",
    "'scarf' held this time.": "voice/a06022e0.mp3",
    "'visit' held this time.": "voice/79b588da.mp3",
    "'schedule' held this time.": "voice/1d11d410.mp3",
    "'looks' held this time.": "voice/85fc8a0b.mp3",
    "'like' held this time.": "voice/a60f5752.mp3",
    "'have' held this time.": "voice/2d0f30d9.mp3",
    "'plenty' held this time.": "voice/8ff98cfb.mp3",
    "'of' held this time.": "voice/c6a7a5e4.mp3",
    "'time' held this time.": "voice/6ff3080c.mp3",
    "'email' held this time.": "voice/6e0f35d3.mp3",
    "'make' held this time.": "voice/a5fb0d05.mp3",
    "'some' held this time.": "voice/a2dcd797.mp3",
    "'take' held this time.": "voice/351f2ff2.mp3",
    "'short' held this time.": "voice/f7c92d29.mp3",
    "'break' held this time.": "voice/e131b022.mp3",
    "'hey' held this time.": "voice/f6efcd05.mp3",
    "'way' held this time.": "voice/68037032.mp3",
    "'now' held this time.": "voice/b83efac7.mp3",
    "'pick' held this time.": "voice/18276194.mp3",
    "'anything' held this time.": "voice/22806d8d.mp3",
    "'hi' held this time.": "voice/f4d825ce.mp3",
    "'it\u2019s' held this time.": "voice/ba0f240c.mp3",
    "'has' held this time.": "voice/b11d6b67.mp3",
    "'your' held this time.": "voice/6731de76.mp3",
    "'day' held this time.": "voice/48aff46d.mp3",
    "'been' held this time.": "voice/bd739085.mp3",
    "'calling' held this time.": "voice/77a04557.mp3",
    "'check' held this time.": "voice/356aa347.mp3",
    "'whether' held this time.": "voice/a9662954.mp3",
    "'at' held this time.": "voice/3a0ac800.mp3",
    "'three' held this time.": "voice/32923767.mp3",
    "'get' held this time.": "voice/08a21b03.mp3",
    "'vegetable' held this time.": "voice/e26598ce.mp3",
    "'sandwich' held this time.": "voice/8ae9856c.mp3",
    "'please' held this time.": "voice/37c0ec79.mp3",
    "'iced' held this time.": "voice/f9ede468.mp3",
    "'first' held this time.": "voice/8490057d.mp3",
    "'draft' held this time.": "voice/2ca909ea.mp3",
    "'waiting' held this time.": "voice/3fa9d1f2.mp3",
    "'answer' held this time.": "voice/3cf97bd9.mp3",
    "'send' held this time.": "voice/d4480155.mp3",
    "'final' held this time.": "voice/f26cb923.mp3",
    "'version' held this time.": "voice/819a48ab.mp3",
    "'weather' held this time.": "voice/be72ad8f.mp3",
    "'finally' held this time.": "voice/97ae14be.mp3",
    "'changed' held this time.": "voice/97c42e83.mp3",
    "'had' held this time.": "voice/eb9dac9c.mp3",
    "'chance' held this time.": "voice/c7574d5f.mp3",
    "'outside' held this time.": "voice/2eed421e.mp3",
    "'something' held this time.": "voice/5ee85fd7.mp3",
    "'unexpectedly' held this time.": "voice/5c9b14e3.mp3",
    "'funny' held this time.": "voice/23ac1edb.mp3",
    "'happened' held this time.": "voice/484c9b7c.mp3",
    "'while' held this time.": "voice/1aad76a8.mp3",
    "'getting' held this time.": "voice/20431cdf.mp3",
    "'when' held this time.": "voice/20534697.mp3",
    "'rain' held this time.": "voice/ce5a0025.mp3",
    "'stopped' held this time.": "voice/0f260d28.mp3",
    "'street' held this time.": "voice/8b72172a.mp3",
    "'looked' held this time.": "voice/88be99bd.mp3",
    "'brighter' held this time.": "voice/7181d136.mp3",
    "'everyone' held this time.": "voice/2af8d6cc.mp3",
    "'stepped' held this time.": "voice/87f87682.mp3",
    "'once' held this time.": "voice/c242c5a0.mp3",
    "'left' held this time.": "voice/5a004960.mp3",
    "'bag' held this time.": "voice/d6f19889.mp3",
    "'front' held this time.": "voice/6f9c5156.mp3",
    "'door' held this time.": "voice/7ab98d9b.mp3",
    "'be' held this time.": "voice/15f33008.mp3",
    "'going' held this time.": "voice/88de425d.mp3",
    "'pause' held this time.": "voice/02ffcee9.mp3",
    "'reset' held this time.": "voice/a8d3741e.mp3",
    "'again' held this time.": "voice/dfa2443f.mp3",
    "'easily' held this time.": "voice/cfef338c.mp3",
    "'thanks' held this time.": "voice/d2ecc100.mp3",
    "'okay' held this time.": "voice/ae2a873f.mp3",
    "'off' held this time.": "voice/bbb771a0.mp3",
    "'describe' held this time.": "voice/a712b4fc.mp3",
    "'place' held this time.": "voice/0ec584fe.mp3",
    "'feel' held this time.": "voice/517cdee7.mp3",
    "'comfortable' held this time.": "voice/8e448c27.mp3",
    "'explain' held this time.": "voice/e3ee42da.mp3",
    "'why' held this time.": "voice/335ea211.mp3",
    "'small' held this time.": "voice/824ab98a.mp3",
    "'change' held this time.": "voice/dc96ed93.mp3",
    "'would' held this time.": "voice/aebcf2f8.mp3",
    "'improve' held this time.": "voice/93f33917.mp3",
    "'everyday' held this time.": "voice/1d5c8532.mp3",
    "'routine' held this time.": "voice/63c3e2cf.mp3",
    "'work' held this time.": "voice/34ac46c8.mp3",
    "'truth' held this time.": "voice/7069bfdc.mp3",
    "'universally' held this time.": "voice/23b9e37d.mp3",
    "'acknowledged' held this time.": "voice/cd26fd47.mp3",
    "'single' held this time.": "voice/641ba08f.mp3",
    "'man' held this time.": "voice/43cc645b.mp3",
    "'possession' held this time.": "voice/de34d641.mp3",
    "'fortune' held this time.": "voice/b4fca3f8.mp3",
    "'must' held this time.": "voice/26384838.mp3",
    "'want' held this time.": "voice/ab770edd.mp3",
    "'wife' held this time.": "voice/7c380ea4.mp3",
    "'clear' held this time.": "voice/09b22fe4.mp3",
    "'expressive' held this time.": "voice/f19b45a1.mp3",
    "'sounding' held this time.": "voice/3fa18d88.mp3",
    "'myself' held this time.": "voice/9141a843.mp3",
    "'choosing' held this time.": "voice/3c427401.mp3",
    "'know' held this time.": "voice/3518ea46.mp3",
    "'find' held this time.": "voice/0de9ab16.mp3",
    "'comfortably' held this time.": "voice/d341787b.mp3",
    "'far' held this time.": "voice/8c577cb0.mp3",
    "'am' held this time.": "voice/389b65f1.mp3",
    "'glad' held this time.": "voice/9387df39.mp3",
    "'made' held this time.": "voice/6c6cd738.mp3",
    "'just' held this time.": "voice/0829f7e5.mp3",
    "'got' held this time.": "voice/f108d8f9.mp3",
    "'nice' held this time.": "voice/e1e4cfcc.mp3",
    "'hello' held this time.": "voice/f5763f97.mp3",
    "'hope' held this time.": "voice/db457121.mp3",
    "'stop' held this time.": "voice/a0cbbfcf.mp3",
    "'store' held this time.": "voice/b99d3d64.mp3",
    "'home' held this time.": "voice/f62c3b3e.mp3",
    "'milk' held this time.": "voice/ae3076ea.mp3",
    "'bread' held this time.": "voice/88eb1fb9.mp3",
    "'heading' held this time.": "voice/9a4971f1.mp3",
    "'post' held this time.": "voice/e49db9a1.mp3",
    "'office' held this time.": "voice/d95dad07.mp3",
    "'coffee' held this time.": "voice/b4a76f4b.mp3",
    "'or' held this time.": "voice/0c018158.mp3",
    "'will' held this time.": "voice/0a9fcaef.mp3",
    "'drop' held this time.": "voice/d5099ad8.mp3",
    "'package' held this time.": "voice/94cf30c7.mp3",
    "'before' held this time.": "voice/407e9866.mp3",
    "'dinner' held this time.": "voice/8b24dd77.mp3",
    "'grab' held this time.": "voice/2ddc4155.mp3",
    "'dry' held this time.": "voice/435b53ec.mp3",
    "'cleaning' held this time.": "voice/3301ae5a.mp3",
    "'if' held this time.": "voice/f74c38f6.mp3",
    "'nearby' held this time.": "voice/2a0e7ed2.mp3",
    "'notes' held this time.": "voice/3237d720.mp3",
    "'from' held this time.": "voice/4d60c683.mp3",
    "'ten' held this time.": "voice/dc2cca2a.mp3",
    "'minutes' held this time.": "voice/07c878b0.mp3",
    "'update' held this time.": "voice/66339c9c.mp3",
    "'look' held this time.": "voice/65e73bc2.mp3",
    "'moved' held this time.": "voice/0d4a82fa.mp3",
    "'free' held this time.": "voice/1ac34f9d.mp3",
    "'let' held this time.": "voice/45cd00fc.mp3",
    "'else' held this time.": "voice/00572ee0.mp3",
    "'bringing' held this time.": "voice/2ea9116b.mp3",
    "'jacket' held this time.": "voice/4f73631d.mp3",
    "'sun' held this time.": "voice/01592959.mp3",
    "'out' held this time.": "voice/59527ecb.mp3",
    "'but' held this time.": "voice/74c38b62.mp3",
    "'wind' held this time.": "voice/afb86895.mp3",
    "'pretty' held this time.": "voice/60e70283.mp3",
    "'strong' held this time.": "voice/f81b3a3e.mp3",
    "'colder' held this time.": "voice/b43254b4.mp3",
    "'than' held this time.": "voice/a08cfa62.mp3",
    "'expected' held this time.": "voice/df54c793.mp3",
    "'traffic' held this time.": "voice/7a7e8730.mp3",
    "'slow' held this time.": "voice/005b2dbc.mp3",
    "'fog' held this time.": "voice/b1d36baf.mp3",
    "'not' held this time.": "voice/e7ea29d0.mp3",
    "'lifted' held this time.": "voice/7dfff067.mp3",
    "'yet' held this time.": "voice/2c42c69d.mp3",
    "'should' held this time.": "voice/a214e8ce.mp3",
    "'warm' held this time.": "voice/1c58b580.mp3",
    "'afternoon' held this time.": "voice/2c2da967.mp3",
    "'tonight' held this time.": "voice/0a2f8500.mp3",
    "'six' held this time.": "voice/a09ae4df.mp3",
    "'us' held this time.": "voice/8985d9ef.mp3",
    "'around' held this time.": "voice/bd71dd38.mp3",
    "'four' held this time.": "voice/9f04d41f.mp3",
    "'rushing' held this time.": "voice/a4ecfee1.mp3",
    "'thinking' held this time.": "voice/b302b837.mp3",
    "'walk' held this time.": "voice/9fba057c.mp3",
    "'holds' held this time.": "voice/bb2fe545.mp3",
    "'saturday' held this time.": "voice/27869fda.mp3",
    "'works' held this time.": "voice/bcc860e1.mp3",
    "'better' held this time.": "voice/e60d1571.mp3",
    "'friday' held this time.": "voice/7b3f8d2a.mp3",
    "'text' held this time.": "voice/a2732a7a.mp3",
    "'away' held this time.": "voice/33c99a5d.mp3",
    "'two' held this time.": "voice/33223e8d.mp3",
    "'june' held this time.": "voice/b40691b7.mp3",
    "'returning' held this time.": "voice/8fbaec71.mp3",
    "'sorry' held this time.": "voice/8b83ff9c.mp3",
    "'missed' held this time.": "voice/fe2e71e4.mp3",
    "'road' held this time.": "voice/0e31b2ad.mp3",
    "'keep' held this time.": "voice/ceaeecf8.mp3",
    "'few' held this time.": "voice/0b5d4551.mp3",
    "'confirm' held this time.": "voice/91fd5c47.mp3",
    "'oat' held this time.": "voice/daedeebf.mp3",
    "'soup' held this time.": "voice/bc43aff2.mp3",
    "'side' held this time.": "voice/c5a33daa.mp3",
    "'salad' held this time.": "voice/b5ccc5e4.mp3",
    "'add' held this time.": "voice/40a41c7a.mp3",
    "'order' held this time.": "voice/374c5e5f.mp3",
    "'ice' held this time.": "voice/9fcd9772.mp3",
    "'water' held this time.": "voice/43048fd6.mp3",
    "'special' held this time.": "voice/8deef5fa.mp3",
    "'busy' held this time.": "voice/807e9750.mp3",
    "'weekend' held this time.": "voice/ea436d14.mp3",
    "'helped' held this time.": "voice/62b667d9.mp3",
    "'tried' held this time.": "voice/8e58795f.mp3",
    "'new' held this time.": "voice/5ad30309.mp3",
    "'corner' held this time.": "voice/7848315c.mp3",
    "'sister' held this time.": "voice/bd1164d7.mp3",
    "'visiting' held this time.": "voice/30e15a28.mp3",
    "'week' held this time.": "voice/169064db.mp3",
    "'house' held this time.": "voice/d1841917.mp3",
    "'full' held this time.": "voice/70e5cd1c.mp3",
    "'listening' held this time.": "voice/1e2a24ec.mp3",
    "'album' held this time.": "voice/9529a61a.mp3",
    "'mentioned' held this time.": "voice/f8628a3e.mp3",
    "'drive' held this time.": "voice/76b42afb.mp3",
    "'past' held this time.": "voice/0665757f.mp3",
    "'bridge' held this time.": "voice/f56207fc.mp3",
    "'book' held this time.": "voice/d3a37988.mp3",
    "'ending' held this time.": "voice/e365ad9a.mp3",
    "'surprised' held this time.": "voice/f3a7c05c.mp3",
    "'any' held this time.": "voice/846103d1.mp3",
    "'rest' held this time.": "voice/4253349d.mp3",
    "'meaning' held this time.": "voice/de693352.mp3",
    "'tell' held this time.": "voice/3f674e9e.mp3",
    "'trip' held this time.": "voice/1fa514c2.mp3",
    "'nothing' held this time.": "voice/12e0f0ac.mp3",
    "'much' held this time.": "voice/5bfca17c.mp3",
    "'end' held this time.": "voice/7902be60.mp3",
    "today dropped.": "voice/3ba8eabe.mp3",
    "voice dropped.": "voice/1cc851db.mp3",
    "i dropped.": "voice/3eef935c.mp3",
    "and dropped.": "voice/33e459b6.mp3",
    "we dropped.": "voice/3187120b.mp3",
    "noon dropped.": "voice/c6e4fe8d.mp3",
    "is dropped.": "voice/918ab697.mp3",
    "are dropped.": "voice/f97af45f.mp3",
    "you dropped.": "voice/ce1488a4.mp3",
    "a dropped.": "voice/7caf5ff4.mp3",
    "minute dropped.": "voice/6f40d7cb.mp3",
    "to dropped.": "voice/13fd443c.mp3",
    "the dropped.": "voice/6db99524.mp3",
    "lemon dropped.": "voice/36667648.mp3",
    "tea dropped.": "voice/f428cd8b.mp3",
    "me dropped.": "voice/1f2f6391.mp3",
    "morning dropped.": "voice/252793a9.mp3",
    "good dropped.": "voice/46ea7a80.mp3",
    "can dropped.": "voice/ccb4e3e7.mp3",
    "it dropped.": "voice/79fea788.mp3",
    "this dropped.": "voice/5d76f993.mp3",
    "call dropped.": "voice/af7c410b.mp3",
    "later dropped.": "voice/beb9900b.mp3",
    "meeting dropped.": "voice/0aafe65a.mp3",
    "lunch dropped.": "voice/c8ae4699.mp3",
    "on dropped.": "voice/0dfe6048.mp3",
    "have dropped.": "voice/51d14da5.mp3",
    "hi dropped.": "voice/f7c57eba.mp3",
    "your dropped.": "voice/8a7439ca.mp3",
    "been dropped.": "voice/6b28559d.mp3",
    "three dropped.": "voice/ce4ff89d.mp3",
    "please dropped.": "voice/907d9c3d.mp3",
    "am dropped.": "voice/e53f5c2d.mp3",
    "will dropped.": "voice/45c13a9f.mp3",
    "dinner dropped.": "voice/24b9030f.mp3",
    "minutes dropped.": "voice/1a6f316e.mp3",
    "end up on today.": "voice/b7296b39.mp3",
    "end up on voice.": "voice/16a54b18.mp3",
    "end up on i.": "voice/06f880d3.mp3",
    "end up on and.": "voice/2dd891a9.mp3",
    "end up on we.": "voice/33f84456.mp3",
    "end up on noon.": "voice/b386a908.mp3",
    "end up on is.": "voice/73d756ce.mp3",
    "end up on are.": "voice/47313f70.mp3",
    "end up on you.": "voice/43f08563.mp3",
    "end up on a.": "voice/870cd20b.mp3",
    "end up on minute.": "voice/d9365e16.mp3",
    "end up on to.": "voice/edfd2581.mp3",
    "end up on the.": "voice/dacf5f33.mp3",
    "end up on lemon.": "voice/5e92ef23.mp3",
    "end up on tea.": "voice/00775c94.mp3",
    "end up on me.": "voice/c1609794.mp3",
    "end up on morning.": "voice/da19122e.mp3",
    "end up on good.": "voice/67040afd.mp3",
    "end up on can.": "voice/2073abf0.mp3",
    "end up on it.": "voice/55d4e8fd.mp3",
    "end up on this.": "voice/439fab22.mp3",
    "end up on call.": "voice/1a632ef6.mp3",
    "end up on later.": "voice/9e5d2098.mp3",
    "end up on meeting.": "voice/ec40d371.mp3",
    "end up on lunch.": "voice/ecfcda82.mp3",
    "end up on on.": "voice/fc82f991.mp3",
    "end up on have.": "voice/37035354.mp3",
    "end up on hi.": "voice/695d2953.mp3",
    "end up on your.": "voice/5ff9ac7b.mp3",
    "end up on been.": "voice/77a17b84.mp3",
    "end up on three.": "voice/8870b28e.mp3",
    "end up on please.": "voice/00d6d6c4.mp3",
    "end up on am.": "voice/5ccfd850.mp3",
    "end up on will.": "voice/40787cea.mp3",
    "end up on dinner.": "voice/ff242692.mp3",
    "end up on minutes.": "voice/29f035c9.mp3",
    'lift the end of "today".': "voice/85872ec6.mp3",
    'lift the end of "voice".': "voice/961bc455.mp3",
    'lift the end of "i".': "voice/84ad939c.mp3",
    'lift the end of "and".': "voice/f6ad4fce.mp3",
    'lift the end of "we".': "voice/64253db5.mp3",
    'lift the end of "noon".': "voice/864792ff.mp3",
    'lift the end of "is".': "voice/d5836619.mp3",
    'lift the end of "are".': "voice/415e3501.mp3",
    'lift the end of "you".': "voice/e073a994.mp3",
    'lift the end of "a".': "voice/cb444824.mp3",
    'lift the end of "minute".': "voice/a8313285.mp3",
    'lift the end of "to".': "voice/545e8fec.mp3",
    'lift the end of "the".': "voice/450c1b24.mp3",
    'lift the end of "lemon".': "voice/e0c7b300.mp3",
    'lift the end of "tea".': "voice/a7712925.mp3",
    'lift the end of "me".': "voice/a85a6f1b.mp3",
    'lift the end of "morning".': "voice/faa89503.mp3",
    'lift the end of "good".': "voice/e551a888.mp3",
    'lift the end of "can".': "voice/bc883779.mp3",
    'lift the end of "it".': "voice/d9341400.mp3",
    'lift the end of "this".': "voice/165b939d.mp3",
    'lift the end of "call".': "voice/87a0c255.mp3",
    'lift the end of "later".': "voice/bad26175.mp3",
    'lift the end of "meeting".': "voice/0bdd2c1a.mp3",
    'lift the end of "lunch".': "voice/952029d3.mp3",
    'lift the end of "on".': "voice/1afad010.mp3",
    'lift the end of "have".': "voice/8596c4e7.mp3",
    'lift the end of "hi".': "voice/a79376fa.mp3",
    'lift the end of "your".': "voice/84b4e16a.mp3",
    'lift the end of "been".': "voice/95c9197f.mp3",
    'lift the end of "three".': "voice/258e5d8f.mp3",
    'lift the end of "please".': "voice/075ae11f.mp3",
    'lift the end of "am".': "voice/b605794f.mp3",
    'lift the end of "will".': "voice/5f68db41.mp3",
    'lift the end of "dinner".': "voice/851e1f51.mp3",
    'lift the end of "minutes".': "voice/7973ef46.mp3",
    "today sat low in pitch.": "voice/85564445.mp3",
    "voice sat low in pitch.": "voice/6acb2782.mp3",
    "i sat low in pitch.": "voice/5acb45bb.mp3",
    "and sat low in pitch.": "voice/a68ac1fd.mp3",
    "we sat low in pitch.": "voice/4e491a92.mp3",
    "noon sat low in pitch.": "voice/406476ec.mp3",
    "is sat low in pitch.": "voice/fa2af9a6.mp3",
    "are sat low in pitch.": "voice/5e4ef3ae.mp3",
    "you sat low in pitch.": "voice/0be564c3.mp3",
    "a sat low in pitch.": "voice/2cc6ca73.mp3",
    "minute sat low in pitch.": "voice/4748ccd2.mp3",
    "to sat low in pitch.": "voice/4d67101b.mp3",
    "the sat low in pitch.": "voice/62f04243.mp3",
    "lemon sat low in pitch.": "voice/715bf96f.mp3",
    "tea sat low in pitch.": "voice/966e1512.mp3",
    "me sat low in pitch.": "voice/fa62caf8.mp3",
    "morning sat low in pitch.": "voice/f79a8310.mp3",
    "good sat low in pitch.": "voice/fd8aede7.mp3",
    "can sat low in pitch.": "voice/1595e296.mp3",
    "it sat low in pitch.": "voice/b56e3f2f.mp3",
    "this sat low in pitch.": "voice/bad46b5a.mp3",
    "call sat low in pitch.": "voice/f944b792.mp3",
    "later sat low in pitch.": "voice/a3b6b492.mp3",
    "meeting sat low in pitch.": "voice/bcac9b49.mp3",
    "lunch sat low in pitch.": "voice/6a730ce0.mp3",
    "on sat low in pitch.": "voice/d60f176f.mp3",
    "have sat low in pitch.": "voice/d4056aa4.mp3",
    "hi sat low in pitch.": "voice/342deda9.mp3",
    "your sat low in pitch.": "voice/a83a5359.mp3",
    "been sat low in pitch.": "voice/09df715c.mp3",
    "three sat low in pitch.": "voice/babf2a5c.mp3",
    "please sat low in pitch.": "voice/f720f6fc.mp3",
    "am sat low in pitch.": "voice/a9283a8c.mp3",
    "will sat low in pitch.": "voice/ab718d6e.mp3",
    "dinner sat low in pitch.": "voice/7014b1be.mp3",
    "minutes sat low in pitch.": "voice/6a328dd5.mp3",
    "up on today.": "voice/0f03e58e.mp3",
    "up on voice.": "voice/e6248103.mp3",
    "up on i.": "voice/b88aa2d8.mp3",
    "up on and.": "voice/1fcaa056.mp3",
    "up on we.": "voice/e9a008f7.mp3",
    "up on noon.": "voice/2a945475.mp3",
    "up on is.": "voice/d9c01373.mp3",
    "up on are.": "voice/6ce1ca07.mp3",
    "up on you.": "voice/b81e0eac.mp3",
    "up on a.": "voice/d89e5cf0.mp3",
    "up on minute.": "voice/dd767827.mp3",
    "up on to.": "voice/af7ddc38.mp3",
    "up on the.": "voice/fe86f040.mp3",
    "up on lemon.": "voice/a339deb4.mp3",
    "up on tea.": "voice/e8878e6f.mp3",
    "up on me.": "voice/2e7f07c1.mp3",
    "up on morning.": "voice/f64f7491.mp3",
    "up on good.": "voice/b6f5a6dc.mp3",
    "up on can.": "voice/a88b0cb3.mp3",
    "up on it.": "voice/77b8bd68.mp3",
    "up on this.": "voice/ebb821d7.mp3",
    "up on call.": "voice/48a1f42f.mp3",
    "up on later.": "voice/f5809003.mp3",
    "up on meeting.": "voice/26a63226.mp3",
    "up on lunch.": "voice/0b789705.mp3",
    "up on on.": "voice/332b6db8.mp3",
    "up on have.": "voice/49948bf9.mp3",
    "up on hi.": "voice/646b143a.mp3",
    "up on your.": "voice/da210db2.mp3",
    "up on been.": "voice/c5753a85.mp3",
    "up on three.": "voice/6a30c425.mp3",
    "up on please.": "voice/83fb0f01.mp3",
    "up on am.": "voice/c0b4ed45.mp3",
    "up on will.": "voice/f80b702b.mp3",
    "up on dinner.": "voice/66845e03.mp3",
    "up on minutes.": "voice/28d62a2a.mp3",
    'pitch up on "today".': "voice/3298f47a.mp3",
    'pitch up on "voice".': "voice/3c3b8cf9.mp3",
    'pitch up on "i".': "voice/637ec9a8.mp3",
    'pitch up on "and".': "voice/62d8058a.mp3",
    'pitch up on "we".': "voice/fa549799.mp3",
    'pitch up on "noon".': "voice/43ac4d03.mp3",
    'pitch up on "is".': "voice/8cc7cd7d.mp3",
    'pitch up on "are".': "voice/f5694205.mp3",
    'pitch up on "you".': "voice/6a761aa0.mp3",
    'pitch up on "a".': "voice/cb52e510.mp3",
    'pitch up on "minute".': "voice/76e7c581.mp3",
    'pitch up on "to".': "voice/e4d8f210.mp3",
    'pitch up on "the".': "voice/35a17840.mp3",
    'pitch up on "lemon".': "voice/cbdebc64.mp3",
    'pitch up on "tea".': "voice/716996a1.mp3",
    'pitch up on "me".': "voice/4a699c8f.mp3",
    'pitch up on "morning".': "voice/aaa6dc87.mp3",
    'pitch up on "good".': "voice/5549058c.mp3",
    'pitch up on "can".': "voice/89ae040d.mp3",
    'pitch up on "it".': "voice/f84c96cc.mp3",
    'pitch up on "this".': "voice/96ea6469.mp3",
    'pitch up on "call".': "voice/2d1b7e79.mp3",
    'pitch up on "later".': "voice/e78a8e89.mp3",
    'pitch up on "meeting".': "voice/9419d336.mp3",
    'pitch up on "lunch".': "voice/ec2df367.mp3",
    'pitch up on "on".': "voice/d08af894.mp3",
    'pitch up on "have".': "voice/431c0e1b.mp3",
    'pitch up on "hi".': "voice/9494c5ee.mp3",
    'pitch up on "your".': "voice/b14b1bee.mp3",
    'pitch up on "been".': "voice/bdf05e4b.mp3",
    'pitch up on "three".': "voice/e48dcb03.mp3",
    'pitch up on "please".': "voice/1f44e4cb.mp3",
    'pitch up on "am".': "voice/cc28ddeb.mp3",
    'pitch up on "will".': "voice/034a523d.mp3",
    'pitch up on "dinner".': "voice/481fad65.mp3",
    'pitch up on "minutes".': "voice/fa22e53a.mp3",
    'higher on "today".': "voice/9975f7e2.mp3",
    'higher on "voice".': "voice/09a44ec1.mp3",
    'higher on "i".': "voice/fc603600.mp3",
    'higher on "and".': "voice/3c394682.mp3",
    'higher on "we".': "voice/641616b1.mp3",
    'higher on "noon".': "voice/aca3f7bb.mp3",
    'higher on "is".': "voice/e10a1de5.mp3",
    'higher on "are".': "voice/39e9ee8d.mp3",
    'higher on "you".': "voice/610d3e48.mp3",
    'higher on "a".': "voice/152ab4d8.mp3",
    'higher on "minute".': "voice/be8f8e89.mp3",
    'higher on "to".': "voice/797bf178.mp3",
    'higher on "the".': "voice/4a11fb98.mp3",
    'higher on "lemon".': "voice/a25acb4c.mp3",
    'higher on "tea".': "voice/6ef0a129.mp3",
    'higher on "me".': "voice/43c27cd7.mp3",
    'higher on "morning".': "voice/2616d53f.mp3",
    'higher on "good".': "voice/14a45d04.mp3",
    'higher on "can".': "voice/b54106a5.mp3",
    'higher on "it".': "voice/6b51e514.mp3",
    'higher on "this".': "voice/3bac68a1.mp3",
    'higher on "call".': "voice/eb4cdf11.mp3",
    'higher on "later".': "voice/50f21f81.mp3",
    'higher on "meeting".': "voice/278d718e.mp3",
    'higher on "lunch".': "voice/6e6dcebf.mp3",
    'higher on "on".': "voice/3662144c.mp3",
    'higher on "have".': "voice/5e3dfa63.mp3",
    'higher on "hi".': "voice/79cd4766.mp3",
    'higher on "your".': "voice/99af17e6.mp3",
    'higher on "been".': "voice/3555ea53.mp3",
    'higher on "three".': "voice/a801a89b.mp3",
    'higher on "please".': "voice/2f8f0713.mp3",
    'higher on "am".': "voice/9e6dc433.mp3",
    'higher on "will".': "voice/e51084a5.mp3",
    'higher on "dinner".': "voice/3e46c78d.mp3",
    'higher on "minutes".': "voice/484a7892.mp3",
    'ease down on "today".': "voice/478e9ad9.mp3",
    'ease down on "voice".': "voice/28bf18f6.mp3",
    'ease down on "i".': "voice/507fd96b.mp3",
    'ease down on "and".': "voice/b9628169.mp3",
    'ease down on "we".': "voice/56dd608c.mp3",
    'ease down on "noon".': "voice/e995f6c6.mp3",
    'ease down on "is".': "voice/27446614.mp3",
    'ease down on "are".': "voice/3728dbbe.mp3",
    'ease down on "you".': "voice/6af314db.mp3",
    'ease down on "a".': "voice/b853f4d3.mp3",
    'ease down on "minute".': "voice/45a52eec.mp3",
    'ease down on "to".': "voice/03644391.mp3",
    'ease down on "the".': "voice/deed8deb.mp3",
    'ease down on "lemon".': "voice/22c06fdb.mp3",
    'ease down on "tea".': "voice/96be8d6a.mp3",
    'ease down on "me".': "voice/6db6f92a.mp3",
    'ease down on "morning".': "voice/ce726b14.mp3",
    'ease down on "good".': "voice/09b9dd45.mp3",
    'ease down on "can".': "voice/3a8d5d1e.mp3",
    'ease down on "it".': "voice/9cfc9ee5.mp3",
    'ease down on "this".': "voice/9d2b9e30.mp3",
    'ease down on "call".': "voice/6e598c0c.mp3",
    'ease down on "later".': "voice/f0045f56.mp3",
    'ease down on "meeting".': "voice/74267181.mp3",
    'ease down on "lunch".': "voice/dfbebc10.mp3",
    'ease down on "on".': "voice/2a899b61.mp3",
    'ease down on "have".': "voice/8eb6560a.mp3",
    'ease down on "hi".': "voice/ea7d974b.mp3",
    'ease down on "your".': "voice/e65e6963.mp3",
    'ease down on "been".': "voice/c1860d3a.mp3",
    'ease down on "three".': "voice/d9193a94.mp3",
    'ease down on "please".': "voice/10eabcba.mp3",
    'ease down on "am".': "voice/62154e5e.mp3",
    'ease down on "will".': "voice/4d5710c8.mp3",
    'ease down on "dinner".': "voice/8de14ce0.mp3",
    'ease down on "minutes".': "voice/08c183e9.mp3",
    'not so high on "today".': "voice/b5076d38.mp3",
    'not so high on "voice".': "voice/224ea3ef.mp3",
    'not so high on "i".': "voice/f1e5c5a2.mp3",
    'not so high on "and".': "voice/4c10a648.mp3",
    'not so high on "we".': "voice/f6a2ad7b.mp3",
    'not so high on "noon".': "voice/ca4ba621.mp3",
    'not so high on "is".': "voice/fc5b5c2f.mp3",
    'not so high on "are".': "voice/a4ad8a2b.mp3",
    'not so high on "you".': "voice/f1dcce5e.mp3",
    'not so high on "a".': "voice/8a11aa3a.mp3",
    'not so high on "minute".': "voice/510115e3.mp3",
    'not so high on "to".': "voice/aeac89ba.mp3",
    'not so high on "the".': "voice/6bb7ec4a.mp3",
    'not so high on "lemon".': "voice/2f329b4e.mp3",
    'not so high on "tea".': "voice/4d7e600b.mp3",
    'not so high on "me".': "voice/b26d7c15.mp3",
    'not so high on "morning".': "voice/aa2aac15.mp3",
    'not so high on "good".': "voice/a23fb996.mp3",
    'not so high on "can".': "voice/045d50ef.mp3",
    'not so high on "it".': "voice/7b7b1872.mp3",
    'not so high on "this".': "voice/8355b543.mp3",
    'not so high on "call".': "voice/c1f4f2f3.mp3",
    'not so high on "later".': "voice/236fe2cf.mp3",
    'not so high on "meeting".': "voice/82696138.mp3",
    'not so high on "lunch".': "voice/7c7ad121.mp3",
    'not so high on "on".': "voice/429e4eca.mp3",
    'not so high on "have".': "voice/b83d05bd.mp3",
    'not so high on "hi".': "voice/7f8f501c.mp3",
    'not so high on "your".': "voice/96083ee4.mp3",
    'not so high on "been".': "voice/cc456969.mp3",
    'not so high on "three".': "voice/ce889c51.mp3",
    'not so high on "please".': "voice/6bece3cd.mp3",
    'not so high on "am".': "voice/8b80e8a9.mp3",
    'not so high on "will".': "voice/00b6c26f.mp3",
    'not so high on "dinner".': "voice/90a658bf.mp3",
    'not so high on "minutes".': "voice/8a6f98fc.mp3",
    'too high on "today".': "voice/79754c2b.mp3",
    'too high on "voice".': "voice/7e0d9798.mp3",
    'too high on "i".': "voice/365e8f11.mp3",
    'too high on "and".': "voice/bb262453.mp3",
    'too high on "we".': "voice/febc18f2.mp3",
    'too high on "noon".': "voice/371f30f0.mp3",
    'too high on "is".': "voice/4f97368a.mp3",
    'too high on "are".': "voice/62b65610.mp3",
    'too high on "you".': "voice/f8622c55.mp3",
    'too high on "a".': "voice/1d941039.mp3",
    'too high on "minute".': "voice/9d6c4e02.mp3",
    'too high on "to".': "voice/b2d06377.mp3",
    'too high on "the".': "voice/80cb1501.mp3",
    'too high on "lemon".': "voice/1deb9891.mp3",
    'too high on "tea".': "voice/ce8b8348.mp3",
    'too high on "me".': "voice/b8a5e184.mp3",
    'too high on "morning".': "voice/ed3f1b66.mp3",
    'too high on "good".': "voice/f8638143.mp3",
    'too high on "can".': "voice/cd5d55d4.mp3",
    'too high on "it".': "voice/d0777a47.mp3",
    'too high on "this".': "voice/ca2d1e56.mp3",
    'too high on "call".': "voice/2b5f8cda.mp3",
    'too high on "later".': "voice/035279b8.mp3",
    'too high on "meeting".': "voice/e9216e7f.mp3",
    'too high on "lunch".': "voice/0e555a9e.mp3",
    'too high on "on".': "voice/9a3ea903.mp3",
    'too high on "have".': "voice/5a734e00.mp3",
    'too high on "hi".': "voice/a3391a15.mp3",
    'too high on "your".': "voice/1253f90d.mp3",
    'too high on "been".': "voice/dfe44374.mp3",
    'too high on "three".': "voice/0501f8be.mp3",
    'too high on "please".': "voice/16d93780.mp3",
    'too high on "am".': "voice/fdfa0308.mp3",
    'too high on "will".': "voice/1c755f06.mp3",
    'too high on "dinner".': "voice/3703735e.mp3",
    'too high on "minutes".': "voice/947d4c0f.mp3",
    "today went chesty.": "voice/e980d29a.mp3",
    "voice went chesty.": "voice/5893efef.mp3",
    "i went chesty.": "voice/3d1f9918.mp3",
    "and went chesty.": "voice/44c52672.mp3",
    "we went chesty.": "voice/601ac69f.mp3",
    "noon went chesty.": "voice/378f8d79.mp3",
    "is went chesty.": "voice/f79e01fb.mp3",
    "are went chesty.": "voice/f5ce98c3.mp3",
    "you went chesty.": "voice/ce970aa0.mp3",
    "a went chesty.": "voice/054f7b70.mp3",
    "minute went chesty.": "voice/e18433df.mp3",
    "to went chesty.": "voice/69ac13f8.mp3",
    "the went chesty.": "voice/2ca05f20.mp3",
    "lemon went chesty.": "voice/554917d4.mp3",
    "tea went chesty.": "voice/53fcba1f.mp3",
    "me went chesty.": "voice/4e012b2d.mp3",
    "morning went chesty.": "voice/32bffba5.mp3",
    "good went chesty.": "voice/1da402cc.mp3",
    "can went chesty.": "voice/27af2b0b.mp3",
    "it went chesty.": "voice/b51f4194.mp3",
    "this went chesty.": "voice/f08087a7.mp3",
    "call went chesty.": "voice/27f3e59f.mp3",
    "later went chesty.": "voice/d577249f.mp3",
    "meeting went chesty.": "voice/33b59f16.mp3",
    "lunch went chesty.": "voice/66cfc855.mp3",
    "on went chesty.": "voice/40f5a1d4.mp3",
    "have went chesty.": "voice/167845f1.mp3",
    "hi went chesty.": "voice/8c6236f6.mp3",
    "your went chesty.": "voice/fe11da06.mp3",
    "been went chesty.": "voice/f58d6609.mp3",
    "three went chesty.": "voice/504c3909.mp3",
    "please went chesty.": "voice/680aaa29.mp3",
    "am went chesty.": "voice/5d0be219.mp3",
    "will went chesty.": "voice/68eee983.mp3",
    "dinner went chesty.": "voice/55756273.mp3",
    "minutes went chesty.": "voice/f8b11fca.mp3",
    'brighter on "today".': "voice/789fcb9a.mp3",
    'brighter on "voice".': "voice/9a51e499.mp3",
    'brighter on "i".': "voice/2bb52048.mp3",
    'brighter on "and".': "voice/7cec0f2a.mp3",
    'brighter on "we".': "voice/15c21fb9.mp3",
    'brighter on "noon".': "voice/03817823.mp3",
    'brighter on "is".': "voice/8ee8a09d.mp3",
    'brighter on "are".': "voice/10ba8025.mp3",
    'brighter on "you".': "voice/eb3ca5c0.mp3",
    'brighter on "a".': "voice/924c0730.mp3",
    'brighter on "minute".': "voice/2e4e3a21.mp3",
    'brighter on "to".': "voice/ff0945b0.mp3",
    'brighter on "the".': "voice/50f2b660.mp3",
    'brighter on "lemon".': "voice/2b324884.mp3",
    'brighter on "tea".': "voice/0b7cd6c1.mp3",
    'brighter on "me".': "voice/e49ab9af.mp3",
    'brighter on "morning".': "voice/f79e7127.mp3",
    'brighter on "good".': "voice/e8df1fac.mp3",
    'brighter on "can".': "voice/a3c20dad.mp3",
    'brighter on "it".': "voice/7930feec.mp3",
    'brighter on "this".': "voice/69ec0689.mp3",
    'brighter on "call".': "voice/1969d599.mp3",
    'brighter on "later".': "voice/6e251429.mp3",
    'brighter on "meeting".': "voice/9a486d56.mp3",
    'brighter on "lunch".': "voice/76835c07.mp3",
    'brighter on "on".': "voice/52ac9534.mp3",
    'brighter on "have".': "voice/30a799bb.mp3",
    'brighter on "hi".': "voice/2ec5e30e.mp3",
    'brighter on "your".': "voice/c9d8840e.mp3",
    'brighter on "been".': "voice/10f136eb.mp3",
    'brighter on "three".': "voice/6ee333a3.mp3",
    'brighter on "please".': "voice/d743826b.mp3",
    'brighter on "am".': "voice/67972f8b.mp3",
    'brighter on "will".': "voice/70d5145d.mp3",
    'brighter on "dinner".': "voice/a7660e05.mp3",
    'brighter on "minutes".': "voice/1d133c5a.mp3",
    'more forward on "today".': "voice/6424ae89.mp3",
    'more forward on "voice".': "voice/844e3e06.mp3",
    'more forward on "i".': "voice/b100e21b.mp3",
    'more forward on "and".': "voice/d41babd9.mp3",
    'more forward on "we".': "voice/f87debbc.mp3",
    'more forward on "noon".': "voice/90518716.mp3",
    'more forward on "is".': "voice/d3342104.mp3",
    'more forward on "are".': "voice/ab020a4e.mp3",
    'more forward on "you".': "voice/61d06c8b.mp3",
    'more forward on "a".': "voice/18d4fd83.mp3",
    'more forward on "minute".': "voice/be98e0fc.mp3",
    'more forward on "to".': "voice/8bb819c1.mp3",
    'more forward on "the".': "voice/f82d14fb.mp3",
    'more forward on "lemon".': "voice/d4d337cb.mp3",
    'more forward on "tea".': "voice/dc6528fa.mp3",
    'more forward on "me".': "voice/557d9bfa.mp3",
    'more forward on "morning".': "voice/a892d664.mp3",
    'more forward on "good".': "voice/b99a67d5.mp3",
    'more forward on "can".': "voice/2e92d7ce.mp3",
    'more forward on "it".': "voice/884d5ad5.mp3",
    'more forward on "this".': "voice/550b6600.mp3",
    'more forward on "call".': "voice/f653b95c.mp3",
    'more forward on "later".': "voice/aab35686.mp3",
    'more forward on "meeting".': "voice/c1eded91.mp3",
    'more forward on "lunch".': "voice/b277dfe0.mp3",
    'more forward on "on".': "voice/b86553b1.mp3",
    'more forward on "have".': "voice/4f78fd3a.mp3",
    'more forward on "hi".': "voice/f205bd9b.mp3",
    'more forward on "your".': "voice/8b524ad3.mp3",
    'more forward on "been".': "voice/d6b643ca.mp3",
    'more forward on "three".': "voice/25be3844.mp3",
    'more forward on "please".': "voice/a7587b8a.mp3",
    'more forward on "am".': "voice/49dbf12e.mp3",
    'more forward on "will".': "voice/55a20338.mp3",
    'more forward on "dinner".': "voice/24171210.mp3",
    'more forward on "minutes".': "voice/9784a979.mp3",
    "today sounded too big in the throat.": "voice/54e039b0.mp3",
    "voice sounded too big in the throat.": "voice/b0f877b1.mp3",
    "i sounded too big in the throat.": "voice/6e04ee5e.mp3",
    "and sounded too big in the throat.": "voice/80577f18.mp3",
    "we sounded too big in the throat.": "voice/d8851321.mp3",
    "noon sounded too big in the throat.": "voice/1836166b.mp3",
    "is sounded too big in the throat.": "voice/d3d4bb8d.mp3",
    "are sounded too big in the throat.": "voice/4b626f25.mp3",
    "you sounded too big in the throat.": "voice/544bf656.mp3",
    "a sounded too big in the throat.": "voice/ddd849a6.mp3",
    "minute sounded too big in the throat.": "voice/f8ddc061.mp3",
    "to sounded too big in the throat.": "voice/fd159abe.mp3",
    "the sounded too big in the throat.": "voice/b29fbed6.mp3",
    "lemon sounded too big in the throat.": "voice/2345096a.mp3",
    "tea sounded too big in the throat.": "voice/7533d2a1.mp3",
    "me sounded too big in the throat.": "voice/d334c20f.mp3",
    "morning sounded too big in the throat.": "voice/3f2ad157.mp3",
    "good sounded too big in the throat.": "voice/1c25c752.mp3",
    "can sounded too big in the throat.": "voice/f56f209d.mp3",
    "it sounded too big in the throat.": "voice/a96a412a.mp3",
    "this sounded too big in the throat.": "voice/f256d999.mp3",
    "call sounded too big in the throat.": "voice/cc348a21.mp3",
    "later sounded too big in the throat.": "voice/c5f32121.mp3",
    "meeting sounded too big in the throat.": "voice/2ff79f6c.mp3",
    "lunch sounded too big in the throat.": "voice/e59c29c7.mp3",
    "on sounded too big in the throat.": "voice/1928236a.mp3",
    "have sounded too big in the throat.": "voice/7d2a4733.mp3",
    "hi sounded too big in the throat.": "voice/dd07464c.mp3",
    "your sounded too big in the throat.": "voice/ee24289c.mp3",
    "been sounded too big in the throat.": "voice/bfd6057b.mp3",
    "three sounded too big in the throat.": "voice/96e1507b.mp3",
    "please sounded too big in the throat.": "voice/0b7ddf9b.mp3",
    "am sounded too big in the throat.": "voice/99cb208b.mp3",
    "will sounded too big in the throat.": "voice/427552e5.mp3",
    "dinner sounded too big in the throat.": "voice/c8e7e6d5.mp3",
    "minutes sounded too big in the throat.": "voice/cad10120.mp3",
    'smaller on "today".': "voice/bcb42527.mp3",
    'smaller on "voice".': "voice/62ea6614.mp3",
    'smaller on "i".': "voice/1ef3a435.mp3",
    'smaller on "and".': "voice/2ef78bb7.mp3",
    'smaller on "we".': "voice/7ec2313e.mp3",
    'smaller on "noon".': "voice/5b3cc24c.mp3",
    'smaller on "is".': "voice/ee5b9076.mp3",
    'smaller on "are".': "voice/b2c5308c.mp3",
    'smaller on "you".': "voice/56e095f9.mp3",
    'smaller on "a".': "voice/b85cbd4d.mp3",
    'smaller on "minute".': "voice/9cbf94a6.mp3",
    'smaller on "to".': "voice/56fe9803.mp3",
    'smaller on "the".': "voice/be322005.mp3",
    'smaller on "lemon".': "voice/5a964fad.mp3",
    'smaller on "tea".': "voice/94c01c9c.mp3",
    'smaller on "me".': "voice/e7e96220.mp3",
    'smaller on "morning".': "voice/4a3ac852.mp3",
    'smaller on "good".': "voice/e89ecacf.mp3",
    'smaller on "can".': "voice/0a184ae0.mp3",
    'smaller on "it".': "voice/b70fbd3b.mp3",
    'smaller on "this".': "voice/c469082a.mp3",
    'smaller on "call".': "voice/5ebcc8b6.mp3",
    'smaller on "later".': "voice/42eb35f4.mp3",
    'smaller on "meeting".': "voice/fbfbd953.mp3",
    'smaller on "lunch".': "voice/012ab12a.mp3",
    'smaller on "on".': "voice/2982c0bf.mp3",
    'smaller on "have".': "voice/5d4e605c.mp3",
    'smaller on "hi".': "voice/99a6bdb1.mp3",
    'smaller on "your".': "voice/f291ef19.mp3",
    'smaller on "been".': "voice/e56e5128.mp3",
    'smaller on "three".': "voice/5f4f979a.mp3",
    'smaller on "please".': "voice/cdb6ecf4.mp3",
    'smaller on "am".': "voice/da3e57ec.mp3",
    'smaller on "will".': "voice/9fbf765a.mp3",
    'smaller on "dinner".': "voice/bab9827a.mp3",
    'smaller on "minutes".': "voice/60a9601b.mp3",
    "today went heavy.": "voice/8431e837.mp3",
    "voice went heavy.": "voice/3bf33b78.mp3",
    "i went heavy.": "voice/53f3945d.mp3",
    "and went heavy.": "voice/c676823f.mp3",
    "we went heavy.": "voice/a8a056a8.mp3",
    "noon went heavy.": "voice/d2b645ba.mp3",
    "is went heavy.": "voice/73ff515c.mp3",
    "are went heavy.": "voice/a0ca3fb4.mp3",
    "you went heavy.": "voice/8a2bd595.mp3",
    "a went heavy.": "voice/71dbe665.mp3",
    "minute went heavy.": "voice/adb919e8.mp3",
    "to went heavy.": "voice/f9ec97bd.mp3",
    "the went heavy.": "voice/f243ff15.mp3",
    "lemon went heavy.": "voice/aa63c571.mp3",
    "tea went heavy.": "voice/391cc528.mp3",
    "me went heavy.": "voice/b5cdf1d6.mp3",
    "morning went heavy.": "voice/9aaaf17e.mp3",
    "good went heavy.": "voice/34febd79.mp3",
    "can went heavy.": "voice/f484256c.mp3",
    "it went heavy.": "voice/58179f31.mp3",
    "this went heavy.": "voice/31634fc0.mp3",
    "call went heavy.": "voice/39521ba8.mp3",
    "later went heavy.": "voice/888540a8.mp3",
    "meeting went heavy.": "voice/1fa02a4b.mp3",
    "lunch went heavy.": "voice/39a126ee.mp3",
    "on went heavy.": "voice/48835371.mp3",
    "have went heavy.": "voice/a753b382.mp3",
    "hi went heavy.": "voice/5a829b2b.mp3",
    "your went heavy.": "voice/aab9a17b.mp3",
    "been went heavy.": "voice/09a28f0a.mp3",
    "three went heavy.": "voice/3f38500a.mp3",
    "please went heavy.": "voice/4514182a.mp3",
    "am went heavy.": "voice/bf7334da.mp3",
    "will went heavy.": "voice/72bfb674.mp3",
    "dinner went heavy.": "voice/228b46a4.mp3",
    "minutes went heavy.": "voice/9be854a7.mp3",
    "easy on today.": "voice/db2e9611.mp3",
    "easy on voice.": "voice/89c037b0.mp3",
    "easy on i.": "voice/c598ba5b.mp3",
    "easy on and.": "voice/4bd283b1.mp3",
    "easy on we.": "voice/70767cbe.mp3",
    "easy on noon.": "voice/23367e10.mp3",
    "easy on is.": "voice/e2d80f86.mp3",
    "easy on are.": "voice/37fccc88.mp3",
    "easy on you.": "voice/962d12bb.mp3",
    "easy on a.": "voice/c58532a3.mp3",
    "easy on minute.": "voice/50bec8ee.mp3",
    "easy on to.": "voice/aaa336d9.mp3",
    "easy on the.": "voice/9b2737fb.mp3",
    "easy on lemon.": "voice/23e389db.mp3",
    "easy on tea.": "voice/b3a102cc.mp3",
    "easy on me.": "voice/2e36992c.mp3",
    "easy on morning.": "voice/711e9276.mp3",
    "easy on good.": "voice/5e5db805.mp3",
    "easy on can.": "voice/53a28ed8.mp3",
    "easy on it.": "voice/84d53cf5.mp3",
    "easy on this.": "voice/557bc1ea.mp3",
    "easy on call.": "voice/a5327b5e.mp3",
    "easy on later.": "voice/62e84900.mp3",
    "easy on meeting.": "voice/210c9f39.mp3",
    "easy on lunch.": "voice/62452b8a.mp3",
    "easy on on.": "voice/8bfaa5f9.mp3",
    "easy on have.": "voice/5472310c.mp3",
    "easy on hi.": "voice/98366ddb.mp3",
    "easy on your.": "voice/7e613e03.mp3",
    "easy on been.": "voice/103ccb3c.mp3",
    "easy on three.": "voice/2c20eed6.mp3",
    "easy on please.": "voice/05c7791c.mp3",
    "easy on am.": "voice/1c4f9c08.mp3",
    "easy on will.": "voice/32975be2.mp3",
    "easy on dinner.": "voice/55940c4a.mp3",
    "easy on minutes.": "voice/dec60ef1.mp3",
    'lighter on "today".': "voice/b2144d28.mp3",
    'lighter on "voice".': "voice/251d2fff.mp3",
    'lighter on "i".': "voice/e875d152.mp3",
    'lighter on "and".': "voice/0bae4c78.mp3",
    'lighter on "we".': "voice/f7f93dab.mp3",
    'lighter on "noon".': "voice/10840fb1.mp3",
    'lighter on "is".': "voice/33a859df.mp3",
    'lighter on "are".': "voice/5dcb523b.mp3",
    'lighter on "you".': "voice/604b608e.mp3",
    'lighter on "a".': "voice/0140502a.mp3",
    'lighter on "minute".': "voice/d961efb3.mp3",
    'lighter on "to".': "voice/839c056a.mp3",
    'lighter on "the".': "voice/10196cda.mp3",
    'lighter on "lemon".': "voice/65d131be.mp3",
    'lighter on "tea".': "voice/aaed4f9b.mp3",
    'lighter on "me".': "voice/3397c025.mp3",
    'lighter on "morning".': "voice/556ec225.mp3",
    'lighter on "good".': "voice/aab775e6.mp3",
    'lighter on "can".': "voice/dbb04c5f.mp3",
    'lighter on "it".': "voice/f2c87ae2.mp3",
    'lighter on "this".': "voice/eeb7b9d3.mp3",
    'lighter on "call".': "voice/3126c143.mp3",
    'lighter on "later".': "voice/6a9f57bf.mp3",
    'lighter on "meeting".': "voice/5f545088.mp3",
    'lighter on "lunch".': "voice/d274a8f1.mp3",
    'lighter on "on".': "voice/03c8f79a.mp3",
    'lighter on "have".': "voice/728019ad.mp3",
    'lighter on "hi".': "voice/801af9ec.mp3",
    'lighter on "your".': "voice/4de85194.mp3",
    'lighter on "been".': "voice/9f3cd679.mp3",
    'lighter on "three".': "voice/c3a80b41.mp3",
    'lighter on "please".': "voice/6b107e5d.mp3",
    'lighter on "am".': "voice/25f7e1b9.mp3",
    'lighter on "will".': "voice/ef7dae1f.mp3",
    'lighter on "dinner".': "voice/0318086f.mp3",
    'lighter on "minutes".': "voice/3b5506cc.mp3",
    "today fell into fry.": "voice/ff0406ea.mp3",
    "voice fell into fry.": "voice/d6127ef3.mp3",
    "i fell into fry.": "voice/09591934.mp3",
    "and fell into fry.": "voice/4d982732.mp3",
    "we fell into fry.": "voice/849fd263.mp3",
    "noon fell into fry.": "voice/0c29fd71.mp3",
    "is fell into fry.": "voice/8407205f.mp3",
    "are fell into fry.": "voice/7af46bb7.mp3",
    "you fell into fry.": "voice/43af2eac.mp3",
    "a fell into fry.": "voice/608bdd3c.mp3",
    "minute fell into fry.": "voice/dbc9d823.mp3",
    "to fell into fry.": "voice/00699214.mp3",
    "the fell into fry.": "voice/f0c7d72c.mp3",
    "lemon fell into fry.": "voice/88f23d60.mp3",
    "tea fell into fry.": "voice/2157b1e3.mp3",
    "me fell into fry.": "voice/7af08235.mp3",
    "morning fell into fry.": "voice/0ba658fd.mp3",
    "good fell into fry.": "voice/3f6ff2e8.mp3",
    "can fell into fry.": "voice/162d83ef.mp3",
    "it fell into fry.": "voice/ed4c88a0.mp3",
    "this fell into fry.": "voice/1735845b.mp3",
    "call fell into fry.": "voice/33738963.mp3",
    "later fell into fry.": "voice/684e6063.mp3",
    "meeting fell into fry.": "voice/161a9c96.mp3",
    "lunch fell into fry.": "voice/88477ded.mp3",
    "on fell into fry.": "voice/807ad760.mp3",
    "have fell into fry.": "voice/4c8d2d39.mp3",
    "hi fell into fry.": "voice/cefdd776.mp3",
    "your fell into fry.": "voice/18952ac6.mp3",
    "been fell into fry.": "voice/b6c2be41.mp3",
    "three fell into fry.": "voice/85954941.mp3",
    "please fell into fry.": "voice/b2feb7e1.mp3",
    "am fell into fry.": "voice/982c1111.mp3",
    "will fell into fry.": "voice/d58bd2f7.mp3",
    "dinner fell into fry.": "voice/13f7e3e7.mp3",
    "minutes fell into fry.": "voice/55ca459a.mp3",
    'clear the end of "today".': "voice/86427f00.mp3",
    'clear the end of "voice".': "voice/16192d97.mp3",
    'clear the end of "i".': "voice/0bc7a49a.mp3",
    'clear the end of "and".': "voice/be3abfc0.mp3",
    'clear the end of "we".': "voice/3e93aab3.mp3",
    'clear the end of "noon".': "voice/d59c38b9.mp3",
    'clear the end of "is".': "voice/78aa7117.mp3",
    'clear the end of "are".': "voice/2060ab53.mp3",
    'clear the end of "you".': "voice/873e9326.mp3",
    'clear the end of "a".': "voice/725e8b82.mp3",
    'clear the end of "minute".': "voice/f066ba0b.mp3",
    'clear the end of "to".': "voice/e645f022.mp3",
    'clear the end of "the".': "voice/370209e2.mp3",
    'clear the end of "lemon".': "voice/00faa596.mp3",
    'clear the end of "tea".': "voice/495dcd53.mp3",
    'clear the end of "me".': "voice/11e5c2dd.mp3",
    'clear the end of "morning".': "voice/6175576d.mp3",
    'clear the end of "good".': "voice/19244f4e.mp3",
    'clear the end of "can".': "voice/cbbd0b27.mp3",
    'clear the end of "it".': "voice/37ca921a.mp3",
    'clear the end of "this".': "voice/881351bb.mp3",
    'clear the end of "call".': "voice/6b4b134b.mp3",
    'clear the end of "later".': "voice/fbb13367.mp3",
    'clear the end of "meeting".': "voice/690258d0.mp3",
    'clear the end of "lunch".': "voice/67804b19.mp3",
    'clear the end of "on".': "voice/b081fca2.mp3",
    'clear the end of "have".': "voice/cb827f85.mp3",
    'clear the end of "hi".': "voice/4cd43154.mp3",
    'clear the end of "your".': "voice/18562c5c.mp3",
    'clear the end of "been".': "voice/6b1a8611.mp3",
    'clear the end of "three".': "voice/84aba509.mp3",
    'clear the end of "please".': "voice/9a62cb75.mp3",
    'clear the end of "am".': "voice/85a57dd1.mp3",
    'clear the end of "will".': "voice/82c1e677.mp3",
    'clear the end of "dinner".': "voice/16811307.mp3",
    'clear the end of "minutes".': "voice/33120c34.mp3",
    'keep air through "today".': "voice/05df4538.mp3",
    'keep air through "voice".': "voice/73267bef.mp3",
    'keep air through "i".': "voice/4e701da2.mp3",
    'keep air through "and".': "voice/debebe48.mp3",
    'keep air through "we".': "voice/a46b357b.mp3",
    'keep air through "noon".': "voice/b25b6e21.mp3",
    'keep air through "is".': "voice/aa23e42f.mp3",
    'keep air through "are".': "voice/375ba22b.mp3",
    'keep air through "you".': "voice/848ae65e.mp3",
    'keep air through "a".': "voice/e69c023a.mp3",
    'keep air through "minute".': "voice/94ca1de3.mp3",
    'keep air through "to".': "voice/5c7511ba.mp3",
    'keep air through "the".': "voice/fe66044a.mp3",
    'keep air through "lemon".': "voice/800a734e.mp3",
    'keep air through "tea".': "voice/e02c780b.mp3",
    'keep air through "me".': "voice/60360415.mp3",
    'keep air through "morning".': "voice/5fa24415.mp3",
    'keep air through "good".': "voice/8a4f8196.mp3",
    'keep air through "can".': "voice/970b68ef.mp3",
    'keep air through "it".': "voice/2943a072.mp3",
    'keep air through "this".': "voice/6b657d43.mp3",
    'keep air through "call".': "voice/aa04baf3.mp3",
    'keep air through "later".': "voice/7447bacf.mp3",
    'keep air through "meeting".': "voice/37e0f938.mp3",
    'keep air through "lunch".': "voice/cd52a921.mp3",
    'keep air through "on".': "voice/f066d6ca.mp3",
    'keep air through "have".': "voice/a04ccdbd.mp3",
    'keep air through "hi".': "voice/2d57d81c.mp3",
    'keep air through "your".': "voice/7e1806e4.mp3",
    'keep air through "been".': "voice/b4553169.mp3",
    'keep air through "three".': "voice/1f607451.mp3",
    'keep air through "please".': "voice/afb5ebcd.mp3",
    'keep air through "am".': "voice/394970a9.mp3",
    'keep air through "will".': "voice/e8c68a6f.mp3",
    'keep air through "dinner".': "voice/d46f60bf.mp3",
    'keep air through "minutes".': "voice/3fe730fc.mp3",
    "today sounded pressed.": "voice/5cb00970.mp3",
    "voice sounded pressed.": "voice/c5161e1d.mp3",
    "i sounded pressed.": "voice/797ce356.mp3",
    "and sounded pressed.": "voice/69fbf058.mp3",
    "we sounded pressed.": "voice/3a6c8fed.mp3",
    "noon sounded pressed.": "voice/cff1987f.mp3",
    "is sounded pressed.": "voice/86fd5dc1.mp3",
    "are sounded pressed.": "voice/1df592b9.mp3",
    "you sounded pressed.": "voice/5cee7a4e.mp3",
    "a sounded pressed.": "voice/bcd1193e.mp3",
    "minute sounded pressed.": "voice/9151ad2d.mp3",
    "to sounded pressed.": "voice/5a779d36.mp3",
    "the sounded pressed.": "voice/6d5896ce.mp3",
    "lemon sounded pressed.": "voice/286612ca.mp3",
    "tea sounded pressed.": "voice/e15a3b6d.mp3",
    "me sounded pressed.": "voice/88cbfb3b.mp3",
    "morning sounded pressed.": "voice/13ce8c43.mp3",
    "good sounded pressed.": "voice/dae6b912.mp3",
    "can sounded pressed.": "voice/7a0efd31.mp3",
    "it sounded pressed.": "voice/5dc3e08a.mp3",
    "this sounded pressed.": "voice/2091d905.mp3",
    "call sounded pressed.": "voice/42789eed.mp3",
    "later sounded pressed.": "voice/e8b0cded.mp3",
    "meeting sounded pressed.": "voice/b870a184.mp3",
    "lunch sounded pressed.": "voice/3126c0d3.mp3",
    "on sounded pressed.": "voice/fcd13cca.mp3",
    "have sounded pressed.": "voice/3298b0a7.mp3",
    "hi sounded pressed.": "voice/65fed964.mp3",
    "your sounded pressed.": "voice/d11c2054.mp3",
    "been sounded pressed.": "voice/1e483c6f.mp3",
    "three sounded pressed.": "voice/5ee13f6f.mp3",
    "please sounded pressed.": "voice/145ad68f.mp3",
    "am sounded pressed.": "voice/55da8f1f.mp3",
    "will sounded pressed.": "voice/0640d679.mp3",
    "dinner sounded pressed.": "voice/ea11ed09.mp3",
    "minutes sounded pressed.": "voice/4a9f74c0.mp3",
    'softer on "today".': "voice/cbd160ea.mp3",
    'softer on "voice".': "voice/2a9fbac9.mp3",
    'softer on "i".': "voice/1a9b1fd8.mp3",
    'softer on "and".': "voice/291c583a.mp3",
    'softer on "we".': "voice/65706709.mp3",
    'softer on "noon".': "voice/e98c69d3.mp3",
    'softer on "is".': "voice/5bd87ead.mp3",
    'softer on "are".': "voice/f7634bd5.mp3",
    'softer on "you".': "voice/54141150.mp3",
    'softer on "a".': "voice/01d0a100.mp3",
    'softer on "minute".': "voice/d85db411.mp3",
    'softer on "to".': "voice/d5a8efc0.mp3",
    'softer on "the".': "voice/3e4b6d90.mp3",
    'softer on "lemon".': "voice/f8d82454.mp3",
    'softer on "tea".': "voice/7f291ff1.mp3",
    'softer on "me".': "voice/bc054a1f.mp3",
    'softer on "morning".': "voice/cf1f5157.mp3",
    'softer on "good".': "voice/c89748dc.mp3",
    'softer on "can".': "voice/bc31cc7d.mp3",
    'softer on "it".': "voice/46beadbc.mp3",
    'softer on "this".': "voice/e6af6079.mp3",
    'softer on "call".': "voice/d4acdc89.mp3",
    'softer on "later".': "voice/7973cbf9.mp3",
    'softer on "meeting".': "voice/8cf20846.mp3",
    'softer on "lunch".': "voice/7f640437.mp3",
    'softer on "on".': "voice/7c721324.mp3",
    'softer on "have".': "voice/637774cb.mp3",
    'softer on "hi".': "voice/d929fb3e.mp3",
    'softer on "your".': "voice/ce739b9e.mp3",
    'softer on "been".': "voice/63ea5c9b.mp3",
    'softer on "three".': "voice/b2eab573.mp3",
    'softer on "please".': "voice/8fa57edb.mp3",
    'softer on "am".': "voice/51fbac7b.mp3",
    'softer on "will".': "voice/fe1421ad.mp3",
    'softer on "dinner".': "voice/e6ee9415.mp3",
    'softer on "minutes".': "voice/543e758a.mp3",
    "today went breathy.": "voice/57199a81.mp3",
    "voice went breathy.": "voice/2b7fd10e.mp3",
    "i went breathy.": "voice/3123446b.mp3",
    "and went breathy.": "voice/cb801509.mp3",
    "we went breathy.": "voice/1ca4925e.mp3",
    "noon went breathy.": "voice/7476594c.mp3",
    "is went breathy.": "voice/f11bf0b2.mp3",
    "are went breathy.": "voice/48143c8a.mp3",
    "you went breathy.": "voice/64abbe43.mp3",
    "a went breathy.": "voice/dc6a2bb3.mp3",
    "minute went breathy.": "voice/ea99b19e.mp3",
    "to went breathy.": "voice/a1486ccb.mp3",
    "the went breathy.": "voice/ed5bc3c3.mp3",
    "lemon went breathy.": "voice/760bdaaf.mp3",
    "tea went breathy.": "voice/8956e4de.mp3",
    "me went breathy.": "voice/b8f354d8.mp3",
    "morning went breathy.": "voice/b72e8f60.mp3",
    "good went breathy.": "voice/e5d985b7.mp3",
    "can went breathy.": "voice/07ed4d62.mp3",
    "it went breathy.": "voice/97a3d26f.mp3",
    "this went breathy.": "voice/268278b6.mp3",
    "call went breathy.": "voice/b7705f5e.mp3",
    "later went breathy.": "voice/dd0c8c5e.mp3",
    "meeting went breathy.": "voice/afb06c45.mp3",
    "lunch went breathy.": "voice/b54ece70.mp3",
    "on went breathy.": "voice/76a918af.mp3",
    "have went breathy.": "voice/c7726a14.mp3",
    "hi went breathy.": "voice/1206eba5.mp3",
    "your went breathy.": "voice/e4217555.mp3",
    "been went breathy.": "voice/a6882fbc.mp3",
    "three went breathy.": "voice/80ee58bc.mp3",
    "please went breathy.": "voice/286e1ddc.mp3",
    "am went breathy.": "voice/daea0f6c.mp3",
    "will went breathy.": "voice/13b6d14a.mp3",
    "dinner went breathy.": "voice/ba6899da.mp3",
    "minutes went breathy.": "voice/431b0c11.mp3",
    'less air on "today".': "voice/04f59e70.mp3",
    'less air on "voice".': "voice/b5d98c67.mp3",
    'less air on "i".': "voice/899ea08a.mp3",
    'less air on "and".': "voice/a29bde30.mp3",
    'less air on "we".': "voice/3672a323.mp3",
    'less air on "noon".': "voice/a4cb93c9.mp3",
    'less air on "is".': "voice/6c346a07.mp3",
    'less air on "are".': "voice/04eedf63.mp3",
    'less air on "you".': "voice/87777a96.mp3",
    'less air on "a".': "voice/70d421b2.mp3",
    'less air on "minute".': "voice/2e05d9db.mp3",
    'less air on "to".': "voice/b6d36812.mp3",
    'less air on "the".': "voice/6870e3f2.mp3",
    'less air on "lemon".': "voice/5d726786.mp3",
    'less air on "tea".': "voice/537b26e3.mp3",
    'less air on "me".': "voice/a1a7efad.mp3",
    'less air on "morning".': "voice/5aeeb1bd.mp3",
    'less air on "good".': "voice/d5cf8b1e.mp3",
    'less air on "can".': "voice/9c866c57.mp3",
    'less air on "it".': "voice/eb54264a.mp3",
    'less air on "this".': "voice/8cbe2f8b.mp3",
    'less air on "call".': "voice/edc4c39b.mp3",
    'less air on "later".': "voice/c00b45d7.mp3",
    'less air on "meeting".': "voice/1cca4860.mp3",
    'less air on "lunch".': "voice/f0a13729.mp3",
    'less air on "on".': "voice/80e25ef2.mp3",
    'less air on "have".': "voice/badd87b5.mp3",
    'less air on "hi".': "voice/1d3493a4.mp3",
    'less air on "your".': "voice/c513b38c.mp3",
    'less air on "been".': "voice/e7278c61.mp3",
    'less air on "three".': "voice/7b56a879.mp3",
    'less air on "please".': "voice/6f1a4405.mp3",
    'less air on "am".': "voice/960644e1.mp3",
    'less air on "will".': "voice/73d4d1e7.mp3",
    'less air on "dinner".': "voice/5d26d3b7.mp3",
    'less air on "minutes".': "voice/eeac7ec4.mp3",
    'clearer on "today".': "voice/98fa80c1.mp3",
    'clearer on "voice".': "voice/f6c79b7e.mp3",
    'clearer on "i".': "voice/62284e03.mp3",
    'clearer on "and".': "voice/2cfb5361.mp3",
    'clearer on "we".': "voice/2ef098a4.mp3",
    'clearer on "noon".': "voice/e292b49e.mp3",
    'clearer on "is".': "voice/7910e71c.mp3",
    'clearer on "are".': "voice/d9607bc6.mp3",
    'clearer on "you".': "voice/fc64fd63.mp3",
    'clearer on "a".': "voice/fa54329b.mp3",
    'clearer on "minute".': "voice/4d24c894.mp3",
    'clearer on "to".': "voice/57879079.mp3",
    'clearer on "the".': "voice/97ec2143.mp3",
    'clearer on "lemon".': "voice/b45a2b83.mp3",
    'clearer on "tea".': "voice/ad58e8b2.mp3",
    'clearer on "me".': "voice/f5079992.mp3",
    'clearer on "morning".': "voice/fc70330c.mp3",
    'clearer on "good".': "voice/55308d5d.mp3",
    'clearer on "can".': "voice/e8328296.mp3",
    'clearer on "it".': "voice/0e29ee8d.mp3",
    'clearer on "this".': "voice/db51c528.mp3",
    'clearer on "call".': "voice/134021e4.mp3",
    'clearer on "later".': "voice/9e677e8e.mp3",
    'clearer on "meeting".': "voice/582b4cf9.mp3",
    'clearer on "lunch".': "voice/e4422308.mp3",
    'clearer on "on".': "voice/8d4b83f9.mp3",
    'clearer on "have".': "voice/c8092d52.mp3",
    'clearer on "hi".': "voice/c64e1d23.mp3",
    'clearer on "your".': "voice/4830dcbb.mp3",
    'clearer on "been".': "voice/febf9c82.mp3",
    'clearer on "three".': "voice/5605850c.mp3",
    'clearer on "please".': "voice/9ed2bd62.mp3",
    'clearer on "am".': "voice/31450186.mp3",
    'clearer on "will".': "voice/b9506290.mp3",
    'clearer on "dinner".': "voice/35e33128.mp3",
    'clearer on "minutes".': "voice/2e78da01.mp3",
    'shape "today".': "voice/a6d8f645.mp3",
    'shape "voice".': "voice/6b341982.mp3",
    'shape "i".': "voice/fc4bc74f.mp3",
    'shape "and".': "voice/da98e40d.mp3",
    'shape "we".': "voice/e63aaf18.mp3",
    'shape "noon".': "voice/8e181ee2.mp3",
    'shape "is".': "voice/955f9180.mp3",
    'shape "are".': "voice/749d163a.mp3",
    'shape "you".': "voice/118188ef.mp3",
    'shape "a".': "voice/15164627.mp3",
    'shape "minute".': "voice/97a41190.mp3",
    'shape "to".': "voice/13602c5d.mp3",
    'shape "the".': "voice/6ce8b29f.mp3",
    'shape "lemon".': "voice/ecfe3427.mp3",
    'shape "tea".': "voice/c1ded46e.mp3",
    'shape "me".': "voice/ac51b006.mp3",
    'shape "morning".': "voice/d669c000.mp3",
    'shape "good".': "voice/3a6393e1.mp3",
    'shape "can".': "voice/440e1c0a.mp3",
    'shape "it".': "voice/91aee399.mp3",
    'shape "this".': "voice/f15aa134.mp3",
    'shape "call".': "voice/6b082588.mp3",
    'shape "later".': "voice/e77573d2.mp3",
    'shape "meeting".': "voice/46618295.mp3",
    'shape "lunch".': "voice/2e45212c.mp3",
    'shape "on".': "voice/49241fdd.mp3",
    'shape "have".': "voice/148f2e26.mp3",
    'shape "hi".': "voice/f7fa5ad7.mp3",
    'shape "your".': "voice/c73d9c5f.mp3",
    'shape "been".': "voice/0b20d22e.mp3",
    'shape "three".': "voice/1e49f400.mp3",
    'shape "please".': "voice/1896a83e.mp3",
    'shape "am".': "voice/26fd29c2.mp3",
    'shape "will".': "voice/fffcaf7c.mp3",
    'shape "dinner".': "voice/bebb547c.mp3",
    'shape "minutes".': "voice/ebcf3735.mp3",
    'more melody on "today".': "voice/32466dc8.mp3",
    'more melody on "voice".': "voice/f561e61f.mp3",
    'more melody on "i".': "voice/64b73cf2.mp3",
    'more melody on "and".': "voice/03418598.mp3",
    'more melody on "we".': "voice/00d99e4b.mp3",
    'more melody on "noon".': "voice/dafcf8d1.mp3",
    'more melody on "is".': "voice/233c057f.mp3",
    'more melody on "are".': "voice/6eab405b.mp3",
    'more melody on "you".': "voice/4629722e.mp3",
    'more melody on "a".': "voice/7d81bbca.mp3",
    'more melody on "minute".': "voice/2784c5d3.mp3",
    'more melody on "to".': "voice/f32ee78a.mp3",
    'more melody on "the".': "voice/20f95afa.mp3",
    'more melody on "lemon".': "voice/f6bf6dde.mp3",
    'more melody on "tea".': "voice/3d0b3bbb.mp3",
    'more melody on "me".': "voice/bb3a22c5.mp3",
    'more melody on "morning".': "voice/eca4b445.mp3",
    'more melody on "good".': "voice/9b3bb706.mp3",
    'more melody on "can".': "voice/2842727f.mp3",
    'more melody on "it".': "voice/e11ef202.mp3",
    'more melody on "this".': "voice/df3bfaf3.mp3",
    'more melody on "call".': "voice/a6a25063.mp3",
    'more melody on "later".': "voice/67231edf.mp3",
    'more melody on "meeting".': "voice/20931328.mp3",
    'more melody on "lunch".': "voice/fcaed091.mp3",
    'more melody on "on".': "voice/8b6b5a3a.mp3",
    'more melody on "have".': "voice/23ac4dcd.mp3",
    'more melody on "hi".': "voice/08fa910c.mp3",
    'more melody on "your".': "voice/7f154f34.mp3",
    'more melody on "been".': "voice/e8795499.mp3",
    'more melody on "three".': "voice/c3daf561.mp3",
    'more melody on "please".': "voice/51439e7d.mp3",
    'more melody on "am".': "voice/144e58d9.mp3",
    'more melody on "will".': "voice/39f760bf.mp3",
    'more melody on "dinner".': "voice/11cf568f.mp3",
    'more melody on "minutes".': "voice/0f86256c.mp3",
    'not so flat on "today".': "voice/7ca13223.mp3",
    'not so flat on "voice".': "voice/162fa390.mp3",
    'not so flat on "i".': "voice/5f27d7d9.mp3",
    'not so flat on "and".': "voice/0063a41b.mp3",
    'not so flat on "we".': "voice/67c045fa.mp3",
    'not so flat on "noon".': "voice/eabcdff8.mp3",
    'not so flat on "is".': "voice/3f275322.mp3",
    'not so flat on "are".': "voice/375e2168.mp3",
    'not so flat on "you".': "voice/977c81ed.mp3",
    'not so flat on "a".': "voice/77f256b1.mp3",
    'not so flat on "minute".': "voice/4a50025a.mp3",
    'not so flat on "to".': "voice/248affcf.mp3",
    'not so flat on "the".': "voice/25af00a9.mp3",
    'not so flat on "lemon".': "voice/e3e75749.mp3",
    'not so flat on "tea".': "voice/0306d020.mp3",
    'not so flat on "me".': "voice/0ac095bc.mp3",
    'not so flat on "morning".': "voice/52deac2e.mp3",
    'not so flat on "good".': "voice/4682d9cb.mp3",
    'not so flat on "can".': "voice/8d19dbfc.mp3",
    'not so flat on "it".': "voice/8007321f.mp3",
    'not so flat on "this".': "voice/ff0340fe.mp3",
    'not so flat on "call".': "voice/6e0c4862.mp3",
    'not so flat on "later".': "voice/2f31dc80.mp3",
    'not so flat on "meeting".': "voice/843cdd07.mp3",
    'not so flat on "lunch".': "voice/4016e386.mp3",
    'not so flat on "on".': "voice/5deebfab.mp3",
    'not so flat on "have".': "voice/7a1ccd38.mp3",
    'not so flat on "hi".': "voice/4d9c7bbd.mp3",
    'not so flat on "your".': "voice/63fb01d5.mp3",
    'not so flat on "been".': "voice/b67d5fac.mp3",
    'not so flat on "three".': "voice/76fc91e6.mp3",
    'not so flat on "please".': "voice/658c3e58.mp3",
    'not so flat on "am".': "voice/f6083160.mp3",
    'not so flat on "will".': "voice/73bd7cde.mp3",
    'not so flat on "dinner".': "voice/7937c4f6.mp3",
    'not so flat on "minutes".': "voice/35fc60d7.mp3",
    'louder on "today".': "voice/2e1d4eb2.mp3",
    'louder on "voice".': "voice/602a5d31.mp3",
    'louder on "i".': "voice/6af31b10.mp3",
    'louder on "and".': "voice/43597052.mp3",
    'louder on "we".': "voice/4bd42841.mp3",
    'louder on "noon".': "voice/b5d9346b.mp3",
    'louder on "is".': "voice/113b2bb5.mp3",
    'louder on "are".': "voice/6e3da63d.mp3",
    'louder on "you".': "voice/57c62018.mp3",
    'louder on "a".': "voice/031effa8.mp3",
    'louder on "minute".': "voice/463249f9.mp3",
    'louder on "to".': "voice/47ed4e08.mp3",
    'louder on "the".': "voice/646a4148.mp3",
    'louder on "lemon".': "voice/ba39c41c.mp3",
    'louder on "tea".': "voice/f5128f59.mp3",
    'louder on "me".': "voice/2ab5a807.mp3",
    'louder on "morning".': "voice/6deb0baf.mp3",
    'louder on "good".': "voice/a2a7e374.mp3",
    'louder on "can".': "voice/fbc23175.mp3",
    'louder on "it".': "voice/5c21f1e4.mp3",
    'louder on "this".': "voice/61180391.mp3",
    'louder on "call".': "voice/e5a9bcc1.mp3",
    'louder on "later".': "voice/92b79fd1.mp3",
    'louder on "meeting".': "voice/104afcbe.mp3",
    'louder on "lunch".': "voice/a056306f.mp3",
    'louder on "on".': "voice/9cb6a53c.mp3",
    'louder on "have".': "voice/8c96fbb3.mp3",
    'louder on "hi".': "voice/e021d856.mp3",
    'louder on "your".': "voice/eb916076.mp3",
    'louder on "been".': "voice/2adbeac3.mp3",
    'louder on "three".': "voice/47c39ceb.mp3",
    'louder on "please".': "voice/84564643.mp3",
    'louder on "am".': "voice/8560ef63.mp3",
    'louder on "will".': "voice/53f51df5.mp3",
    'louder on "dinner".': "voice/e57e435d.mp3",
    'louder on "minutes".': "voice/e13fbac2.mp3",
    'a little louder on "today".': "voice/1c87cc23.mp3",
    'a little louder on "checking".': "voice/9cc3fd42.mp3",
    'a little louder on "voice".': "voice/b6163d90.mp3",
    'a little louder on "i".': "voice/c478d1d9.mp3",
    'a little louder on "and".': "voice/19be2e1b.mp3",
    'a little louder on "curious".': "voice/ee329b9c.mp3",
    'a little louder on "we".': "voice/e639d3fa.mp3",
    'a little louder on "noon".': "voice/d4441df8.mp3",
    'a little louder on "down".': "voice/470482fe.mp3",
    'a little louder on "is".': "voice/bda0e122.mp3",
    'a little louder on "arriving".': "voice/bfb21fb2.mp3",
    'a little louder on "are".': "voice/50b8ab68.mp3",
    'a little louder on "you".': "voice/b0d70bed.mp3",
    'a little louder on "doing".': "voice/8c6014e9.mp3",
    'a little louder on "all".': "voice/71d22791.mp3",
    'a little louder on "a".': "voice/dd4350b1.mp3",
    'a little louder on "minute".': "voice/0254705a.mp3",
    'a little louder on "to".': "voice/a3048dcf.mp3",
    'a little louder on "the".': "voice/3f098aa9.mp3",
    'a little louder on "lemon".': "voice/83cdf149.mp3",
    'a little louder on "tea".': "voice/1c615a20.mp3",
    'a little louder on "me".': "voice/893a23bc.mp3",
    'a little louder on "morning".': "voice/01d7d62e.mp3",
    'a little louder on "good".': "voice/300a17cb.mp3",
    'a little louder on "did".': "voice/f2513b4f.mp3",
    'a little louder on "can".': "voice/a67465fc.mp3",
    'a little louder on "by".': "voice/0201bffb.mp3",
    'a little louder on "back".': "voice/14b24881.mp3",
    'a little louder on "center".': "voice/0dcac25f.mp3",
    'a little louder on "checked".': "voice/16f4de63.mp3",
    'a little louder on "address".': "voice/f9dbb61e.mp3",
    'a little louder on "it".': "voice/fe80c01f.mp3",
    'a little louder on "this".': "voice/e88a7efe.mp3",
    'a little louder on "call".': "voice/57938662.mp3",
    'a little louder on "later".': "voice/cf187680.mp3",
    'a little louder on "already".': "voice/4554869a.mp3",
    'a little louder on "asked".': "voice/68c7c742.mp3",
    'a little louder on "anna".': "voice/3256c914.mp3",
    'a little louder on "about".': "voice/c00a92cb.mp3",
    'a little louder on "appointment".': "voice/dcee4cbf.mp3",
    'a little louder on "don\u2019t".': "voice/baf3121a.mp3",
    'a little louder on "belongs".': "voice/4f25c29a.mp3",
    'a little louder on "could".': "voice/a6b2c1d3.mp3",
    'a little louder on "come".': "voice/576d9fc6.mp3",
    'a little louder on "meeting".': "voice/33360707.mp3",
    'a little louder on "after".': "voice/04b1062c.mp3",
    'a little louder on "lunch".': "voice/dffd7d86.mp3",
    'a little louder on "blue".': "voice/3ed8fa8e.mp3",
    'a little louder on "on".': "voice/dc684dab.mp3",
    'a little louder on "brought".': "voice/26f06193.mp3",
    'a little louder on "charger".': "voice/feb1bc0c.mp3",
    'a little louder on "concern".': "voice/550db9aa.mp3",
    'a little louder on "do".': "voice/99edd43f.mp3",
    'a little louder on "beside".': "voice/a5641a68.mp3",
    'a little louder on "dana".': "voice/c94cb4c8.mp3",
    'a little louder on "chose".': "voice/c15af346.mp3",
    'a little louder on "have".': "voice/63a40b38.mp3",
    'a little louder on "break".': "voice/e9882f59.mp3",
    'a little louder on "anything".': "voice/5d9f84e4.mp3",
    'a little louder on "hi".': "voice/cc1609bd.mp3",
    'a little louder on "your".': "voice/4d823fd5.mp3",
    'a little louder on "day".': "voice/fb4e9344.mp3",
    'a little louder on "been".': "voice/a0049dac.mp3",
    'a little louder on "calling".': "voice/33430cd6.mp3",
    'a little louder on "check".': "voice/a8d241c6.mp3",
    'a little louder on "at".': "voice/ea93e467.mp3",
    'a little louder on "three".': "voice/16e32be6.mp3",
    'a little louder on "please".': "voice/1d90ac58.mp3",
    'a little louder on "draft".': "voice/3feea8d1.mp3",
    'a little louder on "answer".': "voice/5181e938.mp3",
    'a little louder on "changed".': "voice/b49736ea.mp3",
    'a little louder on "chance".': "voice/0c219c0e.mp3",
    'a little louder on "brighter".': "voice/cbfee015.mp3",
    'a little louder on "bag".': "voice/95e5b4e8.mp3",
    'a little louder on "door".': "voice/7a55b392.mp3",
    'a little louder on "be".': "voice/46924cdf.mp3",
    'a little louder on "again".': "voice/8faac7ee.mp3",
    'a little louder on "describe".': "voice/d57c6ffb.mp3",
    'a little louder on "comfortable".': "voice/acace226.mp3",
    'a little louder on "change".': "voice/174c3c7a.mp3",
    'a little louder on "acknowledged".': "voice/107724c6.mp3",
    'a little louder on "clear".': "voice/3b198e13.mp3",
    'a little louder on "choosing".': "voice/2e104ff0.mp3",
    'a little louder on "comfortably".': "voice/95e88af2.mp3",
    'a little louder on "am".': "voice/7481bf60.mp3",
    'a little louder on "bread".': "voice/06035c18.mp3",
    'a little louder on "coffee".': "voice/72c3ae82.mp3",
    'a little louder on "will".': "voice/5d44bade.mp3",
    'a little louder on "before".': "voice/2d696b05.mp3",
    'a little louder on "dinner".': "voice/313c32f6.mp3",
    'a little louder on "cleaning".': "voice/d6ea5941.mp3",
    'a little louder on "minutes".': "voice/e4f58ad7.mp3",
    'a little louder on "bringing".': "voice/c5e36122.mp3",
    'a little louder on "but".': "voice/cb23e919.mp3",
    'a little louder on "colder".': "voice/e46c1023.mp3",
    'a little louder on "afternoon".': "voice/59a6b9e6.mp3",
    'a little louder on "around".': "voice/2cc6358f.mp3",
    'a little louder on "better".': "voice/161d79e0.mp3",
    'a little louder on "away".': "voice/91c0c2f4.mp3",
    'a little louder on "confirm".': "voice/f5c40bc6.mp3",
    'a little louder on "add".': "voice/e15300e1.mp3",
    'a little louder on "busy".': "voice/ed319477.mp3",
    'a little louder on "corner".': "voice/581d805b.mp3",
    'a little louder on "album".': "voice/0d5a7281.mp3",
    'a little louder on "drive".': "voice/4216c772.mp3",
    'a little louder on "bridge".': "voice/84bc7bfb.mp3",
    'a little louder on "book".': "voice/b70f6e5f.mp3",
    'a little louder on "any".': "voice/7010e3c0.mp3",
    "today was quiet.": "voice/f735454f.mp3",
    "voice was quiet.": "voice/6ae2f5be.mp3",
    "i was quiet.": "voice/6bb35c85.mp3",
    "and was quiet.": "voice/1563c687.mp3",
    "we was quiet.": "voice/c1c7cf6e.mp3",
    "noon was quiet.": "voice/403b4bc8.mp3",
    "is was quiet.": "voice/f32cd41a.mp3",
    "are was quiet.": "voice/28343662.mp3",
    "you was quiet.": "voice/4faf2c4d.mp3",
    "a was quiet.": "voice/5e8a491d.mp3",
    "minute was quiet.": "voice/827ac5ae.mp3",
    "to was quiet.": "voice/d19c0fe5.mp3",
    "the was quiet.": "voice/8b564ccd.mp3",
    "lemon was quiet.": "voice/3a2ec1f1.mp3",
    "tea was quiet.": "voice/2078b6ee.mp3",
    "me was quiet.": "voice/46d4868c.mp3",
    "morning was quiet.": "voice/30e2cc44.mp3",
    "good was quiet.": "voice/cd85f209.mp3",
    "can was quiet.": "voice/01a8f3aa.mp3",
    "it was quiet.": "voice/920f0cb1.mp3",
    "this was quiet.": "voice/5a7f68f6.mp3",
    "call was quiet.": "voice/a1be166e.mp3",
    "later was quiet.": "voice/b7897d6e.mp3",
    "meeting was quiet.": "voice/239091db.mp3",
    "lunch was quiet.": "voice/a3967e74.mp3",
    "on was quiet.": "voice/e101bbf1.mp3",
    "have was quiet.": "voice/4752c980.mp3",
    "hi was quiet.": "voice/a7b0043b.mp3",
    "your was quiet.": "voice/c0941c8b.mp3",
    "been was quiet.": "voice/ccc7ae18.mp3",
    "three was quiet.": "voice/a1b78918.mp3",
    "please was quiet.": "voice/a4ed66b8.mp3",
    "am was quiet.": "voice/c5d7dee8.mp3",
    "will was quiet.": "voice/a6490422.mp3",
    "dinner was quiet.": "voice/2412e692.mp3",
    "minutes was quiet.": "voice/d0abc1bf.mp3",
    "slow on today.": "voice/50290e76.mp3",
    "slow on voice.": "voice/541a2d4b.mp3",
    "slow on i.": "voice/82c19430.mp3",
    "slow on and.": "voice/0ed52a2e.mp3",
    "slow on we.": "voice/b73c19af.mp3",
    "slow on noon.": "voice/9d55e1ed.mp3",
    "slow on is.": "voice/f753435b.mp3",
    "slow on are.": "voice/ac3324ef.mp3",
    "slow on you.": "voice/2f306b74.mp3",
    "slow on a.": "voice/62adda18.mp3",
    "slow on minute.": "voice/416bccef.mp3",
    "slow on to.": "voice/5d40ca00.mp3",
    "slow on the.": "voice/41299c18.mp3",
    "slow on lemon.": "voice/695f5a1c.mp3",
    "slow on tea.": "voice/3b81d117.mp3",
    "slow on me.": "voice/abc31ce9.mp3",
    "slow on morning.": "voice/343f9f69.mp3",
    "slow on good.": "voice/30ef87b4.mp3",
    "slow on can.": "voice/49f03deb.mp3",
    "slow on it.": "voice/754bbaf0.mp3",
    "slow on this.": "voice/68ae514f.mp3",
    "slow on call.": "voice/a5193fa7.mp3",
    "slow on later.": "voice/b84393db.mp3",
    "slow on meeting.": "voice/164ce1be.mp3",
    "slow on lunch.": "voice/0c187d1d.mp3",
    "slow on on.": "voice/ce1c5bb0.mp3",
    "slow on have.": "voice/0bd53821.mp3",
    "slow on hi.": "voice/41d6cff2.mp3",
    "slow on your.": "voice/0392420a.mp3",
    "slow on been.": "voice/886e836d.mp3",
    "slow on three.": "voice/c0a109dd.mp3",
    "slow on please.": "voice/55247069.mp3",
    "slow on am.": "voice/9054a5ad.mp3",
    "slow on will.": "voice/727c1253.mp3",
    "slow on dinner.": "voice/9c103c6b.mp3",
    "slow on minutes.": "voice/5c31c9a2.mp3",
    'not so fast on "today".': "voice/08f6e10a.mp3",
    'not so fast on "voice".': "voice/2859b2e9.mp3",
    'not so fast on "i".': "voice/e7478a78.mp3",
    'not so fast on "and".': "voice/3f4935da.mp3",
    'not so fast on "we".': "voice/858236a9.mp3",
    'not so fast on "noon".': "voice/3d96d773.mp3",
    'not so fast on "is".': "voice/629d994d.mp3",
    'not so fast on "are".': "voice/8c522b75.mp3",
    'not so fast on "you".': "voice/a3772af0.mp3",
    'not so fast on "a".': "voice/ce7d0ba0.mp3",
    'not so fast on "minute".': "voice/68c922b1.mp3",
    'not so fast on "to".': "voice/75bb88e0.mp3",
    'not so fast on "the".': "voice/a6fb3c30.mp3",
    'not so fast on "lemon".': "voice/fb8a33f4.mp3",
    'not so fast on "tea".': "voice/e9162311.mp3",
    'not so fast on "me".': "voice/5c17e33f.mp3",
    'not so fast on "morning".': "voice/5b640377.mp3",
    'not so fast on "good".': "voice/9ca0ecfc.mp3",
    'not so fast on "can".': "voice/0cd21a9d.mp3",
    'not so fast on "it".': "voice/cd8491dc.mp3",
    'not so fast on "this".': "voice/93720b19.mp3",
    'not so fast on "call".': "voice/2eeb0329.mp3",
    'not so fast on "later".': "voice/f5f15919.mp3",
    'not so fast on "meeting".': "voice/ffea0566.mp3",
    'not so fast on "lunch".': "voice/fbe19157.mp3",
    'not so fast on "on".': "voice/1c84ac44.mp3",
    'not so fast on "have".': "voice/1e3463eb.mp3",
    'not so fast on "hi".': "voice/5fefdf5e.mp3",
    'not so fast on "your".': "voice/27748dbe.mp3",
    'not so fast on "been".': "voice/11ea3bbb.mp3",
    'not so fast on "three".': "voice/095cea93.mp3",
    'not so fast on "please".': "voice/e94b0cfb.mp3",
    'not so fast on "am".': "voice/5783929b.mp3",
    'not so fast on "will".': "voice/12c6824d.mp3",
    'not so fast on "dinner".': "voice/7c508735.mp3",
    'not so fast on "minutes".': "voice/8c20cbaa.mp3",
    "today went fast.": "voice/e2c6529c.mp3",
    "voice went fast.": "voice/f028f7a1.mp3",
    "i went fast.": "voice/bab64f72.mp3",
    "and went fast.": "voice/c2a87554.mp3",
    "we went fast.": "voice/4db7e631.mp3",
    "noon went fast.": "voice/0b561443.mp3",
    "is went fast.": "voice/b698b7ad.mp3",
    "are went fast.": "voice/e7eeacd5.mp3",
    "you went fast.": "voice/9cc745da.mp3",
    "a went fast.": "voice/750c56ca.mp3",
    "minute went fast.": "voice/c5864371.mp3",
    "to went fast.": "voice/4e5b4352.mp3",
    "the went fast.": "voice/d86e665a.mp3",
    "lemon went fast.": "voice/2b130ede.mp3",
    "tea went fast.": "voice/ac68cdb1.mp3",
    "me went fast.": "voice/04d88fa7.mp3",
    "morning went fast.": "voice/252d65bf.mp3",
    "good went fast.": "voice/fa9ae7f6.mp3",
    "can went fast.": "voice/9e1e2b9d.mp3",
    "it went fast.": "voice/535b759e.mp3",
    "this went fast.": "voice/59b06d39.mp3",
    "call went fast.": "voice/2dae2d31.mp3",
    "later went fast.": "voice/43799431.mp3",
    "meeting went fast.": "voice/6f002a88.mp3",
    "lunch went fast.": "voice/ca9f27cf.mp3",
    "on went fast.": "voice/d1e608de.mp3",
    "have went fast.": "voice/71203f9b.mp3",
    "hi went fast.": "voice/64979568.mp3",
    "your went fast.": "voice/f74fab18.mp3",
    "been went fast.": "voice/8f2a1cf3.mp3",
    "three went fast.": "voice/6419f7f3.mp3",
    "please went fast.": "voice/138e1d13.mp3",
    "am went fast.": "voice/4cf774e3.mp3",
    "will went fast.": "voice/1b292695.mp3",
    "dinner went fast.": "voice/1434ada5.mp3",
    "minutes went fast.": "voice/f1e925ac.mp3",
    'try "today" again.': "voice/e3d6b595.mp3",
    'try "voice" again.': "voice/609fba86.mp3",
    'try "i" again.': "voice/fffa8b8f.mp3",
    'try "and" again.': "voice/7628612d.mp3",
    'try "we" again.': "voice/26b940cc.mp3",
    'try "noon" again.': "voice/f2811c96.mp3",
    'try "is" again.': "voice/c14cb744.mp3",
    'try "are" again.': "voice/a23570fe.mp3",
    'try "you" again.': "voice/3725ad9f.mp3",
    'try "a" again.': "voice/408cfad7.mp3",
    'try "minute" again.': "voice/bc44cb74.mp3",
    'try "to" again.': "voice/e2f6302d.mp3",
    'try "the" again.': "voice/b9e79ddf.mp3",
    'try "lemon" again.': "voice/a595bef7.mp3",
    'try "tea" again.': "voice/340ab292.mp3",
    'try "me" again.': "voice/c25dffca.mp3",
    'try "morning" again.': "voice/6ba636d4.mp3",
    'try "good" again.': "voice/458bf851.mp3",
    'try "can" again.': "voice/6c3bdb9e.mp3",
    'try "it" again.': "voice/03d444f9.mp3",
    'try "this" again.': "voice/85529a18.mp3",
    'try "call" again.': "voice/127288fc.mp3",
    'try "later" again.': "voice/91093e66.mp3",
    'try "meeting" again.': "voice/9f6b24b5.mp3",
    'try "lunch" again.': "voice/10f3c170.mp3",
    'try "on" again.': "voice/6cd3b61d.mp3",
    'try "have" again.': "voice/7eab06ea.mp3",
    'try "hi" again.': "voice/bd03a697.mp3",
    'try "your" again.': "voice/e86adebf.mp3",
    'try "been" again.': "voice/9251cbd2.mp3",
    'try "three" again.': "voice/b8bea354.mp3",
    'try "please" again.': "voice/19e86a02.mp3",
    'try "am" again.': "voice/00ee5c06.mp3",
    'try "will" again.': "voice/b01cb190.mp3",
    'try "dinner" again.': "voice/51a17730.mp3",
    'try "minutes" again.': "voice/b85dd995.mp3",
    '"today" did not land.': "voice/ab537a91.mp3",
    '"i\u2019m" did not land.': "voice/15c352d1.mp3",
    '"checking" did not land.': "voice/24bcf068.mp3",
    '"in" did not land.': "voice/5b4289f1.mp3",
    '"with" did not land.': "voice/f828ba30.mp3",
    '"my" did not land.': "voice/d939d02a.mp3",
    '"voice" did not land.': "voice/e5251780.mp3",
    '"i\u2019ll" did not land.': "voice/9ff33cce.mp3",
    '"speak" did not land.': "voice/f10fdc50.mp3",
    '"naturally" did not land.': "voice/b82a332c.mp3",
    '"notice" did not land.': "voice/1a2e2068.mp3",
    '"what" did not land.': "voice/c86af5c6.mp3",
    '"i" did not land.': "voice/17e96e7f.mp3",
    '"hear" did not land.': "voice/73a1e8dc.mp3",
    '"and" did not land.': "voice/c84644a9.mp3",
    '"stay" did not land.': "voice/f3cbb65b.mp3",
    '"curious" did not land.': "voice/50ad36e4.mp3",
    '"maybe" did not land.': "voice/765fa492.mp3",
    '"we" did not land.': "voice/49531bf0.mp3",
    '"meet" did not land.': "voice/fcff3b59.mp3",
    '"near" did not land.': "voice/ff76e0a6.mp3",
    '"noon" did not land.': "voice/652df2ca.mp3",
    '"voo" did not land.': "voice/d279d40e.mp3",
    '"glides" did not land.': "voice/cc4650aa.mp3",
    '"gently" did not land.': "voice/f767a667.mp3",
    '"up" did not land.': "voice/7f0ed05b.mp3",
    '"then" did not land.': "voice/d80f84f9.mp3",
    '"down" did not land.': "voice/6042a1ec.mp3",
    '"who" did not land.': "voice/9b306ea6.mp3",
    '"is" did not land.': "voice/807938ec.mp3",
    '"arriving" did not land.': "voice/512fcff0.mp3",
    '"are" did not land.': "voice/d3667614.mp3",
    '"ready" did not land.': "voice/7f1ed62f.mp3",
    '"whenever" did not land.': "voice/c203e748.mp3",
    '"you" did not land.': "voice/9b4909e7.mp3",
    '"how" did not land.': "voice/98df8dd4.mp3",
    '"doing" did not land.': "voice/dc90663f.mp3",
    '"all" did not land.': "voice/5ef9fa7f.mp3",
    '"right" did not land.': "voice/6595603c.mp3",
    '"nina" did not land.': "voice/82478250.mp3",
    '"needs" did not land.': "voice/c785747d.mp3",
    '"a" did not land.': "voice/4bff63f7.mp3",
    '"minute" did not land.': "voice/3e3d4330.mp3",
    '"to" did not land.': "voice/2d57afdf.mp3",
    '"finish" did not land.': "voice/5b2a6745.mp3",
    '"the" did not land.': "voice/4861b267.mp3",
    '"lemon" did not land.': "voice/d09c8ccb.mp3",
    '"tea" did not land.': "voice/0137a8f0.mp3",
    '"minnie" did not land.': "voice/6626a9d0.mp3",
    '"may" did not land.': "voice/a4b80189.mp3",
    '"me" did not land.': "voice/8678a1ae.mp3",
    '"morning" did not land.': "voice/3c436546.mp3",
    '"see" did not land.': "voice/b0a90a7b.mp3",
    '"leave" did not land.': "voice/549852fb.mp3",
    '"green" did not land.': "voice/b4e7ad07.mp3",
    '"key" did not land.': "voice/55cc29b7.mp3",
    '"say" did not land.': "voice/700c359b.mp3",
    '"set" did not land.': "voice/be8f699a.mp3",
    '"sat" did not land.': "voice/e7371cde.mp3",
    '"soft" did not land.': "voice/71739f0c.mp3",
    '"soon" did not land.': "voice/1d43daa5.mp3",
    '"that" did not land.': "voice/fd297977.mp3",
    '"was" did not land.': "voice/174c7325.mp3",
    '"very" did not land.': "voice/4e737558.mp3",
    '"good" did not land.': "voice/ed556543.mp3",
    '"idea" did not land.': "voice/7e9414dd.mp3",
    '"did" did not land.': "voice/1dbff411.mp3",
    '"keys" did not land.': "voice/4a5d4d14.mp3",
    '"window" did not land.': "voice/29d8b824.mp3",
    '"can" did not land.': "voice/dc64b7bc.mp3",
    '"give" did not land.': "voice/4b05e2e7.mp3",
    '"mah" did not land.': "voice/6e520190.mp3",
    '"by" did not land.': "voice/11ebba4f.mp3",
    '"stays" did not land.': "voice/12535470.mp3",
    '"easy" did not land.': "voice/4fcd4e42.mp3",
    '"middle" did not land.': "voice/bd829803.mp3",
    '"one" did not land.': "voice/f56a0786.mp3",
    '"step" did not land.': "voice/84e888a6.mp3",
    '"more" did not land.': "voice/154ea79b.mp3",
    '"back" did not land.': "voice/ba72b955.mp3",
    '"center" did not land.': "voice/17eb163f.mp3",
    '"finished" did not land.': "voice/87754fba.mp3",
    '"message" did not land.': "voice/99bcd89f.mp3",
    '"checked" did not land.': "voice/41941349.mp3",
    '"address" did not land.': "voice/53a499ea.mp3",
    '"sent" did not land.': "voice/7b63c296.mp3",
    '"it" did not land.': "voice/b85cac0b.mp3",
    '"this" did not land.': "voice/883581b8.mp3",
    '"call" did not land.': "voice/5aa8a0f0.mp3",
    '"little" did not land.': "voice/cf42f478.mp3",
    '"later" did not land.': "voice/03dd4370.mp3",
    '"already" did not land.': "voice/bd4ce7fe.mp3",
    '"asked" did not land.': "voice/9a589aba.mp3",
    '"anna" did not land.': "voice/1fca3c22.mp3",
    '"about" did not land.': "voice/574e2d11.mp3",
    '"our" did not land.': "voice/871d3240.mp3",
    '"early" did not land.': "voice/5cfc4ce7.mp3",
    '"appointment" did not land.': "voice/ee6558fd.mp3",
    '"really" did not land.': "voice/0cdd7741.mp3",
    '"need" did not land.': "voice/5fc3e634.mp3",
    '"earlier" did not land.': "voice/7a57e5c2.mp3",
    '"no" did not land.': "voice/6685d9bd.mp3",
    '"don\u2019t" did not land.': "voice/851d26aa.mp3",
    '"think" did not land.': "voice/b80e3c82.mp3",
    '"belongs" did not land.': "voice/6d5e781e.mp3",
    '"over" did not land.': "voice/c37a70a6.mp3",
    '"there" did not land.': "voice/4d01c224.mp3",
    '"could" did not land.': "voice/53843611.mp3",
    '"come" did not land.': "voice/76c62618.mp3",
    '"here" did not land.': "voice/8c9900b2.mp3",
    '"for" did not land.': "voice/bb65590b.mp3",
    '"moment" did not land.': "voice/fbbb4964.mp3",
    '"thought" did not land.': "voice/9f3cf125.mp3",
    '"were" did not land.': "voice/871f7677.mp3",
    '"meeting" did not land.': "voice/5bc058fd.mp3",
    '"after" did not land.': "voice/9131d410.mp3",
    '"lunch" did not land.': "voice/03d5c1b6.mp3",
    '"wanted" did not land.': "voice/59604001.mp3",
    '"blue" did not land.': "voice/9335df14.mp3",
    '"where" did not land.': "voice/33aa3b43.mp3",
    '"still" did not land.': "voice/09040808.mp3",
    '"on" did not land.': "voice/e33d3a4b.mp3",
    '"table" did not land.': "voice/641b39f6.mp3",
    '"found" did not land.': "voice/0d4e6336.mp3",
    '"brought" did not land.': "voice/964016e1.mp3",
    '"tickets" did not land.': "voice/5d572b55.mp3",
    '"charger" did not land.': "voice/496b08c0.mp3",
    '"sweater" did not land.': "voice/a2154303.mp3",
    '"notebook" did not land.': "voice/d0c9185b.mp3",
    '"oh" did not land.': "voice/91eff0f5.mp3",
    '"that\u2019s" did not land.': "voice/6831548f.mp3",
    '"wonderful" did not land.': "voice/6e822984.mp3",
    '"genuinely" did not land.': "voice/48e9cb34.mp3",
    '"so" did not land.': "voice/1f4a2e1e.mp3",
    '"happy" did not land.': "voice/fd3ecf88.mp3",
    '"understand" did not land.': "voice/e698b812.mp3",
    '"concern" did not land.': "voice/b376e80a.mp3",
    '"recommend" did not land.': "voice/8f90887c.mp3",
    '"do" did not land.': "voice/269650cf.mp3",
    '"next" did not land.': "voice/ea669d13.mp3",
    '"tessa" did not land.': "voice/573edf2a.mp3",
    '"tiny" did not land.': "voice/af86f652.mp3",
    '"silver" did not land.': "voice/3756125b.mp3",
    '"tray" did not land.': "voice/90e9c4f4.mp3",
    '"beside" did not land.': "voice/2cc65fb2.mp3",
    '"dana" did not land.': "voice/e29e97d2.mp3",
    '"told" did not land.': "voice/1ebe3d2f.mp3",
    '"lena" did not land.': "voice/e8d4489e.mp3",
    '"red" did not land.': "voice/d57d49a7.mp3",
    '"note" did not land.': "voice/cc283404.mp3",
    '"sasha" did not land.': "voice/2260fea0.mp3",
    '"chose" did not land.': "voice/21f9e116.mp3",
    '"scarf" did not land.': "voice/17544491.mp3",
    '"visit" did not land.': "voice/3d226de7.mp3",
    '"schedule" did not land.': "voice/2e4d6617.mp3",
    '"looks" did not land.': "voice/54412316.mp3",
    '"like" did not land.': "voice/695f7639.mp3",
    '"have" did not land.': "voice/66f651a2.mp3",
    '"plenty" did not land.': "voice/a361fcec.mp3",
    '"of" did not land.': "voice/30905693.mp3",
    '"time" did not land.': "voice/e21e961f.mp3",
    '"email" did not land.': "voice/3849134e.mp3",
    '"make" did not land.': "voice/a5919946.mp3",
    '"some" did not land.': "voice/38d400a8.mp3",
    '"take" did not land.': "voice/781e6859.mp3",
    '"short" did not land.': "voice/af9fe9ac.mp3",
    '"break" did not land.': "voice/aabc22e3.mp3",
    '"hey" did not land.': "voice/04f694a4.mp3",
    '"way" did not land.': "voice/487bd81f.mp3",
    '"now" did not land.': "voice/495544fe.mp3",
    '"pick" did not land.': "voice/53ec0ae3.mp3",
    '"anything" did not land.': "voice/9a440e7e.mp3",
    '"hi" did not land.': "voice/3a80cedd.mp3",
    '"it\u2019s" did not land.': "voice/70dcd373.mp3",
    '"has" did not land.': "voice/eece24fa.mp3",
    '"your" did not land.': "voice/ce8a546d.mp3",
    '"day" did not land.': "voice/6d3ab7c4.mp3",
    '"been" did not land.': "voice/0ce6375a.mp3",
    '"calling" did not land.': "voice/0e00ef7e.mp3",
    '"check" did not land.': "voice/dcbbd8ce.mp3",
    '"whether" did not land.': "voice/8450a195.mp3",
    '"at" did not land.': "voice/5633a7b3.mp3",
    '"three" did not land.': "voice/976095da.mp3",
    '"get" did not land.': "voice/30b2e65e.mp3",
    '"vegetable" did not land.': "voice/bfc2cd73.mp3",
    '"sandwich" did not land.': "voice/d5b565bf.mp3",
    '"please" did not land.': "voice/1b38dffa.mp3",
    '"iced" did not land.': "voice/cee019b7.mp3",
    '"first" did not land.': "voice/a68e1678.mp3",
    '"draft" did not land.': "voice/1b1878d7.mp3",
    '"waiting" did not land.': "voice/987698d3.mp3",
    '"answer" did not land.': "voice/8837af76.mp3",
    '"send" did not land.': "voice/71bc7646.mp3",
    '"final" did not land.': "voice/63890c3e.mp3",
    '"version" did not land.': "voice/01e9e01e.mp3",
    '"weather" did not land.': "voice/0eb814aa.mp3",
    '"finally" did not land.': "voice/e7e5ecd3.mp3",
    '"changed" did not land.': "voice/42d89942.mp3",
    '"had" did not land.': "voice/f83723c5.mp3",
    '"chance" did not land.': "voice/34b5b078.mp3",
    '"outside" did not land.': "voice/f971567f.mp3",
    '"something" did not land.': "voice/fb8424d2.mp3",
    '"unexpectedly" did not land.': "voice/c1d0a234.mp3",
    '"funny" did not land.': "voice/99179c32.mp3",
    '"happened" did not land.': "voice/63550743.mp3",
    '"while" did not land.': "voice/fdb9bbe1.mp3",
    '"getting" did not land.': "voice/ff63b9ce.mp3",
    '"when" did not land.': "voice/f1b1c9a0.mp3",
    '"rain" did not land.': "voice/632f8bea.mp3",
    '"stopped" did not land.': "voice/d356bb61.mp3",
    '"street" did not land.': "voice/c29f0d91.mp3",
    '"looked" did not land.': "voice/d55a311e.mp3",
    '"brighter" did not land.': "voice/60aebb19.mp3",
    '"everyone" did not land.': "voice/de8a2563.mp3",
    '"stepped" did not land.': "voice/a3161cef.mp3",
    '"once" did not land.': "voice/374258ff.mp3",
    '"left" did not land.': "voice/8921996b.mp3",
    '"bag" did not land.': "voice/4a139b68.mp3",
    '"front" did not land.': "voice/442b9ac3.mp3",
    '"door" did not land.': "voice/eb1cc170.mp3",
    '"be" did not land.': "voice/d3638ebb.mp3",
    '"going" did not land.': "voice/995ab7d4.mp3",
    '"pause" did not land.': "voice/bd800bd4.mp3",
    '"reset" did not land.': "voice/89f733fb.mp3",
    '"again" did not land.': "voice/76d7b8e6.mp3",
    '"easily" did not land.': "voice/43d447ef.mp3",
    '"thanks" did not land.': "voice/cb8a282b.mp3",
    '"okay" did not land.': "voice/a49d6e10.mp3",
    '"off" did not land.': "voice/c1c145cd.mp3",
    '"describe" did not land.': "voice/966e5313.mp3",
    '"place" did not land.': "voice/93946dc7.mp3",
    '"feel" did not land.': "voice/85b57a84.mp3",
    '"comfortable" did not land.': "voice/804f7f86.mp3",
    '"explain" did not land.': "voice/27f7e027.mp3",
    '"why" did not land.': "voice/bbd55e40.mp3",
    '"small" did not land.': "voice/7a138bd7.mp3",
    '"change" did not land.': "voice/98c47684.mp3",
    '"would" did not land.': "voice/76638a15.mp3",
    '"improve" did not land.': "voice/6d33dab2.mp3",
    '"everyday" did not land.': "voice/eb6d2471.mp3",
    '"routine" did not land.': "voice/da75a15a.mp3",
    '"work" did not land.': "voice/5467321b.mp3",
    '"truth" did not land.': "voice/b9173cb1.mp3",
    '"universally" did not land.': "voice/c2d87a88.mp3",
    '"acknowledged" did not land.': "voice/37fdf48c.mp3",
    '"single" did not land.': "voice/b4a72cb0.mp3",
    '"man" did not land.': "voice/9c966f06.mp3",
    '"possession" did not land.': "voice/6a22dbb2.mp3",
    '"fortune" did not land.': "voice/843d1911.mp3",
    '"must" did not land.': "voice/2668a1d3.mp3",
    '"want" did not land.': "voice/e8e364c6.mp3",
    '"wife" did not land.': "voice/7a528d47.mp3",
    '"clear" did not land.': "voice/20a73755.mp3",
    '"expressive" did not land.': "voice/74bd4d72.mp3",
    '"sounding" did not land.': "voice/3b8fc63f.mp3",
    '"myself" did not land.': "voice/bdc65884.mp3",
    '"choosing" did not land.': "voice/12b61d02.mp3",
    '"know" did not land.': "voice/fda2ec6d.mp3",
    '"find" did not land.': "voice/1472471d.mp3",
    '"comfortably" did not land.': "voice/793780f2.mp3",
    '"far" did not land.': "voice/9414ab81.mp3",
    '"am" did not land.': "voice/323c606a.mp3",
    '"glad" did not land.': "voice/0048f352.mp3",
    '"made" did not land.': "voice/3b66efc3.mp3",
    '"just" did not land.': "voice/199320f6.mp3",
    '"got" did not land.': "voice/33acd174.mp3",
    '"nice" did not land.': "voice/b861b947.mp3",
    '"hello" did not land.': "voice/45275592.mp3",
    '"hope" did not land.': "voice/8512581e.mp3",
    '"stop" did not land.': "voice/ac3487bc.mp3",
    '"store" did not land.': "voice/a237d341.mp3",
    '"home" did not land.': "voice/eb1e8ca1.mp3",
    '"milk" did not land.': "voice/66895c55.mp3",
    '"bread" did not land.': "voice/e6bb913c.mp3",
    '"heading" did not land.': "voice/8c0f8f6c.mp3",
    '"post" did not land.': "voice/b88c464e.mp3",
    '"office" did not land.': "voice/c60e98e8.mp3",
    '"coffee" did not land.': "voice/04c922d8.mp3",
    '"or" did not land.': "voice/5ccf3c3f.mp3",
    '"will" did not land.': "voice/2951f654.mp3",
    '"drop" did not land.': "voice/24307d57.mp3",
    '"package" did not land.': "voice/7159bc22.mp3",
    '"before" did not land.': "voice/a1fc8c91.mp3",
    '"dinner" did not land.': "voice/e2da99c4.mp3",
    '"grab" did not land.': "voice/dd47f3d6.mp3",
    '"dry" did not land.': "voice/4c3a1fb1.mp3",
    '"cleaning" did not land.': "voice/4e27e645.mp3",
    '"if" did not land.': "voice/0650c589.mp3",
    '"nearby" did not land.': "voice/e761a26d.mp3",
    '"notes" did not land.': "voice/f433320d.mp3",
    '"from" did not land.': "voice/6b1c924c.mp3",
    '"ten" did not land.': "voice/be81280f.mp3",
    '"minutes" did not land.': "voice/b6381d81.mp3",
    '"update" did not land.': "voice/2a18972f.mp3",
    '"look" did not land.': "voice/92f28019.mp3",
    '"moved" did not land.': "voice/bf8e5f4b.mp3",
    '"free" did not land.': "voice/08318c82.mp3",
    '"let" did not land.': "voice/ab6ad03d.mp3",
    '"else" did not land.': "voice/fccb64eb.mp3",
    '"bringing" did not land.': "voice/bf7e6b14.mp3",
    '"jacket" did not land.': "voice/98fce002.mp3",
    '"sun" did not land.': "voice/b76b9698.mp3",
    '"out" did not land.': "voice/81c80876.mp3",
    '"but" did not land.': "voice/cf0f05d7.mp3",
    '"wind" did not land.': "voice/c1fe278e.mp3",
    '"pretty" did not land.': "voice/2f828534.mp3",
    '"strong" did not land.': "voice/144f183d.mp3",
    '"colder" did not land.': "voice/f57758ff.mp3",
    '"than" did not land.': "voice/bb3ede5d.mp3",
    '"expected" did not land.': "voice/f993dde0.mp3",
    '"traffic" did not land.': "voice/d4996749.mp3",
    '"slow" did not land.': "voice/63134c23.mp3",
    '"fog" did not land.': "voice/56993e56.mp3",
    '"not" did not land.': "voice/7603ac4d.mp3",
    '"lifted" did not land.': "voice/17d84ff4.mp3",
    '"yet" did not land.': "voice/55887eec.mp3",
    '"should" did not land.': "voice/d049b8ed.mp3",
    '"warm" did not land.': "voice/8f8113a3.mp3",
    '"afternoon" did not land.': "voice/ccc6d39e.mp3",
    '"tonight" did not land.': "voice/4e59972d.mp3",
    '"six" did not land.': "voice/b17c9192.mp3",
    '"us" did not land.': "voice/833e0ee0.mp3",
    '"around" did not land.': "voice/1e0a3e57.mp3",
    '"four" did not land.': "voice/7ebf43fc.mp3",
    '"rushing" did not land.': "voice/a803bedc.mp3",
    '"thinking" did not land.': "voice/a6b21884.mp3",
    '"walk" did not land.': "voice/3eb3a40b.mp3",
    '"holds" did not land.': "voice/09e02148.mp3",
    '"saturday" did not land.': "voice/11325099.mp3",
    '"works" did not land.': "voice/43339230.mp3",
    '"better" did not land.': "voice/70f8ed26.mp3",
    '"friday" did not land.': "voice/27cad565.mp3",
    '"text" did not land.': "voice/c5c0d791.mp3",
    '"away" did not land.': "voice/4228eb02.mp3",
    '"two" did not land.': "voice/6c693ef0.mp3",
    '"june" did not land.': "voice/46a1623c.mp3",
    '"returning" did not land.': "voice/fc591ac0.mp3",
    '"sorry" did not land.': "voice/105c9e4d.mp3",
    '"missed" did not land.': "voice/e92a1a2b.mp3",
    '"road" did not land.': "voice/f72a78c2.mp3",
    '"keep" did not land.': "voice/2abaf2f3.mp3",
    '"few" did not land.': "voice/0b97fe80.mp3",
    '"confirm" did not land.': "voice/d2e34ae6.mp3",
    '"oat" did not land.': "voice/d06b5e82.mp3",
    '"soup" did not land.': "voice/e990bd35.mp3",
    '"side" did not land.': "voice/66714431.mp3",
    '"salad" did not land.': "voice/609bf86d.mp3",
    '"add" did not land.': "voice/eb700faf.mp3",
    '"order" did not land.': "voice/3854b31e.mp3",
    '"ice" did not land.': "voice/255e843b.mp3",
    '"water" did not land.': "voice/8f2c228b.mp3",
    '"special" did not land.': "voice/1cd6f72b.mp3",
    '"busy" did not land.': "voice/d37e9cbb.mp3",
    '"weekend" did not land.': "voice/ee91e315.mp3",
    '"helped" did not land.': "voice/58ed3df2.mp3",
    '"tried" did not land.': "voice/5c2e3cf6.mp3",
    '"new" did not land.': "voice/36f7e0c8.mp3",
    '"corner" did not land.': "voice/24fad3cb.mp3",
    '"sister" did not land.': "voice/2d663f58.mp3",
    '"visiting" did not land.': "voice/8a5c50a7.mp3",
    '"week" did not land.': "voice/7f162fa4.mp3",
    '"house" did not land.': "voice/299c9e82.mp3",
    '"full" did not land.': "voice/202b4b07.mp3",
    '"listening" did not land.': "voice/6ee8e5ad.mp3",
    '"album" did not land.': "voice/b10040b7.mp3",
    '"mentioned" did not land.': "voice/538cc4c7.mp3",
    '"drive" did not land.': "voice/f07ee97e.mp3",
    '"past" did not land.': "voice/69e1b1e4.mp3",
    '"bridge" did not land.': "voice/3450db0b.mp3",
    '"book" did not land.': "voice/1defdfa3.mp3",
    '"ending" did not land.': "voice/38f6f819.mp3",
    '"surprised" did not land.': "voice/e16c5c1d.mp3",
    '"any" did not land.': "voice/fd034a14.mp3",
    '"rest" did not land.': "voice/8656939e.mp3",
    '"meaning" did not land.': "voice/e36891ff.mp3",
    '"tell" did not land.': "voice/a885cb55.mp3",
    '"trip" did not land.': "voice/dd49a92d.mp3",
    '"nothing" did not land.': "voice/cbacab4d.mp3",
    '"much" did not land.': "voice/d7038ac7.mp3",
    '"end" did not land.': "voice/22b25bed.mp3",
    'say "today" once more.': "voice/96f4c859.mp3",
    'say "voice" once more.': "voice/9486c2e2.mp3",
    'say "i" once more.': "voice/702823fb.mp3",
    'say "and" once more.': "voice/94a2c651.mp3",
    'say "we" once more.': "voice/dd1b8cc8.mp3",
    'say "noon" once more.': "voice/902f244a.mp3",
    'say "is" once more.': "voice/51b82890.mp3",
    'say "are" once more.': "voice/2cd08eda.mp3",
    'say "you" once more.': "voice/b5640d8f.mp3",
    'say "a" once more.': "voice/b0446513.mp3",
    'say "minute" once more.': "voice/40c08c28.mp3",
    'say "to" once more.': "voice/fdf83ee5.mp3",
    'say "the" once more.': "voice/1d900feb.mp3",
    'say "lemon" once more.': "voice/82d7908b.mp3",
    'say "tea" once more.': "voice/19468252.mp3",
    'say "me" once more.': "voice/d7bda65e.mp3",
    'say "morning" once more.': "voice/a20fc41c.mp3",
    'say "good" once more.': "voice/e4242be1.mp3",
    'say "can" once more.': "voice/a9c3209e.mp3",
    'say "it" once more.': "voice/b51c88d5.mp3",
    'say "this" once more.': "voice/ebda180c.mp3",
    'say "call" once more.': "voice/d464e5d0.mp3",
    'say "later" once more.': "voice/bf756832.mp3",
    'say "meeting" once more.': "voice/b4e440dd.mp3",
    'say "lunch" once more.': "voice/fe170af4.mp3",
    'say "on" once more.': "voice/5a36de41.mp3",
    'say "have" once more.': "voice/8e297f8a.mp3",
    'say "hi" once more.': "voice/007cbdbf.mp3",
    'say "your" once more.': "voice/f86b6377.mp3",
    'say "been" once more.': "voice/72f8c26e.mp3",
    'say "three" once more.': "voice/8867a554.mp3",
    'say "please" once more.': "voice/05a839aa.mp3",
    'say "am" once more.': "voice/1019ee92.mp3",
    'say "will" once more.': "voice/d0bd94ec.mp3",
    'say "dinner" once more.': "voice/da33ca44.mp3",
    'say "minutes" once more.': "voice/43be510d.mp3"
  };
  var PRACTICE_CLIPS = {
    "hum the next word up in the lighter part of your voice, and keep it where i say it.": "voice/af_bella/66551211.mp3",
    "lift the end of the word and keep it light, the way i finish it.": "voice/af_bella/0510ccac.mp3",
    "keep a little air moving through the last word, and leave the end light and clear, the way mine is.": "voice/af_bella/3039330c.mp3",
    "lift the tongue toward the ridge behind your top teeth, so the vowel sits as forward as mine.": "voice/af_bella/d90c833f.mp3",
    "use a little less air so the tone stays light and clear, the way mine does.": "voice/af_bella/2536b2b9.mp3",
    "this one is too noisy to coach.": "voice/af_bella/59005fc4.mp3",
    "lift the pitch at the end of the word and keep it light, the way i finish it, so the last sound does not fall.": "voice/af_bella/7f959d91.mp3",
    "say that word once more, and leave the pitch up in the lighter part of the voice, the way i just did.": "voice/af_bella/a21b4fe1.mp3",
    "finish the word while the pitch is still up and the tone is still light, the same way mine does.": "voice/af_bella/933a0a7a.mp3",
    "lift your tongue a little higher, toward the ridge behind your top teeth, so the vowel sits as forward as mine.": "voice/af_bella/0b7eed89.mp3",
    "ease the jaw, keep the tongue forward, and say it again the way i do.": "voice/af_bella/05ff517c.mp3",
    "whisper a small ee with the tongue high, then the word, so the vowel stays as forward as mine.": "voice/af_bella/a05cb44a.mp3",
    "lift your larynx a little, like a whispered ee, and keep the tongue high so the sound is as small and light as mine.": "voice/af_bella/09fbf703.mp3",
    "bring the tongue up behind the top teeth, then say the word again the way i do.": "voice/af_bella/6a9ad7ec.mp3",
    "start from a thin sigh at the front of the mouth, then say the word with almost no buzz in the chest, as light as i am.": "voice/af_bella/23ac2f0d.mp3",
    "hum a small hm on the lips, lightly, only as easy as i am.": "voice/af_bella/2e6828a6.mp3",
    "let the word start thin, with less thickness in the chest, then say it again at the same light weight i use.": "voice/af_bella/e22b40c9.mp3",
    "take a breath before the last words, and keep a little air moving so the end stays light and clear, the way mine does.": "voice/af_bella/2fe365c9.mp3",
    "put a thin stream of air under the last word so it stays up with my pitch and does not creak.": "voice/af_bella/f33a19bd.mp3",
    "breathe, then finish the word while the tone is still light and the air is moving, the way i do.": "voice/af_bella/f9c2f0e1.mp3",
    "let the pitch sit up in the lighter part of your voice, where i say it, and keep it there.": "voice/af_bella/d43d0d1f.mp3",
    "start the word up where my pitch sits, and stay there through the whole word.": "voice/af_bella/ed4df9c4.mp3",
    "keep the tone connected, with less air leaking, and as light as i say it.": "voice/af_bella/61f401a2.mp3",
    "ease off, and start from a small hum at the front, mm, then the word, without squeezing to reach my pitch.": "voice/af_bella/3ec6e3cf.mp3",
    "use less push. let it start as thin and easy as i do.": "voice/af_bella/0994b591.mp3",
    "hum a light mm at the lips, then slide into the word without pressing.": "voice/af_bella/c3c2a3e0.mp3",
    "this one is too noisy to coach. try it a little closer, or wait for a quieter stretch of road.": "voice/af_bella/59d25d3a.mp3",
    "i am hearing the road more than your voice, so i will not guess. try that line again when it is quieter.": "voice/af_bella/49ab5c0f.mp3",
    "nothing to fix there.": "voice/af_bella/bc1d6430.mp3",
    "the coach is paused. say resume when you want to continue.": "voice/af_bella/2b97e705.mp3",
    "the coach is listening again.": "voice/af_bella/9aed588f.mp3",
    "stopping. i saved this drive.": "voice/af_bella/d1c37e23.mp3",
    "next line.": "voice/af_bella/f354bb04.mp3",
    "say that once more.": "voice/af_bella/21e3f4e7.mp3",
    "free talk. i will coach whatever you say. say lines when you want the prompts back.": "voice/af_bella/2eb8baca.mp3",
    "back to lines.": "voice/af_bella/e182dd82.mp3",
    "nothing to report yet.": "voice/af_bella/672dc411.mp3",
    "i am listening again.": "voice/af_bella/e1eafac7.mp3",
    "next.": "voice/af_bella/b9612eb2.mp3",
    "again.": "voice/af_bella/8e9617b3.mp3",
    "mmm\u2014maybe we meet near noon.": "voice/af_bella/e6fc72ed.mp3",
    "who is arriving? we are ready whenever you are.": "voice/af_bella/1f9d0af4.mp3",
    "nina needs a minute to finish the lemon tea.": "voice/af_bella/2cd16eb3.mp3",
    "minnie and nina may meet me in the morning.": "voice/af_bella/229ca184.mp3",
    "i finished the message, checked the address, and sent it this morning.": "voice/af_bella/c1eb9010.mp3",
    "maybe i can call you a little later.": "voice/af_bella/04102efe.mp3",
    "really? i thought we were meeting after lunch!": "voice/af_bella/404acf42.mp3",
    "tessa set the tiny silver tray beside the tea.": "voice/af_bella/9267daf6.mp3",
    "hey, i\u2019m on my way now. do you need me to pick anything up?": "voice/af_bella/c7e77640.mp3",
    "hi! it\u2019s good to see you. how has your day been?": "voice/af_bella/aa94755e.mp3",
    "hi, i\u2019m calling to check whether my appointment is still at three.": "voice/af_bella/19f447b7.mp3",
    "could i get the vegetable sandwich, please, with iced tea and no lemon?": "voice/af_bella/7ded7677.mp3",
    "i finished the first draft. i\u2019m waiting on one answer, and then i can send the final version.": "voice/af_bella/8d162755.mp3",
    "the weather finally changed. have you had a chance to get outside today?": "voice/af_bella/2d725ac6.mp3",
    "this is the voice i\u2019m choosing today, and i know how to find it comfortably.": "voice/af_bella/924d5fb0.mp3",
    "hey, it is good to see you.": "voice/af_bella/da378b28.mp3",
    "good morning. how has your morning been so far?": "voice/af_bella/e7bb27bb.mp3",
    "hi. i am glad you made it.": "voice/af_bella/32827db0.mp3",
    "hey, i just got in. how are you doing?": "voice/af_bella/669545a4.mp3",
    "hi there. it is nice to hear your voice.": "voice/af_bella/348e5854.mp3",
    "hello. i hope your day is going all right.": "voice/af_bella/a6bc12f4.mp3",
    "i need to stop by the store on the way home.": "voice/af_bella/45e98a74.mp3",
    "could you pick up some milk and bread?": "voice/af_bella/8057f828.mp3",
    "i am heading to the post office after this.": "voice/af_bella/9bdb4258.mp3",
    "do we still need coffee, or did you already get some?": "voice/af_bella/e3496d50.mp3",
    "i will drop the package off before dinner.": "voice/af_bella/71be4f14.mp3",
    "can you grab the dry cleaning if you are nearby?": "voice/af_bella/ad59b86d.mp3",
    "i sent the notes from the meeting this morning.": "voice/af_bella/dbcb362c.mp3",
    "i can take a call in about ten minutes.": "voice/af_bella/45fbcfcc.mp3",
    "the update is ready whenever you want to look at it.": "voice/af_bella/f3aee9b5.mp3",
    "i moved the meeting to three, so we have a little more time.": "voice/af_bella/47faedd9.mp3",
    "i will finish this email, and then i am free.": "voice/af_bella/fe986188.mp3",
    "let me know if you need anything else from me today.": "voice/af_bella/d7d283f3.mp3",
    "it looks like rain later, so i am bringing a jacket.": "voice/af_bella/eb6a8d11.mp3",
    "the sun is out, but the wind is pretty strong.": "voice/af_bella/c4ab4cef.mp3",
    "it is colder than i expected this morning.": "voice/af_bella/e6ecf0c3.mp3",
    "traffic is slow, and the fog has not lifted yet.": "voice/af_bella/994fee5a.mp3",
    "it should warm up by the afternoon.": "voice/af_bella/18d9afcd.mp3",
    "are we still on for dinner tonight?": "voice/af_bella/36e576af.mp3",
    "i can meet you there a little after six.": "voice/af_bella/20a105ef.mp3",
    "let us leave around four, so we are not rushing.": "voice/af_bella/9079713d.mp3",
    "i was thinking we could walk over if the weather holds.": "voice/af_bella/6a1eeea9.mp3",
    "saturday works better for me than friday.": "voice/af_bella/4e1fca63.mp3",
    "i will text you when i am about ten minutes away.": "voice/af_bella/d4e21b48.mp3",
    "hi, i am calling to check whether my appointment is still at two.": "voice/af_bella/e192129f.mp3",
    "hi, this is june. i am returning your call.": "voice/af_bella/fb9aa856.mp3",
    "sorry i missed you. call me when you have a minute.": "voice/af_bella/c1199c19.mp3",
    "i am on the road, so i will keep this short.": "voice/af_bella/486dcfba.mp3",
    "can i call you back in a few minutes?": "voice/af_bella/3e938990.mp3",
    "hi, i wanted to confirm that we are still meeting at noon.": "voice/af_bella/061f98a4.mp3",
    "could i get a coffee with oat milk, please?": "voice/af_bella/d8bcaa7c.mp3",
    "i will have the vegetable soup and a side salad.": "voice/af_bella/b413cfc7.mp3",
    "can i add a tea to that order?": "voice/af_bella/6a1f6eab.mp3",
    "for here, please, and no ice in the water.": "voice/af_bella/c9e66a54.mp3",
    "could we get the check when you have a minute?": "voice/af_bella/78756a44.mp3",
    "i would like the sandwich on the lunch special, please.": "voice/af_bella/f3fe63a7.mp3",
    "work has been busy, but the weekend helped.": "voice/af_bella/d9e63cc8.mp3",
    "i tried that new place on the corner, and it was really good.": "voice/af_bella/ba8d185a.mp3",
    "my sister is visiting next week, so the house will be full.": "voice/af_bella/083da73e.mp3",
    "i have been listening to the album you mentioned.": "voice/af_bella/6cad7184.mp3",
    "the drive over was easy once i got past the bridge.": "voice/af_bella/7a8955a1.mp3",
    "i finally finished the book, and the ending surprised me.": "voice/af_bella/e5ffcf95.mp3",
    "how was your weekend? did you get any rest?": "voice/af_bella/8d01f7e0.mp3",
    "i keep meaning to tell you about the trip.": "voice/af_bella/e2d9fc58.mp3",
    "nothing much on my end. how about you?": "voice/af_bella/745b3bd8.mp3",
    "~today": "voice/af_bella/9ed49faa.mp3",
    "~i'm": "voice/af_bella/2907ed40.mp3",
    "~in": "voice/af_bella/fcd1fc42.mp3",
    "~with": "voice/af_bella/f653c635.mp3",
    "~my": "voice/af_bella/efdae227.mp3",
    "~voice": "voice/af_bella/3d60bc15.mp3",
    "~i": "voice/af_bella/3c5d4398.mp3",
    "~hear": "voice/af_bella/d1902179.mp3",
    "~and": "voice/af_bella/cd8260ca.mp3",
    "~mmm": "voice/af_bella/df609db2.mp3",
    "~maybe": "voice/af_bella/c5740e2f.mp3",
    "~we": "voice/af_bella/d7f45445.mp3",
    "~meet": "voice/af_bella/0494ff82.mp3",
    "~near": "voice/af_bella/1072661b.mp3",
    "~noon": "voice/af_bella/8f0ea2ef.mp3",
    "~up": "voice/af_bella/f6ee74e4.mp3",
    "~then": "voice/af_bella/11f5b7ea.mp3",
    "~who": "voice/af_bella/3fa76c43.mp3",
    "~is": "voice/af_bella/f1d1eaf1.mp3",
    "~arriving": "voice/af_bella/8ed700ad.mp3",
    "~are": "voice/af_bella/de8b75e9.mp3",
    "~ready": "voice/af_bella/041adec8.mp3",
    "~whenever": "voice/af_bella/b73e428d.mp3",
    "~you": "voice/af_bella/fec010b0.mp3",
    "~how": "voice/af_bella/afcc7fa1.mp3",
    "~doing": "voice/af_bella/8881c9b8.mp3",
    "~all": "voice/af_bella/c17dd0b8.mp3",
    "~right": "voice/af_bella/863372f9.mp3",
    "~nina": "voice/af_bella/67974735.mp3",
    "~needs": "voice/af_bella/fe473d6e.mp3",
    "~a": "voice/af_bella/345d3700.mp3",
    "~minute": "voice/af_bella/cce7580d.mp3",
    "~to": "voice/af_bella/ddf21f20.mp3",
    "~finish": "voice/af_bella/bd2ebb8e.mp3",
    "~the": "voice/af_bella/a93882c0.mp3",
    "~lemon": "voice/af_bella/38a15eec.mp3",
    "~tea": "voice/af_bella/e13f96ad.mp3",
    "~minnie": "voice/af_bella/b6ed97b5.mp3",
    "~may": "voice/af_bella/f3562fd2.mp3",
    "~me": "voice/af_bella/d3dab613.mp3",
    "~morning": "voice/af_bella/b3a1be2b.mp3",
    "~see": "voice/af_bella/71534044.mp3",
    "~leave": "voice/af_bella/ad94d274.mp3",
    "~set": "voice/af_bella/82535b07.mp3",
    "~that": "voice/af_bella/280067e8.mp3",
    "~was": "voice/af_bella/3396103e.mp3",
    "~good": "voice/af_bella/b785aaf4.mp3",
    "~did": "voice/af_bella/dc8e1212.mp3",
    "~can": "voice/af_bella/9e909431.mp3",
    "~by": "voice/af_bella/e7c50f40.mp3",
    "~easy": "voice/af_bella/280740cf.mp3",
    "~one": "voice/af_bella/beedca2b.mp3",
    "~more": "voice/af_bella/613159b4.mp3",
    "~back": "voice/af_bella/d92d5dee.mp3",
    "~finished": "voice/af_bella/db8e808f.mp3",
    "~message": "voice/af_bella/3c5007d8.mp3",
    "~checked": "voice/af_bella/81750ec2.mp3",
    "~address": "voice/af_bella/42d5f0bf.mp3",
    "~sent": "voice/af_bella/980142c3.mp3",
    "~it": "voice/af_bella/f2d1ec84.mp3",
    "~this": "voice/af_bella/1f13e175.mp3",
    "~call": "voice/af_bella/de94e525.mp3",
    "~little": "voice/af_bella/bcffe2e5.mp3",
    "~later": "voice/af_bella/ca7001d5.mp3",
    "~already": "voice/af_bella/f30f8893.mp3",
    "~about": "voice/af_bella/56a433ea.mp3",
    "~appointment": "voice/af_bella/ec2cc2a6.mp3",
    "~really": "voice/af_bella/cc72d6b2.mp3",
    "~need": "voice/af_bella/167b69e9.mp3",
    "~no": "voice/af_bella/fde346f6.mp3",
    "~over": "voice/af_bella/1033f263.mp3",
    "~there": "voice/af_bella/e4da9ca9.mp3",
    "~could": "voice/af_bella/42f5baf2.mp3",
    "~here": "voice/af_bella/d2b076b7.mp3",
    "~for": "voice/af_bella/d9ba72c4.mp3",
    "~thought": "voice/af_bella/f742e79e.mp3",
    "~were": "voice/af_bella/30c74fd0.mp3",
    "~meeting": "voice/af_bella/0deede1e.mp3",
    "~after": "voice/af_bella/45079f65.mp3",
    "~lunch": "voice/af_bella/855ae0ab.mp3",
    "~wanted": "voice/af_bella/c0ce7712.mp3",
    "~still": "voice/af_bella/be51a73d.mp3",
    "~on": "voice/af_bella/dce0d46c.mp3",
    "~so": "voice/af_bella/fdea02bb.mp3",
    "~do": "voice/af_bella/fdc9af10.mp3",
    "~next": "voice/af_bella/0083960c.mp3",
    "~tessa": "voice/af_bella/ae8674b7.mp3",
    "~tiny": "voice/af_bella/b8d30eb7.mp3",
    "~silver": "voice/af_bella/2989c954.mp3",
    "~tray": "voice/af_bella/7c344eb1.mp3",
    "~beside": "voice/af_bella/d22fff7f.mp3",
    "~looks": "voice/af_bella/1d38dcfb.mp3",
    "~like": "voice/af_bella/f0089712.mp3",
    "~have": "voice/af_bella/3e1e3d47.mp3",
    "~time": "voice/af_bella/acd9b798.mp3",
    "~email": "voice/af_bella/56455ed3.mp3",
    "~some": "voice/af_bella/19009685.mp3",
    "~take": "voice/af_bella/273aa402.mp3",
    "~short": "voice/af_bella/2ec9ff69.mp3",
    "~hey": "voice/af_bella/a5e474c9.mp3",
    "~way": "voice/af_bella/29960080.mp3",
    "~now": "voice/af_bella/2dc7fd13.mp3",
    "~pick": "voice/af_bella/1d180d44.mp3",
    "~anything": "voice/af_bella/8b9bec43.mp3",
    "~hi": "voice/af_bella/dbd406e6.mp3",
    "~it's": "voice/af_bella/ff263c5e.mp3",
    "~has": "voice/af_bella/b3d9fd77.mp3",
    "~your": "voice/af_bella/ca5a6166.mp3",
    "~day": "voice/af_bella/f1a1bad9.mp3",
    "~been": "voice/af_bella/707ce337.mp3",
    "~calling": "voice/af_bella/fb98dddb.mp3",
    "~check": "voice/af_bella/4cb1df83.mp3",
    "~whether": "voice/af_bella/2920b1d6.mp3",
    "~at": "voice/af_bella/e2be4b9c.mp3",
    "~three": "voice/af_bella/a8bd2b4f.mp3",
    "~get": "voice/af_bella/56f85253.mp3",
    "~vegetable": "voice/af_bella/ac0222d4.mp3",
    "~sandwich": "voice/af_bella/c67e74d8.mp3",
    "~please": "voice/af_bella/6f8eb8f7.mp3",
    "~iced": "voice/af_bella/51b4b8b8.mp3",
    "~first": "voice/af_bella/bfac0575.mp3",
    "~draft": "voice/af_bella/b48ef7c8.mp3",
    "~waiting": "voice/af_bella/db227d2c.mp3",
    "~answer": "voice/af_bella/762797d3.mp3",
    "~send": "voice/af_bella/88012993.mp3",
    "~final": "voice/af_bella/98b8b9d3.mp3",
    "~version": "voice/af_bella/ff9097cb.mp3",
    "~weather": "voice/af_bella/3132b817.mp3",
    "~finally": "voice/af_bella/a0c772bc.mp3",
    "~changed": "voice/af_bella/1cfe715f.mp3",
    "~had": "voice/af_bella/c0da11ee.mp3",
    "~chance": "voice/af_bella/c51a3bdd.mp3",
    "~outside": "voice/af_bella/4de4a780.mp3",
    "~when": "voice/af_bella/61a8e2bd.mp3",
    "~rain": "voice/af_bella/ed7ee2f7.mp3",
    "~once": "voice/af_bella/fa64af68.mp3",
    "~be": "voice/af_bella/03c53b54.mp3",
    "~going": "voice/af_bella/f7bbba91.mp3",
    "~off": "voice/af_bella/b002cd46.mp3",
    "~place": "voice/af_bella/04ebaa90.mp3",
    "~would": "voice/af_bella/8f8e4c2e.mp3",
    "~work": "voice/af_bella/cc74dd9c.mp3",
    "~want": "voice/af_bella/6d5bdbd3.mp3",
    "~choosing": "voice/af_bella/b5096267.mp3",
    "~know": "voice/af_bella/62ee55ce.mp3",
    "~find": "voice/af_bella/6fc886ce.mp3",
    "~comfortably": "voice/af_bella/67876b5f.mp3",
    "~far": "voice/af_bella/d9ab683a.mp3",
    "~am": "voice/af_bella/dbbe4097.mp3",
    "~glad": "voice/af_bella/f66c5e3f.mp3",
    "~made": "voice/af_bella/a3e0bfcc.mp3",
    "~just": "voice/af_bella/509c5b7b.mp3",
    "~got": "voice/af_bella/5b076329.mp3",
    "~nice": "voice/af_bella/4fb77518.mp3",
    "~hello": "voice/af_bella/db0594af.mp3",
    "~hope": "voice/af_bella/a2ef9283.mp3",
    "~stop": "voice/af_bella/6df95e61.mp3",
    "~store": "voice/af_bella/578ad4fa.mp3",
    "~home": "voice/af_bella/a6acb2e2.mp3",
    "~milk": "voice/af_bella/108ccade.mp3",
    "~bread": "voice/af_bella/ebf36c99.mp3",
    "~heading": "voice/af_bella/784a03e9.mp3",
    "~post": "voice/af_bella/f8da71b3.mp3",
    "~office": "voice/af_bella/4a98c70d.mp3",
    "~coffee": "voice/af_bella/565a0415.mp3",
    "~or": "voice/af_bella/f0e0f3e8.mp3",
    "~will": "voice/af_bella/d28fb7b1.mp3",
    "~drop": "voice/af_bella/cc45cc88.mp3",
    "~package": "voice/af_bella/0d883abf.mp3",
    "~before": "voice/af_bella/a78dddea.mp3",
    "~dinner": "voice/af_bella/fd0b9469.mp3",
    "~grab": "voice/af_bella/52025103.mp3",
    "~dry": "voice/af_bella/f976e66a.mp3",
    "~cleaning": "voice/af_bella/78783ab6.mp3",
    "~if": "voice/af_bella/04d208da.mp3",
    "~nearby": "voice/af_bella/8db2f326.mp3",
    "~notes": "voice/af_bella/fff5bd3e.mp3",
    "~from": "voice/af_bella/f5728119.mp3",
    "~ten": "voice/af_bella/d23f7f10.mp3",
    "~minutes": "voice/af_bella/0e304e5a.mp3",
    "~update": "voice/af_bella/c31c81e0.mp3",
    "~look": "voice/af_bella/6c14778a.mp3",
    "~moved": "voice/af_bella/625bfeec.mp3",
    "~free": "voice/af_bella/095a9baf.mp3",
    "~let": "voice/af_bella/532e0c86.mp3",
    "~else": "voice/af_bella/940ee464.mp3",
    "~bringing": "voice/af_bella/7735c629.mp3",
    "~jacket": "voice/af_bella/5b5dcd17.mp3",
    "~sun": "voice/af_bella/8c2c5b55.mp3",
    "~out": "voice/af_bella/d030cadb.mp3",
    "~but": "voice/af_bella/0f5503f0.mp3",
    "~wind": "voice/af_bella/d6943b2b.mp3",
    "~pretty": "voice/af_bella/5978a991.mp3",
    "~strong": "voice/af_bella/e7a5e8e6.mp3",
    "~colder": "voice/af_bella/69c2ac30.mp3",
    "~than": "voice/af_bella/12004546.mp3",
    "~expected": "voice/af_bella/4a804dfd.mp3",
    "~traffic": "voice/af_bella/d4e7fcf2.mp3",
    "~slow": "voice/af_bella/9334bccc.mp3",
    "~fog": "voice/af_bella/e6ba873b.mp3",
    "~not": "voice/af_bella/2ec7fea6.mp3",
    "~lifted": "voice/af_bella/1699c2e1.mp3",
    "~yet": "voice/af_bella/03cf2319.mp3",
    "~should": "voice/af_bella/614a15a6.mp3",
    "~warm": "voice/af_bella/843deaf4.mp3",
    "~afternoon": "voice/af_bella/254b95d3.mp3",
    "~tonight": "voice/af_bella/abe28de6.mp3",
    "~six": "voice/af_bella/7e7169cf.mp3",
    "~us": "voice/af_bella/f9ee799d.mp3",
    "~around": "voice/af_bella/9d226df8.mp3",
    "~four": "voice/af_bella/70804c79.mp3",
    "~rushing": "voice/af_bella/9c83e081.mp3",
    "~thinking": "voice/af_bella/08b30fa9.mp3",
    "~walk": "voice/af_bella/6a5759ec.mp3",
    "~holds": "voice/af_bella/9dfa15ed.mp3",
    "~saturday": "voice/af_bella/fb1d0eca.mp3",
    "~works": "voice/af_bella/caf95f3d.mp3",
    "~better": "voice/af_bella/61b2ed8b.mp3",
    "~friday": "voice/af_bella/f1fbf28e.mp3",
    "~text": "voice/af_bella/61dbf8d2.mp3",
    "~away": "voice/af_bella/0eaf56bf.mp3",
    "~two": "voice/af_bella/b361e085.mp3",
    "~june": "voice/af_bella/335337b9.mp3",
    "~returning": "voice/af_bella/5f7d0c5d.mp3",
    "~sorry": "voice/af_bella/cc4bcc86.mp3",
    "~missed": "voice/af_bella/201b6ef4.mp3",
    "~road": "voice/af_bella/17e97777.mp3",
    "~keep": "voice/af_bella/125950d4.mp3",
    "~few": "voice/af_bella/c6a24ff5.mp3",
    "~confirm": "voice/af_bella/cd69eb13.mp3",
    "~oat": "voice/af_bella/bfff14df.mp3",
    "~soup": "voice/af_bella/33ed394e.mp3",
    "~side": "voice/af_bella/b66b418a.mp3",
    "~salad": "voice/af_bella/e84e19be.mp3",
    "~add": "voice/af_bella/c968c298.mp3",
    "~order": "voice/af_bella/2f056233.mp3",
    "~ice": "voice/af_bella/219cb70c.mp3",
    "~water": "voice/af_bella/8c7fb52c.mp3",
    "~special": "voice/af_bella/0c4f1094.mp3",
    "~busy": "voice/af_bella/b3e5e664.mp3",
    "~weekend": "voice/af_bella/0415cb16.mp3",
    "~helped": "voice/af_bella/c7923c07.mp3",
    "~tried": "voice/af_bella/d20d2e7b.mp3",
    "~new": "voice/af_bella/3dd720cd.mp3",
    "~corner": "voice/af_bella/4a679ea4.mp3",
    "~sister": "voice/af_bella/e364b85d.mp3",
    "~visiting": "voice/af_bella/c5f24f58.mp3",
    "~week": "voice/af_bella/168d3b51.mp3",
    "~house": "voice/af_bella/490b4e47.mp3",
    "~full": "voice/af_bella/1634a5c8.mp3",
    "~listening": "voice/af_bella/ada4d63e.mp3",
    "~album": "voice/af_bella/8787c0d8.mp3",
    "~mentioned": "voice/af_bella/177b2920.mp3",
    "~drive": "voice/af_bella/fc9e0233.mp3",
    "~past": "voice/af_bella/cd0a8941.mp3",
    "~bridge": "voice/af_bella/edfb9ed4.mp3",
    "~book": "voice/af_bella/0597f594.mp3",
    "~ending": "voice/af_bella/094d4e8a.mp3",
    "~surprised": "voice/af_bella/aff64466.mp3",
    "~any": "voice/af_bella/d28268a9.mp3",
    "~rest": "voice/af_bella/a57eea53.mp3",
    "~meaning": "voice/af_bella/87572640.mp3",
    "~tell": "voice/af_bella/79fa33ae.mp3",
    "~trip": "voice/af_bella/8347e16e.mp3",
    "~nothing": "voice/af_bella/bb2808b6.mp3",
    "~much": "voice/af_bella/c1b3a998.mp3",
    "~end": "voice/af_bella/6fa4d7c6.mp3",
    "~sounded pressed": "voice/af_bella/49f4cad3.mp3",
    "~sounded pressed and fell into fry": "voice/af_bella/a122f534.mp3",
    "~sounded pressed and dropped": "voice/af_bella/2be63e78.mp3",
    "~sounded pressed and sat low in pitch": "voice/af_bella/bfafb705.mp3",
    "~sounded pressed and went heavy": "voice/af_bella/7b299b3f.mp3",
    "~sounded pressed and went chesty": "voice/af_bella/cd840fa4.mp3",
    "~sounded pressed and sounded too big in the throat": "voice/af_bella/e11e9c42.mp3",
    "~sounded pressed and went breathy": "voice/af_bella/dc164301.mp3",
    "~fell into fry": "voice/af_bella/ed59cfcd.mp3",
    "~fell into fry and dropped": "voice/af_bella/245793a6.mp3",
    "~fell into fry and sat low in pitch": "voice/af_bella/b373156b.mp3",
    "~fell into fry and went heavy": "voice/af_bella/5286b435.mp3",
    "~fell into fry and went chesty": "voice/af_bella/1e252162.mp3",
    "~fell into fry and sounded too big in the throat": "voice/af_bella/2098e470.mp3",
    "~fell into fry and went breathy": "voice/af_bella/dfa658ab.mp3",
    "~dropped": "voice/af_bella/f6b253e9.mp3",
    "~dropped and sat low in pitch": "voice/af_bella/b845709f.mp3",
    "~dropped and went heavy": "voice/af_bella/0a7d1079.mp3",
    "~dropped and went chesty": "voice/af_bella/842ee6ae.mp3",
    "~dropped and sounded too big in the throat": "voice/af_bella/cb2e749c.mp3",
    "~dropped and went breathy": "voice/af_bella/0250d61f.mp3",
    "~sat low in pitch": "voice/af_bella/72263a82.mp3",
    "~sat low in pitch and went heavy": "voice/af_bella/3136ad64.mp3",
    "~sat low in pitch and went chesty": "voice/af_bella/63090ac9.mp3",
    "~sat low in pitch and sounded too big in the throat": "voice/af_bella/f1f6c583.mp3",
    "~sat low in pitch and went breathy": "voice/af_bella/21427d0e.mp3",
    "~went heavy": "voice/af_bella/066660b8.mp3",
    "~went heavy and went chesty": "voice/af_bella/09252333.mp3",
    "~went heavy and sounded too big in the throat": "voice/af_bella/5c3f508d.mp3",
    "~went heavy and went breathy": "voice/af_bella/c7ed2d1c.mp3",
    "~went chesty": "voice/af_bella/6bd0f265.mp3",
    "~went chesty and sounded too big in the throat": "voice/af_bella/205b0978.mp3",
    "~went chesty and went breathy": "voice/af_bella/a57ff4f3.mp3",
    "~sounded too big in the throat": "voice/af_bella/62931bef.mp3",
    "~sounded too big in the throat and went breathy": "voice/af_bella/fbaf0c35.mp3",
    "~went breathy": "voice/af_bella/35d0ed52.mp3",
    "~is closer to how i say it": "voice/af_bella/51753685.mp3",
    "~moved toward my voice": "voice/af_bella/a1280619.mp3",
    "~held this time": "voice/af_bella/bbdcf0eb.mp3",
    "~phrases": "voice/af_bella/7cb8eb2d.mp3",
    "~held": "voice/af_bella/e5837502.mp3",
    "~had a note": "voice/af_bella/e60d0223.mp3",
    "~too noisy to coach": "voice/af_bella/2020773e.mp3",
    "~0": "voice/af_bella/855db683.mp3",
    "~1": "voice/af_bella/845db4f0.mp3",
    "~2": "voice/af_bella/875db9a9.mp3",
    "~3": "voice/af_bella/865db816.mp3",
    "~4": "voice/af_bella/895dbccf.mp3",
    "~5": "voice/af_bella/885dbb3c.mp3",
    "~6": "voice/af_bella/8b5dbff5.mp3",
    "~7": "voice/af_bella/8a5dbe62.mp3",
    "~8": "voice/af_bella/8d5dc31b.mp3",
    "~9": "voice/af_bella/8c5dc188.mp3",
    "~10": "voice/af_bella/1f838a40.mp3",
    "~11": "voice/af_bella/20838bd3.mp3",
    "~12": "voice/af_bella/21838d66.mp3",
    "~13": "voice/af_bella/22838ef9.mp3",
    "~14": "voice/af_bella/2383908c.mp3",
    "~15": "voice/af_bella/2483921f.mp3",
    "~16": "voice/af_bella/258393b2.mp3",
    "~17": "voice/af_bella/26839545.mp3",
    "~18": "voice/af_bella/278396d8.mp3",
    "~19": "voice/af_bella/2883986b.mp3",
    "~20": "voice/af_bella/b18b2bdb.mp3",
    "~21": "voice/af_bella/b08b2a48.mp3",
    "~22": "voice/af_bella/b38b2f01.mp3",
    "~23": "voice/af_bella/b28b2d6e.mp3",
    "~24": "voice/af_bella/b58b3227.mp3",
    "~25": "voice/af_bella/b48b3094.mp3",
    "~26": "voice/af_bella/b78b354d.mp3",
    "~27": "voice/af_bella/b68b33ba.mp3",
    "~28": "voice/af_bella/a98b1f43.mp3",
    "~29": "voice/af_bella/a88b1db0.mp3",
    "~30": "voice/af_bella/ab88e3d2.mp3",
    "~31": "voice/af_bella/ac88e565.mp3",
    "~32": "voice/af_bella/a988e0ac.mp3",
    "~33": "voice/af_bella/aa88e23f.mp3",
    "~34": "voice/af_bella/a788dd86.mp3",
    "~35": "voice/af_bella/a888df19.mp3",
    "~36": "voice/af_bella/a588da60.mp3",
    "~37": "voice/af_bella/a688dbf3.mp3",
    "~38": "voice/af_bella/b388f06a.mp3",
    "~39": "voice/af_bella/b488f1fd.mp3",
    "~40": "voice/af_bella/3d90856d.mp3",
    "~41": "voice/af_bella/3c9083da.mp3",
    "~42": "voice/af_bella/3b908247.mp3",
    "~43": "voice/af_bella/3a9080b4.mp3",
    "~44": "voice/af_bella/39907f21.mp3",
    "~45": "voice/af_bella/38907d8e.mp3",
    "~46": "voice/af_bella/37907bfb.mp3",
    "~47": "voice/af_bella/36907a68.mp3",
    "~48": "voice/af_bella/359078d5.mp3",
    "~49": "voice/af_bella/34907742.mp3",
    "~50": "voice/af_bella/b78d73e4.mp3",
    "~51": "voice/af_bella/b88d7577.mp3",
    "~52": "voice/af_bella/b98d770a.mp3",
    "~53": "voice/af_bella/ba8d789d.mp3",
    "~54": "voice/af_bella/b38d6d98.mp3",
    "~55": "voice/af_bella/b48d6f2b.mp3",
    "~56": "voice/af_bella/b58d70be.mp3",
    "~57": "voice/af_bella/b68d7251.mp3",
    "~58": "voice/af_bella/af8d674c.mp3",
    "~59": "voice/af_bella/b08d68df.mp3",
    "~60": "voice/af_bella/2994e31f.mp3",
    "~61": "voice/af_bella/2894e18c.mp3",
    "~62": "voice/af_bella/2b94e645.mp3",
    "~63": "voice/af_bella/2a94e4b2.mp3",
    "~64": "voice/af_bella/2594dcd3.mp3",
    "~65": "voice/af_bella/2494db40.mp3",
    "~66": "voice/af_bella/2794dff9.mp3",
    "~67": "voice/af_bella/2694de66.mp3",
    "~68": "voice/af_bella/3194efb7.mp3",
    "~69": "voice/af_bella/3094ee24.mp3",
    "~70": "voice/af_bella/23929b16.mp3",
    "~71": "voice/af_bella/24929ca9.mp3",
    "~72": "voice/af_bella/219297f0.mp3",
    "~73": "voice/af_bella/22929983.mp3",
    "~74": "voice/af_bella/2792a162.mp3",
    "~75": "voice/af_bella/2892a2f5.mp3",
    "~76": "voice/af_bella/25929e3c.mp3",
    "~77": "voice/af_bella/26929fcf.mp3",
    "~78": "voice/af_bella/2b92a7ae.mp3",
    "~79": "voice/af_bella/2c92a941.mp3",
    "~80": "voice/af_bella/b59a3cb1.mp3",
    "~81": "voice/af_bella/b49a3b1e.mp3",
    "~82": "voice/af_bella/b39a398b.mp3",
    "~83": "voice/af_bella/b29a37f8.mp3",
    "~84": "voice/af_bella/b99a42fd.mp3",
    "~85": "voice/af_bella/b89a416a.mp3",
    "~86": "voice/af_bella/b79a3fd7.mp3",
    "~87": "voice/af_bella/b69a3e44.mp3",
    "~88": "voice/af_bella/ad9a3019.mp3",
    "~89": "voice/af_bella/ac9a2e86.mp3",
    "~90": "voice/af_bella/af97f4a8.mp3",
    "~91": "voice/af_bella/b097f63b.mp3",
    "~92": "voice/af_bella/b197f7ce.mp3",
    "~93": "voice/af_bella/b297f961.mp3",
    "~94": "voice/af_bella/b397faf4.mp3",
    "~95": "voice/af_bella/b497fc87.mp3",
    "~96": "voice/af_bella/b597fe1a.mp3",
    "~97": "voice/af_bella/b697ffad.mp3",
    "~98": "voice/af_bella/a797e810.mp3",
    "~99": "voice/af_bella/a897e9a3.mp3",
    "~100": "voice/af_bella/0c12ee50.mp3",
    "~101": "voice/af_bella/0d12efe3.mp3",
    "~102": "voice/af_bella/0e12f176.mp3",
    "~103": "voice/af_bella/0f12f309.mp3",
    "~104": "voice/af_bella/1012f49c.mp3",
    "~105": "voice/af_bella/1112f62f.mp3",
    "~106": "voice/af_bella/1212f7c2.mp3",
    "~107": "voice/af_bella/1312f955.mp3",
    "~108": "voice/af_bella/1412fae8.mp3",
    "~109": "voice/af_bella/1512fc7b.mp3",
    "~110": "voice/af_bella/12153659.mp3",
    "~111": "voice/af_bella/111534c6.mp3",
    "~112": "voice/af_bella/10153333.mp3",
    "~113": "voice/af_bella/0f1531a0.mp3",
    "~114": "voice/af_bella/16153ca5.mp3",
    "~115": "voice/af_bella/15153b12.mp3",
    "~116": "voice/af_bella/1415397f.mp3",
    "~117": "voice/af_bella/131537ec.mp3",
    "~118": "voice/af_bella/1a1542f1.mp3",
    "~119": "voice/af_bella/1915415e.mp3",
    "~120": "voice/af_bella/18177e62.mp3",
    "~121": "voice/af_bella/19177ff5.mp3",
    "~122": "voice/af_bella/16177b3c.mp3",
    "~123": "voice/af_bella/17177ccf.mp3",
    "~124": "voice/af_bella/14177816.mp3",
    "~125": "voice/af_bella/151779a9.mp3",
    "~126": "voice/af_bella/121774f0.mp3",
    "~127": "voice/af_bella/13177683.mp3",
    "~128": "voice/af_bella/20178afa.mp3",
    "~129": "voice/af_bella/21178c8d.mp3",
    "~130": "voice/af_bella/1e19c66b.mp3",
    "~131": "voice/af_bella/1d19c4d8.mp3",
    "~132": "voice/af_bella/2019c991.mp3",
    "~133": "voice/af_bella/1f19c7fe.mp3",
    "~134": "voice/af_bella/2219ccb7.mp3",
    "~135": "voice/af_bella/2119cb24.mp3",
    "~136": "voice/af_bella/2419cfdd.mp3",
    "~137": "voice/af_bella/2319ce4a.mp3",
    "~138": "voice/af_bella/1619b9d3.mp3",
    "~139": "voice/af_bella/1519b840.mp3",
    "~140": "voice/af_bella/a41cd7f4.mp3",
    "~141": "voice/af_bella/a51cd987.mp3",
    "~142": "voice/af_bella/a61cdb1a.mp3",
    "~143": "voice/af_bella/a71cdcad.mp3",
    "~144": "voice/af_bella/a01cd1a8.mp3",
    "~145": "voice/af_bella/a11cd33b.mp3",
    "~146": "voice/af_bella/a21cd4ce.mp3",
    "~147": "voice/af_bella/a31cd661.mp3",
    "~148": "voice/af_bella/9c1ccb5c.mp3",
    "~149": "voice/af_bella/9d1cccef.mp3",
    "~150": "voice/af_bella/aa1f1ffd.mp3",
    "~151": "voice/af_bella/a91f1e6a.mp3",
    "~152": "voice/af_bella/a81f1cd7.mp3",
    "~153": "voice/af_bella/a71f1b44.mp3",
    "~154": "voice/af_bella/a61f19b1.mp3",
    "~155": "voice/af_bella/a51f181e.mp3",
    "~156": "voice/af_bella/a41f168b.mp3",
    "~157": "voice/af_bella/a31f14f8.mp3",
    "~158": "voice/af_bella/a21f1365.mp3",
    "~159": "voice/af_bella/a11f11d2.mp3",
    "~160": "voice/af_bella/902135a6.mp3",
    "~161": "voice/af_bella/91213739.mp3",
    "~162": "voice/af_bella/8e213280.mp3",
    "~163": "voice/af_bella/8f213413.mp3",
    "~164": "voice/af_bella/94213bf2.mp3",
    "~165": "voice/af_bella/95213d85.mp3",
    "~166": "voice/af_bella/922138cc.mp3",
    "~167": "voice/af_bella/93213a5f.mp3",
    "~168": "voice/af_bella/9821423e.mp3",
    "~169": "voice/af_bella/992143d1.mp3",
    "~170": "voice/af_bella/1624472f.mp3",
    "~171": "voice/af_bella/1524459c.mp3",
    "~172": "voice/af_bella/18244a55.mp3",
    "~173": "voice/af_bella/172448c2.mp3",
    "~174": "voice/af_bella/122440e3.mp3",
    "~175": "voice/af_bella/11243f50.mp3",
    "~176": "voice/af_bella/14244409.mp3",
    "~177": "voice/af_bella/13244276.mp3",
    "~178": "voice/af_bella/1e2453c7.mp3",
    "~179": "voice/af_bella/1d245234.mp3",
    "~180": "voice/af_bella/1c268f38.mp3",
    "~181": "voice/af_bella/1d2690cb.mp3",
    "~182": "voice/af_bella/1e26925e.mp3",
    "~183": "voice/af_bella/1f2693f1.mp3",
    "~184": "voice/af_bella/20269584.mp3",
    "~185": "voice/af_bella/21269717.mp3",
    "~186": "voice/af_bella/222698aa.mp3",
    "~187": "voice/af_bella/23269a3d.mp3",
    "~188": "voice/af_bella/142682a0.mp3",
    "~189": "voice/af_bella/15268433.mp3",
    "~190": "voice/af_bella/2228d741.mp3",
    "~191": "voice/af_bella/2128d5ae.mp3",
    "~192": "voice/af_bella/2028d41b.mp3",
    "~193": "voice/af_bella/1f28d288.mp3",
    "~194": "voice/af_bella/2628dd8d.mp3",
    "~195": "voice/af_bella/2528dbfa.mp3",
    "~196": "voice/af_bella/2428da67.mp3",
    "~197": "voice/af_bella/2328d8d4.mp3",
    "~198": "voice/af_bella/1a28caa9.mp3",
    "~199": "voice/af_bella/1928c916.mp3"
  };

  // client-logic.js
  var MAX_ATTEMPTS = 300;
  var MAX_DRIVE_LOG = 500;
  var MAX_OPEN_COMPLETIONS = 100;
  function mergeState(server, local) {
    const byKey = (name, key) => [...new Map([...server?.[name] || [], ...local?.[name] || []].map((item) => [key(item), item])).values()];
    return {
      ...server,
      ...local,
      attempts: byKey("attempts", (item) => item?.id).sort((a, b) => String(a?.date || "").localeCompare(String(b?.date || ""))),
      driveLog: byKey("driveLog", (item) => item?.id),
      completed: byKey("completed", (item) => item?.activity || `${item?.lesson}|${item?.date}`)
    };
  }
  function normalizeState(value) {
    const source = value && typeof value === "object" && !Array.isArray(value) ? value : {};
    const baselineAttemptId = typeof source.baselineAttemptId === "string" && source.baselineAttemptId.length > 0 && source.baselineAttemptId.length <= 80 ? source.baselineAttemptId : null;
    const pause = source.pausedSession;
    const activity = pause?.activity ?? null;
    const pausedSession = pause && typeof pause === "object" && !Array.isArray(pause) && typeof pause.lesson === "string" && pause.lesson.length > 0 && pause.lesson.length <= 80 && (activity === null || typeof activity === "string" && activity.length > 0 && activity.length <= 80) && typeof pause.date === "string" && Number.isFinite(Date.parse(pause.date)) && Number.isInteger(pause.comfort) && pause.comfort >= 1 && pause.comfort <= 5 ? {
      lesson: pause.lesson,
      activity,
      date: pause.date,
      comfort: pause.comfort,
      lessonTitle: typeof pause.lessonTitle === "string" ? pause.lessonTitle.slice(0, 120) : ""
    } : null;
    return { ...source, baselineAttemptId, pausedSession };
  }
  var HARD_WORD_CAP2 = 40;
  function keepDriveLog(entry) {
    if (!entry || typeof entry !== "object") return false;
    if (Number.isFinite(entry.actualMinutes) && entry.actualMinutes >= 1) return true;
    return entry.ended === true && entry.kind === "coach" && !!entry.coach && typeof entry.coach === "object";
  }
  function trimHistory(value) {
    const source = value && typeof value === "object" ? value : {};
    const attempts = (Array.isArray(source.attempts) ? source.attempts : []).slice(-MAX_ATTEMPTS).map((attempt) => {
      if (!attempt || typeof attempt !== "object" || !Array.isArray(attempt.wordAnalysis)) return attempt;
      return {
        ...attempt,
        wordAnalysis: attempt.wordAnalysis.map((item) => {
          if (!item || typeof item !== "object") return item;
          const { cue, ...rest } = item;
          return rest;
        })
      };
    });
    const driveLog = (Array.isArray(source.driveLog) ? source.driveLog : []).slice(-MAX_DRIVE_LOG).map((entry) => {
      if (!entry || entry.kind !== "coach" || !entry.coach || typeof entry.coach !== "object") return entry;
      const coach = { ...entry.coach };
      if (Array.isArray(coach.phrases)) {
        coach.phrases = coach.phrases.slice(-30).map((phrase) => ({ ...phrase, words: Array.isArray(phrase.words) ? phrase.words.slice(0, 16) : [] }));
      }
      if (coach.wrap && typeof coach.wrap === "object") {
        const wrap = { ...coach.wrap };
        if (Array.isArray(wrap.problems)) wrap.problems = wrap.problems.slice(0, HARD_WORD_CAP2);
        if (Array.isArray(wrap.notes)) wrap.notes = wrap.notes.slice(0, HARD_WORD_CAP2);
        coach.wrap = wrap;
      }
      return { ...entry, coach };
    });
    const seen = /* @__PURE__ */ new Set();
    const course2 = [];
    const open = [];
    for (const item of Array.isArray(source.completed) ? source.completed : []) {
      if (item?.activity) {
        if (!seen.has(item.activity)) {
          seen.add(item.activity);
          course2.push(item);
        }
      } else open.push(item);
    }
    const next = { ...source, attempts, driveLog, completed: [...course2, ...open.slice(-MAX_OPEN_COMPLETIONS)] };
    if (next.baselineAttemptId && !attempts.some((item) => item?.id === next.baselineAttemptId)) next.baselineAttemptId = null;
    return next;
  }
  function selectDrive(drives, { week, courseComplete = false, date = /* @__PURE__ */ new Date() } = {}) {
    const list = Array.isArray(drives) ? drives : [];
    if (courseComplete) {
      const maintenance = list.filter((drive) => drive?.id === "maintenance" || drive?.week === "maintenance");
      if (maintenance.length) {
        const index = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);
        return maintenance[(index % maintenance.length + maintenance.length) % maintenance.length];
      }
    }
    return list.find((drive) => drive?.week === week) || list.find((drive) => drive?.id === "maintenance") || list[0] || null;
  }

  // drive-ui.js
  function commandUsesCoachVoice(result = {}) {
    if (result.wordOnly) return true;
    if (result.finished) return true;
    return result.type === "pause" || result.type === "resume" || result.type === "stop" || result.type === "summary" || result.type === "free";
  }
  var captureScratch = new Float32Array(0);
  function spokenLine(turn, local, voice = COACH_VOICE) {
    if (turn?.tooNoisy || turn?.reason === "noise") return local?.feedback?.text || readTurn(turn, voice).text || "";
    if (local?.feedback?.spoken && local.feedback.text) return local.feedback.text;
    if (typeof turn?.lineCue === "string" && turn.lineCue) return turn.lineCue;
    const take = readTurn(turn, voice);
    if (take.text) return take.text;
    return "";
  }
  function applyCoachLine(feedback, localText) {
    const wordLine = Boolean(feedback?.spoken && feedback?.text);
    const text = localText || "";
    const phraseCue = !wordLine && Boolean(text);
    return {
      ...feedback || {},
      text: text || feedback?.text || "",
      spoken: Boolean(text) || Boolean(feedback?.spoken),
      issue: phraseCue ? "cue" : feedback?.issue
    };
  }
  function planCoachTurn({
    session: coachSession,
    turn,
    heard = "",
    ear = null,
    goal: goal2 = {},
    at = Date.now(),
    statusHeld: noisyStatusHeld = false,
    voice = COACH_VOICE,
    lastPraise = "",
    lastLine = ""
  }) {
    const prompt = coachSession.prompt();
    const mode = coachSession.status().mode;
    const conversing = mode === "conversation";
    const drillNow = conversing ? null : coachSession.wordDrillStatus?.();
    const said = String(heard || "").trim();
    const guardPrompt = drillNow?.word || prompt;
    const requested = matchVoiceRequest(heard, { prompt: guardPrompt, voice });
    if (requested) {
      const replay = drillNow?.word || prompt;
      return {
        type: "voice",
        voice: requested,
        confirm: replay ? "The coach is listening again." : "",
        feedbackText: "",
        extra: [],
        follow: "",
        say: openingLine(replay, { resumed: true, voice: requested, switched: requested === COACH_VOICE }),
        heardLine: "Heard you.",
        statusHeld: noisyStatusHeld,
        checkpoint: false,
        showLine: replay || "Free talk whenever you are ready.",
        showSub: ""
      };
    }
    const command = matchCommand(heard, { paused: coachSession.status().paused, prompt: guardPrompt });
    if (command) {
      const result = coachSession.command(command, at);
      return {
        type: "command",
        command,
        result,
        feedbackText: "",
        extra: [],
        follow: "",
        say: result.say || "",
        wordOnly: Boolean(result.wordOnly),
        coachVoice: commandUsesCoachVoice(result),
        heardLine: "Heard you.",
        statusHeld: noisyStatusHeld,
        checkpoint: false,
        showLine: result.wordOnly ? result.say || "" : "",
        showSub: result.wordOnly ? `Word practice: ${result.say}` : ""
      };
    }
    if (drillNow) {
      const wordTake = classifyUtterance({
        analysis: turn,
        prompt: drillNow.word,
        transcript: said,
        goal: goal2,
        ear,
        cursor: coachSession.status().cursor,
        voice,
        lastLine
      });
      const grade = gradeWordTake({ words: wordTake.words, transcript: said, expected: drillNow.word });
      const step = coachSession.noteWord({ passed: grade.passed });
      const resume = Boolean(step?.resume);
      const nextWord = resume ? "" : step?.word || drillNow.word;
      const model = resume ? prompt : nextWord;
      return {
        type: "word",
        resumePhrase: resume,
        model,
        praise: "",
        passNote: "",
        feedbackText: "",
        cue: resume ? "Again." : "",
        extra: [],
        follow: model,
        slice: resume ? null : clipSliceForWord(turn?.wordTimings, nextWord),
        finished: false,
        say: "",
        heardLine: grade.passed ? "Heard you. That word matched." : "Heard you.",
        statusHeld: false,
        checkpoint: false,
        showLine: model,
        showSub: resume ? "Again." : `Word practice: ${nextWord}`,
        noted: null
      };
    }
    const timings = conversing && !said ? conversationTimings(turn?.frames || []) : Array.isArray(turn?.timings) ? turn.timings : null;
    const gradePrompt = conversing ? said || (timings || []).map((word) => word.text).join(" ") : prompt;
    const gradeTranscript = conversing ? said : heard;
    const judged = classifyUtterance({
      analysis: turn,
      prompt: gradePrompt,
      transcript: gradeTranscript,
      timings,
      goal: goal2,
      ear,
      previousWords: coachSession.priorWords?.() || [],
      cursor: coachSession.status().cursor,
      voice,
      lastLine
    });
    const localText = spokenLine(turn, judged, voice);
    if (judged.feedback) judged.feedback = applyCoachLine(judged.feedback, localText);
    const noted = coachSession.noteAnalysis(judged, { transcript: conversing ? said : heard || prompt, at });
    if (noted.ignored) {
      const afterIgnored = coachSession.status();
      if (conversing && noted.counted) {
        const attempts = noted.attempts ?? afterIgnored.lineAttempts;
        const moveOn2 = attempts >= CONVERSATION_NOISY_CAP;
        const nextQuestion = moveOn2 ? coachSession.advance() : coachSession.prompt();
        return {
          type: "practice",
          praise: "",
          passNote: "",
          feedbackText: CONVERSATION_NOISY_LINE,
          extra: [],
          follow: nextQuestion,
          finished: false,
          say: "",
          heardLine: "Heard you, but it was too noisy to judge.",
          statusHeld: true,
          checkpoint: false,
          showLine: nextQuestion,
          showSub: CONVERSATION_NOISY_LINE,
          noted
        };
      }
      const leaveNoisy = noted.counted && shouldLeavePhrase({
        ignored: false,
        passed: false,
        attempts: noted.attempts ?? afterIgnored.lineAttempts,
        mode: afterIgnored.mode
      });
      if (!leaveNoisy) {
        return {
          type: "ignored",
          feedbackText: "",
          extra: [],
          follow: "",
          say: "",
          heardLine: "Heard you.",
          statusHeld: noisyStatusHeld,
          checkpoint: false,
          showLine: "",
          showSub: "",
          noted
        };
      }
      const nextLine = coachSession.advance();
      const bankDone = Boolean(!nextLine && coachSession.status().exhausted);
      return {
        type: "practice",
        feedbackText: "",
        extra: [],
        follow: nextLine || "",
        finished: bankDone,
        say: "",
        heardLine: "Heard you, but it was too noisy to judge.",
        statusHeld: true,
        checkpoint: false,
        showLine: nextLine || "Free talk whenever you are ready.",
        showSub: "",
        noted
      };
    }
    const statusRepeat = /\btoo noisy\b/i.test(localText) && noisyStatusHeld;
    const feedbackText = localText && !statusRepeat ? localText : "";
    const extra = [];
    for (const event of noted.events) {
      if (event.text && event.text !== localText) extra.push(event.text);
    }
    const improved = judged.feedback?.issue === "held" && Boolean(judged.feedback?.text);
    const coached = Boolean(judged.feedback?.spoken) && !improved;
    const tooNoisy = Boolean(judged.tooNoisy || turn.tooNoisy);
    const passed = !coached && !tooNoisy;
    if (conversing) {
      const moveOn2 = !tooNoisy || coachSession.status().lineAttempts >= CONVERSATION_NOISY_CAP;
      const nextQuestion = moveOn2 ? coachSession.advance() : coachSession.prompt();
      const praise2 = !tooNoisy && passed ? praiseLine(coachSession.status().cursor, lastPraise) : "";
      const note2 = !tooNoisy && passed ? passNote({ words: judged.words || [], goal: goal2, voice }) : "";
      const reply = tooNoisy ? CONVERSATION_NOISY_LINE : feedbackText;
      return {
        type: "practice",
        praise: praise2,
        passNote: note2,
        feedbackText: reply,
        extra: tooNoisy ? [] : extra,
        follow: nextQuestion,
        finished: false,
        say: "",
        heardLine: tooNoisy ? "Heard you, but it was too noisy to judge." : coached ? "Heard you. One thing to adjust." : "Heard you. That matched.",
        statusHeld: tooNoisy || /\btoo noisy\b/i.test(judged.feedback?.text || ""),
        checkpoint: noted.events.some((event) => event.type === "feedback"),
        showLine: nextQuestion,
        showSub: reply || [praise2, note2].filter(Boolean).join(" "),
        noted
      };
    }
    const after = coachSession.status();
    const targets = !conversing && !passed && !tooNoisy && after.mode === "lines" && after.lineAttempts < MAX_PHRASE_ATTEMPTS ? localizedDrillWords(judged.words || []) : [];
    if (targets.length && coachSession.beginWordDrill?.(targets)) {
      const word = targets[0];
      return {
        type: "word",
        resumePhrase: false,
        model: word,
        praise: "",
        passNote: "",
        feedbackText,
        cue: "",
        extra: [],
        follow: word,
        slice: clipSliceForWord(turn?.wordTimings, word),
        finished: false,
        say: "",
        heardLine: "Heard you. One word to practice.",
        statusHeld: false,
        checkpoint: noted.events.some((event) => event.type === "feedback"),
        showLine: word,
        showSub: `Word practice: ${word}`,
        noted
      };
    }
    const moveOn = !noted.ignored && shouldLeavePhrase({
      ignored: false,
      passed,
      attempts: after.lineAttempts,
      mode: after.mode
    });
    const next = moveOn ? coachSession.advance() : "";
    const finished = Boolean(moveOn && !next && coachSession.status().exhausted);
    const follow = moveOn ? next ? followUpLine({ prompt: next, coached: false, tooNoisy: false, next, voice }) : "" : followUpLine({ prompt: coachSession.prompt(), coached, tooNoisy, next: "", voice });
    const praise = improved ? judged.feedback.text : passed ? praiseLine(after.cursor, lastPraise) : "";
    const note = passed && !improved ? passNote({ words: judged.words || [], goal: goal2, voice }) : "";
    return {
      type: "practice",
      praise,
      passNote: note,
      feedbackText: improved ? "" : feedbackText,
      extra: improved ? [] : extra,
      follow,
      finished,
      say: "",
      heardLine: coached ? "Heard you. One thing to adjust." : tooNoisy ? "Heard you, but it was too noisy to judge." : "Heard you. That matched.",
      statusHeld: /\btoo noisy\b/i.test(judged.feedback?.text || ""),
      checkpoint: noted.events.some((event) => event.type === "feedback"),
      showLine: coachSession.prompt() || "Free talk whenever you are ready.",
      showSub: (improved ? "" : feedbackText) || [praise, note].filter(Boolean).join(" "),
      noted
    };
  }

  // ios/engine/drive-native.js
  var PRESETS = {
    bright: { name: "Bright femme", pitch: [190, 245], brightness: [-6, -2], movement: [4, 10], weights: { pitch: 0.25, brightness: 0.35, movement: 0.22, ease: 0.18 } },
    balanced: { name: "Balanced femme", pitch: [160, 210], brightness: [-16, -10], movement: [3, 9], weights: { pitch: 0.25, brightness: 0.35, movement: 0.22, ease: 0.18 } },
    mature: { name: "Mature & warm", pitch: [155, 205], brightness: [-10, -6], movement: [2, 7], weights: { pitch: 0.2, brightness: 0.38, movement: 0.2, ease: 0.22 } },
    tomboy: { name: "Tomboyish femme", pitch: [145, 195], brightness: [-10, -5], movement: [2, 7], weights: { pitch: 0.15, brightness: 0.42, movement: 0.2, ease: 0.23 } },
    ramona: { name: "Ramona-inspired", pitch: [145, 195], brightness: [-10, -5], movement: [2, 7], weights: { pitch: 0.15, brightness: 0.42, movement: 0.2, ease: 0.23 } }
  };
  var memoryStorage = /* @__PURE__ */ (() => {
    const data = /* @__PURE__ */ new Map();
    return {
      getItem(key) {
        return data.has(key) ? data.get(key) : null;
      },
      setItem(key, value) {
        data.set(String(key), String(value));
      }
    };
  })();
  var accountState = defaultState();
  var session = null;
  var detector = null;
  var practiceMode = "phrases";
  var driveVoiceId = COACH_VOICE;
  var lastFeedback = "";
  var lastPraiseLine = "";
  var lastCoachLine = "";
  var statusHeld = false;
  var speaking = false;
  var judging = false;
  var userPaused = false;
  var practiceOver = false;
  var pendingTurn = null;
  var laneEnabled = false;
  var laneTarget = null;
  var laneLive = [];
  var laneOnset = null;
  var laneHeld = { f2: null, h1h2: null };
  var laneRing = [];
  var laneRingSamples = 0;
  var laneHop = Math.round(SAMPLE_RATE * 0.16);
  function defaultState() {
    return normalizeState({
      goal: "balanced",
      attempts: [],
      completed: [],
      saveAudio: false,
      rate: 0.88,
      voice: "",
      sessionStarted: null,
      driveLog: [],
      baselineAttemptId: null,
      pausedSession: null
    });
  }
  function course() {
    return globalThis.COURSE_CONTENT || globalThis.window?.COURSE_CONTENT || { drills: [], weeks: [], drives: [] };
  }
  function allCourseSessions() {
    const weeks = course().weeks || [];
    return weeks.flatMap((week) => (week.sessions || []).map((item, dayIndex) => ({
      ...item,
      id: `w${week.number}d${dayIndex + 1}`,
      week: week.number,
      activities: (item.drills || []).map((drill, index) => ({ id: `w${week.number}d${dayIndex + 1}-${index + 1}`, drill }))
    })));
  }
  function sessionComplete(item) {
    const completed = accountState.completed || [];
    return (item.activities || []).every((activity) => completed.some((row) => row.activity === activity.id));
  }
  function currentDrive() {
    const sessions = allCourseSessions();
    const current = sessions.find((item) => !sessionComplete(item)) || sessions.at(-1);
    return selectDrive(course().drives, {
      week: current?.week,
      courseComplete: sessions.length > 0 && sessions.every(sessionComplete),
      date: /* @__PURE__ */ new Date()
    });
  }
  function driveLines() {
    const drive = currentDrive();
    const drills = course().drills || [];
    const phrases = (drive?.lines || []).map((id) => drills.find((item) => item.id === id)?.phrase).filter(Boolean);
    return orderPracticePhrases(phrases);
  }
  function goal() {
    return PRESETS[accountState.goal] || PRESETS.balanced;
  }
  function clipBank() {
    return driveVoiceId === PRACTICE_VOICE ? PRACTICE_CLIPS : VOICE_CLIPS;
  }
  function clipIn(bank, key) {
    return bank[String(key).startsWith("~") ? key : voiceKey(key)] || "";
  }
  function voicedExpectation() {
    if (!session) return 0;
    const mode = session.status().mode;
    if (mode === "conversation") return 0;
    const drill = session.wordDrillStatus?.();
    if (drill?.word) return expectedVoicedMs(drill.word);
    return expectedVoicedMs(session.prompt());
  }
  function progressLabel() {
    if (practiceOver || !session) return "";
    const status = session.status();
    if (status.wordDrill) {
      const upcoming2 = Math.min((status.wordTries || 0) + 1, MAX_WORD_TRIES);
      return `Try ${upcoming2} of ${MAX_WORD_TRIES}`;
    }
    const phrase = session.prompt();
    if (!phrase || status.mode !== "lines") return "";
    const { band } = phraseDifficulty(phrase);
    const label = band === "easy" ? "Easy" : band === "medium" ? "Medium" : "Hard";
    const upcoming = Math.min((status.lineAttempts || 0) + 1, MAX_PHRASE_ATTEMPTS);
    const place = Math.min(status.lineIndex + 1, status.lineCount || status.lineIndex + 1);
    return `${label} \xB7 phrase ${place} of ${status.lineCount} \xB7 try ${upcoming} of ${MAX_PHRASE_ATTEMPTS}`;
  }
  function snapshot(extra = {}) {
    const status = session?.status?.() || {};
    return {
      line: extra.line ?? (session?.prompt?.() || "Free talk whenever you are ready."),
      sub: extra.sub ?? lastFeedback,
      heard: extra.heard ?? "",
      progress: progressLabel(),
      voice: driveVoiceId,
      voiceButton: DRIVE_VOICES[driveVoiceId]?.switchTo || "Switch voice",
      practiceMode,
      paused: Boolean(status.paused),
      stopped: Boolean(status.stopped) || practiceOver,
      conversation: status.mode === "conversation",
      wordDrill: status.wordDrill || "",
      focus: laneEnabled,
      breath: readBreathCue(memoryStorage),
      commands: status.mode === "conversation" ? "Answer in your own words. A two second pause, or Done talking, ends the answer. You can say next, pause, switch voice, or end practice." : "You can say next phrase, say it again, pause, how am I doing, switch voice, Aurora, Bella, or end practice. End practice stops the session.",
      ...extra
    };
  }
  function ensureDetector() {
    const conversing = practiceMode === "conversation";
    detector = createTurnDetector({
      sampleRate: SAMPLE_RATE,
      onTurn,
      ...conversing ? { maxTurnSec: 28, endSilenceMs: 2e3 } : {}
    });
    detector.setExpectation(voicedExpectation());
  }
  function onTurn(turn) {
    if (!session || speaking || judging || session.status().paused && !userPaused) return;
    pendingTurn = turn;
    judging = true;
    detector?.setSpeaking(true);
    if (typeof globalThis.LiltNativeTurn === "function") globalThis.LiltNativeTurn();
  }
  function drainLane() {
    if (!laneEnabled || laneRingSamples < laneHop) return;
    const hop = new Float32Array(laneHop);
    let filled = 0;
    while (filled < laneHop && laneRing.length) {
      const head = laneRing[0];
      const take = Math.min(head.length, laneHop - filled);
      hop.set(head.subarray(0, take), filled);
      filled += take;
      if (take === head.length) {
        laneRing.shift();
        laneRingSamples -= head.length;
      } else {
        laneRing[0] = head.subarray(take);
        laneRingSamples -= take;
      }
    }
    if (filled < laneHop) return;
    const reading = readLiveHop(hop, SAMPLE_RATE, { ...laneHeld, measureFormant: true });
    if (Number.isFinite(reading.f2)) laneHeld.f2 = reading.f2;
    if (Number.isFinite(reading.h1h2)) laneHeld.h1h2 = reading.h1h2;
    if (!reading.voiced) return;
    const now = Date.now() / 1e3;
    if (laneOnset == null) laneOnset = now;
    laneLive.push({ t: now - laneOnset, hz: reading.hz, f2: laneHeld.f2, h1h2: laneHeld.h1h2 });
    if (laneLive.length > 900) laneLive.splice(0, laneLive.length - 900);
  }
  function applyAccount(raw) {
    const next = raw && typeof raw === "object" ? raw : {};
    accountState = normalizeState({ ...defaultState(), ...next });
    if (!Array.isArray(accountState.driveLog)) accountState.driveLog = [];
    if (!Array.isArray(accountState.attempts)) accountState.attempts = [];
    if (!Array.isArray(accountState.completed)) accountState.completed = [];
    return accountState;
  }
  var api = {
    sampleRate: SAMPLE_RATE,
    configure(options = {}) {
      if (options.state) applyAccount(options.state);
      if (options.voice) driveVoiceId = writeDriveVoice(memoryStorage, options.voice);
      else driveVoiceId = readDriveVoice(memoryStorage);
      if (options.practiceMode) practiceMode = writePracticeMode(memoryStorage, options.practiceMode);
      else practiceMode = readPracticeMode(memoryStorage);
      if (typeof options.focus === "boolean") laneEnabled = writePitchLane(memoryStorage, options.focus);
      else laneEnabled = readPitchLane(memoryStorage);
      if (typeof options.breath === "boolean") writeBreathCue(memoryStorage, options.breath);
      return this.ui();
    },
    ui() {
      return snapshot();
    },
    driveConfig() {
      const drive = currentDrive();
      return {
        lines: driveLines(),
        routineId: drive?.id || "week-1",
        plannedMinutes: 30,
        goal: goal(),
        title: drive?.title || "Drive"
      };
    },
    start() {
      practiceOver = false;
      userPaused = false;
      lastFeedback = "";
      lastPraiseLine = "";
      lastCoachLine = "";
      statusHeld = false;
      judging = false;
      speaking = false;
      pendingTurn = null;
      laneLive = [];
      laneOnset = null;
      const conversing = practiceMode === "conversation";
      const config = this.driveConfig();
      session = createCoachSession({
        plannedMinutes: config.plannedMinutes,
        routineId: config.routineId,
        lines: conversing ? [] : config.lines,
        now: Date.now(),
        practice: conversing ? "conversation" : "phrases"
      });
      ensureDetector();
      const opening = openingLine(session.prompt(), { resumed: false, voice: driveVoiceId });
      return {
        opening,
        prompt: session.prompt() || "Free talk whenever you are ready.",
        ui: snapshot({ line: session.prompt() || "Free talk whenever you are ready.", sub: "I am listening." })
      };
    },
    pushSamples(samples, sampleRate = SAMPLE_RATE) {
      if (!detector || !samples?.length) return { rms: 0 };
      const pcm = sampleRate === SAMPLE_RATE ? samples : resampleLinear(samples, sampleRate, SAMPLE_RATE);
      detector.setExpectation(voicedExpectation());
      detector.push(pcm);
      if (!speaking && laneEnabled) {
        laneRing.push(pcm);
        laneRingSamples += pcm.length;
        while (laneRingSamples > SAMPLE_RATE && laneRing.length > 1) laneRingSamples -= laneRing.shift().length;
        drainLane();
      }
      let sum = 0;
      for (let i = 0; i < pcm.length; i++) sum += pcm[i] * pcm[i];
      return { rms: Math.sqrt(sum / pcm.length) };
    },
    setSpeaking(active) {
      speaking = Boolean(active);
      detector?.setSpeaking(speaking);
      if (!speaking && !judging) detector?.setSpeaking(false);
    },
    takeTurn() {
      const turn = pendingTurn;
      if (!turn) return null;
      const samples = turn.samples instanceof Float32Array ? turn.samples : new Float32Array(turn.samples || []);
      return {
        sampleRate: turn.sampleRate || SAMPLE_RATE,
        tooNoisy: Boolean(turn.tooNoisy),
        reason: turn.reason || "",
        hopVoicedMs: turn.hopVoicedMs || 0,
        samples
      };
    },
    plan(cloud = {}) {
      const turn = pendingTurn;
      pendingTurn = null;
      if (!session || !turn) {
        judging = false;
        detector?.setSpeaking(false);
        return { type: "ignored", ui: snapshot() };
      }
      if (Array.isArray(cloud.words) && cloud.words.length) {
        turn.wordTimings = cloud.words;
        if (!Array.isArray(turn.timings) || !turn.timings.length) turn.timings = cloud.words;
      }
      const plan = planCoachTurn({
        session,
        turn,
        heard: cloud.transcript || "",
        ear: cloud.ear ? parseEar(cloud.ear) : null,
        goal: goal(),
        at: Date.now(),
        statusHeld,
        voice: driveVoiceId,
        lastPraise: lastPraiseLine,
        lastLine: lastCoachLine
      });
      judging = false;
      if (!speaking) detector?.setSpeaking(false);
      return this.finishPlan(plan);
    },
    finishPlan(plan) {
      if (!plan || plan.type === "ignored") {
        return { ...plan, type: "ignored", speak: [], ui: snapshot({ heard: plan?.heardLine || "" }) };
      }
      if (plan.type === "voice") {
        driveVoiceId = writeDriveVoice(memoryStorage, plan.voice);
        const speak2 = [];
        if (plan.confirm) speak2.push({ text: plan.confirm, coach: true });
        if (plan.say) speak2.push({ text: plan.say, coach: false });
        return {
          ...plan,
          speak: speak2,
          ui: snapshot({ line: plan.showLine, sub: plan.confirm || "", heard: plan.heardLine || "Heard you." })
        };
      }
      if (plan.type === "command") {
        const result = plan.result || {};
        if (result.type === "pause") userPaused = true;
        if (result.type === "resume") userPaused = false;
        const speak2 = [];
        if (result.say && commandUsesCoachVoice(result)) speak2.push({ text: result.say, coach: true });
        else if (result.say) speak2.push({ text: result.say, coach: false });
        const stopped = result.type === "stop" || result.finished;
        let entry2 = result.entry || null;
        if (stopped) {
          practiceOver = true;
          session?.markEnded?.();
          entry2 = entry2 || session?.finalEntry?.();
        }
        return {
          ...plan,
          speak: speak2,
          stopped,
          entry: entry2,
          save: entry2,
          wrap: stopped ? session?.wrapUp?.() : null,
          ui: snapshot({
            line: result.wordOnly ? result.say || "" : plan.showLine || session?.prompt?.() || "",
            sub: result.wordOnly ? `Word practice: ${result.say}` : lastFeedback,
            heard: plan.heardLine || "Heard you."
          })
        };
      }
      if (plan.type === "word") {
        const speak2 = [];
        if (plan.resumePhrase) {
          if (plan.cue) speak2.push({ text: plan.cue, coach: true });
          if (plan.model && plan.model !== plan.cue) speak2.push({ text: plan.model, coach: false });
        } else if (plan.model) {
          if (plan.feedbackText) speak2.push({ text: plan.feedbackText, coach: true, standIn: false });
          speak2.push({ text: plan.model, coach: true });
        }
        return {
          ...plan,
          speak: speak2,
          checkpoint: Boolean(plan.checkpoint),
          ui: snapshot({
            line: plan.showLine,
            sub: [plan.showSub, plan.feedbackText].filter(Boolean).join(" "),
            heard: plan.heardLine || ""
          })
        };
      }
      statusHeld = Boolean(plan.statusHeld);
      lastFeedback = plan.showSub || "";
      const speak = [];
      if (plan.praise) {
        lastPraiseLine = plan.praise;
        speak.push({ text: plan.passNote ? `${plan.praise} ${plan.passNote}` : plan.praise, coach: true });
      }
      if (plan.feedbackText) {
        lastCoachLine = plan.feedbackText;
        speak.push({ text: plan.feedbackText, coach: true });
      }
      for (const line of plan.extra || []) speak.push({ text: line, coach: true });
      if (plan.cue) speak.push({ text: plan.cue, coach: true });
      if (plan.follow) speak.push({ text: plan.follow, coach: false, slice: plan.slice || null });
      let entry = null;
      let wrap = null;
      if (plan.finished && session) {
        session.markEnded();
        entry = session.finalEntry(Date.now());
        practiceOver = true;
        wrap = session.wrapUp();
        speak.push({ text: "Stopping. I saved this drive.", coach: true });
      } else if (plan.checkpoint) {
        entry = session?.logEntry?.() || null;
      }
      return {
        ...plan,
        speak,
        entry,
        save: entry,
        wrap,
        stopped: Boolean(plan.finished),
        ui: snapshot({
          line: plan.finished ? "" : plan.showLine || "",
          sub: lastFeedback,
          heard: plan.heardLine || ""
        })
      };
    },
    speechPlan(text, coach = false) {
      const bank = coach ? VOICE_CLIPS : clipBank();
      const has = speechHasClip(text, (key) => Boolean(clipIn(bank, key)));
      return planSpeech(text, has).map((part) => {
        if (part.clip) {
          const path = clipIn(bank, part.clip);
          return { clip: part.clip, path, gain: path ? clipPlaybackGain(path) : 1, coach: Boolean(coach) };
        }
        return { text: part.text, coach: Boolean(coach) };
      });
    },
    wantsBreath(text) {
      return shouldCueBreath(text, session?.prompt?.() || "", readBreathCue(memoryStorage));
    },
    breathClip(sampleRate = 48e3) {
      const frames = Math.max(1, Math.round(sampleRate * BREATH_SECONDS));
      const gap = Math.max(0, Math.round(sampleRate * BREATH_GAP_SECONDS));
      const breath = breathSamples(frames, sampleRate);
      const out = new Float32Array(frames + gap);
      out.set(breath, 0);
      return out;
    },
    clipUrl(key, coach = false) {
      const bank = coach ? VOICE_CLIPS : clipBank();
      return clipIn(bank, key);
    },
    auroraStandIns() {
      const phrase = session?.prompt?.() || "";
      const urls = [];
      const phraseUrl = phrase ? clipIn(VOICE_CLIPS, phrase) : "";
      if (phraseUrl) urls.push(phraseUrl);
      for (const line of ["Again.", "Listen.", "Try it again with me."]) {
        const url = clipIn(VOICE_CLIPS, line);
        if (url && !urls.includes(url)) urls.push(url);
      }
      return urls;
    },
    contourForClip(samples, sampleRate, url) {
      const known = url ? cachedContour(url) : null;
      if (known) {
        laneTarget = known;
        laneLive = [];
        laneOnset = null;
        return known;
      }
      const contour = extractContours(samples, sampleRate);
      if (url) cacheContour(url, contour);
      laneTarget = contour;
      laneLive = [];
      laneOnset = null;
      return contour;
    },
    lane() {
      return {
        enabled: laneEnabled,
        target: laneTarget,
        live: laneLive.slice(),
        floorHz: 160
      };
    },
    setFocus(on) {
      laneEnabled = writePitchLane(memoryStorage, on);
      if (!laneEnabled) {
        laneLive = [];
        laneRing = [];
        laneRingSamples = 0;
      }
      return laneEnabled;
    },
    setBreath(on) {
      return writeBreathCue(memoryStorage, on);
    },
    setVoice(id, announce = false) {
      const next = id === PRACTICE_VOICE ? PRACTICE_VOICE : COACH_VOICE;
      const changed = next !== driveVoiceId;
      driveVoiceId = writeDriveVoice(memoryStorage, next);
      if (!announce || !changed || !session || session.status().stopped) {
        return { changed, speak: [], ui: snapshot() };
      }
      const line = openingLine(session.prompt(), { resumed: true, voice: driveVoiceId, switched: driveVoiceId === COACH_VOICE });
      return {
        changed,
        speak: [{ text: line, coach: false }],
        ui: snapshot({ line: session.prompt() || "Free talk whenever you are ready.", sub: line !== session.prompt() ? line : lastFeedback })
      };
    },
    toggleVoice() {
      return this.setVoice(driveVoiceId === PRACTICE_VOICE ? COACH_VOICE : PRACTICE_VOICE, true);
    },
    setPracticeMode(mode) {
      if (session && !session.status().stopped) return practiceMode;
      practiceMode = writePracticeMode(memoryStorage, mode);
      return practiceMode;
    },
    finishAnswer() {
      if (!session || session.status().mode !== "conversation" || speaking || judging) return false;
      detector?.flush();
      return true;
    },
    pauseFromInterrupt() {
      if (!session || session.status().stopped || userPaused) return;
      session.interrupt?.("audio");
    },
    resumeFromInterrupt() {
      if (!session || session.status().stopped || userPaused) return;
      session.resumeAfterInterrupt?.();
    },
    endPractice() {
      if (practiceOver) {
        return { already: true, entry: session?.finalEntry?.() || null, wrap: session?.wrapUp?.() || null, ui: snapshot() };
      }
      if (!session || session.status().stopped) return { already: true, entry: null, wrap: null, ui: snapshot() };
      const result = session.command("stop", Date.now());
      practiceOver = true;
      session.markEnded?.();
      const wrap = session.wrapUp?.() || { achieved: 0, attempted: 0, problems: [] };
      const questions = session.status?.().mode === "conversation";
      const line = wrap.attempted ? `${wrap.achieved} of ${wrap.attempted} ${questions ? "questions on target" : "phrases achieved"}` : questions ? "No questions yet" : "No phrases yet";
      return {
        already: false,
        say: result.say || "Stopping. I saved this drive.",
        entry: result.entry || session.finalEntry(),
        wrap,
        ui: snapshot({
          line,
          sub: questions ? "On target means the answer had no coaching note and was not too noisy. Attempted means you answered." : "Achieved means the phrase passed: a take with no coaching note, and not too noisy to judge. Attempted means you spoke that phrase at least once.",
          stopped: true
        })
      };
    },
    checkpoint() {
      const entry = session?.logEntry?.();
      if (!entry) return { entry: null, flushed: [] };
      const flushed = session.flushSaves(true);
      return { entry, flushed: flushed.sent || [] };
    },
    mergeAccount(server, local) {
      return trimHistory(mergeState(applyAccount(server), local && typeof local === "object" ? local : {}));
    },
    prepareSave(state) {
      return trimHistory(state && typeof state === "object" ? state : accountState);
    },
    rememberDrive(entry) {
      if (!keepDriveLog(entry)) return accountState;
      if (!Array.isArray(accountState.driveLog)) accountState.driveLog = [];
      const index = accountState.driveLog.findIndex((item) => item.id === entry.id);
      if (index >= 0) accountState.driveLog[index] = entry;
      else accountState.driveLog.push(entry);
      accountState = trimHistory(accountState);
      return accountState;
    },
    account() {
      return accountState;
    },
    feedTest(samples, sampleRate = SAMPLE_RATE) {
      const pcm = sampleRate === SAMPLE_RATE ? samples : resampleLinear(samples, sampleRate, SAMPLE_RATE);
      detector?.push(pcm);
      detector?.push(new Float32Array(SAMPLE_RATE));
    }
  };
  globalThis.LiltDrive = api;
  var drive_native_default = api;
})();
