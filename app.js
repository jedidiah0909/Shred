/* ════════════════════════════════════════
   SHREDDED — app.js
   hero-futuristic WebGL · word-by-word animation ·
   exercise image modal · theme · timer · tracker
════════════════════════════════════════ */
'use strict';

const days = [
  {
    day: 'Monday', label: 'Chest + Triceps',
    exercises: [
      { name: 'Incline Dumbbell Press',    sets: '4×8–10',  type: 'Compound · Chest',    muscle: 'Upper Chest',          img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Incline_Bench_Press_-_Medium_Grip/0.jpg', cues: ['Lie on a 30–45° incline, dumbbells at shoulder level','Press up and slightly inward, soft lockout at top','3-second descent — feel the upper chest stretch fully'], tip: 'Lead with your chest, not your shoulders. If you feel it mostly in your front delt, widen your grip slightly.' },
      { name: 'Flat Barbell Bench Press',  sets: '4×6–8',   type: 'Compound · Chest',    muscle: 'Chest',                img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Bench_Press_-_Medium_Grip/0.jpg', cues: ['Retract shoulder blades hard into the bench','Bar touches lower chest, elbows ~75° from torso','Drive feet into floor — leg drive stabilises the lift'], tip: 'Arch your back naturally — this protects the shoulder and increases pec activation, not a cheat.' },
      { name: 'Cable Chest Fly',           sets: '3×15',    type: 'Isolation · Chest',   muscle: 'Chest Stretch',        img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Crossover/0.jpg', cues: ['Stand centred, cables at shoulder height','Slight elbow bend — lock that angle throughout the set','Think "hugging a barrel", squeeze hard at peak contraction'], tip: 'The stretched position is where growth stimulus is strongest. Control the eccentric — don\'t let cables yank you open.' },
      { name: 'Machine Chest Press',       sets: '3×12',    type: 'Compound · Chest',    muscle: 'Chest',                img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Butterfly/0.jpg', cues: ['Adjust seat so handles align with mid-chest','Full range of motion — do not stop short','Great for drop sets and burnout finishers'], tip: 'After free weight work, the machine removes stability demand so you can push chest to failure safely.' },
      { name: 'Close-Grip Bench Press',    sets: '4×8–10',  type: 'Compound · Triceps',  muscle: 'Triceps · Chest',      img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Close-Grip_Barbell_Bench_Press/0.jpg', cues: ['Shoulder-width grip — not ultra-narrow','Tuck elbows tight to torso on every descent','Drive through the heel of your palm at lockout'], tip: 'Going too narrow stresses the wrists. Shoulder-width close grip maximises triceps without joint risk.' },
      { name: 'Rope Pushdown',             sets: '4×12–15', type: 'Isolation · Triceps',  muscle: 'Triceps',              img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Lying_Triceps_Extension/0.jpg', cues: ['Hinge slightly at hips, lean into the cable','Splay the rope outward at the bottom for lateral head','Keep upper arms pinned to sides throughout'], tip: 'Splaying the rope at lockout hits the lateral head — the part that creates visible arm width from the front.' },
      { name: 'Overhead Triceps Ext.',     sets: '3×12',    type: 'Isolation · Triceps',  muscle: 'Long Head',            img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Rope_Overhead_Triceps_Extension/0.jpg', cues: ['Keep elbows pointing straight up — no flare','Lower until you feel a deep long-head stretch','Press straight up, elbows must not migrate forward'], tip: 'Overhead position is the only way to fully lengthen the long head. Non-negotiable for complete triceps mass.' },
      { name: 'Dumbbell Kickbacks',        sets: '3×12',    type: 'Isolation · Triceps',  muscle: 'Lateral Triceps',      img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bent_Over_Two-Dumbbell_Row/0.jpg', cues: ['Upper arm stays parallel to floor — the whole set','Extend fully, slight rotation at top for peak contraction','2-second controlled return every rep'], tip: 'Light weight with full lockout beats heavy weight with half range. The squeeze is the stimulus here.' },
    ]
  },
  {
    day: 'Tuesday', label: 'Legs (Quads) + Back Width',
    exercises: [
      { name: 'Back Squat',                sets: '5×6–8',   type: 'Compound · Quads',    muscle: 'Quads · Glutes · Core',img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Squat/0.jpg', cues: ['Bar on traps, chest tall, brace like a punch is coming','Break hips and knees simultaneously on descent','Drive knees out on the way up — never let them cave'], tip: 'Take a big belly breath and hold it through the lift. Intra-abdominal pressure protects your spine under load.' },
      { name: 'Hack Squat',                sets: '4×10',    type: 'Compound · Quads',    muscle: 'Quads',                img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Hack_Squat/0.jpg', cues: ['Feet low and close = maximum quad activation','Drive knees outward throughout','Pause at bottom to eliminate all momentum'], tip: 'Low foot placement shifts the load dramatically to the quads. High placement = more glutes. Choose based on your goal.' },
      { name: 'Leg Press (Low Feet)',       sets: '4×12–15', type: 'Compound · Quads',    muscle: 'Quads',                img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Calf_Press_On_The_Leg_Press_Machine/0.jpg', cues: ['Low feet = more quad, less glute','Never lock knees at the top — keep tension on the muscle','Full depth without hips lifting off the pad'], tip: 'Never lock your knees. The moment you lockout and rest the weight, you\'ve lost tension and risk hyperextension.' },
      { name: 'Leg Extension',             sets: '3×15',    type: 'Isolation · Quads',   muscle: 'Quads',                img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bodyweight_Squat/0.jpg', cues: ['Squeeze hard at full extension — hold 1 second','3-second controlled descent every rep','Pad should sit on shins, not on the ankles'], tip: 'Use this as a pre-exhaust before squats or burnout finisher after. Both protocols are highly effective.' },
      { name: 'Pull-Ups',                  sets: '4×Max',   type: 'Compound · Back',     muscle: 'Lats · Biceps',        img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Chin-Up/0.jpg', cues: ['Dead hang start — depress and retract shoulder blades first','Pull elbows down and back, not just arms up','Chin clears the bar — full range every single rep'], tip: 'Think "elbows to hip pockets" instead of "chin to bar". This mental cue fires the lats far more effectively.' },
      { name: 'Lat Pulldown',              sets: '4×10–12', type: 'Compound · Back',     muscle: 'Lats · Teres Major',   img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Close-Grip_Front_Lat_Pulldown/0.jpg', cues: ['Wide grip, lean back 10–15°, pull to upper chest','Retract scapula before pulling — lats first, arms second','Hold contraction at bottom, feel lats squeezed hard'], tip: 'Initiate every rep with a shoulder blade squeeze. If your biceps tire first, your lats are not doing the work.' },
      { name: 'Straight-Arm Pulldown',     sets: '3×15',    type: 'Isolation · Lats',    muscle: 'Lats · Serratus',      img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Incline_Pushdown/0.jpg', cues: ['Arms fully extended throughout — no elbow bend','Drive hands down to hips in a big smooth arc','Pause at bottom, feel lats fully contracted'], tip: 'Zero bicep involvement here. Perfect for building the lat mind-muscle connection before heavy rowing work.' },
      { name: 'Single-Arm DB Row',         sets: '3×12',    type: 'Compound · Back',     muscle: 'Mid Back · Lats',      img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bent_Over_One-Arm_Long_Bar_Row/0.jpg', cues: ['Spine neutral and parallel to floor throughout','Row elbow high and back — past your hip','Full shoulder blade protraction at bottom, full retraction at top'], tip: 'Allow the shoulder blade to move fully — protract at the bottom and retract completely at the top.' },
    ]
  },
  {
    day: 'Wednesday', label: 'Hamstrings + Glutes',
    exercises: [
      { name: 'Romanian Deadlift',         sets: '5×8–10',  type: 'Compound · Hamstrings',muscle: 'Hamstrings · Glutes', img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Deadlift/0.jpg', cues: ['Push hips back, keep the bar close to your legs','Feel hamstring tension before hitting the floor — stop there','Drive hips forward on ascent, squeeze glutes fully at top'], tip: 'The RDL is a hip hinge, not a squat. If your lower back is burning, you\'re squatting — push hips further back.' },
      { name: 'Lying Leg Curl',            sets: '4×12',    type: 'Isolation · Hamstrings',muscle: 'Hamstrings',         img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Ball_Leg_Curl/0.jpg', cues: ['Curl all the way up — full contraction, 1-second hold','Lower in 3 seconds — feel the stretch','Keep hips pressed into the pad throughout'], tip: 'Plantar flex your feet (point toes) during the curl — this increases gastrocnemius contribution for a stronger contraction.' },
      { name: 'Seated Leg Curl',           sets: '3×15',    type: 'Isolation · Hamstrings',muscle: 'Hamstrings',         img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Ball_Leg_Curl/0.jpg', cues: ['Hip flexion in seated position lengthens hamstrings more','Curl to full contraction, squeeze hard','Slow controlled negative — 3 seconds down'], tip: 'The seated position puts hamstrings under greater stretch than lying. Greater stretch = greater mechanical tension = more growth.' },
      { name: 'Good Mornings',             sets: '3×12',    type: 'Compound · Hamstrings',muscle: 'Hamstrings · Erectors',img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Band_Good_Morning/0.jpg', cues: ['Bar on upper traps, maintain a slight knee bend','Hinge at hips with a completely neutral spine','Feel the deep hamstring stretch, drive hips forward to stand'], tip: 'Use light weight and perfect form. Good mornings injure people who go too heavy. Own the hip hinge first.' },
      { name: 'Hip Thrust',                sets: '4×10–12', type: 'Compound · Glutes',    muscle: 'Glutes',               img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Hip_Thrust/0.jpg', cues: ['Shoulders on bench edge, feet flat, knees at 90° at top','Drive through heels, extend hips fully, squeeze glutes hard','Lower until hips are below bench level for full ROM'], tip: 'The hip thrust produces the highest glute activation of any exercise. Don\'t skip it if glute development is a goal.' },
      { name: 'Cable Kickbacks',           sets: '3×15',    type: 'Isolation · Glutes',   muscle: 'Glutes',               img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Hip_Adduction/0.jpg', cues: ['Hinge slightly forward, brace core firmly','Kick straight back and up, fully extending the hip','Hard glute squeeze at top — hold 1 second'], tip: 'Keep the movement hip-dominated, not lower-back-dominated. Glute fires, back stays completely still.' },
      { name: 'Step-Ups',                  sets: '3×15',    type: 'Unilateral · Glutes',  muscle: 'Glutes · Quads',       img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Step_Ups/0.jpg', cues: ['Lead leg does all work — do not push off back foot','Drive through heel of front foot, stand tall at top','Slow controlled descent on every rep'], tip: 'Higher box = more glute activation. Lower box = more quad. Dial the height to match your training priority.' },
      { name: 'Glute Bridge',              sets: '3×20',    type: 'Isolation · Glutes',   muscle: 'Glutes',               img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Glute_Bridge/0.jpg', cues: ['Feet hip-width, press hard through heels','Full hip extension, squeeze glutes — double pulse at top','Core tight, avoid hyperextending the lumbar spine'], tip: 'Double-pulse squeeze at the top dramatically increases time under tension. Two squeezes before lowering every rep.' },
    ]
  },
  {
    day: 'Thursday', label: 'Back (Thickness) + Biceps',
    exercises: [
      { name: 'Barbell Row',               sets: '4×8–10',  type: 'Compound · Back',      muscle: 'Mid Back · Lats',     img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bent_Over_Barbell_Row/0.jpg', cues: ['Hinge to ~45°, bar hanging below chest','Pull to lower ribcage — elbows drive past your back','Full scapular retraction at the top every rep'], tip: 'Row to your belly button for lats. Row to your lower chest for upper/mid back thickness. Pick one target.' },
      { name: 'Seated Cable Row',          sets: '3×12',    type: 'Compound · Back',      muscle: 'Mid Back',             img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Rope_Rear-Delt_Rows/0.jpg', cues: ['Sit tall, lean slightly forward at the start','Pull handle to lower abs, drive elbows behind body','Stretch fully forward at the bottom — rhomboids lengthen'], tip: 'A full forward lean and stretch loads the rhomboids in the lengthened position. Don\'t skip this part of the ROM.' },
      { name: 'Face Pull',                 sets: '3×15',    type: 'Isolation · Rear Delt', muscle: 'Rear Delt · Rotators',img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Rope_Rear-Delt_Rows/0.jpg', cues: ['Cable at eye level or above','Pull to face, elbows high and wide, rotate at the end','Think "showing your armpits to the ceiling"'], tip: 'Face pulls are non-negotiable for shoulder health and longevity. They counteract all the pressing volume you accumulate.' },
      { name: 'T-Bar Row',                 sets: '3×10',    type: 'Compound · Back',      muscle: 'Mid Back · Lats',      img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bent_Over_Two-Arm_Long_Bar_Row/0.jpg', cues: ['Straddle the bar, hinge to ~45°','Drive elbows up and back, squeeze at the top','Lower with control — full stretch at bottom'], tip: 'The neutral grip and bar path makes T-bar rows uniquely effective for building mid-back density and thickness.' },
      { name: 'Barbell Curl',              sets: '4×10–12', type: 'Compound · Biceps',    muscle: 'Biceps',               img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Curl/0.jpg', cues: ['Stand tall, elbows pinned at sides throughout','Supinate (rotate palms up) as you curl upward','Slow 3-second negative — the eccentric is half the stimulus'], tip: 'The moment elbows travel forward, the front deltoid takes over. Pin them and keep it a true bicep exercise.' },
      { name: 'Incline DB Curl',           sets: '3×12',    type: 'Isolation · Biceps',   muscle: 'Long Head',            img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Alternate_Incline_Dumbbell_Curl/0.jpg', cues: ['Set bench to 45–60°, arms hanging behind you fully','Full supination at top — pinky higher than thumb','Very slow eccentric — feel the long head stretch completely'], tip: 'The incline position puts the long head in its most stretched state. This is what builds the bicep peak. Do not rush it.' },
      { name: 'Hammer Curl',               sets: '3×12',    type: 'Isolation · Brachialis',muscle: 'Brachialis · Biceps', img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Alternate_Hammer_Curl/0.jpg', cues: ['Neutral grip (thumbs up) throughout — zero wrist rotation','Curl to shoulder height, elbows stay pinned to sides','Alternate or simultaneous — both techniques work'], tip: 'Hammer curls primarily target the brachialis, which sits under the bicep and pushes it upward — key for arm thickness.' },
      { name: 'Preacher Curl',             sets: '3×12',    type: 'Isolation · Biceps',   muscle: 'Short Head',           img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Preacher_Curl/0.jpg', cues: ['Upper arms flush on the pad — they stay there the whole set','Full extension at bottom (almost locked — not quite)','Squeeze hard at top, hold 1 second before lowering'], tip: 'The preacher locks out upper arm movement so there is zero cheat. This is peak short-head isolation for bicep width.' },
    ]
  },
  {
    day: 'Friday', label: 'Legs (Detail) + Calves',
    exercises: [
      { name: 'Front Squat',               sets: '4×8',     type: 'Compound · Quads',    muscle: 'Quads · Core',         img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Full_Squat/0.jpg', cues: ['Bar on front delts, elbows parallel to floor','Upright torso — this is the key technical demand of front squats','Knees forward, drive quad-dominant descent'], tip: 'Front squats demand an upright torso which dramatically increases quad activation compared to back squat.' },
      { name: 'Leg Press (High Reps)',      sets: '4×20',    type: 'Metabolic · Quads',   muscle: 'Quads · Glutes',       img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Calf_Press_On_The_Leg_Press_Machine/0.jpg', cues: ['Light-moderate weight — non-stop reps, no rest at top','Full depth — hips stay on the pad throughout','Breathe every 3–4 reps to sustain the set'], tip: 'High-rep leg press creates a brutal metabolic stimulus. Chase the burn. This is conditioning, not max strength work.' },
      { name: 'Step-Ups',                  sets: '3×15',    type: 'Unilateral · Glutes',  muscle: 'Glutes · Quads',       img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Step_Ups/0.jpg', cues: ['Entire foot on the box — not just the ball of your foot','Drive through heel, fully extend hip and knee at top','Complete all reps one side before switching'], tip: 'Unilateral work exposes and fixes imbalances that bilateral squats hide. Add dumbbells once bodyweight feels easy.' },
      { name: 'Goblet Squat',              sets: '3×15',    type: 'Compound · Quads',    muscle: 'Quads · Core',         img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bodyweight_Squat/0.jpg', cues: ['Hold dumbbell at chest, elbows inside knees at bottom','Sit deep — goblet squat naturally produces excellent depth','Drive elbows against knees to actively open the hips'], tip: 'Goblet squats self-correct most squat issues. The counterweight forces an upright torso without conscious effort.' },
      { name: 'Standing Calf Raise',       sets: '5×20',    type: 'Isolation · Calves',  muscle: 'Gastrocnemius',        img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Calf_Press_On_The_Leg_Press_Machine/0.jpg', cues: ['Full stretch at bottom, full rise at top — no shortcuts','Pause 1 second at the peak — calves need peak contraction','2 sec up, hold, 2 sec down — slow reps only'], tip: 'Calves are highly resistant to training. They require high volume, full ROM, and peak contractions to grow. Never shortchange the range.' },
      { name: 'Seated Calf Raise',         sets: '5×25',    type: 'Isolation · Calves',  muscle: 'Soleus',               img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Seated_Calf_Raise/0.jpg', cues: ['Knee at 90° maximally loads the soleus','Full dorsiflexion stretch at bottom every rep','Slow deliberate reps — no bouncing whatsoever'], tip: 'The soleus is slow-twitch dominant and responds best to high reps and long time under tension. Be patient with it.' },
      { name: 'Donkey Calf Raise',         sets: '4×30',    type: 'Isolation · Calves',  muscle: 'Gastrocnemius',        img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Calf_Press_On_The_Leg_Press_Machine/0.jpg', cues: ['Hinge at hips 90°, up on balls of feet throughout','Lower heels below the step level — full stretch required','30 reps means 30 — do not stop before the count'], tip: 'Hip flexion in donkey raises stretches the gastrocnemius further than standing raises — greater stretch, greater stimulus.' },
      { name: 'Calf Press on Leg Press',   sets: '3×20',    type: 'Isolation · Calves',  muscle: 'Gastrocnemius · Soleus',img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Calf_Press_On_The_Leg_Press_Machine/0.jpg', cues: ['Only the balls of feet on platform edge','Full point at top, full flex back — complete range','Moderate weight — feel it, do not force it'], tip: 'Great alternative without a standing calf machine. The leg press handles bodyweight so you can load the calves heavier.' },
    ]
  },
  {
    day: 'Saturday', label: 'Shoulders + Abs',
    exercises: [
      { name: 'Seated Shoulder Press',     sets: '4×10',    type: 'Compound · Shoulders', muscle: 'Delts · Triceps',     img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Arnold_Dumbbell_Press/0.jpg', cues: ['Back supported, dumbbells at ear level','Press straight up, elbows slightly in front of ears','Lower to 90° — full range, no half reps'], tip: 'Seated position prevents leg drive and spinal loading — all force stays where it belongs: on the deltoid.' },
      { name: 'Lateral Raise',             sets: '5×15',    type: 'Isolation · Side Delt',muscle: 'Medial Delt',         img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Seated_Lateral_Raise/0.jpg', cues: ['Lead with elbows, not hands — slight elbow bend throughout','Stop exactly at shoulder height, not above it','Tilt pinky slightly higher than thumb — "pour a jug"'], tip: 'Lighter weight with perfect form builds far more lateral deltoid than ego-lifted heavy raises. Form is everything here.' },
      { name: 'Rear Delt Fly',             sets: '4×15',    type: 'Isolation · Rear Delt',muscle: 'Rear Delt',           img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bent_Over_Dumbbell_Rear_Delt_Raise_With_Head_On_Bench/0.jpg', cues: ['Hinge to parallel, arms hanging straight down','Fly arms out to sides, slight elbow bend maintained','Hard rear delt squeeze at top — hold 1 second'], tip: 'Most people\'s rear delts are chronically underdeveloped. Train them first in your shoulder session when energy is highest.' },
      { name: 'Upright Cable Row',         sets: '3×12',    type: 'Compound · Shoulders', muscle: 'Medial Delt · Traps', img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Rope_Rear-Delt_Rows/0.jpg', cues: ['Shoulder-width grip or slightly wider — never narrow','Pull to chin level, elbows wide and leading the movement','Lower slowly — do not let cable control the descent'], tip: 'Wide grip dramatically reduces shoulder impingement risk vs narrow grip. Elbows should never go above ear level.' },
      { name: 'Dumbbell Front Raise',      sets: '3×12',    type: 'Isolation · Front Delt',muscle: 'Anterior Delt',      img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Alternating_Deltoid_Raise/0.jpg', cues: ['Slight forward tilt on the dumbbell at top','Raise to eye-level maximum — no higher needed','Alternate arms for better control, or simultaneous'], tip: 'Front delts get heavy indirect work from all pressing. Keep weight light here and focus purely on feeling the anterior deltoid.' },
      { name: 'Hanging Leg Raise',         sets: '4×15',    type: 'Compound · Abs',       muscle: 'Lower Abs · Hip Flexors',img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bent-Knee_Hip_Raise/0.jpg', cues: ['Posterior pelvic tilt — curl hips UP, not just legs forward','Full hang at bottom, legs to parallel or higher at top','Avoid all swinging — slow and fully controlled'], tip: 'The pelvic tilt is the whole exercise. Without it this is a hip flexor movement. Tuck the pelvis to fire lower abs.' },
      { name: 'Cable Crunch',              sets: '4×15',    type: 'Isolation · Abs',      muscle: 'Rectus Abdominis',    img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Crunch/0.jpg', cues: ['Kneel, hold rope at ears — do not pull with arms','Crunch by flexing the spine, not hip hinging forward','Squeeze abs as hard as possible at the bottom'], tip: 'Weighted abs respond to progressive overload exactly like any other muscle. Add weight systematically each week.' },
      { name: 'Plank',                     sets: '3×60sec', type: 'Isometric · Core',     muscle: 'Core · Obliques',     img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Body-Up/0.jpg', cues: ['Forearms down, straight line from head to heel','Simultaneously squeeze glutes AND abs — both, hard','Breathe controlled throughout — do not hold your breath'], tip: 'A perfect 30-second plank beats a sagging 2-minute one. Quality always over duration — fix the form first.' },
      { name: 'Russian Twist',             sets: '3×20',    type: 'Rotation · Obliques',  muscle: 'Obliques',            img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Russian_Twists/0.jpg', cues: ['Lean back to 45°, feet off floor for full challenge','Rotate from the trunk — not from the arms','Touch the weight to the floor each side — full range'], tip: 'Add a weight plate or medicine ball to make this a loaded oblique exercise rather than just an endurance challenge.' },
      { name: 'Ab Wheel Rollout',          sets: '3×12',    type: 'Compound · Abs',       muscle: 'Abs · Lats · Core',   img:'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Ab_Rollout/0.jpg', cues: ['Keep hips down, spine neutral throughout the rollout','Roll out until back is flat, arms fully extended','Pull back using abs — lower back must not do this work'], tip: 'One of the hardest core exercises. Start with kneeling partial rolls and build to full extension over several weeks.' },
    ]
  }
];

/* ─── THEME SYSTEM ─── */
const ThemeSystem=(function(){
  const html=document.documentElement,metaTheme=document.getElementById('metaThemeColor'),themeBtn=document.getElementById('themeBtn'),mmThemeBtn=document.getElementById('mmThemeBtn'),mmThemeLbl=document.getElementById('mmThemeLabel');
  function apply(t){html.setAttribute('data-theme',t);if(metaTheme)metaTheme.content=t==='dark'?'#0d0d0d':'#f6f3ee';if(mmThemeLbl)mmThemeLbl.textContent=t==='dark'?'Switch to Light':'Switch to Dark';try{localStorage.setItem('shredTheme',t);}catch(e){}}
  function toggle(){apply(html.getAttribute('data-theme')==='dark'?'light':'dark');}
  function init(){let s=null;try{s=localStorage.getItem('shredTheme');}catch(e){}const os=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';apply(s||os);themeBtn&&themeBtn.addEventListener('click',toggle);mmThemeBtn&&mmThemeBtn.addEventListener('click',()=>{toggle();MobileMenu.close();});window.matchMedia('(prefers-color-scheme: light)').addEventListener('change',e=>{try{if(!localStorage.getItem('shredTheme'))apply(e.matches?'light':'dark');}catch(e){}});}
  return{init};
})();

/* ─── LOADER ─── */
(function(){const bar=document.getElementById('loaderBar'),loader=document.getElementById('loader'),repEl=document.getElementById('loaderRep'),subEl=document.getElementById('loaderSub');if(!bar||!loader)return;const phases=[{pct:20,msg:'Loading exercises…'},{pct:45,msg:'Building your program…'},{pct:70,msg:'Warming up the iron…'},{pct:88,msg:'Almost ready…'},{pct:100,msg:"Let's go!"}];let p=0,phaseIdx=0;const iv=setInterval(()=>{const speed=p<60?(Math.random()*18+8):(Math.random()*5+1.5);p=Math.min(p+speed,100);bar.style.width=p+'%';if(repEl)repEl.textContent=Math.round(p);if(phaseIdx<phases.length&&p>=phases[phaseIdx].pct){if(subEl)subEl.textContent=phases[phaseIdx].msg;if(repEl){repEl.style.color='#fff';setTimeout(()=>{if(repEl)repEl.style.color='';},200);}phaseIdx++;}if(p>=100){clearInterval(iv);setTimeout(()=>loader.classList.add('out'),420);}},55);})();

/* ─── CURSOR ─── */
(function(){if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;const cur=document.getElementById('cursor'),dot=document.getElementById('cursorDot');if(!cur||!dot)return;let cx=0,cy=0,dx=0,dy=0;document.addEventListener('mousemove',e=>{dx=e.clientX;dy=e.clientY;dot.style.left=dx+'px';dot.style.top=dy+'px';});(function a(){cx+=(dx-cx)*.1;cy+=(dy-cy)*.1;cur.style.left=cx+'px';cur.style.top=cy+'px';requestAnimationFrame(a);})();document.querySelectorAll('a,button,.ex-card,.tip-card,.week-day-btn,.wp-circle,.timer-btn').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('hover'));el.addEventListener('mouseleave',()=>cur.classList.remove('hover'));});document.addEventListener('mousedown',()=>{cur.style.transform='translate(-50%,-50%) scale(.7)';});document.addEventListener('mouseup',()=>{cur.style.transform='';});})();

/* ─── NAV SCROLL ─── */
(function(){const nav=document.getElementById('siteNav');if(!nav)return;const t=()=>nav.classList.toggle('scrolled',window.scrollY>50);window.addEventListener('scroll',t,{passive:true});t();})();

/* ─── TODAY BADGE ─── */
(function(){const f=['Chest + Tri','Legs + Back','Hams + Glutes','Back + Bi','Legs + Calves','Shoulders + Abs','Rest Day'],d=new Date().getDay(),txt='Today: '+f[d===0?6:d-1];['todayBadge','mmTodayBadge'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=txt;});})();

/* ─── MOBILE MENU ─── */
const MobileMenu=(function(){const menu=document.getElementById('mobileMenu'),bd=document.getElementById('mobileMenuBackdrop'),ham=document.getElementById('navHamburger'),cb=document.getElementById('mobileMenuClose');
function open(){menu&&(menu.classList.add('open'),menu.setAttribute('aria-hidden','false'));bd&&bd.classList.add('open');ham&&(ham.classList.add('open'),ham.setAttribute('aria-expanded','true'));document.body.style.overflow='hidden';}
function close(){menu&&(menu.classList.remove('open'),menu.setAttribute('aria-hidden','true'));bd&&bd.classList.remove('open');ham&&(ham.classList.remove('open'),ham.setAttribute('aria-expanded','false'));document.body.style.overflow='';}
function init(){ham&&ham.addEventListener('click',()=>menu.classList.contains('open')?close():open());cb&&cb.addEventListener('click',close);bd&&bd.addEventListener('click',close);document.querySelectorAll('.mm-link').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});}
return{init,close};
})();

/* ─── HERO WEBGL (hero-futuristic.tsx port) ─── */
(function(){
  const canvas=document.getElementById('heroCanvas');if(!canvas)return;
  const gl=canvas.getContext('webgl',{alpha:false,antialias:true,premultipliedAlpha:false});if(!gl){canvas.style.display='none';return;}
  const VS=`attribute vec2 aPos;varying vec2 vUv;void main(){vUv=aPos*0.5+0.5;gl_Position=vec4(aPos,0.0,1.0);}`;
  const FS=`precision highp float;varying vec2 vUv;uniform sampler2D uTex;uniform sampler2D uDepth;uniform vec2 uPointer;uniform float uProgress;uniform float uOpacity;uniform vec2 uResolution;const float S=0.018;vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}float cn(vec2 p){vec2 i=floor(p);float m=9.0;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 n=i+vec2(float(x),float(y));vec2 f=h2(n);vec2 d=vec2(float(x),float(y))+f-fract(p);m=min(m,dot(d,d));}return 1.0-sqrt(m);}float ss(float e0,float e1,float x){float t=clamp((x-e0)/(e1-e0),0.0,1.0);return t*t*(3.0-2.0*t);}vec3 bs(vec3 b,vec3 bl){return 1.0-(1.0-b)*(1.0-bl);}void main(){float d=texture2D(uDepth,vUv).r;vec4 col=texture2D(uTex,vUv+d*uPointer*S);float asp=uResolution.x/uResolution.y;vec2 tUv=vec2(vUv.x*asp,vUv.y);vec2 ti=vec2(120.0);vec2 tv=mod(tUv*ti,2.0)-1.0;float br=cn(tUv*ti/2.0);float dv=ss(0.5,0.49,length(tv))*br;float fl=1.0-ss(0.0,0.02,abs(d-uProgress));vec3 mask=vec3(dv*fl*10.0,0.0,0.0);vec3 fin=bs(col.rgb,mask);float sl=ss(0.0,0.05,abs(vUv.y-uProgress));vec3 ro=vec3(1.0,0.0,0.0)*(1.0-sl)*0.32;float fx=ss(0.9,1.0,1.0-sl);fin=mix(fin,fin+ro,fx);float bl=(1.0-sl)*0.16;fin+=vec3(bl*1.5,bl*0.08,bl*0.08);gl_FragColor=vec4(fin,uOpacity);}`;
  function cmp(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}
  const prog=gl.createProgram();gl.attachShader(prog,cmp(gl.VERTEX_SHADER,VS));gl.attachShader(prog,cmp(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const aP=gl.getAttribLocation(prog,'aPos');gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,2,gl.FLOAT,false,0,0);
  const uTex=gl.getUniformLocation(prog,'uTex'),uDep=gl.getUniformLocation(prog,'uDepth'),uPtr=gl.getUniformLocation(prog,'uPointer'),uPrg=gl.getUniformLocation(prog,'uProgress'),uOp=gl.getUniformLocation(prog,'uOpacity'),uRes=gl.getUniformLocation(prog,'uResolution');
  gl.uniform1i(uTex,0);gl.uniform1i(uDep,1);
  function lt(unit,src,cb){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([20,18,16,255]));const img=new Image();img.crossOrigin='anonymous';img.onload=()=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);cb&&cb();};img.src=src;}
  let tr=0;lt(0,'https://i.postimg.cc/XYwvXN8D/img-4.png',()=>tr++);lt(1,'https://i.postimg.cc/2SHKQh2q/raw-4.webp',()=>tr++);
  let ptr=[0,0],op=0;const st=performance.now();
  function onM(e){const r=canvas.getBoundingClientRect(),cx=e.touches?e.touches[0].clientX:e.clientX,cy=e.touches?e.touches[0].clientY:e.clientY;ptr[0]=((cx-r.left)/r.width)*2-1;ptr[1]=-((cy-r.top)/r.height)*2+1;}
  window.addEventListener('mousemove',onM,{passive:true});window.addEventListener('touchmove',onM,{passive:true});
  function rsz(){const d=Math.min(devicePixelRatio,2);canvas.width=canvas.offsetWidth*d;canvas.height=canvas.offsetHeight*d;gl.viewport(0,0,canvas.width,canvas.height);}
  rsz();window.addEventListener('resize',rsz,{passive:true});
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  (function frame(){requestAnimationFrame(frame);const t=(performance.now()-st)*.001,p=Math.sin(t*.5)*.5+.5;op+=(tr>=2?1:0-op)*.04;gl.uniform2fv(uPtr,ptr);gl.uniform1f(uPrg,p);gl.uniform1f(uOp,op);gl.uniform2f(uRes,canvas.width,canvas.height);gl.clearColor(.031,.031,.031,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);})();
})();

/* ─── HERO WORD-BY-WORD ANIMATION (Html component) ─── */
(function(){
  const words=document.querySelectorAll('.hero-word'),sub=document.getElementById('heroSubtitle');
  if(!words.length)return;
  const jitter=Array.from(words).map(()=>Math.random()*0.07);
  words.forEach((w,i)=>setTimeout(()=>w.classList.add('go'),(0.6+i*0.55+jitter[i])*1000));
  setTimeout(()=>{if(sub)sub.classList.add('go');},(0.6+words.length*0.55+0.8)*1000);
})();

/* ─── EXPLORE BUTTON ─── */
document.getElementById('exploreBtn')?.addEventListener('click',()=>document.getElementById('program')?.scrollIntoView({behavior:'smooth'}));

/* ─── BUILD DAY PANELS ─── */
(function(){
  const c=document.getElementById('dayPanels');if(!c)return;
  days.forEach((day,di)=>{
    const p=document.createElement('div');
    p.className='day-panel'+(di===0?' visible':'');p.id='dayPanel'+di;p.setAttribute('role','tabpanel');
    p.innerHTML=`<div class="day-header js-reveal"><div class="day-num">${String(di+1).padStart(2,'0')}</div><div class="day-meta"><strong>${day.day}</strong><span>${day.label}</span></div></div><div class="exercises-grid">${day.exercises.map((ex,ei)=>`<div class="ex-card js-reveal" style="transition-delay:${ei*.035}s" data-day="${di}" data-ex="${ei}" tabindex="0" role="button" aria-label="${ex.name} — ${ex.sets}"><div class="ex-num">${String(ei+1).padStart(2,'0')}</div><div class="ex-name">${ex.name}</div><div class="ex-sets"><span class="ex-set-badge">${ex.sets}</span></div><div class="ex-play-btn" aria-hidden="true" title="View exercise"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></div></div>`).join('')}</div>`;
    c.appendChild(p);
  });
  c.addEventListener('click',e=>{const card=e.target.closest('.ex-card');if(card)openExModal(parseInt(card.dataset.day),parseInt(card.dataset.ex));});
  c.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const card=e.target.closest('.ex-card');if(card){e.preventDefault();openExModal(parseInt(card.dataset.day),parseInt(card.dataset.ex));}});
})();

/* ─── SWITCH DAY ─── */
function switchDay(idx){
  document.querySelectorAll('.day-panel').forEach((p,i)=>p.classList.toggle('visible',i===idx));
  document.querySelectorAll('.week-day-btn').forEach((b,i)=>{b.classList.toggle('active',i===idx);b.setAttribute('aria-selected',i===idx?'true':'false');});
  document.getElementById('program')?.scrollIntoView({behavior:'smooth'});
  setTimeout(initReveal,60);
}
document.querySelectorAll('.week-day-btn').forEach(btn=>btn.addEventListener('click',()=>switchDay(parseInt(btn.dataset.day))));

/* ─── EXERCISE IMAGE MODAL ─── */
function openExModal(di,ei){
  const ex=days[di]?.exercises[ei],modal=document.getElementById('exModal');
  if(!ex||!modal)return;
  const img=document.getElementById('exModalImg');
  img.src=ex.img; img.alt=ex.name+' — start position';
  const img2=document.getElementById('exModalImg2');
  if(img2){
    img2.src=ex.img.replace('/0.jpg','/1.jpg');
    img2.alt=ex.name+' — finish position';
    // If finish image fails to load, fall back to start image
    img2.onerror=function(){ this.src=ex.img; this.onerror=null; };
  }
  // Start image fallback too
  img.onerror=function(){
    this.style.opacity='0.3';
    this.onerror=null;
  };
  document.getElementById('exModalNum').textContent=String(ei+1).padStart(2,'0');
  document.getElementById('exModalTitle').textContent=ex.name;
  document.getElementById('exModalMuscle').textContent=ex.muscle;
  document.getElementById('exModalSets').textContent=ex.sets;
  document.getElementById('exModalType').textContent=ex.type;
  document.getElementById('exModalCues').innerHTML=`<div class="ex-modal-cues-title">Coaching Cues</div>${ex.cues.map(c=>`<div class="ex-modal-cue-item"><div class="ex-modal-cue-dot"></div><div class="ex-modal-cue-text">${c}</div></div>`).join('')}`;
  document.getElementById('exModalTips').innerHTML=`<div class="ex-modal-tips-title">Pro Tip</div><p class="ex-modal-tip-text">${ex.tip}</p>`;
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  setTimeout(()=>document.getElementById('exModalClose')?.focus(),50);}
function closeExModal(){const m=document.getElementById('exModal');if(!m)return;m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.getElementById('exModalClose')?.addEventListener('click',closeExModal);
document.getElementById('exModalBackdrop')?.addEventListener('click',closeExModal);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeExModal();});

/* ─── REST TIMER ─── */
const Timer=(function(){
  let s=90,mx=90,run=false,iv=null;const C=2*Math.PI*34;
  const eT=document.getElementById('timerTime'),eD=document.getElementById('timerDisplay'),eTg=document.getElementById('timerToggleBtn'),eR=document.getElementById('ringFill'),eSt=document.getElementById('timerStartBtn'),ePa=document.getElementById('timerPauseBtn'),eRs=document.getElementById('timerResetBtn');
  function upd(){if(!eT)return;const m=Math.floor(s/60),sc=s%60;eT.textContent=String(m).padStart(2,'0')+':'+String(sc).padStart(2,'0');eT.className='timer-time';if(s<=10&&s>0)eT.classList.add('warning');if(s===0)eT.classList.add('done');if(eR){eR.style.strokeDashoffset=C*(1-s/mx);eR.classList.toggle('warning-ring',s<=10);}}
  function done(){if(navigator.vibrate)navigator.vibrate([200,100,200]);try{const ctx=new(window.AudioContext||window.webkitAudioContext)();[0,.3,.6].forEach(t=>{const o=ctx.createOscillator(),g=ctx.createGain();o.connect(g);g.connect(ctx.destination);o.frequency.value=880;g.gain.setValueAtTime(.35,ctx.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+t+.25);o.start(ctx.currentTime+t);o.stop(ctx.currentTime+t+.25);});}catch(e){}}
  function init(){
    eTg&&eTg.addEventListener('click',()=>{const o=eD.classList.toggle('show');eTg.setAttribute('aria-expanded',o?'true':'false');});
    eSt&&eSt.addEventListener('click',()=>{if(run||s===0)return;run=true;iv=setInterval(()=>{s--;upd();if(s<=0){clearInterval(iv);run=false;done();}},1000);});
    ePa&&ePa.addEventListener('click',()=>{clearInterval(iv);run=false;});
    eRs&&eRs.addEventListener('click',()=>{clearInterval(iv);run=false;s=mx;upd();});
    document.querySelectorAll('.timer-preset').forEach(b=>b.addEventListener('click',()=>{const n=parseInt(b.dataset.seconds);clearInterval(iv);run=false;s=n;mx=n;document.querySelectorAll('.timer-preset').forEach(x=>x.classList.toggle('selected',parseInt(x.dataset.seconds)===n));upd();}));
    if(eR)eR.style.strokeDasharray=C;upd();
  }
  return{init};
})();

/* ─── WEEKLY TRACKER ─── */
(function(){
  const labels=['Mon','Tue','Wed','Thu','Fri','Sat'],grid=document.getElementById('weekProgress');if(!grid)return;
  let saved={};try{saved=JSON.parse(localStorage.getItem('shredWeek')||'{}');}catch(e){}
  labels.forEach((label,i)=>{
    const wrap=document.createElement('div');wrap.className='wp-day';wrap.setAttribute('role','listitem');
    const circle=document.createElement('div');circle.className='wp-circle'+(saved[i]?' done':'');circle.setAttribute('tabindex','0');circle.setAttribute('role','checkbox');circle.setAttribute('aria-checked',saved[i]?'true':'false');circle.setAttribute('aria-label',label+' workout');circle.innerHTML='<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';
    const tgl=()=>{circle.classList.toggle('done');saved[i]=circle.classList.contains('done');circle.setAttribute('aria-checked',saved[i]?'true':'false');try{localStorage.setItem('shredWeek',JSON.stringify(saved));}catch(e){}updateStreak();updateXP();};
    circle.addEventListener('click',tgl);circle.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tgl();}});
    const lbl=document.createElement('div');lbl.className='wp-label';lbl.textContent=label;
    wrap.appendChild(circle);wrap.appendChild(lbl);grid.appendChild(wrap);
  });
  updateStreak();updateXP();
})();
function updateStreak(){let s={};try{s=JSON.parse(localStorage.getItem('shredWeek')||'{}');}catch(e){}let c=0;for(let i=5;i>=0;i--){if(s[i])c++;else break;}const el=document.getElementById('streakNum');if(el)el.textContent=c;}
function updateXP(){let s={};try{s=JSON.parse(localStorage.getItem('shredWeek')||'{}');}catch(e){}const b=parseInt(localStorage.getItem('shredBonusXP')||'0')||0,tot=Object.values(s).filter(Boolean).length*50+b,lv=Math.floor(tot/500)+1,il=tot%500;const eL=document.getElementById('userLevel'),eLb=document.getElementById('xpLabel'),eB=document.getElementById('xpBar');if(eL)eL.textContent=lv;if(eLb)eLb.textContent=il+' / 500 XP';if(eB)eB.style.width=(il/500*100)+'%';}

/* ─── PERSONAL RECORDS ─── */
function renderPRs(){const log=document.getElementById('prLog');if(!log)return;let prs=[];try{prs=JSON.parse(localStorage.getItem('shredPRs')||'[]');}catch(e){}if(!prs.length){log.innerHTML='<p style="font-family:var(--font-mono);font-size:.62rem;color:var(--text-muted);letter-spacing:.1em;padding:10px 0">No PRs logged yet. Smash one today.</p>';return;}log.innerHTML=prs.slice().reverse().map(pr=>`<div class="pr-item" role="listitem"><span class="pr-name">${pr.name}</span><span class="pr-value">${pr.value}</span><span class="pr-date">${pr.date}</span></div>`).join('');}
function addPR(){const ne=document.getElementById('prExName'),ve=document.getElementById('prExVal'),n=ne?.value.trim(),v=ve?.value.trim();if(!n||!v)return;let prs=[];try{prs=JSON.parse(localStorage.getItem('shredPRs')||'[]');}catch(e){}prs.push({name:n,value:v,date:new Date().toLocaleDateString()});try{localStorage.setItem('shredPRs',JSON.stringify(prs));}catch(e){}if(ne)ne.value='';if(ve)ve.value='';renderPRs();const b=(parseInt(localStorage.getItem('shredBonusXP')||'0')||0)+25;try{localStorage.setItem('shredBonusXP',b);}catch(e){}updateXP();}
document.getElementById('prSubmitBtn')?.addEventListener('click',addPR);
document.getElementById('prExVal')?.addEventListener('keydown',e=>{if(e.key==='Enter')addPR();});
renderPRs();

/* ─── SCROLL REVEAL ─── */
function initReveal(){const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -32px 0px'});document.querySelectorAll('.js-reveal').forEach(el=>{if(!el.classList.contains('visible'))obs.observe(el);});}

/* ─── SMOOTH SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});});});

/* ─── DAILY MOTIVATION ─── */
(function(){
  const quotes=[
    {text:"The only bad workout is the one that didn't happen.",author:"Unknown"},
    {text:"Your body can stand almost anything. It's your mind you have to convince.",author:"Unknown"},
    {text:"Success isn't given. It's earned — in the gym, on the track, on the road.",author:"Unknown"},
    {text:"Don't stop when you're tired. Stop when you're done.",author:"Unknown"},
    {text:"Push yourself because no one else is going to do it for you.",author:"Unknown"},
    {text:"The pain you feel today will be the strength you feel tomorrow.",author:"Unknown"},
    {text:"Wake up. Work out. Look hot. Kick ass.",author:"Unknown"},
    {text:"Sweat is just fat crying.",author:"Unknown"},
    {text:"Train like a beast. Look like a beauty.",author:"Unknown"},
    {text:"No matter how slow you go, you're still lapping everyone on the couch.",author:"Unknown"},
    {text:"The difference between try and triumph is just a little umph.",author:"Marvin Phillips"},
    {text:"You don't have to be great to start, but you have to start to be great.",author:"Zig Ziglar"},
    {text:"If it doesn't challenge you, it doesn't change you.",author:"Fred DeVito"},
    {text:"Strength does not come from the body. It comes from the will of the soul.",author:"Gandhi"},
    {text:"The last three or four reps is what makes the muscle grow.",author:"Arnold Schwarzenegger"},
    {text:"Champions aren't made in the gyms. Champions are made from something deep inside them.",author:"Muhammad Ali"},
    {text:"To keep the body in good health is a duty, otherwise we shall not be able to keep our mind strong.",author:"Buddha"},
    {text:"Exercise is a celebration of what your body can do. Not a punishment for what you ate.",author:"Unknown"},
    {text:"Be stronger than your excuses.",author:"Unknown"},
    {text:"Your health is an investment, not an expense.",author:"Unknown"},
    {text:"Discipline is doing what needs to be done, even when you don't want to do it.",author:"Unknown"},
    {text:"One hour of training is only 4% of your day. No excuses.",author:"Unknown"},
    {text:"What hurts today makes you stronger tomorrow.",author:"Jay Cutler"},
    {text:"Motivation is what gets you started. Habit is what keeps you going.",author:"Jim Ryun"},
    {text:"Fitness is not about being better than someone else. It's about being better than you used to be.",author:"Unknown"},
    {text:"If you want something you've never had, you must be willing to do something you've never done.",author:"Thomas Jefferson"},
    {text:"The body achieves what the mind believes.",author:"Unknown"},
    {text:"Hustle for that muscle.",author:"Unknown"},
    {text:"Every champion was once a contender who refused to give up.",author:"Rocky Balboa"},
    {text:"Fall seven times, stand up eight.",author:"Japanese Proverb"},
    {text:"Hard work beats talent when talent doesn't work hard.",author:"Tim Notke"},
    {text:"Once you see results, it becomes an addiction.",author:"Unknown"},
    {text:"Your only limit is you.",author:"Unknown"},
    {text:"Go the extra mile. It's never crowded.",author:"Wayne Dyer"},
    {text:"The secret of getting ahead is getting started.",author:"Mark Twain"},
    {text:"You are one workout away from a good mood.",author:"Unknown"},
    {text:"Strong people are harder to kill than weak people and more useful in general.",author:"Mark Rippetoe"},
    {text:"The first step is you have to say that you can.",author:"Will Smith"},
    {text:"A one-hour workout is 4% of your day. Give 4% and gain 100%.",author:"Unknown"},
    {text:"Excuses don't burn calories.",author:"Unknown"},
    {text:"Train insane or remain the same.",author:"Unknown"},
    {text:"The iron never lies to you. You can walk outside and listen to all kinds of talk, get yourself confused, but the iron will always kick you the real deal.",author:"Henry Rollins"},
    {text:"It never gets easier. You just get stronger.",author:"Unknown"},
    {text:"A strong body makes the mind strong.",author:"Thomas Jefferson"},
    {text:"You have to push past your perceived limits, push past that point you thought was as far as you can go.",author:"Drew Brees"},
    {text:"Eat. Sleep. Train. Repeat.",author:"Unknown"},
    {text:"Every step forward is a step away from where you used to be.",author:"Unknown"},
    {text:"Think about the old you and use it as motivation.",author:"Unknown"},
    {text:"The gym is not a punishment. It's a privilege.",author:"Unknown"},
    {text:"Results happen over time, not overnight. Work hard, stay consistent, be patient.",author:"Unknown"},
    {text:"Do something today that your future self will thank you for.",author:"Sean Patrick Flanery"},
    {text:"Mental toughness is what separates champions from everyone else.",author:"Unknown"},
    {text:"Success is what comes after your stop making excuses.",author:"Luis Galarza"},
    {text:"Don't compare yourself to others. Compare yourself to who you were yesterday.",author:"Jordan Peterson"},
    {text:"There is no substitute for hard work.",author:"Thomas Edison"},
    {text:"Dream big. Work hard. Stay humble.",author:"Unknown"},
    {text:"The only way to define your limits is to go beyond them.",author:"Arthur Clarke"},
    {text:"Strength is not about what you can do. It's about overcoming the things you once thought you couldn't.",author:"Rikki Rogers"},
    {text:"Success is the sum of small efforts, repeated day in and day out.",author:"Robert Collier"},
    {text:"If it were easy, everyone would do it. The hard is what makes it great.",author:"Tom Hanks"},
    {text:"Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.",author:"Christian D. Larson"},
  ];

  const now=new Date();
  const start=new Date(now.getFullYear(),0,0);
  const diff=now-start;
  const oneDay=1000*60*60*24;
  const dayOfYear=Math.floor(diff/oneDay);
  const q=quotes[dayOfYear%quotes.length];

  const textEl=document.getElementById('motdText');
  const authEl=document.getElementById('motdAuthor');
  const dayNumEl=document.getElementById('motdDayNum');
  const dateEl=document.getElementById('motdDate');
  const fillEl=document.getElementById('motdYearFill');
  const pctEl=document.getElementById('motdYearPct');
  const card=document.querySelector('.motd-card');

  if(textEl) textEl.textContent=q.text;
  if(authEl) authEl.textContent=q.author;
  if(dayNumEl) dayNumEl.textContent=String(dayOfYear).padStart(3,'0');
  if(dateEl) dateEl.textContent=now.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}).toUpperCase();

  const pct=Math.round((dayOfYear/365)*100);
  if(fillEl) setTimeout(()=>fillEl.style.width=pct+'%',600);
  if(pctEl) pctEl.textContent=pct+'% of the year complete';

  if(card){card.classList.add('updating');setTimeout(()=>card.classList.remove('updating'),500);}
})();

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded',()=>{ThemeSystem.init();MobileMenu.init();Timer.init();initReveal();});
window.addEventListener('load',initReveal);
