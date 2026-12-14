(() => {
  if (!window.AtlasTextbook) return;
  const T = window.AtlasTextbook;
  const P = 'atlas-844-mathematics-section-';
  const Q = (q, options, answer, why) => ({ q, options, answer, why });
  const E = (title, problem, steps, code) => ({ title, problem, steps, code });
  const S = (id, title, body, extra = {}) => ({ id, title, body: Array.isArray(body) ? body : [body], ...extra });
  const L = (id, intro, objectives, sections, summary) => T.register(P + id, { intro, objectives, sections, summary });

  // ================= PART 1: ALGEBRA =================
  L('1-1', 'Expanding brackets and factorising are opposite skills that you use in almost every algebra problem.',
    ['Expand single and double brackets.', 'Factorise using a common factor.', 'Factorise a difference of two squares.'], [
      S('s1', 'Expanding brackets', ['To expand a bracket, multiply every term inside by the term outside: a(b + c) = ab + ac. For two brackets, multiply each term in the first by each term in the second.'], {
        terms: [{ term: 'Expand', meaning: 'Remove brackets by multiplying out.' }],
        example: E('Expand (x + 3)(x + 5)', 'Multiply out and simplify.', ['x × x = x²', 'x × 5 = 5x and 3 × x = 3x', '3 × 5 = 15', 'Add like terms: x² + 8x + 15.']),
        checks: [Q('Expand 2(x + 4).', ['2x + 4', '2x + 8', 'x + 8', '2x + 6'], 1, 'Multiply both terms by 2: 2x + 8.')] }),
      S('s2', 'Factorising', ['Factorising is the reverse of expanding. First take out the highest common factor. For a difference of two squares, use a² − b² = (a − b)(a + b).'], {
        terms: [{ term: 'Factorise', meaning: 'Write an expression as a product of its factors.' }, { term: 'Difference of two squares', meaning: 'An expression of the form a² − b².' }],
        example: E('Factorise 6x² + 9x and x² − 49', 'Use a common factor, then the difference of squares.', ['The common factor of 6x² and 9x is 3x, so 6x² + 9x = 3x(2x + 3).', 'x² − 49 = x² − 7², so x² − 49 = (x − 7)(x + 7).']),
        checks: [Q('Factorise x² − 25.', ['(x − 5)(x − 5)', '(x − 5)(x + 5)', '(x + 25)(x − 1)', 'x(x − 25)'], 1, 'x² − 25 is a difference of two squares: (x − 5)(x + 5).')] })
    ], ['Multiply every term when expanding.', 'Always look for a common factor first.', 'a² − b² = (a − b)(a + b).']);

  L('1-2', 'Many problems give you one or two unknowns. Learn to solve them step by step.',
    ['Solve linear equations.', 'Solve simultaneous equations by elimination.', 'Solve simultaneous equations by substitution.'], [
      S('s1', 'Linear equations', 'Do the same operation to both sides until x is alone. Remove brackets first, then collect x terms on one side and numbers on the other.', {
        example: E('Solve 2(x − 3) = 10', 'Find x.', ['Expand: 2x − 6 = 10.', 'Add 6 to both sides: 2x = 16.', 'Divide by 2: x = 8.']),
        checks: [Q('Solve 4x − 7 = 13.', ['x = 5', 'x = 1.5', 'x = 20', 'x = −5'], 0, 'Add 7: 4x = 20, so x = 5.')] }),
      S('s2', 'Elimination method', 'Add or subtract the equations so that one unknown disappears. Multiply an equation first if the coefficients do not match.', {
        example: E('Solve x + y = 10 and x − y = 4', 'Find x and y.', ['Add the equations: 2x = 14, so x = 7.', 'Substitute into x + y = 10: 7 + y = 10, so y = 3.', 'Check in x − y = 4: 7 − 3 = 4 ✓.']),
        checks: [Q('Solve 2x + y = 11 and x − y = 1. What is x?', ['3', '4', '5', '2'], 1, 'Add the equations: 3x = 12, so x = 4.')] }),
      S('s3', 'Substitution method', 'Rearrange one equation to make a letter the subject, then substitute it into the other equation.', {
        example: E('Solve y = 2x and x + y = 12', 'Find x and y.', ['Replace y with 2x: x + 2x = 12.', '3x = 12, so x = 4.', 'y = 2 × 4 = 8.']),
        checks: [Q('Solve x + y = 9 with y = x + 3. What is y?', ['3', '6', '9', '12'], 1, 'x + x + 3 = 9 gives x = 3, so y = 6.')] })
    ], ['Do the same to both sides.', 'Elimination removes one unknown by adding or subtracting.', 'Always check your answers in both equations.']);

  L('1-4', 'A sequence is a list of numbers that follows a rule. Two important types are arithmetic and geometric progressions.',
    ['Find terms of an arithmetic progression (AP).', 'Find sums of an AP.', 'Find terms and sums of a geometric progression (GP).'], [
      S('s1', 'Arithmetic progressions', 'In an AP the difference between terms is constant. The nth term is Tn = a + (n − 1)d and the sum of n terms is Sn = n/2 [2a + (n − 1)d], where a is the first term and d the common difference.', {
        terms: [{ term: 'Common difference (d)', meaning: 'The constant amount added to get the next term.' }],
        example: E('AP: 3, 7, 11, …', 'Find the 10th term and the sum of the first 10 terms.', ['a = 3 and d = 4.', 'T10 = 3 + 9 × 4 = 39.', 'S10 = 10/2 × [2 × 3 + 9 × 4] = 5 × 42 = 210.']),
        checks: [Q('What is the common difference of 5, 8, 11, 14?', ['2', '3', '4', '5'], 1, '8 − 5 = 3.')] }),
      S('s2', 'Geometric progressions', 'In a GP each term is multiplied by a constant ratio r. The nth term is Tn = a r^(n − 1) and the sum is Sn = a(rⁿ − 1)/(r − 1).', {
        terms: [{ term: 'Common ratio (r)', meaning: 'The constant number you multiply by to get the next term.' }],
        example: E('GP: 2, 6, 18, …', 'Find the 5th term and the sum of the first 4 terms.', ['a = 2 and r = 3.', 'T5 = 2 × 3⁴ = 162.', 'S4 = 2(3⁴ − 1)/(3 − 1) = 2 × 80 / 2 = 80. Check: 2 + 6 + 18 + 54 = 80 ✓.']),
        checks: [Q('What is the common ratio of 3, 6, 12, 24?', ['2', '3', '6', '9'], 0, '6 ÷ 3 = 2.')] })
    ], ['AP: add d each time. GP: multiply by r each time.', 'Learn Tn and Sn formulas for both.', 'Check sums by adding a few terms.']);

  // ================= PART 2: GEOMETRY AND MENSURATION =================
  L('2-1', 'Angle facts help you find unknown angles in lines, triangles and polygons.',
    ['State angle facts on lines and in triangles.', 'Use parallel line angle rules.', 'Find interior and exterior angles of polygons.'], [
      S('s1', 'Angle facts', 'Angles on a straight line add to 180°. Angles around a point add to 360°. Angles in a triangle add to 180°. Vertically opposite angles are equal.', {
        checks: [Q('Two angles on a straight line are x and 112°. Find x.', ['58°', '68°', '78°', '248°'], 1, '180° − 112° = 68°.')] }),
      S('s2', 'Parallel lines', 'When a line crosses two parallel lines: corresponding angles are equal, alternate angles are equal, and co-interior angles add to 180°.', {
        terms: [{ term: 'Alternate angles', meaning: 'Equal angles on opposite sides of the crossing line, between the parallels.' }],
        example: E('Using alternate angles', 'One angle is 65°. What is its alternate angle?', ['Alternate angles between parallel lines are equal.', 'The alternate angle is 65°.']),
        checks: [Q('Co-interior angles between parallel lines add up to:', ['90°', '180°', '270°', '360°'], 1, 'Co-interior (allied) angles are supplementary: 180°.')] }),
      S('s3', 'Polygons', 'The interior angles of an n-sided polygon add up to (n − 2) × 180°. The exterior angles always add up to 360°. In a regular polygon each exterior angle is 360° ÷ n.', {
        example: E('A regular hexagon', 'Find the sum of the interior angles and each interior angle.', ['n = 6, so sum = (6 − 2) × 180° = 720°.', 'Each interior angle = 720° ÷ 6 = 120°.']),
        checks: [Q('What is the sum of the interior angles of a pentagon?', ['360°', '450°', '540°', '720°'], 2, '(5 − 2) × 180° = 540°.')] })
    ], ['Straight line: 180°. Point: 360°. Triangle: 180°.', 'Know alternate, corresponding and co-interior angles.', 'Interior sum = (n − 2) × 180°.']);

  L('2-2', 'Circle theorems link angles, chords and tangents. Learn the key rules and apply them.',
    ['State the main circle theorems.', 'Use them to find unknown angles.'], [
      S('s1', 'Angles in a circle', 'The angle at the centre is twice the angle at the circumference on the same arc. The angle in a semicircle is 90°. Angles in the same segment are equal.', {
        terms: [{ term: 'Arc', meaning: 'A part of the circumference.' }, { term: 'Chord', meaning: 'A straight line joining two points on a circle.' }],
        example: E('Angle at the centre', 'The angle at the centre is 100°. Find the angle at the circumference on the same arc.', ['The angle at the circumference is half the angle at the centre.', '100° ÷ 2 = 50°.']),
        checks: [Q('The angle in a semicircle is:', ['45°', '60°', '90°', '180°'], 2, 'A diameter subtends a right angle at the circumference.')] }),
      S('s2', 'Cyclic quadrilaterals and tangents', 'Opposite angles of a cyclic quadrilateral add up to 180°. A tangent meets the radius at 90°. Two tangents drawn from the same point are equal in length.', {
        example: E('Cyclic quadrilateral', 'One angle of a cyclic quadrilateral is 82°. Find the opposite angle.', ['Opposite angles add to 180°.', '180° − 82° = 98°.']),
        checks: [Q('A tangent to a circle is ___ to the radius at the point of contact.', ['parallel', 'perpendicular', 'equal', 'twice'], 1, 'The tangent and radius meet at 90°.')] })
    ], ['Centre angle = 2 × circumference angle.', 'Semicircle angle = 90°.', 'Cyclic quadrilateral opposite angles = 180°.']);

  L('2-3', 'Area measures the surface inside a shape and volume measures the space inside a solid.',
    ['Use area formulas for plane shapes.', 'Use volume formulas for common solids.'], [
      S('s1', 'Areas of plane shapes', 'Rectangle: length × width. Triangle: ½ × base × height. Circle: πr². Trapezium: ½(a + b)h. Use π = 22/7 or 3.14 as the question directs.', {
        example: E('Area of a circle', 'A circle has radius 14 cm. Find its area using π = 22/7.', ['Area = πr² = 22/7 × 14 × 14.', '= 22 × 2 × 14 = 616 cm².']),
        checks: [Q('Find the area of a triangle with base 10 cm and height 6 cm.', ['16 cm²', '30 cm²', '60 cm²', '24 cm²'], 1, '½ × 10 × 6 = 30 cm².')] }),
      S('s2', 'Volumes of solids', 'Prism: area of cross-section × length. Cylinder: πr²h. Cone: ⅓πr²h. Sphere: 4/3 πr³.', {
        terms: [{ term: 'Volume', meaning: 'The amount of space inside a solid, measured in cubic units.' }],
        example: E('Volume of a cylinder', 'r = 7 cm, h = 10 cm. Use π = 22/7.', ['V = πr²h = 22/7 × 7 × 7 × 10.', '= 22 × 7 × 10 = 1540 cm³.']),
        checks: [Q('A cuboid is 5 cm by 4 cm by 3 cm. Its volume is:', ['12 cm³', '47 cm³', '60 cm³', '94 cm³'], 2, '5 × 4 × 3 = 60 cm³.')] })
    ], ['Area is in square units, volume in cubic units.', 'Know the formulas for triangle, circle and trapezium.', 'Volume of a prism = cross-section area × length.']);

  L('2-4', 'Vectors describe movement with size and direction. Transformations move or change shapes.',
    ['Write and add column vectors.', 'Find the magnitude of a vector.', 'Describe translations, reflections, rotations and enlargements.'], [
      S('s1', 'Column vectors', 'A column vector gives the horizontal move on top and the vertical move below. To add vectors, add the tops and add the bottoms. The magnitude of the vector (x, y) is √(x² + y²).', {
        terms: [{ term: 'Vector', meaning: 'A quantity with both magnitude and direction.' }, { term: 'Magnitude', meaning: 'The length of a vector.' }],
        example: E('Magnitude', 'Find the magnitude of the vector with x = 3 and y = 4.', ['√(3² + 4²) = √25.', 'The magnitude is 5.']),
        checks: [Q('Find the magnitude of the vector with x = 6 and y = 8.', ['10', '14', '48', '2'], 0, '√(36 + 64) = √100 = 10.')] }),
      S('s2', 'Transformations', 'A translation slides a shape by a vector. A reflection flips it over a mirror line. A rotation turns it about a centre through an angle. An enlargement with scale factor k multiplies all lengths by k and all areas by k².', {
        example: E('Translation', 'Translate the point (2, 1) by the vector with x = 3, y = −2.', ['New x = 2 + 3 = 5.', 'New y = 1 + (−2) = −1.', 'The image is (5, −1).']),
        checks: [Q('A shape is enlarged with scale factor 3. Its area is multiplied by:', ['3', '6', '9', '27'], 2, 'Areas scale by k², so 3² = 9.')] })
    ], ['Add vectors by adding components.', 'Magnitude = √(x² + y²).', 'Area scales by k² under enlargement.']);

  // ================= PART 3: TRIGONOMETRY =================
  L('3-1', 'Trigonometry links the angles of a right-angled triangle to the ratios of its sides.',
    ['Name the sides of a right-angled triangle.', 'Use SOH CAH TOA.', 'Find missing sides and angles.'], [
      S('s1', 'The three ratios', 'Label the hypotenuse (longest side), the opposite (facing the angle) and the adjacent (next to the angle). Then: sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse, tan θ = opposite ÷ adjacent. Remember SOH CAH TOA.', {
        terms: [{ term: 'Hypotenuse', meaning: 'The side opposite the right angle; the longest side.' }],
        checks: [Q('Which ratio equals opposite ÷ adjacent?', ['sin θ', 'cos θ', 'tan θ', 'None'], 2, 'TOA: tan = opposite ÷ adjacent.')] }),
      S('s2', 'Finding sides and angles', 'To find a side, choose the ratio that contains the known side and the unknown side. To find an angle, use the inverse function such as sin⁻¹.', {
        example: E('Finding an angle and a side', 'a) Opposite = 3 and hypotenuse = 5: find θ. b) θ = 30° and hypotenuse = 10: find the opposite side.', ['a) sin θ = 3/5 = 0.6, so θ = sin⁻¹(0.6) ≈ 36.9°.', 'b) opposite = 10 × sin 30° = 10 × 0.5 = 5.']),
        checks: [Q('Hypotenuse = 20 and angle = 30°. The opposite side is:', ['5', '10', '17.3', '40'], 1, '20 × sin 30° = 20 × 0.5 = 10.')] })
    ], ['SOH CAH TOA.', 'Label the sides first.', 'Use inverse functions to find angles.']);

  L('3-2', 'Not every triangle has a right angle. The sine and cosine rules work for any triangle.',
    ['Use the sine rule.', 'Use the cosine rule.', 'Choose the correct rule.'], [
      S('s1', 'The sine rule', 'a / sin A = b / sin B. Use it when you know a side and its opposite angle, plus one more angle or side.', {
        example: E('Find a side', 'A = 30°, a = 5 and B = 45°. Find b.', ['b = a × sin B ÷ sin A.', 'b = 5 × sin 45° ÷ sin 30° = 5 × 0.7071 ÷ 0.5.', 'b ≈ 7.07.']),
        checks: [Q('The sine rule is best when you know:', ['Three sides', 'Two sides and the included angle', 'A side and its opposite angle plus one more piece', 'Only angles'], 2, 'You need a matching side-angle pair.')] }),
      S('s2', 'The cosine rule', 'a² = b² + c² − 2bc cos A. Use it for two sides and the included angle, or when all three sides are known.', {
        example: E('Find a side', 'b = 7, c = 8 and A = 60°. Find a.', ['a² = 49 + 64 − 2 × 7 × 8 × cos 60°.', 'a² = 113 − 56 = 57.', 'a = √57 ≈ 7.55.']),
        checks: [Q('Two sides and the included angle are given. Use:', ['Sine rule', 'Cosine rule', 'Pythagoras only', 'SOH CAH TOA'], 1, 'That combination calls for the cosine rule.')] })
    ], ['Sine rule: matching side-angle pair.', 'Cosine rule: two sides and the angle between them, or three sides.', 'Pick the rule from what is known.']);

  L('3-3', 'Bearings give direction and angles of elevation and depression help measure heights and distances.',
    ['Measure and write bearings.', 'Find back bearings.', 'Solve elevation and depression problems.'], [
      S('s1', 'Bearings', 'A bearing is an angle measured clockwise from north and written with three digits, for example 045°. To find a back bearing, add 180° (or subtract 180° if the bearing is over 180°).', {
        terms: [{ term: 'Bearing', meaning: 'A direction given as a clockwise angle from north.' }],
        example: E('Back bearing', 'The bearing of B from A is 060°. Find the bearing of A from B.', ['060° + 180° = 240°.', 'The bearing of A from B is 240°.']),
        checks: [Q('The back bearing of 120° is:', ['060°', '240°', '300°', '180°'], 2, '120° + 180° = 300°.')] }),
      S('s2', 'Elevation and depression', 'The angle of elevation is measured upward from the horizontal. The angle of depression is measured downward from the horizontal. Draw a right-angled triangle and use trigonometry.', {
        example: E('Height of a tree', 'From 20 m away the angle of elevation of the top of a tree is 35°. Find its height.', ['tan 35° = height ÷ 20.', 'height = 20 × tan 35° = 20 × 0.7002.', 'height ≈ 14.0 m.']),
        checks: [Q('Angle of elevation 45° and distance 12 m from the base. The height is:', ['6 m', '12 m', '24 m', '17 m'], 1, 'tan 45° = 1, so height = 12 m.')] })
    ], ['Bearings are clockwise from north with 3 digits.', 'Back bearing = ±180°.', 'Draw a right-angled triangle for elevation problems.']);

  L('3-4', 'Trigonometric graphs repeat in cycles. Learn their shape, amplitude and period.',
    ['Sketch sine, cosine and tangent graphs.', 'State amplitude and period.'], [
      S('s1', 'Sine and cosine', 'y = sin x and y = cos x repeat every 360° (the period) and range between −1 and 1. The cosine graph looks like the sine graph shifted 90° to the left.', {
        terms: [{ term: 'Amplitude', meaning: 'Half the distance between the maximum and minimum values.' }, { term: 'Period', meaning: 'The length of one complete cycle.' }],
        checks: [Q('The maximum value of y = sin x is:', ['0', '1', '90', '360'], 1, 'Sine ranges from −1 to 1.')] }),
      S('s2', 'Tangent and changes to the graph', 'y = tan x has a period of 180° and vertical asymptotes at 90° and 270°. For y = a sin(bx), the amplitude is |a| and the period is 360° ÷ b.', {
        example: E('y = 3 sin 2x', 'Find the amplitude and period.', ['Amplitude = 3.', 'Period = 360° ÷ 2 = 180°.']),
        checks: [Q('The period of y = sin 4x is:', ['360°', '180°', '90°', '4°'], 2, '360° ÷ 4 = 90°.')] })
    ], ['Sine and cosine have period 360° and amplitude 1.', 'Tangent has period 180°.', 'y = a sin(bx): amplitude a, period 360° ÷ b.']);

  // ================= PART 4: COORDINATE GEOMETRY =================
  L('4-1', 'Coordinates let you calculate slope, length and the midpoint of a line segment.',
    ['Find the gradient of a line.', 'Find the distance between two points.', 'Find a midpoint.'], [
      S('s1', 'Gradient', 'Gradient = (y₂ − y₁) ÷ (x₂ − x₁). A positive gradient rises to the right, a negative gradient falls, and a horizontal line has gradient 0.', {
        example: E('Gradient of AB', 'A(1, 2) and B(5, 10). Find the gradient.', ['Change in y = 10 − 2 = 8.', 'Change in x = 5 − 1 = 4.', 'Gradient = 8 ÷ 4 = 2.']),
        checks: [Q('Find the gradient of the line through (0, 0) and (2, 6).', ['2', '3', '6', '12'], 1, '6 ÷ 2 = 3.')] }),
      S('s2', 'Distance and midpoint', 'Distance = √[(x₂ − x₁)² + (y₂ − y₁)²]. Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).', {
        example: E('A(1, 2) and B(5, 10)', 'Find the length AB and the midpoint.', ['Length = √(4² + 8²) = √80 ≈ 8.94.', 'Midpoint = ((1 + 5)/2, (2 + 10)/2) = (3, 6).']),
        checks: [Q('Find the midpoint of (2, 4) and (8, 10).', ['(5, 7)', '(6, 6)', '(10, 14)', '(3, 3)'], 0, '((2+8)/2, (4+10)/2) = (5, 7).')] })
    ], ['Gradient = rise ÷ run.', 'Distance comes from Pythagoras.', 'Midpoint = average of the coordinates.']);

  L('4-2', 'A straight line can be written as the equation y = mx + c.',
    ['Read the gradient and intercept from y = mx + c.', 'Find the equation of a line.', 'Use parallel and perpendicular gradients.'], [
      S('s1', 'y = mx + c', 'In y = mx + c, m is the gradient and c is the y-intercept (where the line crosses the y-axis).', {
        terms: [{ term: 'Gradient (m)', meaning: 'How steep the line is.' }, { term: 'y-intercept (c)', meaning: 'The value of y when x = 0.' }],
        checks: [Q('Find the gradient and y-intercept of y = 4x − 7.', ['m = 4, c = −7', 'm = −7, c = 4', 'm = 4, c = 7', 'm = 7, c = 4'], 0, 'Compare with y = mx + c.')] }),
      S('s2', 'Finding the equation of a line', 'Use y − y₁ = m(x − x₁) with a point and the gradient. Parallel lines have equal gradients. For perpendicular lines, m₁ × m₂ = −1.', {
        example: E('Line through (2, 5) with gradient 3', 'Find the equation.', ['y − 5 = 3(x − 2).', 'y − 5 = 3x − 6.', 'y = 3x − 1.']),
        checks: [Q('A line is perpendicular to y = 2x + 1. Its gradient is:', ['2', '−2', '1/2', '−1/2'], 3, '2 × (−1/2) = −1.')] })
    ], ['y = mx + c: gradient m, intercept c.', 'Parallel: same gradient.', 'Perpendicular: gradients multiply to −1.']);

  L('4-3', 'Conic sections are curves such as circles, parabolas, ellipses and hyperbolas.',
    ['Write the equation of a circle.', 'Recognise the other conic curves.'], [
      S('s1', 'The circle', 'A circle with centre (a, b) and radius r has the equation (x − a)² + (y − b)² = r². If the centre is the origin, the equation is x² + y² = r².', {
        example: E('Equation of a circle', 'Centre (2, −1) and radius 5.', ['(x − 2)² + (y − (−1))² = 5².', '(x − 2)² + (y + 1)² = 25.']),
        checks: [Q('The circle (x − 3)² + (y − 4)² = 49 has centre and radius:', ['(3, 4) and 7', '(−3, −4) and 7', '(3, 4) and 49', '(4, 3) and 7'], 0, 'Centre (a, b) = (3, 4); r² = 49 gives r = 7.')] }),
      S('s2', 'Other conics', 'A parabola such as y = x² has one turning point. An ellipse looks like a stretched circle. A hyperbola has two separate branches. A locus is the path of a point that follows a rule, for example a circle is the locus of points at a fixed distance from a centre.', {
        terms: [{ term: 'Locus', meaning: 'The set of all points that satisfy a given rule.' }],
        checks: [Q('The locus of points at a fixed distance from one point is a:', ['Line', 'Circle', 'Parabola', 'Triangle'], 1, 'That is the definition of a circle.')] })
    ], ['Circle: (x − a)² + (y − b)² = r².', 'Conics include circle, parabola, ellipse and hyperbola.', 'A locus is a path that follows a rule.']);

  // ================= PART 5: CALCULUS =================
  L('5-1', 'Differentiation finds the gradient of a curve at any point. First principles shows where the idea comes from.',
    ['Explain the derivative as a limit.', 'Differentiate simple functions from first principles.'], [
      S('s1', 'The idea of a limit', 'The gradient of a curve at a point is the limit of the gradient of a chord as the second point moves closer to the first. We write f′(x) = lim (h → 0) of [f(x + h) − f(x)] ÷ h.', {
        terms: [{ term: 'Derivative', meaning: 'The gradient function of a curve, written f′(x) or dy/dx.' }],
        checks: [Q('The derivative of a function gives its:', ['Area', 'Gradient', 'Volume', 'Intercept'], 1, 'Differentiation gives the gradient of the curve.')] }),
      S('s2', 'Worked example: f(x) = x²', 'Follow the first-principles steps carefully.', {
        example: E('Differentiate x² from first principles', 'Find f′(x).', ['f(x + h) − f(x) = (x + h)² − x² = 2xh + h².', 'Divide by h: 2x + h.', 'Let h → 0: f′(x) = 2x.']),
        checks: [Q('If f(x) = x², what is the gradient at x = 3?', ['3', '6', '9', '2'], 1, 'f′(x) = 2x, so f′(3) = 6.')] })
    ], ['The derivative is a limiting gradient.', 'f′(x) = lim [f(x + h) − f(x)] ÷ h.', 'For x², the derivative is 2x.']);

  L('5-2', 'Once you know the rules, differentiation becomes quick and reliable.',
    ['Use the power rule.', 'Differentiate sums and constant multiples.'], [
      S('s1', 'The power rule', 'If y = xⁿ then dy/dx = n xⁿ⁻¹. A constant multiplies through, and a constant on its own differentiates to 0.', {
        checks: [Q('Differentiate 5x⁴.', ['5x³', '20x³', '20x⁴', '4x³'], 1, '5 × 4 = 20 and the power drops to 3.')] }),
      S('s2', 'Differentiating several terms', 'Differentiate each term separately.', {
        example: E('Differentiate y = 4x³ − 5x² + 2x − 7', 'Find dy/dx.', ['4x³ → 12x².', '−5x² → −10x.', '2x → 2.', '−7 → 0.', 'dy/dx = 12x² − 10x + 2.']),
        checks: [Q('Differentiate y = x² + 6x.', ['2x + 6', 'x + 6', '2x + 6x', '2x'], 0, '2x from x², 6 from 6x.')] })
    ], ['d/dx (xⁿ) = n xⁿ⁻¹.', 'Differentiate term by term.', 'Constants become 0.']);

  L('5-3', 'Derivatives are used to study turning points, speed and the best possible values.',
    ['Find turning points.', 'Decide whether a turning point is a maximum or minimum.', 'Use differentiation in motion.'], [
      S('s1', 'Turning points', 'At a turning point the gradient is zero, so dy/dx = 0. Use the second derivative: if d²y/dx² > 0 the point is a minimum; if it is < 0 the point is a maximum.', {
        terms: [{ term: 'Stationary point', meaning: 'A point where dy/dx = 0.' }],
        example: E('y = x² − 6x + 5', 'Find the turning point and its nature.', ['dy/dx = 2x − 6 = 0, so x = 3.', 'y = 9 − 18 + 5 = −4, so the point is (3, −4).', 'd²y/dx² = 2, which is positive, so it is a minimum.']),
        checks: [Q('Find the x-value of the turning point of y = x² − 4x.', ['x = 4', 'x = 2', 'x = −2', 'x = 0'], 1, 'dy/dx = 2x − 4 = 0 gives x = 2.')] }),
      S('s2', 'Motion', 'If s is displacement and t is time, velocity v = ds/dt and acceleration a = dv/dt.', {
        example: E('s = t³ − 3t²', 'Find the velocity at t = 2.', ['v = ds/dt = 3t² − 6t.', 'At t = 2: v = 12 − 12 = 0.']),
        checks: [Q('Velocity is found by differentiating:', ['Acceleration', 'Displacement', 'Speed squared', 'Time'], 1, 'v = ds/dt.')] })
    ], ['Turning points: dy/dx = 0.', 'Second derivative tells maximum or minimum.', 'Velocity = ds/dt; acceleration = dv/dt.']);

  L('5-4', 'Integration is the reverse of differentiation and can be used to find areas.',
    ['Integrate powers of x.', 'Evaluate definite integrals.', 'Find area under a curve.'], [
      S('s1', 'Indefinite integrals', 'Add 1 to the power and divide by the new power: ∫xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C, where C is the constant of integration.', {
        example: E('Integrate 3x² + 2x', 'Find the integral.', ['∫3x² dx = x³.', '∫2x dx = x².', 'Answer: x³ + x² + C.']),
        checks: [Q('Integrate 4x³.', ['x⁴ + C', '12x² + C', '4x⁴ + C', 'x³ + C'], 0, '4x³ → 4x⁴/4 = x⁴.')] }),
      S('s2', 'Definite integrals and area', 'For a definite integral, substitute the upper limit and subtract the value at the lower limit. For y ≥ 0 this gives the area under the curve.', {
        example: E('Area under y = x² from 0 to 3', 'Find the area.', ['∫x² dx = x³/3.', 'At 3: 27/3 = 9. At 0: 0.', 'Area = 9 square units.']),
        checks: [Q('Find the area under y = 2x from x = 0 to x = 4.', ['8', '16', '4', '32'], 1, '[x²] from 0 to 4 = 16.')] })
    ], ['Integration reverses differentiation.', 'Remember + C for indefinite integrals.', 'Definite integrals give areas.']);

  // ================= PART 6: STATISTICS AND PROBABILITY =================
  L('6-1', 'Averages describe a typical value of a data set. Each average suits different situations.',
    ['Find the mean, median and mode.', 'Find the mean from a frequency table.'], [
      S('s1', 'Mean, median and mode', 'Mean: add all values and divide by how many. Median: the middle value when the data is in order. Mode: the most frequent value.', {
        example: E('Data: 2, 3, 3, 5, 7', 'Find the mean, median and mode.', ['Mean = (2 + 3 + 3 + 5 + 7) ÷ 5 = 20 ÷ 5 = 4.', 'Median = 3 (the middle value).', 'Mode = 3 (appears twice).']),
        checks: [Q('Find the median of 4, 8, 6, 10, 2.', ['4', '6', '8', '30'], 1, 'In order: 2, 4, 6, 8, 10; the middle is 6.')] }),
      S('s2', 'Frequency tables', 'Mean = Σfx ÷ Σf, where each value x is multiplied by its frequency f.', {
        example: E('Frequency table', 'x = 1, 2, 3 with frequencies 2, 5, 3. Find the mean.', ['Σfx = 1×2 + 2×5 + 3×3 = 2 + 10 + 9 = 21.', 'Σf = 2 + 5 + 3 = 10.', 'Mean = 21 ÷ 10 = 2.1.']),
        checks: [Q('Σfx = 60 and Σf = 15. The mean is:', ['3', '4', '5', '45'], 1, '60 ÷ 15 = 4.')] })
    ], ['Mean = sum ÷ count.', 'Median = middle of ordered data.', 'Mode = most frequent.']);

  L('6-2', 'Measures of spread show how far data values are from the middle.',
    ['Find the range.', 'Find the variance and standard deviation.'], [
      S('s1', 'Range', 'Range = largest value − smallest value. It is simple but affected by extreme values.', {
        checks: [Q('Find the range of 3, 9, 12, 5.', ['9', '12', '29', '6'], 0, '12 − 3 = 9.')] }),
      S('s2', 'Standard deviation', 'Variance = Σ(x − mean)² ÷ n. Standard deviation is the square root of the variance. A small standard deviation means the values are close to the mean.', {
        terms: [{ term: 'Standard deviation', meaning: 'A measure of how spread out the data is around the mean.' }],
        example: E('Data: 2, 4, 4, 4, 5, 5, 7, 9', 'Find the standard deviation.', ['Mean = 40 ÷ 8 = 5.', 'Squared deviations: 9, 1, 1, 1, 0, 0, 4, 16, which add to 32.', 'Variance = 32 ÷ 8 = 4.', 'Standard deviation = √4 = 2.']),
        checks: [Q('If the variance is 25, the standard deviation is:', ['5', '12.5', '25', '625'], 0, '√25 = 5.')] })
    ], ['Range = largest − smallest.', 'Standard deviation = √variance.', 'Smaller spread means values closer to the mean.']);

  L('6-3', 'Probability measures how likely an event is, from 0 (impossible) to 1 (certain).',
    ['Calculate simple probabilities.', 'Use the complement rule.', 'Combine independent and exclusive events.'], [
      S('s1', 'Simple probability', 'P(event) = number of favourable outcomes ÷ total number of equally likely outcomes. The complement rule is P(not A) = 1 − P(A).', {
        example: E('A bag with 3 red and 2 blue balls', 'Find P(red).', ['Favourable outcomes = 3.', 'Total outcomes = 5.', 'P(red) = 3/5.']),
        checks: [Q('A fair die is rolled. P(not a 6) is:', ['1/6', '5/6', '1/2', '6/5'], 1, '1 − 1/6 = 5/6.')] }),
      S('s2', 'Combining events', 'For independent events, multiply: P(A and B) = P(A) × P(B). For mutually exclusive events, add: P(A or B) = P(A) + P(B).', {
        terms: [{ term: 'Independent events', meaning: 'Events where one result does not affect the other.' }, { term: 'Mutually exclusive', meaning: 'Events that cannot happen at the same time.' }],
        example: E('Two draws with replacement', 'From 3 red and 2 blue balls, find P(red, then red) when the ball is replaced.', ['P(red) = 3/5 each time.', 'P(both red) = 3/5 × 3/5 = 9/25.']),
        checks: [Q('Two independent events have probabilities 1/2 and 1/3. P(both) is:', ['5/6', '1/6', '1/5', '2/3'], 1, '1/2 × 1/3 = 1/6.')] })
    ], ['Probability is between 0 and 1.', 'Multiply for AND (independent), add for OR (exclusive).', 'P(not A) = 1 − P(A).']);
})();
