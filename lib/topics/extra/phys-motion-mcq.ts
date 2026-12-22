import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "phys-motion-bm1-11",
    question:
      "A motorway speed limit sign displays 108 km/h. What is this speed expressed in SI units (m/s)?",
    options: ["30 m/s", "18 m/s", "60 m/s", "389 m/s"],
    answerIndex: 0,
    explanation:
      "Convert kilometres to metres and hours to seconds: 108 km/h = (108 × 1000 m) / 3600 s = 108 000 / 3600 = 30 m/s (equivalently, divide km/h by 3.6). A common trap is multiplying by 3.6 instead of dividing (giving 389 m/s).",
    guideRef: "Distance, Displacement, Speed and Velocity",
    difficulty: "warmup",
    hints: [
      "Recall that 1 km = 1000 m and 1 hour = 3600 s.",
      "Multiply 108 by 1000 to get metres per hour, then divide by 3600 to get metres per second.",
    ],
    strategy: "Convert distance to metres and time to seconds before dividing.",
  },
  {
    id: "phys-motion-bm1-12",
    question:
      "A passenger ferry crosses a 5.4 km channel at an average speed of 15 m/s. How long does the crossing take?",
    options: ["3.6 minutes", "13.5 minutes", "0.36 minutes", "6.0 minutes"],
    answerIndex: 3,
    explanation:
      "First convert the distance into metres: 5.4 km = 5400 m. Then rearrange average speed = distance / time to give time = distance / speed = 5400 / 15 = 360 s, which equals 360 / 60 = 6.0 minutes. A common trap is forgetting to convert 5.4 km into metres (5.4 / 15 = 0.36, misread as 0.36 minutes) or misreading 360 s as 3.6 minutes.",
    guideRef: "Distance, Displacement, Speed and Velocity",
    difficulty: "warmup",
    hints: [
      "Convert 5.4 km into metres so that distance and speed use matching units.",
      "Rearrange speed = distance / time to find time in seconds, then divide by 60 for minutes.",
    ],
    strategy: "Unify units into metres and seconds first, then convert the final time to minutes.",
  },
  {
    id: "phys-motion-bm1-13",
    question:
      "Taking due east as the positive direction, a warehouse robot starts at its dock (0 m), rolls 18 m due east, and then reverses 26 m due west along the same straight aisle. What is its final displacement from the dock?",
    options: ["+44 m", "+8 m", "−8 m", "−26 m"],
    answerIndex: 2,
    explanation:
      "Displacement is a vector measured from the start point in the chosen positive direction: +18 m + (−26 m) = −8 m (meaning 8 m due west of the dock). A common trap is adding the magnitudes to get 44 m (which is the total distance travelled) or dropping the negative sign that indicates the westward direction.",
    guideRef: "Distance, Displacement, Speed and Velocity",
    difficulty: "core",
    hints: [
      "Assign a positive sign to east and a negative sign to west.",
      "Add the signed steps together: +18 m and −26 m.",
    ],
    strategy: "Use the stated sign convention to combine collinear displacements.",
  },
  {
    id: "phys-motion-bm1-14",
    question:
      "A survey drone flies 600 m straight out at a steady 15 m/s and immediately flies 600 m back along the same line at a steady 10 m/s. What is the drone's average speed for the entire round trip?",
    options: ["12.5 m/s", "12.0 m/s", "0 m/s", "25.0 m/s"],
    answerIndex: 1,
    explanation:
      "Average speed = total distance / total time. Total distance = 600 + 600 = 1200 m. Outward time = 600 / 15 = 40 s; return time = 600 / 10 = 60 s; total time = 100 s. Therefore average speed = 1200 / 100 = 12.0 m/s. A classic trap is taking the simple mean (15 + 10) / 2 = 12.5 m/s (invalid because more time is spent at the slower speed) or answering 0 m/s (which is the average velocity, not average speed).",
    guideRef: "Distance, Displacement, Speed and Velocity",
    difficulty: "core",
    hints: [
      "Calculate the time taken for each 600 m leg separately using time = distance / speed.",
      "Divide the total distance (1200 m) by the total time, rather than averaging the two speeds.",
    ],
    strategy: "Always compute average speed from total distance divided by total time.",
  },
  {
    id: "phys-motion-bm1-15",
    question:
      "A sprinter accelerates uniformly along a straight track at 4.0 m/s². Which statement correctly states what 4.0 m/s² means?",
    options: [
      "The sprinter covers a distance of 4.0 m during every second of the run",
      "The sprinter's speed multiplies by a factor of 4.0 during every second",
      "The sprinter travels a total of 4.0 m in the very first second from rest",
      "The sprinter's velocity increases by 4.0 m/s during every second",
    ],
    answerIndex: 3,
    explanation:
      "Acceleration is the rate of change of velocity (a = Δv / t), so 4.0 m/s² means the velocity changes by 4.0 m/s each second. A common student trap is confusing acceleration with constant speed (covering 4.0 m every second) or assuming the distance covered in the first second equals the numerical value of acceleration (it is actually ½ × 4.0 × 1² = 2.0 m).",
    guideRef: "Acceleration",
    difficulty: "core",
    hints: [
      "Read the unit m/s² as 'metres per second, per second'.",
      "Recall that acceleration tells you how much velocity changes each second, not how far an object moves.",
    ],
    strategy: "Translate the unit m/s² directly into change in velocity per second.",
  },
  {
    id: "phys-motion-bm1-16",
    question:
      "A speedboat accelerates uniformly at 2.5 m/s² for 6.0 s along a straight channel, reaching a final velocity of 23 m/s. What was its initial velocity?",
    options: ["8.0 m/s", "15.0 m/s", "38.0 m/s", "14.5 m/s"],
    answerIndex: 0,
    explanation:
      "Rearrange v = u + at to give u = v − at = 23 − (2.5 × 6.0) = 23 − 15 = 8.0 m/s. A common trap is stopping after calculating Δv = at = 15.0 m/s, or adding at to v instead of subtracting (giving 38.0 m/s).",
    guideRef: "Acceleration",
    difficulty: "core",
    hints: [
      "List the known values: v = 23 m/s, a = 2.5 m/s², t = 6.0 s.",
      "Find the change in velocity Δv = a × t, then subtract it from v to get u.",
    ],
    strategy: "Rearrange v = u + at to isolate the initial velocity u.",
  },
  {
    id: "phys-motion-bm1-17",
    question:
      "Taking forward as positive, a train on a straight horizontal track has a velocity of +25 m/s and an acceleration of −2.0 m/s². Which statement correctly describes the train's motion at this instant?",
    options: [
      "It is travelling backwards and its speed is increasing by 2.0 m/s each second",
      "It has momentarily come to rest before reversing backwards along the track",
      "It is travelling forwards and its speed is decreasing by 2.0 m/s each second",
      "It is travelling forwards at a steady speed that is 2.0 m/s below the limit",
    ],
    answerIndex: 2,
    explanation:
      "A positive velocity (+25 m/s) shows the train is moving forwards. Because acceleration (−2.0 m/s²) points opposite to velocity, the train is decelerating — its forward speed decreases by 2.0 m/s every second. A very common misconception is assuming that negative acceleration immediately means the object is moving backwards.",
    guideRef: "Acceleration",
    difficulty: "core",
    hints: [
      "The sign of velocity tells you the direction of motion.",
      "When velocity and acceleration have opposite signs, is the object speeding up or slowing down?",
    ],
    strategy: "Separate the direction of motion (sign of v) from how velocity is changing (sign of a).",
  },
  {
    id: "phys-motion-bm1-18",
    question:
      "An airliner cruises due north at a constant speed of 250 m/s at fixed altitude. Which statement correctly describes its velocity and acceleration?",
    options: [
      "Its velocity is 0 m/s and its acceleration is 250 m/s² due north",
      "Its velocity is 250 m/s due north and its acceleration is 250 m/s²",
      "Its velocity is changing steadily and its acceleration is 0 m/s²",
      "Its velocity is 250 m/s due north and its acceleration is 0 m/s²",
    ],
    answerIndex: 3,
    explanation:
      "Both speed (250 m/s) and direction (due north) stay unchanged, so the velocity is constant at 250 m/s due north. Because Δv = 0, the acceleration a = Δv / t is 0 m/s². A common student trap is thinking that zero acceleration must mean zero speed, or confusing high constant speed with large acceleration.",
    guideRef: "Acceleration",
    difficulty: "core",
    hints: [
      "Check whether either the speed or the direction of travel is changing.",
      "Recall what a = (v − u) / t equals when v and u are identical.",
    ],
    strategy: "Connect constant velocity directly to zero rate of change of velocity.",
  },
  {
    id: "phys-motion-bm1-19",
    question:
      "A cyclist rides halfway around a circular roundabout of radius 50 m (a curved path length of 157 m), starting on the south side and ending directly opposite on the north side in 20 s. What is the magnitude of her average velocity?",
    options: ["7.9 m/s", "5.0 m/s", "2.5 m/s", "0 m/s"],
    answerIndex: 1,
    explanation:
      "Average velocity = displacement / time. Across half a circle, the straight-line displacement from south to north is the diameter = 2 × 50 m = 100 m. Thus average velocity = 100 / 20 = 5.0 m/s (due north). Common traps are dividing the curved arc length by time (157 / 20 = 7.9 m/s, which is average speed), using the radius instead of diameter (2.5 m/s), or assuming any circular path gives zero displacement.",
    guideRef: "Distance, Displacement, Speed and Velocity",
    difficulty: "challenge",
    hints: [
      "Average velocity uses the straight-line displacement from start to finish, not the curved distance.",
      "What is the straight-line distance directly across a circle of radius 50 m?",
      "Divide that diameter by 20 s.",
    ],
    strategy: "Sketch the semicircle to identify the straight-line displacement as the diameter.",
  },
  {
    id: "phys-motion-bm1-20",
    question:
      "A tennis ball moving horizontally at 16 m/s due east strikes a vertical wall and rebounds horizontally at 12 m/s due west. Contact with the wall lasts 0.040 s. Taking east as positive, what is the ball's average acceleration during the impact?",
    options: ["−700 m/s²", "−100 m/s²", "+100 m/s²", "+700 m/s²"],
    answerIndex: 0,
    explanation:
      "With east positive, u = +16 m/s and v = −12 m/s. Change in velocity Δv = v − u = −12 − 16 = −28 m/s. Average acceleration a = Δv / t = −28 / 0.040 = −700 m/s² (i.e. 700 m/s² west). A classic exam trap is ignoring the direction reversal and writing (12 − 16) / 0.040 = −100 m/s².",
    guideRef: "Acceleration",
    difficulty: "challenge",
    hints: [
      "Assign signs carefully: east is positive (+16 m/s), so west is negative (−12 m/s).",
      "Compute Δv = v − u = (−12) − (+16).",
      "Divide Δv by the contact time 0.040 s.",
    ],
    strategy: "Use signed velocities whenever an object reverses direction during a collision.",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "phys-motion-bm2-11",
    question:
      "A distance–time graph rises from the origin along a curve whose slope becomes progressively shallower until the line is completely horizontal. What motion does this graph show?",
    options: [
      "Accelerating uniformly from rest to a high constant speed",
      "Decelerating until the object comes completely to rest",
      "Moving backwards towards the starting point at steady speed",
      "Travelling at a constant speed throughout the entire journey",
    ],
    answerIndex: 1,
    explanation:
      "On a distance–time graph, the gradient equals the speed. As the curve becomes shallower, the gradient (and therefore speed) decreases — the object is decelerating — until a horizontal line (zero gradient) shows it has stopped. A common trap is confusing a flattening distance–time graph with constant non-zero speed (which is what a flattening velocity–time graph shows).",
    guideRef: "Distance–Time Graphs",
    difficulty: "warmup",
    hints: [
      "What physical quantity is represented by the gradient of a distance–time graph?",
      "If the slope gets smaller and finally reaches zero, what is happening to the speed?",
    ],
    strategy: "Check the y-axis label before interpreting a flattening curve.",
  },
  {
    id: "phys-motion-bm2-12",
    question:
      "On a velocity–time graph, a straight line slopes downwards from (0 s, 28 m/s) to (7.0 s, 0 m/s). What is the object's acceleration?",
    options: ["+4.0 m/s²", "−0.25 m/s²", "−4.0 m/s²", "−98 m/s²"],
    answerIndex: 2,
    explanation:
      "Acceleration is the gradient of a velocity–time graph: a = Δv / Δt = (0 − 28) / (7.0 − 0) = −4.0 m/s². Common traps include omitting the minus sign (+4.0 m/s²), inverting rise/run to calculate Δt / Δv (−0.25 m/s²), or calculating the triangular area ½ × 7 × 28 = 98 m (which is distance, not acceleration).",
    guideRef: "Speed–Time and Velocity–Time Graphs",
    difficulty: "warmup",
    hints: [
      "Use gradient = (final velocity − initial velocity) / time.",
      "Because velocity falls from 28 m/s to 0 m/s, check the sign of your gradient.",
    ],
    strategy: "Compute rise over run with final minus initial values to preserve sign.",
  },
  {
    id: "phys-motion-bm2-13",
    question:
      "On the same distance–time graph, Car P's straight line runs from (0 s, 0 m) to (5.0 s, 90 m), while Car Q's straight line runs from (0 s, 0 m) to (12.0 s, 144 m). Which comparison of their constant speeds is correct?",
    options: [
      "Car P travels 6.0 m/s faster than Car Q",
      "Car Q travels 6.0 m/s faster than Car P",
      "Car Q travels faster because it reaches 144 m",
      "Both cars travel at the same average speed",
    ],
    answerIndex: 0,
    explanation:
      "Speed is the gradient of a distance–time graph. For Car P, speed = 90 / 5.0 = 18.0 m/s. For Car Q, speed = 144 / 12.0 = 12.0 m/s. Thus Car P's line is steeper and Car P travels 18.0 − 12.0 = 6.0 m/s faster than Car Q. A common trap is comparing only the final distances (144 m > 90 m) while ignoring the much longer time Car Q took.",
    guideRef: "Distance–Time Graphs",
    difficulty: "core",
    hints: [
      "Calculate the gradient (distance / time) for Car P and Car Q separately.",
      "Subtract the two speeds to compare them.",
    ],
    strategy: "Compare gradients rather than endpoint heights on a distance–time graph.",
  },
  {
    id: "phys-motion-bm2-14",
    question:
      "Part of a runner's distance–time graph is a straight line running from (10 s, 45 m) to (25 s, 165 m). What is the runner's speed during this interval?",
    options: ["6.6 m/s", "4.5 m/s", "11.0 m/s", "8.0 m/s"],
    answerIndex: 3,
    explanation:
      "For a straight segment not starting at the origin, speed = Δdistance / Δtime = (165 − 45) / (25 − 10) = 120 / 15 = 8.0 m/s. A classic student trap is dividing the final coordinates directly (165 / 25 = 6.6 m/s) or dividing only the final distance by Δt (165 / 15 = 11.0 m/s).",
    guideRef: "Distance–Time Graphs",
    difficulty: "core",
    hints: [
      "Find the change in distance (Δd) between 45 m and 165 m.",
      "Find the change in time (Δt) between 10 s and 25 s, then compute Δd / Δt.",
    ],
    strategy: "Always use Δy / Δx between two points on the segment, not y / x of one point.",
  },
  {
    id: "phys-motion-bm2-15",
    question:
      "To find an object's instantaneous speed at t = 4.0 s on a curved distance–time graph, a student draws a tangent at t = 4.0 s that passes through (1.0 s, 4.0 m) and (7.0 s, 40.0 m). What is the instantaneous speed at t = 4.0 s?",
    options: ["5.7 m/s", "6.0 m/s", "9.0 m/s", "10.0 m/s"],
    answerIndex: 1,
    explanation:
      "Instantaneous speed equals the gradient of the tangent drawn at that point: rise / run = (40.0 − 4.0) / (7.0 − 1.0) = 36.0 / 6.0 = 6.0 m/s. Common traps are dividing the upper endpoint coordinates (40.0 / 7.0 = 5.7 m/s) or dividing the rise by t = 4.0 s instead of the tangent's time span of 6.0 s (36.0 / 4.0 = 9.0 m/s).",
    guideRef: "Distance–Time Graphs",
    difficulty: "core",
    hints: [
      "The instantaneous speed at t = 4.0 s is simply the gradient of the straight tangent line.",
      "Use the two given points on the tangent: Δd = 40.0 − 4.0 and Δt = 7.0 − 1.0.",
    ],
    strategy: "Compute rise over run using two widely spaced points that lie on the tangent.",
  },
  {
    id: "phys-motion-bm2-16",
    question:
      "A speed–time graph starts at the origin and rises along a curve whose gradient gets steadily smaller until the line becomes horizontal. Which description matches this motion?",
    options: [
      "The object slows down steadily and comes to a complete halt",
      "The object accelerates at a constant rate and then reverses",
      "The object speeds up with decreasing acceleration to a steady speed",
      "The object moves at a steady speed and then decelerates rapidly",
    ],
    answerIndex: 2,
    explanation:
      "On a speed–time graph, the height of the curve is the speed and the gradient is the acceleration. Because the curve rises, speed is increasing; because its gradient decreases toward zero, acceleration decreases toward zero until the horizontal section shows constant speed. A frequent misconception is mistaking a decreasing gradient on a speed–time graph for slowing down (deceleration).",
    guideRef: "Speed–Time and Velocity–Time Graphs",
    difficulty: "core",
    hints: [
      "Check whether the y-value (speed) is increasing or decreasing along the curve.",
      "Remember that the slope of a speed–time graph represents acceleration, not speed.",
    ],
    strategy: "Read height for speed and slope for acceleration separately on a v–t graph.",
  },
  {
    id: "phys-motion-bm2-17",
    question:
      "Why does calculating the area of a rectangular block under a speed–time graph (speed in m/s on the y-axis, time in s on the x-axis) give the distance travelled in metres?",
    options: [
      "Dividing m/s by s cancels the seconds and leaves metres",
      "Adding m/s to s combines the two axes into metres",
      "Squaring m/s and dividing by s produces units of metres",
      "Multiplying m/s by s cancels the seconds and leaves metres",
    ],
    answerIndex: 3,
    explanation:
      "A rectangle's area is height × width = speed × time. Checking the units gives (m/s) × s = m, confirming that the area represents distance in metres. A common trap is confusing area (multiplying axes: m/s × s = m) with gradient (dividing axes: (m/s) / s = m/s², which gives acceleration).",
    guideRef: "Speed–Time and Velocity–Time Graphs",
    difficulty: "core",
    hints: [
      "Area of a rectangle equals height multiplied by base.",
      "Multiply the y-axis unit (m/s) by the x-axis unit (s) and see what cancels.",
    ],
    strategy: "Use unit cancellation to verify what a graph's area or gradient represents.",
  },
  {
    id: "phys-motion-bm2-18",
    question:
      "An airport shuttle's velocity–time graph forms a single triangle: it accelerates uniformly from rest to a peak speed V in 6.0 s, then immediately decelerates uniformly back to rest in 4.0 s. If the total distance travelled is 120 m, what is V?",
    options: ["24 m/s", "12 m/s", "20 m/s", "30 m/s"],
    answerIndex: 0,
    explanation:
      "Total time (the triangle's base) = 6.0 + 4.0 = 10.0 s. Total distance = area of triangle = ½ × base × height = ½ × 10.0 × V = 5.0V. Setting 5.0V = 120 m gives V = 24 m/s. Common traps include omitting the ½ factor (giving 12 m/s) or dividing 120 m by only one phase's time (20 m/s or 30 m/s).",
    guideRef: "Speed–Time and Velocity–Time Graphs",
    difficulty: "core",
    hints: [
      "Find the total base of the triangle: 6.0 s + 4.0 s.",
      "Set the triangle area ½ × base × V equal to 120 m and solve for V.",
    ],
    strategy: "Equate the geometric area under the v–t graph to the given total distance.",
  },
  {
    id: "phys-motion-bm2-19",
    question:
      "Two cars start side by side at t = 0. On a velocity–time graph, Car X is a horizontal line at 15 m/s, while Car Y is a straight line from (0 s, 0 m/s) passing through (6.0 s, 15 m/s) to (12.0 s, 30 m/s). What is true at t = 6.0 s, where the two lines intersect?",
    options: [
      "Car Y has caught up with Car X and both have travelled 90 m",
      "Car Y has overtaken Car X and is already 45 m ahead of it",
      "Both cars have the same velocity, but Car X is 45 m ahead of Car Y",
      "Both cars have the same acceleration and the same displacement",
    ],
    answerIndex: 2,
    explanation:
      "At the intersection (6.0 s, 15 m/s), both lines share the same y-value, so both cars have the same velocity (15 m/s). However, distance is the area under each graph: Car X covers 6.0 × 15 = 90 m, whereas Car Y covers ½ × 6.0 × 15 = 45 m, leaving Car X 45 m ahead. A classic trap is assuming that intersecting lines on a velocity–time graph mean the vehicles are at the same position (that is only true on a distance–time graph).",
    guideRef: "Speed–Time and Velocity–Time Graphs",
    difficulty: "challenge",
    hints: [
      "On a velocity–time graph, what quantity is equal where two lines cross?",
      "Calculate the area under each car's graph from t = 0 to t = 6.0 s to compare positions.",
    ],
    strategy: "Compare both y-values (velocity) and areas (distance) at an intersection on a v–t graph.",
  },
  {
    id: "phys-motion-bm2-20",
    question:
      "A metro train accelerates uniformly from rest to 20 m/s in 10 s, cruises at a constant 20 m/s for T seconds, and then decelerates uniformly to rest in 5.0 s. If the total distance between the two stations is 650 m, what is T?",
    options: ["32.5 s", "25.0 s", "17.5 s", "27.5 s"],
    answerIndex: 1,
    explanation:
      "Break the velocity–time graph into three areas: acceleration triangle = ½ × 10 × 20 = 100 m; deceleration triangle = ½ × 5.0 × 20 = 50 m; constant-speed rectangle = 20 × T. Setting 100 + 20T + 50 = 650 gives 20T = 500, so T = 25.0 s. Common traps are forgetting the ½ on both triangles (leaving 20T = 350 → 17.5 s) or ignoring the triangles altogether (650 / 20 = 32.5 s).",
    guideRef: "Speed–Time and Velocity–Time Graphs",
    difficulty: "challenge",
    hints: [
      "Calculate the distances covered during the 10 s acceleration and 5.0 s deceleration triangles first.",
      "Subtract both triangular areas from 650 m to find the distance travelled at constant speed.",
      "Divide that remaining rectangular area by 20 m/s to find T.",
    ],
    strategy: "Split a trapezoidal v–t graph into triangles and a rectangle, then solve for the missing duration.",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "phys-motion-bm3-11",
    question:
      "Which of the following objects is genuinely in free fall?",
    options: [
      "A skydiver descending steadily at terminal velocity with an open canopy",
      "A small steel ball sinking through a tall column of thick motor oil",
      "A pebble dropped inside an evacuated vertical tube with all air removed",
      "A raindrop drifting downward through calm air at a constant speed",
    ],
    answerIndex: 2,
    explanation:
      "Free fall occurs only when gravity is the sole force acting on an object, with no air resistance or fluid drag. Inside an evacuated tube, no air molecules impede the pebble, so it falls solely under gravity at g = 10 m/s². A common student trap is thinking that any falling object — including one falling at terminal velocity in air or oil — is in free fall.",
    guideRef: "Free Fall and Terminal Velocity",
    difficulty: "warmup",
    hints: [
      "Recall the strict physics definition of free fall: which force is the ONLY force allowed to act?",
      "Check which scenario eliminates air resistance and fluid drag completely.",
    ],
    strategy: "Test each scenario against the 'gravity only, zero drag' criterion.",
  },
  {
    id: "phys-motion-bm3-12",
    question:
      "A small steel ball is released from rest at the top of a tall cylinder filled with oil. At the exact instant of release (speed = 0), which statement correctly describes the forces and acceleration on the ball?",
    options: [
      "Weight acts downwards, fluid drag is zero, and initial acceleration is at its maximum",
      "Fluid drag already equals weight, so the ball starts at its terminal velocity immediately",
      "Weight is momentarily zero, and the ball speeds up only once fluid drag begins to act",
      "Fluid drag acts downwards with weight, giving an acceleration greater than free fall",
    ],
    answerIndex: 0,
    explanation:
      "Fluid drag depends on speed and is zero when an object is momentarily at rest (v = 0). At release, downward weight is unopposed by drag, so the downward resultant force — and therefore the initial acceleration — is at its maximum value. As speed builds up, upward drag grows and acceleration decreases. A common trap is assuming drag is already large at the instant of release.",
    guideRef: "Free Fall and Terminal Velocity",
    difficulty: "warmup",
    hints: [
      "How does fluid drag depend on an object's speed?",
      "When speed is zero at the exact moment of release, what is the size of the drag force?",
    ],
    strategy: "Evaluate drag at v = 0 before finding the resultant force and acceleration.",
  },
  {
    id: "phys-motion-bm3-13",
    question:
      "During the early part of a jump, a skydiver of weight 750 N is still accelerating downwards and experiences a downward resultant force of 300 N. What is the size and direction of the air resistance acting on her at that instant?",
    options: [
      "1050 N upwards",
      "750 N upwards",
      "450 N downwards",
      "450 N upwards",
    ],
    answerIndex: 3,
    explanation:
      "Weight (750 N) acts downwards while air resistance acts upwards opposing motion. Since downward resultant force = weight − air resistance, we have 300 N = 750 N − air resistance, giving air resistance = 450 N upwards. Common traps are adding the two forces (1050 N), assuming air resistance always equals weight (750 N, true only at terminal velocity), or giving the wrong direction.",
    guideRef: "Free Fall and Terminal Velocity",
    difficulty: "core",
    hints: [
      "Which way does air resistance act on a falling skydiver?",
      "Write Resultant force (down) = Weight (down) − Air resistance (up), then solve.",
    ],
    strategy: "Draw a vertical force diagram with weight down and drag up.",
  },
  {
    id: "phys-motion-bm3-14",
    question:
      "A skydiver opens her parachute while falling at high speed, causing her to decelerate. As her downward speed decreases during this deceleration, how do the drag force and the size of her deceleration change?",
    options: [
      "Drag stays constant and her deceleration remains constant until landing",
      "Drag decreases and her deceleration decreases until drag equals weight again",
      "Drag increases further and her deceleration increases until she stops mid-air",
      "Drag drops instantly to zero and she returns to free fall at 10 m/s²",
    ],
    answerIndex: 1,
    explanation:
      "Immediately after the parachute opens, drag greatly exceeds weight, creating a large upward resultant force and strong deceleration. As her speed falls, drag (which depends on speed) decreases, reducing the upward resultant force and hence reducing the deceleration until drag once again balances weight at a new, lower terminal velocity. A common misconception is thinking a parachute makes the skydiver move upwards or keeps drag fixed while slowing down.",
    guideRef: "Free Fall and Terminal Velocity",
    difficulty: "core",
    hints: [
      "Remember that drag always decreases when speed decreases.",
      "If upward drag falls closer to downward weight, what happens to the upward resultant force?",
    ],
    strategy: "Trace the feedback loop: lower speed → smaller drag → smaller resultant force → smaller deceleration.",
  },
  {
    id: "phys-motion-bm3-15",
    question:
      "Two parcels of the exact same mass (5.0 kg) are dropped from a hovering helicopter. Parcel X is compact and streamlined, whereas Parcel Y is flat and wide. Which parcel reaches the higher terminal velocity, and why?",
    options: [
      "Parcel Y, because a wider surface experiences a larger gravitational pull",
      "Both reach the exact same terminal velocity because they have identical weights",
      "Parcel X, because it creates less drag at any given speed and must fall faster for drag to equal weight",
      "Parcel Y, because greater drag balances its weight only at a much higher speed",
    ],
    answerIndex: 2,
    explanation:
      "Both parcels have the same weight (50 N), so each reaches terminal velocity when upward drag equals 50 N. Because streamlined Parcel X produces much less drag at any given speed than wide Parcel Y, Parcel X must accelerate to a higher speed before its drag grows to 50 N. A common trap is assuming equal mass guarantees equal terminal velocity (that holds only in vacuum free fall, not in air).",
    guideRef: "Free Fall and Terminal Velocity",
    difficulty: "core",
    hints: [
      "Compare the weights of the two 5.0 kg parcels: are they equal or different?",
      "Which shape generates less air resistance at a given speed, and so needs a higher speed to match its weight?",
    ],
    strategy: "Keep weight fixed and compare the speed needed for each shape's drag to reach that weight.",
  },
  {
    id: "phys-motion-bm3-16",
    question:
      "A spanner slips from rest off a scaffolding ledge 20 m above the ground. Using g = 10 m/s² and ignoring air resistance, at what speed does it strike the ground?",
    options: ["20 m/s", "14 m/s", "200 m/s", "400 m/s"],
    answerIndex: 0,
    explanation:
      "Time is not given, so apply v² = u² + 2gs with u = 0, g = 10 m/s², and s = 20 m: v² = 0 + 2 × 10 × 20 = 400, so v = √400 = 20 m/s. Common student traps are forgetting to take the square root (400 m/s), forgetting the factor of 2 in 2gs (√200 ≈ 14 m/s), or multiplying g × s directly (200 m/s).",
    guideRef: "Free Fall and Terminal Velocity",
    difficulty: "core",
    hints: [
      "You know u = 0, a = g = 10 m/s², and s = 20 m, with no time given.",
      "Substitute into v² = 2gs, and remember to take the square root at the end.",
    ],
    strategy: "Choose v² = 2gs when finding impact speed directly from fall height.",
  },
  {
    id: "phys-motion-bm3-17",
    question:
      "A heavy coin and a light feather are released together inside a tall glass tube after all the air has been pumped out. Why do both objects reach the bottom at the exact same instant?",
    options: [
      "Pumping out the air removes gravity so both float down at the same speed",
      "With no air resistance, gravity alone acts and both accelerate downwards at g",
      "Inside a vacuum the upward drag force becomes equal on both objects",
      "The feather gains extra weight in a vacuum so both have identical weights",
    ],
    answerIndex: 1,
    explanation:
      "In a vacuum there is no air resistance, so gravity is the only force acting on both the coin and the feather. All objects in free fall near Earth's surface accelerate downwards at the same rate g ≈ 10 m/s² regardless of mass or shape, so starting from rest over the same height they land simultaneously. A common misconception is thinking a vacuum removes gravity (gravity still acts freely in a vacuum).",
    guideRef: "Free Fall and Terminal Velocity",
    difficulty: "core",
    hints: [
      "Does removing the air remove gravity, or does it only remove air resistance?",
      "Recall how acceleration of free fall depends on an object's mass.",
    ],
    strategy: "Distinguish carefully between removing air resistance (vacuum) and removing gravity.",
  },
  {
    id: "phys-motion-bm3-18",
    question:
      "A stone is thrown vertically upwards at 18 m/s. Using g = 10 m/s² and ignoring air resistance, what maximum height above the launch point does it reach?",
    options: ["1.8 m", "32.4 m", "9.0 m", "16.2 m"],
    answerIndex: 3,
    explanation:
      "Take upwards as positive: u = +18 m/s, v = 0 at the highest point, and a = −10 m/s². Using v² = u² + 2as gives 0 = 18² + 2(−10)h → 20h = 324 → h = 16.2 m. Common traps include forgetting the factor of 2 (324 / 10 = 32.4 m), confusing rise time with height (18 / 10 = 1.8 m), or halving 18 m/s directly (9.0 m).",
    guideRef: "Free Fall and Terminal Velocity",
    difficulty: "challenge",
    hints: [
      "At the maximum height, the vertical velocity v is momentarily 0 m/s.",
      "Take upwards as positive so a = −10 m/s², and apply v² = u² + 2as.",
      "Solve 20h = 18² = 324.",
    ],
    strategy: "Set v = 0 at the peak and apply v² = u² + 2as to find maximum height.",
  },
  {
    id: "phys-motion-bm3-19",
    question:
      "A ball is thrown straight upwards and caught at the same height a few seconds later. Ignoring air resistance and taking upwards as positive, what does its velocity–time graph look like?",
    options: [
      "A single straight line with constant negative gradient crossing the time axis",
      "A V-shaped line that slopes down to zero and then slopes back upwards",
      "A curved parabola that rises to a peak and falls back to the time axis",
      "A horizontal line above the axis that jumps suddenly below the axis",
    ],
    answerIndex: 0,
    explanation:
      "Throughout the entire flight — rising, momentarily at the top, and falling — the acceleration is constant at −10 m/s² downwards. A constant negative acceleration produces a single continuous straight line of negative gradient on a velocity–time graph, starting at +u, crossing v = 0 at the peak, and reaching −u when caught. A classic trap is confusing the velocity–time graph with the parabolic height–time graph or the V-shaped speed–time graph.",
    guideRef: "Free Fall and Terminal Velocity",
    difficulty: "challenge",
    hints: [
      "What does the gradient of a velocity–time graph represent?",
      "Does the acceleration of free fall change direction or magnitude at the top of the throw?",
    ],
    strategy: "Translate constant downward acceleration (−g) directly into constant negative slope on a v–t graph.",
  },
  {
    id: "phys-motion-bm3-20",
    question:
      "A signal flare is fired vertically upwards at 25 m/s. Using g = 10 m/s² and ignoring air resistance, what is its velocity 4.0 s after launch (taking upwards as positive)?",
    options: ["+65 m/s", "+15 m/s", "−15 m/s", "−40 m/s"],
    answerIndex: 2,
    explanation:
      "With upwards positive, u = +25 m/s and a = −10 m/s². Using v = u + at gives v = 25 + (−10)(4.0) = 25 − 40 = −15 m/s (meaning 15 m/s downwards, since the flare passed its peak at t = 2.5 s). Common traps are dropping the minus sign (+15 m/s), using a = +10 m/s² (+65 m/s), or calculating only at = −40 m/s while ignoring u.",
    guideRef: "Free Fall and Terminal Velocity",
    difficulty: "challenge",
    hints: [
      "Take upwards as positive: u = +25 m/s and a = −10 m/s².",
      "Substitute directly into v = u + at with t = 4.0 s.",
      "A negative result means the flare is already falling back downwards.",
    ],
    strategy: "Keep one consistent sign convention throughout the entire flight.",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "phys-motion-bm4-11",
    question:
      "Under which condition can the equations of motion (such as v = u + at and v² = u² + 2as) be validly applied?",
    options: [
      "Whenever an object travels along a curved or circular path at steady speed",
      "Only when the object starts from rest and moves without any friction",
      "Whenever air resistance is steadily increasing with the object's speed",
      "Only when the object moves with uniform (constant) acceleration",
    ],
    answerIndex: 3,
    explanation:
      "All SUVAT equations assume a single fixed value of acceleration a throughout the motion interval; they apply strictly when acceleration is uniform (constant). Starting from rest is not required (u can be non-zero), whereas motion with changing drag or circular motion has non-constant acceleration vector.",
    guideRef: "Equations of Motion (SUVAT)",
    difficulty: "warmup",
    hints: [
      "Look at the symbol 'a' in v = u + at and v² = u² + 2as: does it vary with time or stay fixed?",
      "Check which option states the exact assumption behind SUVAT.",
    ],
    strategy: "Verify that acceleration is constant before applying any SUVAT equation.",
  },
  {
    id: "phys-motion-bm4-12",
    question:
      "An engineer knows an object's initial velocity u, final velocity v, and time taken t during uniform acceleration, and wants to calculate displacement s in one step without finding acceleration a. Which equation should be used?",
    options: [
      "v = u + at",
      "s = ½(u + v)t",
      "v² = u² + 2as",
      "s = ut + ½at²",
    ],
    answerIndex: 1,
    explanation:
      "Pick the SUVAT equation that omits the unwanted variable (acceleration a): s = ½(u + v)t — equivalently written s = ((u + v) / 2) × t — calculates displacement directly as average velocity multiplied by time. All three other equations contain a and cannot be evaluated in a single step without knowing it.",
    guideRef: "Equations of Motion (SUVAT)",
    difficulty: "core",
    hints: [
      "Identify which of the five SUVAT quantities (s, u, v, a, t) is neither given nor asked for.",
      "Select the formula that does not contain that missing letter.",
    ],
    strategy: "Choose the SUVAT equation that omits the one variable you neither know nor need.",
  },
  {
    id: "phys-motion-bm4-13",
    question:
      "A glider accelerates uniformly from 6.0 m/s over a straight distance of 120 m in 8.0 s. What is its final velocity at the end of the 8.0 s?",
    options: ["24 m/s", "15 m/s", "30 m/s", "9.0 m/s"],
    answerIndex: 0,
    explanation:
      "Acceleration is not needed, so use s = ((u + v) / 2) × t: 120 = ((6.0 + v) / 2) × 8.0 = 4.0(6.0 + v). Dividing by 4.0 gives 6.0 + v = 30, so v = 24 m/s. Common traps are stopping at the average velocity 120 / 8.0 = 15 m/s, forgetting to subtract u = 6.0 m/s (giving 30 m/s), or subtracting 6.0 from 15 m/s (9.0 m/s).",
    guideRef: "Equations of Motion (SUVAT)",
    difficulty: "core",
    hints: [
      "First find the average velocity over the 8.0 s: average velocity = 120 m / 8.0 s.",
      "Set (6.0 + v) / 2 equal to that average velocity and solve for v.",
    ],
    strategy: "Use average velocity = (u + v) / 2 to solve for an unknown endpoint speed.",
  },
  {
    id: "phys-motion-bm4-14",
    question:
      "A harbour launch travelling at 5.0 m/s accelerates uniformly at 0.80 m/s² for 10 s. How far does it travel during these 10 s?",
    options: ["40 m", "58 m", "90 m", "130 m"],
    answerIndex: 2,
    explanation:
      "Use s = ut + ½at² with u = 5.0 m/s, a = 0.80 m/s², and t = 10 s: s = (5.0 × 10) + ½(0.80)(10²) = 50 + 40 = 90 m. Common traps include forgetting the ut term (40 m), omitting the ½ factor (50 + 80 = 130 m), or using at instead of ½at² (50 + 0.80 × 10 = 58 m).",
    guideRef: "Equations of Motion (SUVAT)",
    difficulty: "core",
    hints: [
      "The launch does NOT start from rest, so keep the ut term in s = ut + ½at².",
      "Compute ut = 5.0 × 10 and ½at² = 0.5 × 0.80 × 100 separately, then add them.",
    ],
    strategy: "Evaluate the constant-velocity part (ut) and acceleration part (½at²) separately before summing.",
  },
  {
    id: "phys-motion-bm4-15",
    question:
      "An aircraft enters a runway at 10 m/s and accelerates uniformly at 3.0 m/s² along a 250 m stretch. What is its speed at the end of this 250 m?",
    options: ["29 m/s", "39 m/s", "800 m/s", "40 m/s"],
    answerIndex: 3,
    explanation:
      "Time is not given, so apply v² = u² + 2as: v² = 10² + 2(3.0)(250) = 100 + 1500 = 1600, so v = √1600 = 40 m/s. Common traps are omitting the factor of 2 (√850 ≈ 29 m/s), ignoring u² = 100 (√1500 ≈ 39 m/s), or halving 1600 instead of taking its square root (800 m/s).",
    guideRef: "Equations of Motion (SUVAT)",
    difficulty: "core",
    hints: [
      "Use v² = u² + 2as because time t is not involved.",
      "Calculate 10² + 2 × 3.0 × 250, then take the square root to get v.",
    ],
    strategy: "Include both u² and the factor of 2 in v² = u² + 2as, then square-root carefully.",
  },
  {
    id: "phys-motion-bm4-16",
    question:
      "A car travelling at 15 m/s requires a braking distance of 25 m under maximum uniform deceleration. If the same car brakes with the same maximum deceleration from 30 m/s, what braking distance does it require?",
    options: ["50 m", "100 m", "75 m", "200 m"],
    answerIndex: 1,
    explanation:
      "From v² = u² + 2as with v = 0, braking distance s = u² / (2|a|), so braking distance is proportional to the square of initial speed (s ∝ u²). Doubling speed from 15 m/s to 30 m/s multiplies braking distance by 2² = 4, giving 4 × 25 = 100 m. (Direct check: |a| = 15² / 50 = 4.5 m/s², so s = 30² / 9.0 = 100 m.) The classic trap is assuming doubling speed merely doubles braking distance to 50 m.",
    guideRef: "Solving Motion Problems",
    difficulty: "core",
    hints: [
      "Rearrange 0 = u² + 2as to see how the braking distance s depends on u.",
      "Since s depends on u², what happens to s when u is multiplied by 2?",
    ],
    strategy: "Use proportional scaling from v² = u² + 2as: doubling u quadruples braking distance.",
  },
  {
    id: "phys-motion-bm4-17",
    question:
      "A driver cruising at 20 m/s spots a fallen branch ahead, reacts after 0.60 s at constant speed, and then decelerates uniformly to rest in 4.0 s. What total distance does the car travel from spotting the branch until stopping?",
    options: ["52 m", "40 m", "92 m", "80 m"],
    answerIndex: 0,
    explanation:
      "Split into two stages. Thinking distance (constant speed) = 20 × 0.60 = 12 m. Braking distance (triangle on v–t graph) = ½ × 20 × 4.0 = 40 m. Total stopping distance = 12 + 40 = 52 m. Common traps include forgetting the thinking distance (40 m), forgetting the ½ factor on the braking triangle (12 + 80 = 92 m), or calculating 20 × 4.0 = 80 m.",
    guideRef: "Solving Motion Problems",
    difficulty: "challenge",
    hints: [
      "Stage 1 (reaction time 0.60 s) is at constant speed 20 m/s: distance = speed × time.",
      "Stage 2 (braking for 4.0 s to rest) has average speed (20 + 0) / 2 = 10 m/s.",
      "Add the thinking distance and braking distance together.",
    ],
    strategy: "Treat thinking distance (rectangle) and braking distance (triangle) separately, then sum.",
  },
  {
    id: "phys-motion-bm4-18",
    question:
      "An overhead crane trolley starts from rest, accelerates uniformly at 2.0 m/s² for 3.0 s, travels at that constant speed for 8.0 s, and decelerates uniformly to rest in 2.0 s. What is the total distance travelled?",
    options: ["78 m", "57 m", "39 m", "63 m"],
    answerIndex: 3,
    explanation:
      "First find the cruising speed reached after Stage 1: v = 0 + 2.0 × 3.0 = 6.0 m/s. Now sum the three stage distances: Stage 1 (triangle) = ½ × 3.0 × 6.0 = 9.0 m; Stage 2 (rectangle) = 8.0 × 6.0 = 48 m; Stage 3 (triangle) = ½ × 2.0 × 6.0 = 6.0 m. Total distance = 9.0 + 48 + 6.0 = 63 m. Common traps are forgetting the ½ on the two triangles (18 + 48 + 12 = 78 m) or leaving out Stage 3 (57 m).",
    guideRef: "Solving Motion Problems",
    difficulty: "challenge",
    hints: [
      "Find the final speed of Stage 1 using v = u + at; this becomes the steady speed for Stage 2.",
      "Calculate the area of each stage on a speed–time sketch: triangle, rectangle, triangle.",
      "Add all three distances together.",
    ],
    strategy: "Link multi-stage journeys by passing the final speed of each stage into the next.",
  },
  {
    id: "phys-motion-bm4-19",
    question:
      "A police motorcycle starts from rest and accelerates uniformly at 5.0 m/s² at the exact instant a speeding van passes it at a constant 25 m/s along a straight road. How far from the starting point does the motorcycle catch up with the van?",
    options: ["125 m", "62.5 m", "250 m", "500 m"],
    answerIndex: 2,
    explanation:
      "Set up position equations from t = 0: s_moto = ½(5.0)t² = 2.5t² and s_van = 25t. They draw level when 2.5t² = 25t → t(2.5t − 25) = 0 → t = 10 s (rejecting t = 0). At t = 10 s, distance = 25 × 10 = 250 m (check: 2.5 × 10² = 250 m). A subtle trap is finding when their *speeds* match (t = 5.0 s, where the van is at 125 m and the motorcycle is only at 62.5 m).",
    guideRef: "Solving Motion Problems",
    difficulty: "challenge",
    hints: [
      "Write displacement expressions for both vehicles: s_moto = ½ × 5.0 × t² and s_van = 25t.",
      "Equate s_moto = s_van and solve for the non-zero time t.",
      "Substitute t back into s = 25t to find the distance.",
    ],
    strategy: "Equate the two displacement expressions to find meeting time, then compute distance.",
  },
  {
    id: "phys-motion-bm4-20",
    question:
      "Two model cars start 180 m apart on a straight test track and travel directly towards each other at constant speeds of 7.0 m/s and 5.0 m/s. How far from the slower car's starting point do they meet?",
    options: ["105 m", "75 m", "90 m", "36 m"],
    answerIndex: 1,
    explanation:
      "Because the cars travel towards each other, the gap closes at 7.0 + 5.0 = 12.0 m/s. Time until they meet = 180 / 12.0 = 15 s. In 15 s, the slower (5.0 m/s) car travels 5.0 × 15 = 75 m (while the faster car travels 7.0 × 15 = 105 m, summing to 180 m). Common traps are reporting the faster car's distance (105 m) or assuming they meet at the 90 m midpoint.",
    guideRef: "Equations of Motion (SUVAT)",
    difficulty: "challenge",
    hints: [
      "Let t be the meeting time: the two distances travelled must add up to 180 m (7.0t + 5.0t = 180).",
      "Solve for t, then multiply t by the slower car's speed (5.0 m/s).",
    ],
    strategy: "Set the sum of the two distances equal to the initial separation to find the meeting time.",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "phys-motion-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Experimental methods (light gates, ticker-tape timers, measuring g) and SUVAT equations.",
    questions: [
      {
        id: "phys-motion-bm5-01",
        question:
          "A student times a trolley rolling 0.50 m down a laboratory ramp in about 0.40 s using a hand-held stopwatch. Why is this method much less accurate than using electronic light gates?",
        options: [
          "Stopwatches cannot measure intervals shorter than one full minute",
          "The trolley moves faster when timed manually than with a light beam",
          "Human reaction time of about 0.2 s creates a large error over 0.40 s",
          "Rulers cannot measure distances shorter than one metre reliably",
        ],
        answerIndex: 2,
        explanation:
          "Typical human reaction time when starting and stopping a stopwatch is about 0.2 s — half as large as the entire 0.40 s roll — creating a huge percentage error. Light gates trigger electronically with negligible delay, removing reaction-time error. A common trap is blaming the metre ruler or stopwatch resolution rather than human reaction time.",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "warmup",
        hints: [
          "Think about the main source of timing error when a person presses a stopwatch button.",
          "Compare typical human reaction time (~0.2 s) with the 0.40 s duration being timed.",
        ],
        strategy: "Compare human reaction time (~0.2 s) against the time interval being measured.",
      },
      {
        id: "phys-motion-bm5-02",
        question:
          "A dynamics trolley carries an opaque card of length 6.0 cm through a single light gate. The data logger records that the light beam is blocked for 0.050 s. What is the trolley's speed at the light gate?",
        options: ["1.2 m/s", "120 m/s", "0.30 m/s", "0.83 m/s"],
        answerIndex: 0,
        explanation:
          "Convert the card length to metres: 6.0 cm = 0.060 m. Then speed = card length / time blocked = 0.060 / 0.050 = 1.2 m/s. Common traps are forgetting to convert cm to m (giving 120 m/s), multiplying instead of dividing (0.30 m/s), or inverting the fraction (0.050 / 0.060 = 0.83 m/s).",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "warmup",
        hints: [
          "Convert 6.0 cm into metres first (divide by 100).",
          "Apply speed = length of card ÷ time beam is blocked.",
        ],
        strategy: "Convert card width to metres, then divide by the interruption time.",
      },
      {
        id: "phys-motion-bm5-03",
        question:
          "A standard laboratory ticker-tape timer makes 50 dots per second on a strip of paper tape. What time interval separates two adjacent dots?",
        options: ["0.50 s", "0.20 s", "0.05 s", "0.02 s"],
        answerIndex: 3,
        explanation:
          "With 50 dots produced each second, the time between one dot and the next is 1 / 50 = 0.02 s. Common traps are misplacing the decimal point (0.20 s) or dividing 1 by 20 instead of 50 (0.05 s).",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "warmup",
        hints: [
          "If 50 intervals occur in 1 second, divide 1 s by 50.",
          "Check the decimal place carefully: 1 / 50 = 2 / 100.",
        ],
        strategy: "Use time per interval = 1 ÷ frequency (dots per second).",
      },
      {
        id: "phys-motion-bm5-04",
        question:
          "A student examines a ticker tape pulled by a trolley and sees that, moving in chronological order from the first dot printed to the last, the spaces between consecutive dots become progressively smaller. What does this show about the trolley?",
        options: [
          "The trolley is accelerating uniformly down the track",
          "The trolley is decelerating as it moves along the track",
          "The trolley is moving at a low but constant speed",
          "The ticker-tape timer is vibrating at a decreasing frequency",
        ],
        answerIndex: 1,
        explanation:
          "Adjacent dots are separated by an equal time interval (0.02 s). Smaller spaces mean the trolley covers less distance in each 0.02 s interval, so its speed is decreasing — it is decelerating. A common trap is assuming closely spaced dots always mean constant slow speed, ignoring the fact that the spacing is *shrinking* over time.",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "warmup",
        hints: [
          "Each gap between adjacent dots represents the distance covered in the same 0.02 s time slice.",
          "If the distance covered per 0.02 s gets smaller and smaller, what is happening to the speed?",
        ],
        strategy: "Interpret changing dot spacing directly as changing distance per equal time interval.",
      },
      {
        id: "phys-motion-bm5-05",
        question:
          "A ticker-tape timer marks 50 dots per second. A student cuts a strip containing 5 consecutive spaces (6 dots) and measures its length as 8.5 cm. What was the trolley's average speed during this strip?",
        options: ["0.85 m/s", "0.71 m/s", "4.25 m/s", "85 m/s"],
        answerIndex: 0,
        explanation:
          "Five spaces at 0.02 s each represent a time interval of 5 × 0.02 = 0.10 s. Converting length to metres gives 8.5 cm = 0.085 m, so speed = 0.085 / 0.10 = 0.85 m/s. Classic traps include counting 6 dots as 6 intervals (0.085 / 0.12 = 0.71 m/s), dividing by one 0.02 s space (4.25 m/s), or forgetting to convert cm to m (85 m/s).",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "core",
        hints: [
          "Count spaces, not dots: 5 spaces × 0.02 s = 0.10 s.",
          "Convert 8.5 cm to metres, then divide by 0.10 s.",
        ],
        strategy: "Multiply the number of spaces (not dots) by 0.02 s to find the strip's time interval.",
      },
      {
        id: "phys-motion-bm5-06",
        question:
          "A trolley fitted with a 10 cm (0.10 m) card accelerates uniformly down a ramp through two light gates. The card blocks Gate 1 for 0.20 s and Gate 2 for 0.080 s, taking 0.50 s to travel between the gates. What is the trolley's acceleration?",
        options: ["2.5 m/s²", "0.38 m/s²", "1.5 m/s²", "6.3 m/s²"],
        answerIndex: 2,
        explanation:
          "Calculate the speed at each gate first: u = 0.10 / 0.20 = 0.50 m/s and v = 0.10 / 0.080 = 1.25 m/s. Then a = (v − u) / t = (1.25 − 0.50) / 0.50 = 0.75 / 0.50 = 1.5 m/s². Common traps are dividing v alone by 0.50 s (2.5 m/s²), multiplying 0.75 by 0.50 (0.38 m/s²), or dividing Δv by the difference of blocking times (0.75 / 0.12 = 6.25 m/s²).",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "core",
        hints: [
          "Find u at Gate 1 using 0.10 m / 0.20 s, and v at Gate 2 using 0.10 m / 0.080 s.",
          "Use a = (v − u) ÷ (time between the two gates).",
        ],
        strategy: "Compute u and v at the two gates separately before dividing (v − u) by the transit time.",
      },
      {
        id: "phys-motion-bm5-07",
        question:
          "How can a student measure a trolley's uniform acceleration using only ONE light gate instead of two?",
        options: [
          "Use a solid single card and divide the card's length by the square of the blocking time",
          "Use a two-segment interrupt card so the gate records two speeds and the time between them",
          "Tilt the ramp steeper until the single blocking time equals exactly one second",
          "Replace the opaque card with a transparent plastic strip that slows the light beam",
        ],
        answerIndex: 1,
        explanation:
          "A double-interrupt (two-segment) card breaks the single light beam twice: the logger computes u from the first segment's blocking time, v from the second segment's blocking time, and uses the time interval between the two interruptions to calculate a = (v − u) / t. A single solid card gives only one speed, and on its own that is not enough to find an acceleration.",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "core",
        hints: [
          "To calculate acceleration a = (v − u) / t, how many speed measurements do you need?",
          "Think about how a specially shaped card can interrupt one beam twice.",
        ],
        strategy: "Match the two-speed requirement of a = (v − u) / t to a two-segment interrupt card.",
      },
      {
        id: "phys-motion-bm5-08",
        question:
          "A student cuts a 50 Hz ticker tape into consecutive 5-space (0.10 s) strips and pastes them side by side in order to build a speed–time chart. Each consecutive strip is 1.5 cm longer than the previous one. What is the trolley's acceleration?",
        options: ["0.15 m/s²", "15 m/s²", "0.75 m/s²", "1.5 m/s²"],
        answerIndex: 3,
        explanation:
          "An increase in strip length of 1.5 cm (0.015 m) over a 0.10 s strip represents a speed increase Δv = 0.015 / 0.10 = 0.15 m/s. Because consecutive strips are 0.10 s apart in time, acceleration a = Δv / Δt = 0.15 / 0.10 = 1.5 m/s². Classic traps are forgetting to divide by 0.10 s a second time (giving 0.15 m/s²) or making that slip and also leaving the length in cm (1.5 / 0.10, giving 15 m/s²).",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "core",
        hints: [
          "First convert the extra length 1.5 cm into metres and divide by 0.10 s to get the increase in speed Δv.",
          "Remember that each strip represents a 0.10 s step along the time axis: a = Δv / 0.10 s.",
        ],
        strategy: "Convert strip length increase into Δv, then divide by the 0.10 s step between strips.",
      },
      {
        id: "phys-motion-bm5-09",
        question:
          "To measure g, a steel ball is released from rest by an electromagnet 1.80 m above a trapdoor switch. The electronic timer records a fall time of 0.60 s. What value of g does this measurement give?",
        options: ["3.0 m/s²", "5.0 m/s²", "10.0 m/s²", "6.0 m/s²"],
        answerIndex: 2,
        explanation:
          "Because the ball starts from rest (u = 0), h = ½gt², which rearranges to g = 2h / t². Substituting h = 1.80 m and t = 0.60 s gives g = (2 × 1.80) / 0.60² = 3.60 / 0.36 = 10.0 m/s². Common traps include omitting the factor of 2 (1.80 / 0.36 = 5.0 m/s²), forgetting to square t (3.60 / 0.60 = 6.0 m/s²), or calculating h / t = 3.0 m/s².",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "core",
        hints: [
          "Rearrange h = ½gt² to make g the subject: g = 2h / t².",
          "Remember to square 0.60 s (0.60² = 0.36) and multiply 1.80 m by 2.",
        ],
        strategy: "Use g = 2h / t² whenever timing a ball dropped from rest through height h.",
      },
      {
        id: "phys-motion-bm5-10",
        question:
          "A student drops a steel ball from rest from five different heights h, records the fall time t for each, and plots a graph of h (y-axis) against t² (x-axis). The straight line of best fit passes through the origin with gradient 4.9 m/s². What value of g does the graph give?",
        options: ["9.8 m/s²", "4.9 m/s²", "2.45 m/s²", "24.0 m/s²"],
        answerIndex: 0,
        explanation:
          "Comparing h = (½g)t² with the straight-line equation y = mx shows that the gradient m equals ½g. Therefore g = 2 × gradient = 2 × 4.9 = 9.8 m/s². Common student traps are setting g equal to the gradient directly (4.9 m/s²) or halving the gradient instead of doubling it (2.45 m/s²).",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "core",
        hints: [
          "Compare h = ½gt² to y = mx, where y is h and x is t².",
          "Since the gradient equals ½g, what must you do to 4.9 m/s² to find g?",
        ],
        strategy: "Match the physical equation h = (½g)t² to y = mx to link gradient to g.",
      },
      {
        id: "phys-motion-bm5-11",
        question:
          "In an electromagnet-and-trapdoor experiment to measure g, residual magnetism slightly delays the steel ball's release after the timer starts, making every recorded time t slightly too large. How does this error affect the calculated value g = 2h / t², and how should random errors be reduced?",
        options: [
          "It makes g too large, and repeating readings removes the residual magnetism",
          "It leaves g unaffected, and using a heavier ball removes random timing error",
          "It makes g too large, and taking one very careful reading reduces random error",
          "It makes g too small, and repeating and averaging readings reduces random error",
        ],
        answerIndex: 3,
        explanation:
          "In g = 2h / t², t² is in the denominator, so an over-recorded time t makes the calculated value of g systematically too small. Repeating measurements at each height and averaging reduces random error (though systematic errors like delayed release require fixing the apparatus or plotting a graph). A common trap is thinking a larger time makes g larger, or that averaging removes a systematic delay.",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "challenge",
        hints: [
          "Look at g = 2h / t²: if t is slightly larger than the true time, does the fraction get bigger or smaller?",
          "Recall the standard experimental method for reducing random errors in timing measurements.",
        ],
        strategy: "Inspect whether the biased variable sits in the numerator or denominator, then separate systematic from random error.",
      },
      {
        id: "phys-motion-bm5-12",
        question:
          "Which word equation correctly states the Edexcel IGCSE motion equation that does not include time?",
        options: [
          "(final speed)² = (initial speed)² + acceleration × distance moved",
          "(final speed)² = (initial speed)² + (2 × acceleration × distance moved)",
          "final speed = initial speed + (2 × acceleration × distance moved)",
          "(final speed)² = (initial speed)² − (2 × acceleration × time taken)",
        ],
        answerIndex: 1,
        explanation:
          "The Edexcel 4PH1 specification gives v² = u² + 2as in words as: (final speed)² = (initial speed)² + (2 × acceleration × distance moved). Common errors are dropping the factor of 2, forgetting to square the speeds, or replacing distance with time.",
        guideRef: "Equations of Motion (SUVAT)",
        difficulty: "warmup",
        hints: [
          "Start from the symbol equation v² = u² + 2as.",
          "Check that both speeds are squared and the factor of 2 multiplies acceleration and distance.",
        ],
        strategy: "Translate v² = u² + 2as term by term into words.",
      },
      {
        id: "phys-motion-bm5-13",
        question:
          "An ice skater gliding at 3.0 m/s accelerates uniformly at 1.5 m/s² for 4.0 s. Which SUVAT equation directly calculates her final velocity without involving displacement s?",
        options: [
          "v = u + at",
          "v² = u² + 2as",
          "s = ½(u + v)t",
          "s = ut + ½at²",
        ],
        answerIndex: 0,
        explanation:
          "You know u = 3.0 m/s, a = 1.5 m/s², and t = 4.0 s, and want v — displacement s is missing. The equation that omits s is v = u + at (giving v = 3.0 + 1.5 × 4.0 = 9.0 m/s). Every other SUVAT equation includes s and cannot solve for v directly.",
        guideRef: "Equations of Motion (SUVAT)",
        difficulty: "core",
        hints: [
          "List the knowns (u, a, t) and the unknown (v).",
          "Pick the equation that leaves out displacement s.",
        ],
        strategy: "Match known and target variables to the unique SUVAT equation missing s.",
      },
      {
        id: "phys-motion-bm5-14",
        question:
          "A rally car accelerates uniformly at 4.0 m/s² over a 32 m straight and reaches a final velocity of 20 m/s. What was its velocity at the start of the 32 m straight?",
        options: ["16.5 m/s", "25.6 m/s", "144 m/s", "12.0 m/s"],
        answerIndex: 3,
        explanation:
          "Use v² = u² + 2as: 20² = u² + 2(4.0)(32) → 400 = u² + 256 → u² = 400 − 256 = 144 → u = √144 = 12.0 m/s. Common student traps include forgetting the final square root (144 m/s), adding 256 instead of subtracting (√656 ≈ 25.6 m/s), or dropping the factor of 2 (√272 ≈ 16.5 m/s).",
        guideRef: "Equations of Motion (SUVAT)",
        difficulty: "core",
        hints: [
          "Time is unknown, so substitute v = 20, a = 4.0, and s = 32 into v² = u² + 2as.",
          "Rearrange to find u² = v² − 2as, then take the square root.",
        ],
        strategy: "Rearrange v² = u² + 2as carefully to u² = v² − 2as before square-rooting.",
      },
      {
        id: "phys-motion-bm5-15",
        question:
          "A tram decelerates uniformly from 18 m/s to 6.0 m/s while travelling 96 m along a straight track. How long does this deceleration take?",
        options: ["4.0 s", "8.0 s", "16.0 s", "5.3 s"],
        answerIndex: 1,
        explanation:
          "Use s = ((u + v) / 2) × t: average velocity = (18 + 6.0) / 2 = 12.0 m/s, so t = s / average velocity = 96 / 12.0 = 8.0 s. Common traps are forgetting to halve (u + v) (96 / 24 = 4.0 s), dividing by the final speed alone (96 / 6.0 = 16.0 s), or dividing by the initial speed alone (96 / 18 = 5.3 s).",
        guideRef: "Equations of Motion (SUVAT)",
        difficulty: "core",
        hints: [
          "Because acceleration is uniform, average velocity = (u + v) / 2.",
          "Calculate (18 + 6.0) / 2, then divide 96 m by that average velocity.",
        ],
        strategy: "Use s = ((u + v) / 2) × t whenever a is not given and not requested.",
      },
      {
        id: "phys-motion-bm5-16",
        question:
          "How is the fourth uniform-acceleration equation s = ut + ½at² derived from v = u + at and s = ((u + v) / 2) × t?",
        options: [
          "By squaring v = u + at and subtracting 2as from both sides",
          "By dividing s = ((u + v) / 2) × t by acceleration a to remove time t",
          "By substituting v = u + at into s = ((u + v) / 2) × t to eliminate v",
          "By setting initial velocity u equal to zero and multiplying both equations",
        ],
        answerIndex: 2,
        explanation:
          "Replacing v with (u + at) inside s = ((u + v) / 2) × t eliminates v and yields s = ((u + u + at) / 2) × t = ((2u + at) / 2) × t = ut + ½at². A common trap is confusing this derivation with how v² = u² + 2as is derived (which eliminates t rather than v).",
        guideRef: "Equations of Motion (SUVAT)",
        difficulty: "challenge",
        hints: [
          "Notice which variable is missing from s = ut + ½at².",
          "To eliminate that variable, substitute the expression for v from v = u + at into the displacement equation.",
        ],
        strategy: "Identify the variable eliminated in the target equation to see which substitution produces it.",
      },
      {
        id: "phys-motion-bm5-17",
        question:
          "A high-speed train travelling at 50 m/s passes a warning marker 500 m before a red signal and immediately brakes with a uniform deceleration of 2.0 m/s². Where does the train come to rest relative to the red signal?",
        options: [
          "It stops 125 m before the red signal",
          "It stops 125 m beyond the red signal",
          "It stops 250 m before the red signal",
          "It stops 250 m beyond the red signal",
        ],
        answerIndex: 1,
        explanation:
          "Find stopping distance using v² = u² + 2as with v = 0, u = 50 m/s, and a = −2.0 m/s²: 0 = 2500 − 4.0s → s = 2500 / 4.0 = 625 m. Since the red signal is 500 m ahead, the train overshoots it by 625 − 500 = 125 m. Common traps are calculating 625 m correctly but misinterpreting 625 vs 500 as stopping short, or miscomputing s as 250 m.",
        guideRef: "Equations of Motion (SUVAT)",
        difficulty: "challenge",
        hints: [
          "Use v² = u² + 2as with v = 0 and a = −2.0 m/s² to find the stopping distance s.",
          "Compare your stopping distance with the 500 m distance to the red signal.",
        ],
        strategy: "Calculate the full braking distance first, then subtract the available distance to check overshoot.",
      },
      {
        id: "phys-motion-bm5-18",
        question:
          "A rocket sled starts at 12 m/s and reaches 36 m/s after 6.0 s of uniform acceleration. If it maintains the exact same acceleration for a further 4.0 s, what total distance does it cover over the full 10.0 s?",
        options: ["320 m", "200 m", "176 m", "520 m"],
        answerIndex: 0,
        explanation:
          "First find the uniform acceleration: a = (36 − 12) / 6.0 = 4.0 m/s². Because acceleration stays constant throughout all 10.0 s, apply s = ut + ½at² over the full 10.0 s: s = (12 × 10) + ½(4.0)(10²) = 120 + 200 = 320 m. Common traps include dropping the ut term (200 m), computing only the final 4.0 s (176 m), or omitting ½ (120 + 400 = 520 m).",
        guideRef: "Equations of Motion (SUVAT)",
        difficulty: "challenge",
        hints: [
          "Calculate the constant acceleration a from the first 6.0 s using a = (v − u) / t.",
          "Apply s = ut + ½at² with u = 12 m/s and total time t = 10.0 s.",
        ],
        strategy: "Find the shared constant acceleration first, then compute the total 10 s displacement in one step.",
      },
      {
        id: "phys-motion-bm5-19",
        question:
          "In a laboratory free-fall experiment (taking g = 10 m/s² and ignoring air resistance), a student wants a steel ball dropped from rest to fall for 0.80 s before hitting the trapdoor switch. From what height h must it be released?",
        options: ["6.4 m", "4.0 m", "8.0 m", "3.2 m"],
        answerIndex: 3,
        explanation:
          "With u = 0, h = ½gt² = ½ × 10 × 0.80² = 5.0 × 0.64 = 3.2 m. Common traps are omitting the ½ factor (10 × 0.64 = 6.4 m), forgetting to square t (½ × 10 × 0.80 = 4.0 m), or computing gt = 8.0 m (which is the impact speed in m/s, not height).",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "challenge",
        hints: [
          "Use h = ½gt² with g = 10 m/s² and t = 0.80 s.",
          "Square 0.80 first (0.80² = 0.64), then multiply by ½ × 10 = 5.",
        ],
        strategy: "Apply h = ½gt² carefully, squaring the time before multiplying.",
      },
      {
        id: "phys-motion-bm5-20",
        question:
          "A racing driver accelerates uniformly from rest for 4.0 s and covers 16 m during the first 2.0 s. How much distance does she cover during the NEXT 2.0 s (between t = 2.0 s and t = 4.0 s)?",
        options: ["16 m", "32 m", "48 m", "64 m"],
        answerIndex: 2,
        explanation:
          "From s = ½at², in the first 2.0 s: 16 = ½ × a × 2.0² = 2a, so a = 8.0 m/s². Over the full 4.0 s, total distance = ½ × 8.0 × 4.0² = 64 m. Therefore the distance covered between t = 2.0 s and t = 4.0 s is 64 − 16 = 48 m (three times the first 2.0 s distance, since s ∝ t²). Common traps are answering 64 m (total distance instead of the second interval), 32 m (assuming s ∝ t), or 16 m (assuming constant speed).",
        guideRef: "Equations of Motion (SUVAT)",
        difficulty: "challenge",
        hints: [
          "Use s = ½at² on the first 2.0 s to find the constant acceleration a.",
          "Calculate the total distance covered in all 4.0 s, then subtract the first 16 m.",
        ],
        strategy: "Find total distance up to t = 4 s and subtract the distance up to t = 2 s.",
      },
    ],
  },
  {
    id: "phys-motion-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Synoptic Edexcel IGCSE Physics 4PH1 motion mastery — vectors, graphs, free fall, experiments and challenge reasoning.",
    questions: [
      {
        id: "phys-motion-bm6-01",
        question:
          "A pilot's flight log records four take-off measurements: runway length 2400 m, take-off duration 42 s, climb velocity 85 m/s due east, and acceleration 3.2 m/s² due east. Which pair of measurements are BOTH vector quantities?",
        options: [
          "Runway length 2400 m and take-off duration 42 s",
          "Climb velocity 85 m/s due east and acceleration 3.2 m/s² due east",
          "Take-off duration 42 s and climb velocity 85 m/s due east",
          "Runway length 2400 m and acceleration 3.2 m/s² due east",
        ],
        answerIndex: 1,
        explanation:
          "A vector quantity has both magnitude and direction. Climb velocity (85 m/s due east) and acceleration (3.2 m/s² due east) both specify a size and a direction, so both are vectors. Runway length (a distance) and take-off duration (a time) are scalars with magnitude only — a common trap is treating a distance measured along a straight runway as a vector even when no direction is stated.",
        guideRef: "Distance, Displacement, Speed and Velocity",
        difficulty: "warmup",
        hints: [
          "Check which recorded measurements include both a numerical size and a stated direction.",
          "Remember that distance (runway length) and time (duration) are scalars.",
        ],
        strategy: "Identify vectors by verifying that both magnitude and direction are essential properties.",
      },
      {
        id: "phys-motion-bm6-02",
        question:
          "A delivery cyclist's distance–time graph shows a straight line from (0 s, 0 m) to (20 s, 100 m), a horizontal line from 20 s to 35 s, and then a straight line from (35 s, 100 m) to (45 s, 220 m). What is the cyclist's speed during the final 10 s?",
        options: ["4.9 m/s", "22 m/s", "5.0 m/s", "12 m/s"],
        answerIndex: 3,
        explanation:
          "During the final 10 s (from t = 35 s to t = 45 s), the distance rises from 100 m to 220 m, so Δd = 120 m and Δt = 10 s. Speed = Δd / Δt = 120 / 10 = 12 m/s. Common traps are dividing the total distance by total time (220 / 45 = 4.9 m/s), forgetting to subtract the initial 100 m (220 / 10 = 22 m/s), or reading the first phase's speed (100 / 20 = 5.0 m/s).",
        guideRef: "Distance–Time Graphs",
        difficulty: "warmup",
        hints: [
          "Focus strictly on the segment from (35 s, 100 m) to (45 s, 220 m).",
          "Compute Δdistance = 220 − 100 and divide by Δtime = 45 − 35.",
        ],
        strategy: "Isolate the exact graph segment asked for and take Δd / Δt.",
      },
      {
        id: "phys-motion-bm6-03",
        question:
          "An orienteering runner travels 150 m due north, then 80 m due east, and finally 90 m due south. What is the magnitude of her net displacement from her starting point?",
        options: ["100 m", "320 m", "140 m", "170 m"],
        answerIndex: 0,
        explanation:
          "Combine the north–south legs first: 150 m north − 90 m south = 60 m north. This is perpendicular to the 80 m east leg, so by Pythagoras, displacement = √(60² + 80²) = √(3600 + 6400) = √10 000 = 100 m. Common traps are summing all lengths for distance (320 m), adding 60 + 80 directly (140 m), or ignoring the southward leg (√(150² + 80²) = 170 m).",
        guideRef: "Distance, Displacement, Speed and Velocity",
        difficulty: "core",
        hints: [
          "Combine the opposing north and south legs first: 150 m north minus 90 m south.",
          "Apply Pythagoras to the net northward component (60 m) and eastward component (80 m).",
        ],
        strategy: "Cancel opposite directions before applying Pythagoras to perpendicular components.",
      },
      {
        id: "phys-motion-bm6-04",
        question:
          "A cruise ship travelling at 14 m/s reverses thrust to produce a uniform deceleration of 0.25 m/s². How long does it take to slow down to 4.0 m/s?",
        options: ["56 s", "2.5 s", "40 s", "72 s"],
        answerIndex: 2,
        explanation:
          "Take the ship's motion as positive: u = 14 m/s, v = 4.0 m/s, a = −0.25 m/s². Rearranging a = (v − u) / t gives t = (4.0 − 14) / (−0.25) = (−10) / (−0.25) = 40 s. Common traps are finding the time to stop completely (14 / 0.25 = 56 s), multiplying instead of dividing (10 × 0.25 = 2.5 s), or adding u + v instead of subtracting (18 / 0.25 = 72 s).",
        guideRef: "Acceleration",
        difficulty: "core",
        hints: [
          "The ship slows to 4.0 m/s, not to rest: Δv = 4.0 − 14 = −10 m/s.",
          "Divide Δv by a = −0.25 m/s² (remembering that dividing by 0.25 is the same as multiplying by 4).",
        ],
        strategy: "Check whether the final speed is zero or non-zero before using t = (v − u) / a.",
      },
      {
        id: "phys-motion-bm6-05",
        question:
          "A trolley's distance–time graph is a straight line with a constant positive slope from 0 s to 6 s, followed by a horizontal line from 6 s to 10 s. What does the corresponding speed–time graph look like?",
        options: [
          "A straight upward slope from 0 s to 6 s, then a flat line above zero from 6 s to 10 s",
          "A flat line above zero from 0 s to 6 s, then a downward slope to zero from 6 s to 10 s",
          "A straight upward slope from 0 s to 6 s, then a flat line along zero from 6 s to 10 s",
          "A flat line above zero from 0 s to 6 s, then a flat line along zero from 6 s to 10 s",
        ],
        answerIndex: 3,
        explanation:
          "A straight positive slope on a distance–time graph means constant non-zero speed, which appears on a speed–time graph as a horizontal line above the time axis (0–6 s). A horizontal line on a distance–time graph means stationary (speed = 0), which appears along the time axis (speed = 0) from 6–10 s. A classic trap is copying the sloped shape of the distance–time graph directly onto the speed–time graph.",
        guideRef: "Distance–Time Graphs",
        difficulty: "core",
        hints: [
          "Translate each phase of the distance–time graph into words first: constant speed, then stationary.",
          "Now picture how 'constant speed' and 'speed = 0' look on a speed–time graph.",
        ],
        strategy: "Translate a graph into motion words before converting it to the other graph type.",
      },
      {
        id: "phys-motion-bm6-06",
        question:
          "A trolley's velocity–time graph is a single straight line from (0 s, +8.0 m/s), crossing the time axis at (4.0 s, 0 m/s), and ending at (6.0 s, −4.0 m/s). What is the total DISTANCE travelled by the trolley in the 6.0 s?",
        options: ["12 m", "20 m", "16 m", "40 m"],
        answerIndex: 1,
        explanation:
          "From 0 s to 4.0 s, the trolley moves forwards a distance equal to the upper triangle: ½ × 4.0 × 8.0 = 16 m. From 4.0 s to 6.0 s, negative velocity means it moves backwards a distance equal to the lower triangle: ½ × 2.0 × 4.0 = 4.0 m. Total distance adds both magnitudes: 16 + 4.0 = 20 m. A common trap is subtracting the lower triangle to get 12 m (which is net displacement, not total distance) or forgetting ½ (40 m).",
        guideRef: "Speed–Time and Velocity–Time Graphs",
        difficulty: "core",
        hints: [
          "Find the area of the triangle above the time axis (0–4 s) and the triangle below the time axis (4–6 s).",
          "Remember that total distance adds forward and backward lengths together, whereas displacement subtracts them.",
        ],
        strategy: "Add absolute areas for total distance; take signed areas for net displacement.",
      },
      {
        id: "phys-motion-bm6-07",
        question:
          "A bus accelerates uniformly from rest to 15 m/s in 6.0 s, cruises at 15 m/s for 10.0 s, decelerates uniformly to rest in 4.0 s, and then waits stationary at a stop for 5.0 s. What is its average speed over the entire 25.0 s?",
        options: ["11.25 m/s", "7.5 m/s", "9.0 m/s", "15.0 m/s"],
        answerIndex: 2,
        explanation:
          "Find total distance from the three moving phases: acceleration = ½ × 6.0 × 15 = 45 m; cruising = 10.0 × 15 = 150 m; deceleration = ½ × 4.0 × 15 = 30 m; stationary wait = 0 m. Total distance = 45 + 150 + 30 = 225 m. Divide by the FULL time including the wait (25.0 s): average speed = 225 / 25.0 = 9.0 m/s. A classic trap is dividing by only the 20 s of motion (225 / 20 = 11.25 m/s) while ignoring the 5.0 s wait.",
        guideRef: "Speed–Time and Velocity–Time Graphs",
        difficulty: "core",
        hints: [
          "Calculate the distance in each moving phase (triangle + rectangle + triangle) to get total distance.",
          "Include the 5.0 s stationary stop in the total time when finding average speed over the full 25.0 s.",
        ],
        strategy: "Include every stationary pause in total time when calculating overall average speed.",
      },
      {
        id: "phys-motion-bm6-08",
        question:
          "A dragster starts from rest and covers 200 m in 5.0 s with uniform acceleration. What is its acceleration?",
        options: ["16 m/s²", "8.0 m/s²", "40 m/s²", "80 m/s²"],
        answerIndex: 0,
        explanation:
          "With u = 0, use s = ½at²: 200 = ½ × a × 5.0² = 12.5a, so a = 200 / 12.5 = 16 m/s². Common traps are forgetting the ½ factor (200 / 25 = 8.0 m/s²), dividing 200 / 5.0 = 40 m/s (finding average speed instead of acceleration), or forgetting to square t (2 × 200 / 5.0 = 80 m/s²).",
        guideRef: "Equations of Motion (SUVAT)",
        difficulty: "core",
        hints: [
          "Because the dragster starts from rest, s = ½at² rearranges to a = 2s / t².",
          "Double 200 m and divide by 5.0² = 25.",
        ],
        strategy: "Rearrange s = ½at² cleanly to a = 2s / t² when u = 0.",
      },
      {
        id: "phys-motion-bm6-09",
        question:
          "A student measures a trolley's speed with a single light gate, accidentally entering a card length of 8.0 cm into the data logger when the actual card is 10.0 cm wide. How does the speed reported by the logger compare with the trolley's true speed?",
        options: [
          "It is 1.25 times the true speed (25% too high)",
          "It is 0.80 times the true speed (20% too low)",
          "It equals the true speed because time blocked adjusts automatically",
          "It is 0.64 times the true speed (36% too low)",
        ],
        answerIndex: 1,
        explanation:
          "The logger calculates reported speed = entered length / actual blocking time. Since the actual 10.0 cm card blocks the beam for t = 10.0 cm / v_true, the logger computes v_reported = 8.0 cm / t = (8.0 / 10.0) × v_true = 0.80 × v_true (20% too low). A common trap is inverting the ratio (10.0 / 8.0 = 1.25) or assuming the light gate detects the card's width by itself.",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "core",
        hints: [
          "Recall how a data logger computes speed: speed = entered length ÷ measured blocking time.",
          "The real blocking time depends on the true 10.0 cm width, while the numerator uses the entered 8.0 cm.",
        ],
        strategy: "Keep the measured time fixed and compare entered numerator against true numerator.",
      },
      {
        id: "phys-motion-bm6-10",
        question:
          "Trolley A and Trolley B each pull paper tape through identical 50 Hz ticker-tape timers. Trolley A's dots are evenly spaced 2.0 cm apart, while Trolley B's dots are evenly spaced 3.5 cm apart. Which statement is correct?",
        options: [
          "Trolley B is accelerating faster than Trolley A because its gaps are wider",
          "Trolley A moves at 0.40 m/s and Trolley B moves at 0.70 m/s",
          "Both move at constant speed, with Trolley A faster than Trolley B",
          "Both move at constant speed: Trolley A at 1.0 m/s and Trolley B at 1.75 m/s",
        ],
        answerIndex: 3,
        explanation:
          "Equal dot spacing indicates constant speed (zero acceleration) for both trolleys. With 50 Hz, each adjacent gap is 0.02 s, so v_A = 0.020 m / 0.02 s = 1.0 m/s and v_B = 0.035 m / 0.02 s = 1.75 m/s. Common traps are thinking wider uniform spacing means acceleration, or multiplying by 0.02 instead of dividing.",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "core",
        hints: [
          "What does *evenly spaced* dots tell you about whether speed is constant or changing?",
          "Divide each spacing (in metres) by 0.02 s to find the two speeds.",
        ],
        strategy: "Check uniformity of spacing for acceleration, then divide gap length by 0.02 s for speed.",
      },
      {
        id: "phys-motion-bm6-11",
        question:
          "On the Moon there is no atmosphere and the acceleration of free fall is g = 1.6 m/s². If a hammer and a feather are dropped together from rest from a height of 3.2 m on the Moon, how long do they take to reach the surface?",
        options: [
          "Both land together after 2.0 s",
          "Both land together after 4.0 s",
          "Both land together after 1.4 s",
          "The hammer lands in 2.0 s and the feather lands later",
        ],
        answerIndex: 0,
        explanation:
          "With no lunar atmosphere, both objects are in free fall at g = 1.6 m/s² and land together. Using s = ½gt² gives 3.2 = ½(1.6)t² = 0.8t² → t² = 4.0 → t = 2.0 s. Common traps are forgetting the final square root (4.0 s), omitting the ½ factor (√2 ≈ 1.4 s), or thinking the feather still falls more slowly on the airless Moon.",
        guideRef: "Free Fall and Terminal Velocity",
        difficulty: "core",
        hints: [
          "Without air on the Moon, do the hammer and feather accelerate at the same rate or different rates?",
          "Substitute s = 3.2 m and g = 1.6 m/s² into s = ½gt², then take the square root.",
        ],
        strategy: "Apply free-fall symmetry and s = ½gt² using the local value of g.",
      },
      {
        id: "phys-motion-bm6-12",
        question:
          "A skydiver's speed–time graph has four sections: (1) a rising curve that flattens, (2) a flat plateau at 55 m/s, (3) a steep falling curve that flattens, and (4) a lower flat plateau at 6 m/s. During which section is upward air resistance GREATER than the skydiver's weight?",
        options: [
          "Section 1, while the skydiver speeds up towards terminal velocity",
          "Section 2, while the skydiver falls at the higher terminal velocity",
          "Section 3, while the skydiver decelerates after opening the parachute",
          "Section 4, while the skydiver falls slowly at the lower terminal velocity",
        ],
        answerIndex: 2,
        explanation:
          "Upward air resistance exceeds downward weight only when the resultant force points upwards, causing downward speed to decrease (deceleration) — which is Section 3, immediately after the parachute opens. In Section 1 weight > drag; in both Sections 2 and 4 (flat plateaus) drag = weight. A common misconception is thinking drag > weight during the slow plateau in Section 4.",
        guideRef: "Free Fall and Terminal Velocity",
        difficulty: "core",
        hints: [
          "If upward drag is larger than downward weight, which way does the resultant force point?",
          "An upward resultant force on a downward-moving skydiver causes which change in speed?",
        ],
        strategy: "Link force imbalance directly to the sign of the gradient on the skydiver's v–t graph.",
      },
      {
        id: "phys-motion-bm6-13",
        question:
          "A student leans over a bridge 40 m above a river and throws a pebble straight DOWNWARDS at 10 m/s. Using g = 10 m/s² and ignoring air resistance, at what speed does the pebble hit the water?",
        options: ["28.3 m/s", "30.0 m/s", "22.4 m/s", "20.0 m/s"],
        answerIndex: 1,
        explanation:
          "Take downwards as positive so u = +10 m/s, a = +10 m/s², and s = +40 m. Using v² = u² + 2as gives v² = 10² + 2(10)(40) = 100 + 800 = 900, so v = √900 = 30.0 m/s. Common traps are treating the pebble as dropped from rest (√800 ≈ 28.3 m/s), forgetting the factor of 2 (√500 ≈ 22.4 m/s), or reporting only Δv = 20.0 m/s.",
        guideRef: "Free Fall and Terminal Velocity",
        difficulty: "challenge",
        hints: [
          "The pebble is thrown downwards, not dropped from rest, so u = 10 m/s (not 0).",
          "Take downwards as positive so u, a, and s are all positive, then apply v² = u² + 2as.",
        ],
        strategy: "Keep non-zero initial velocity u when an object is thrown rather than dropped.",
      },
      {
        id: "phys-motion-bm6-14",
        question:
          "A ball is thrown vertically upwards from ground level at 30 m/s. Using g = 10 m/s² and ignoring air resistance, what is its height above the ground 4.0 s after being thrown?",
        options: ["40 m", "200 m", "45 m", "80 m"],
        answerIndex: 0,
        explanation:
          "Take upwards as positive: u = +30 m/s, a = −10 m/s², t = 4.0 s. Using s = ut + ½at² gives s = (30 × 4.0) + ½(−10)(4.0²) = 120 − 80 = 40 m. (Check: the ball reaches its 45 m peak at 3.0 s, then falls 5 m during the 4th second to 40 m.) Common traps are using +10 m/s² instead of −10 m/s² (200 m), giving the peak height (45 m), or computing only ½gt² (80 m).",
        guideRef: "Free Fall and Terminal Velocity",
        difficulty: "challenge",
        hints: [
          "Take upwards as positive so u = +30 m/s and a = −10 m/s².",
          "Substitute directly into s = ut + ½at² with t = 4.0 s — the negative sign on a handles the descent automatically.",
        ],
        strategy: "Use signed s = ut + ½at² to find height at any time during vertical flight.",
      },
      {
        id: "phys-motion-bm6-15",
        question:
          "A student tries to calculate how far a skydiver falls in 15 s using s = ½gt² with g = 10 m/s², obtaining 1125 m, whereas the true distance fallen is much smaller. Why does s = ½gt² fail for the skydiver?",
        options: [
          "Because the skydiver's weight decreases steadily as she gets closer to Earth",
          "Because s = ½gt² works only for upward motion and not for downward motion",
          "Because the skydiver's mass must be multiplied into the right-hand side",
          "Because increasing air resistance reduces her acceleration, so acceleration is not uniform",
        ],
        answerIndex: 3,
        explanation:
          "The SUVAT equation s = ½gt² requires constant acceleration equal to g throughout the entire 15 s. In air, drag increases with speed, reducing the resultant force and causing the skydiver's acceleration to decrease from 10 m/s² towards 0 m/s² (terminal velocity), so she travels far less than 1125 m. A common trap is thinking weight drops significantly or that mass belongs in SUVAT.",
        guideRef: "Equations of Motion (SUVAT)",
        difficulty: "challenge",
        hints: [
          "Check the key assumption needed for any SUVAT equation to be valid.",
          "What happens to a skydiver's acceleration as speed and air resistance increase?",
        ],
        strategy: "Connect non-constant acceleration from air resistance to the breakdown of SUVAT.",
      },
      {
        id: "phys-motion-bm6-16",
        question:
          "In a free-fall experiment, a steel ball drops vertically past two light gates mounted 0.80 m apart. The data logger measures a speed of 3.0 m/s at the upper gate and 5.0 m/s at the lower gate. What value of g do these readings give?",
        options: ["2.5 m/s²", "15.6 m/s²", "10.0 m/s²", "20.0 m/s²"],
        answerIndex: 2,
        explanation:
          "Time between gates is not given, so use v² = u² + 2gs: 5.0² = 3.0² + 2 × g × 0.80 → 25 = 9.0 + 1.6g → 1.6g = 16 → g = 10.0 m/s². Common traps include omitting the factor of 2 (16 / 0.80 = 20.0 m/s²), forgetting to subtract u² (25 / 1.6 = 15.6 m/s²), or forgetting to square u and v ((5.0 − 3.0) / 0.80 = 2.5 m/s²).",
        guideRef: "Measuring Speed, Acceleration and g",
        difficulty: "challenge",
        hints: [
          "The ball is already moving at u = 3.0 m/s at the upper gate and reaches v = 5.0 m/s after s = 0.80 m.",
          "Rearrange v² = u² + 2gs to g = (v² − u²) / (2s).",
        ],
        strategy: "Use v² = u² + 2gs to extract g from two light-gate speeds and their vertical separation.",
      },
      {
        id: "phys-motion-bm6-17",
        question:
          "At t = 0, Car A starts from rest at the 0 m mark and accelerates uniformly at 2.0 m/s². At the same instant, Car B is 24 m ahead and moves away in the same direction at a constant 5.0 m/s. At what time does Car A catch up with Car B?",
        options: ["8.0 s", "5.0 s", "4.8 s", "12.0 s"],
        answerIndex: 0,
        explanation:
          "Write the position of each car from the 0 m mark: s_A = ½(2.0)t² = t² and s_B = 24 + 5.0t. They meet when t² = 24 + 5t → t² − 5t − 24 = 0 → (t − 8)(t + 3) = 0, giving t = 8.0 s (rejecting negative time). Check: s_A = 64 m and s_B = 24 + 40 = 64 m. Common traps are ignoring the 24 m head start (t² = 5t → 5.0 s) or dividing 24 m by 5.0 m/s (4.8 s).",
        guideRef: "Solving Motion Problems",
        difficulty: "challenge",
        hints: [
          "Include Car B's 24 m head start in its position equation: s_B = 24 + 5.0t.",
          "Set s_A = ½(2.0)t² equal to s_B and solve the quadratic t² − 5t − 24 = 0.",
        ],
        strategy: "Measure both positions from the same origin, including any initial head start, before equating.",
      },
      {
        id: "phys-motion-bm6-18",
        question:
          "A river ferry sails 3.0 km due north in 20 minutes, waits 10 minutes at the pier, and then returns 3.0 km due south to its starting dock in 10 minutes. Which row correctly states its average speed and magnitude of average velocity for the entire 40-minute trip?",
        options: [
          "Average speed: 3.3 m/s; average velocity: 0 m/s",
          "Average speed: 2.5 m/s; average velocity: 2.5 m/s",
          "Average speed: 0 m/s; average velocity: 0 m/s",
          "Average speed: 2.5 m/s; average velocity: 0 m/s",
        ],
        answerIndex: 3,
        explanation:
          "Total distance = 3000 + 3000 = 6000 m, and total time (including the 10-minute wait) = 40 × 60 = 2400 s, so average speed = 6000 / 2400 = 2.5 m/s. Because the ferry returns to its starting dock, total displacement = 0 m, so average velocity = 0 / 2400 = 0 m/s. Common traps are excluding the 10-minute stop (6000 / 1800 = 3.3 m/s) or treating average velocity as equal to average speed.",
        guideRef: "Solving Motion Problems",
        difficulty: "challenge",
        hints: [
          "Convert total distance (6.0 km) to metres and total time (40 minutes, including the stop) to seconds.",
          "Compare total distance with total displacement for a round trip back to the start.",
        ],
        strategy: "Compute average speed from total distance / total time, and average velocity from net displacement / total time.",
      },
      {
        id: "phys-motion-bm6-19",
        question:
          "A tram's velocity–time graph is a straight line rising from (2.0 s, 6.0 m/s) to (10.0 s, 18.0 m/s). Which pair of values gives the tram's acceleration and the distance travelled between t = 2.0 s and t = 10.0 s?",
        options: [
          "Acceleration: 1.5 m/s²; distance: 48 m",
          "Acceleration: 1.5 m/s²; distance: 96 m",
          "Acceleration: 1.8 m/s²; distance: 90 m",
          "Acceleration: 1.5 m/s²; distance: 144 m",
        ],
        answerIndex: 1,
        explanation:
          "The time interval is Δt = 10.0 − 2.0 = 8.0 s. Acceleration = gradient = (18.0 − 6.0) / 8.0 = 12.0 / 8.0 = 1.5 m/s². Distance = area of the trapezium under the line = ((6.0 + 18.0) / 2) × 8.0 = 12.0 × 8.0 = 96 m. Common traps are finding only the upper triangle area (½ × 8.0 × 12.0 = 48 m), using a full rectangle (8.0 × 18.0 = 144 m), or treating the line as if it started at the origin (18.0 / 10.0 = 1.8 m/s² and ½ × 10.0 × 18.0 = 90 m).",
        guideRef: "Speed–Time and Velocity–Time Graphs",
        difficulty: "challenge",
        hints: [
          "First find the interval width Δt = 10.0 − 2.0 = 8.0 s.",
          "Acceleration is Δv / Δt, while distance is the full trapezium area (rectangle + triangle) down to the time axis.",
        ],
        strategy: "Always measure area all the way down to the v = 0 axis using the true time width Δt.",
      },
      {
        id: "phys-motion-bm6-20",
        question:
          "A freight train travelling at 24 m/s passes a marker post, decelerates uniformly at 0.80 m/s² for 15 s, and then continues at its new constant speed for a further 20 s. How far past the marker post is the train after the full 35 s?",
        options: ["420 m", "600 m", "510 m", "690 m"],
        answerIndex: 2,
        explanation:
          "Stage 1 (deceleration for 15 s): final speed v = u + at = 24 + (−0.80)(15) = 24 − 12 = 12 m/s; distance s₁ = ((24 + 12) / 2) × 15 = 18 × 15 = 270 m. Stage 2 (constant speed 12 m/s for 20 s): s₂ = 12 × 20 = 240 m. Total distance = 270 + 240 = 510 m. Common traps include treating Stage 1 as a triangle down to rest (½ × 24 × 15 + 240 = 420 m), using 24 × 15 instead of average speed (360 + 240 = 600 m), or using +0.80 m/s² inside Stage 1's displacement (450 + 240 = 690 m).",
        guideRef: "Solving Motion Problems",
        difficulty: "challenge",
        hints: [
          "Find the train's speed at the end of the 15 s deceleration using v = 24 − 0.80 × 15.",
          "Calculate Stage 1 distance using average speed ((24 + v) / 2) × 15, and Stage 2 distance using v × 20.",
          "Add the two distances together.",
        ],
        strategy: "Solve Stage 1 for both v and s₁ before carrying v into Stage 2.",
      },
    ],
  },
];

export const extraMcq: ExtraMcqBundle = {
  p1Extra,
  p2Extra,
  p3Extra,
  p4Extra,
  extraPapers,
};
