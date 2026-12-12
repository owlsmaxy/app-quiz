(() => {
  if (!window.AtlasTextbook) return;
  const T = window.AtlasTextbook;

  // ---------- PRIMARY ----------
  T.register('atlas-primary-mathematics-section-1-4', {
    intro: 'A fraction names a part of a whole. Learn how to read, write, compare and add fractions.',
    objectives: ['Name the numerator and denominator of a fraction.', 'Find equivalent fractions.', 'Add fractions that have the same denominator.'],
    sections: [
      { id: 's1', title: 'Parts of a whole', body: [
        'When a whole thing is cut into equal parts, each part is a fraction of the whole. If a chapati is cut into 4 equal pieces, one piece is one quarter, written 1/4.',
        'The bottom number is the denominator. It tells you how many equal parts the whole is divided into. The top number is the numerator. It tells you how many of those parts you are talking about.'],
        terms: [{ term: 'Numerator', meaning: 'The top number; how many parts are counted.' }, { term: 'Denominator', meaning: 'The bottom number; how many equal parts make the whole.' }],
        example: { title: 'Naming a fraction', problem: 'A cake is cut into 8 equal slices. You eat 3 slices. What fraction did you eat?', steps: ['The cake has 8 equal slices, so the denominator is 8.', 'You ate 3 slices, so the numerator is 3.', 'You ate 3/8 of the cake.'] },
        checks: [{ q: 'A bar of chocolate has 10 equal pieces. Amina eats 4. What fraction did she eat?', options: ['4/10', '10/4', '6/10', '4/6'], answer: 0, why: 'She ate 4 out of 10 equal pieces, so the fraction is 4/10.' }] },
      { id: 's2', title: 'Equivalent fractions', body: [
        'Different fractions can show the same amount. 1/2 and 2/4 are equivalent because both mean half of the whole.',
        'To make an equivalent fraction, multiply or divide the numerator and the denominator by the same number.'],
        terms: [{ term: 'Equivalent fractions', meaning: 'Fractions that have different numbers but show the same amount.' }],
        example: { title: 'Finding an equivalent fraction', problem: 'Write a fraction equal to 2/3 that has 12 as its denominator.', steps: ['3 × 4 = 12, so multiply the denominator by 4.', 'Multiply the numerator by 4 as well: 2 × 4 = 8.', 'So 2/3 = 8/12.'] },
        checks: [{ q: 'Which fraction is equal to 1/2?', options: ['2/3', '3/6', '1/4', '2/5'], answer: 1, why: '3/6 simplifies to 1/2 because 3 and 6 can both be divided by 3.' }] },
      { id: 's3', title: 'Adding fractions with the same denominator', body: [
        'When the denominators are the same, the parts are the same size, so you simply add the numerators and keep the denominator.',
        'Check that your answer is not bigger than it should be. If the numerator becomes equal to the denominator, you have one whole.'],
        example: { title: 'Adding fractions', problem: 'Work out 2/8 + 3/8.', steps: ['The denominators are both 8, so keep 8.', 'Add the numerators: 2 + 3 = 5.', 'The answer is 5/8.'] },
        checks: [{ q: 'What is 3/7 + 2/7?', options: ['5/14', '5/7', '6/7', '1/7'], answer: 1, why: 'Add the numerators (3 + 2 = 5) and keep the denominator 7, giving 5/7.' }] }
    ],
    summary: ['A fraction is written numerator over denominator.', 'Equivalent fractions are made by multiplying or dividing both numbers by the same value.', 'To add fractions with the same denominator, add the numerators and keep the denominator.']
  });

  // ---------- JUNIOR SECONDARY ----------
  T.register('junior-science-cell-parts', {
    intro: 'Cells are the building blocks of all living things. Find out what each part of a cell does.',
    objectives: ['Name the main parts of an animal cell and a plant cell.', 'State the job of each part.', 'Explain how plant and animal cells differ.'],
    sections: [
      { id: 's1', title: 'What is a cell?', body: [
        'A cell is the smallest unit of life. Your body is made of trillions of cells that work together. Most cells are too small to see without a microscope.',
        'Cells with the same job group together to form tissues, tissues form organs, and organs form organ systems.'],
        terms: [{ term: 'Cell', meaning: 'The basic unit of structure and function in living things.' }, { term: 'Tissue', meaning: 'A group of similar cells doing the same job.' }],
        checks: [{ q: 'What is the smallest unit of life?', options: ['Organ', 'Tissue', 'Cell', 'Organism'], answer: 2, why: 'The cell is the basic unit of life.' }] },
      { id: 's2', title: 'Parts found in most cells', body: [
        'The cell membrane is a thin layer around the cell. It controls what enters and leaves. The cytoplasm is the jelly-like material inside where chemical reactions happen.',
        'The nucleus controls the activities of the cell and holds its genetic material. Mitochondria release energy from food through respiration.'],
        terms: [{ term: 'Nucleus', meaning: 'Controls the cell and stores genetic material.' }, { term: 'Mitochondria', meaning: 'Release energy from food by respiration.' }, { term: 'Cell membrane', meaning: 'Controls what moves in and out of the cell.' }],
        checks: [{ q: 'Which part releases energy for the cell?', options: ['Nucleus', 'Mitochondria', 'Cell wall', 'Vacuole'], answer: 1, why: 'Mitochondria carry out respiration, which releases energy.' }] },
      { id: 's3', title: 'Plant cells and animal cells', body: [
        'Plant cells have three extra parts that animal cells do not: a cell wall, chloroplasts and a large permanent vacuole.',
        'The cell wall is made of cellulose and gives the cell a fixed shape. Chloroplasts contain chlorophyll and carry out photosynthesis. The vacuole stores cell sap.'],
        example: { title: 'Which cell is it?', problem: 'A cell under the microscope has a cell wall and green chloroplasts. Is it a plant cell or an animal cell?', steps: ['Cell walls and chloroplasts are found only in plant cells.', 'So the cell is a plant cell.'] },
        checks: [{ q: 'Which part is found in plant cells but not in animal cells?', options: ['Nucleus', 'Cytoplasm', 'Chloroplast', 'Cell membrane'], answer: 2, why: 'Chloroplasts are found only in plant cells (and some algae).' }] }
    ],
    summary: ['The cell is the basic unit of life.', 'Nucleus, cytoplasm, membrane and mitochondria are found in most cells.', 'Plant cells also have a cell wall, chloroplasts and a large vacuole.']
  });

  // ---------- 8-4-4 SECONDARY ----------
  T.register('atlas-844-mathematics-section-1-3', {
    intro: 'A quadratic equation has a squared term. Learn to solve it by factorising and by the quadratic formula.',
    objectives: ['Write a quadratic equation in standard form.', 'Solve quadratic equations by factorisation.', 'Use the quadratic formula when factorising is hard.'],
    sections: [
      { id: 's1', title: 'Standard form', body: [
        'A quadratic equation can be written as ax² + bx + c = 0, where a, b and c are numbers and a is not zero.',
        'Always move every term to one side so that the other side is zero before you start solving.'],
        terms: [{ term: 'Quadratic equation', meaning: 'An equation whose highest power of x is 2.' }, { term: 'Root', meaning: 'A value of x that makes the equation true.' }],
        checks: [{ q: 'Which is a quadratic equation?', options: ['2x + 3 = 0', 'x² − 5x + 6 = 0', 'x³ = 8', '3/x = 1'], answer: 1, why: 'Only x² − 5x + 6 = 0 has x² as its highest power.' }] },
      { id: 's2', title: 'Solving by factorisation', body: [
        'Find two numbers that multiply to give c and add to give b. Use them to write the equation as two brackets. If two brackets multiply to zero, one of them must be zero.'],
        example: { title: 'Solve x² + 5x + 6 = 0', problem: 'Find the values of x.', steps: ['Find two numbers that multiply to 6 and add to 5: they are 2 and 3.', 'Write (x + 2)(x + 3) = 0.', 'Either x + 2 = 0 or x + 3 = 0.', 'So x = −2 or x = −3.'] },
        checks: [{ q: 'Solve x² − 7x + 12 = 0.', options: ['x = 3 or x = 4', 'x = −3 or x = −4', 'x = 2 or x = 6', 'x = 1 or x = 12'], answer: 0, why: '(x − 3)(x − 4) = 0 because 3 × 4 = 12 and 3 + 4 = 7.' }] },
      { id: 's3', title: 'The quadratic formula', body: [
        'When an equation does not factorise easily, use x = (−b ± √(b² − 4ac)) / 2a. The part under the square root, b² − 4ac, tells you how many real roots there are.'],
        terms: [{ term: 'Discriminant', meaning: 'The value b² − 4ac. If it is positive there are two roots, zero gives one root, and negative gives no real roots.' }],
        example: { title: 'Solve x² + x − 6 = 0', problem: 'Use the formula with a = 1, b = 1, c = −6.', steps: ['b² − 4ac = 1 − 4(1)(−6) = 25.', 'x = (−1 ± 5) / 2.', 'x = (−1 + 5)/2 = 2 or x = (−1 − 5)/2 = −3.'] },
        checks: [{ q: 'In 2x² + 3x − 5 = 0, what is b?', options: ['2', '3', '−5', '5'], answer: 1, why: 'In ax² + bx + c = 0, b is the coefficient of x, which is 3.' }] }
    ],
    summary: ['Write the equation as ax² + bx + c = 0.', 'Factorise when two numbers multiply to c and add to b.', 'Otherwise use the quadratic formula.']
  });

  // ---------- SENIOR SECONDARY ----------
  T.register('senior-bio-dna-structure', {
    intro: 'DNA stores the instructions for building and running a living organism. See how its double helix is built.',
    objectives: ['Describe the parts of a nucleotide.', 'Apply the base-pairing rules.', 'Describe the double helix structure.'],
    sections: [
      { id: 's1', title: 'Nucleotides: the building blocks', body: [
        'DNA is a long polymer made of repeating units called nucleotides. Each nucleotide has three parts: a deoxyribose sugar, a phosphate group and a nitrogenous base.',
        'There are four bases: adenine (A), thymine (T), cytosine (C) and guanine (G).'],
        terms: [{ term: 'Nucleotide', meaning: 'A sugar, a phosphate and a base joined together.' }, { term: 'Base', meaning: 'A, T, C or G; the part that carries the genetic code.' }],
        checks: [{ q: 'Which is NOT a part of a DNA nucleotide?', options: ['Phosphate group', 'Deoxyribose sugar', 'Nitrogenous base', 'Amino acid'], answer: 3, why: 'Amino acids build proteins, not DNA nucleotides.' }] },
      { id: 's2', title: 'Base pairing and the double helix', body: [
        'Two strands of DNA twist around each other to form a double helix. Bases on opposite strands pair through hydrogen bonds: A always pairs with T, and C always pairs with G.',
        'The two strands run in opposite directions, which is described as antiparallel. The sugar-phosphate backbone forms the outside and the bases sit in the middle.'],
        example: { title: 'Find the complementary strand', problem: 'One strand reads ATGC. What is the matching strand?', steps: ['A pairs with T, so A becomes T.', 'T pairs with A, so T becomes A.', 'G pairs with C and C pairs with G.', 'The complementary strand is TACG.'] },
        checks: [{ q: 'Which base pairs with guanine?', options: ['Adenine', 'Thymine', 'Cytosine', 'Guanine'], answer: 2, why: 'G always pairs with C through three hydrogen bonds.' }] },
      { id: 's3', title: 'Why the structure matters', body: [
        'Because pairing is exact, each strand can act as a template to make a perfect copy during DNA replication. The order of bases along a gene carries the code for making proteins.'],
        checks: [{ q: 'Why can DNA be copied accurately?', options: ['Bases pair in a fixed way (A–T, C–G)', 'It has only one strand', 'It has no bases', 'It contains amino acids'], answer: 0, why: 'Fixed base pairing means each strand can serve as a template for its partner.' }] }
    ],
    summary: ['DNA is made of nucleotides containing sugar, phosphate and a base.', 'A pairs with T and C pairs with G.', 'The double helix lets DNA be copied accurately.']
  });

  // ---------- UNIVERSITY: COMPUTER SCIENCE ----------
  T.register('uni-cs-big-o', {
    intro: 'Big O notation describes how the running time of an algorithm grows as the input gets bigger.',
    objectives: ['Explain what Big O notation measures.', 'Recognise O(1), O(log n), O(n), O(n log n) and O(n²).', 'Estimate the Big O of simple code.'],
    sections: [
      { id: 's1', title: 'What Big O measures', body: [
        'Running time depends on the computer, but the way work grows with input size does not. Big O describes that growth rate, focusing on the largest term and ignoring constants.',
        'If an algorithm takes 3n + 10 steps, we say it is O(n), because for large n the 3n dominates.'],
        terms: [{ term: 'Big O', meaning: 'An upper bound on how an algorithm’s cost grows with input size n.' }, { term: 'Input size (n)', meaning: 'The amount of data the algorithm must process.' }],
        checks: [{ q: 'An algorithm takes 5n + 20 steps. What is its Big O?', options: ['O(1)', 'O(n)', 'O(n²)', 'O(20)'], answer: 1, why: 'Drop constants and lower terms. The growth is linear, so O(n).' }] },
      { id: 's2', title: 'Common growth rates', body: [
        'O(1) is constant time, such as reading one array element. O(log n) halves the problem each step, as in binary search. O(n) looks at each item once. O(n log n) is typical for efficient sorting. O(n²) usually means a loop inside a loop.'],
        example: { title: 'Searching 1,000,000 items', problem: 'Compare linear search with binary search on a sorted list of 1,000,000 items.', steps: ['Linear search may check every item: up to 1,000,000 steps, O(n).', 'Binary search halves the range each time: about 20 steps, since 2²⁰ ≈ 1,000,000.', 'That is O(log n), far faster for large data.'] },
        checks: [{ q: 'Which grows fastest as n becomes large?', options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'], answer: 3, why: 'Quadratic growth overtakes the others quickly as n increases.' }] },
      { id: 's3', title: 'Reading Big O from code', body: [
        'A single loop over n items is O(n). Two nested loops over n items are O(n²). Code that does not depend on n at all is O(1). When steps run one after the other, add them and keep the largest term.'],
        example: { title: 'Analyse this code', problem: 'What is the Big O of the following function?', code: 'def pairs(items):\n    for a in items:\n        for b in items:\n            print(a, b)', steps: ['The outer loop runs n times.', 'For each pass, the inner loop runs n times.', 'Total work is n × n, so the function is O(n²).'] },
        checks: [{ q: 'A loop runs through a list once and does a constant amount of work each time. Big O?', options: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'], answer: 1, why: 'One pass over n items is linear, O(n).' }] }
    ],
    summary: ['Big O describes growth, not exact time.', 'Drop constants and smaller terms.', 'Nested loops over the same data usually give O(n²).']
  });

  T.register('uni-cs-classes', {
    intro: 'Classes let you bundle data and behaviour together, the foundation of object-oriented programming.',
    objectives: ['Distinguish a class from an object.', 'Write a class with a constructor, attributes and methods.', 'Explain encapsulation.'],
    sections: [
      { id: 's1', title: 'Classes as blueprints', body: [
        'A class is a blueprint that describes what data and actions a kind of thing has. An object is one real instance built from that blueprint.',
        'The class Student could describe every student; one particular student, such as Amina, is an object of that class.'],
        terms: [{ term: 'Class', meaning: 'A blueprint defining attributes and methods.' }, { term: 'Object', meaning: 'An instance created from a class.' }],
        checks: [{ q: 'If Student is a class, what is an individual student record such as Amina?', options: ['A method', 'An object', 'A module', 'A loop'], answer: 1, why: 'Objects are instances of a class.' }] },
      { id: 's2', title: 'Attributes and constructors', body: [
        'Attributes store the state of an object. The constructor is a special method that runs when an object is created and sets the starting values. In Python it is named __init__, and self refers to the object being built.'],
        example: { title: 'A simple class', problem: 'Create a Student class with a name and a mark, then make an object.', code: 'class Student:\n    def __init__(self, name, mark):\n        self.name = name\n        self.mark = mark\n\namina = Student("Amina", 78)\nprint(amina.name)   # Amina', steps: ['__init__ receives name and mark.', 'self.name and self.mark store them on the object.', 'Student("Amina", 78) creates the object.'] },
        checks: [{ q: 'In Python, which method runs automatically when an object is created?', options: ['__init__', '__end__', 'create()', 'start()'], answer: 0, why: '__init__ is the constructor.' }] },
      { id: 's3', title: 'Methods and encapsulation', body: [
        'Methods are functions that belong to a class. Encapsulation means keeping data and the code that works on it together, and controlling how outside code can change it, so that objects stay valid.'],
        example: { title: 'Protecting a balance', problem: 'Add a method that stops a bank balance going below zero.', code: 'class Account:\n    def __init__(self, balance):\n        self._balance = balance\n\n    def withdraw(self, amount):\n        if amount <= self._balance:\n            self._balance -= amount\n            return True\n        return False', steps: ['The balance is stored in _balance, signalling it is internal.', 'withdraw checks the rule before changing it.', 'Outside code uses the method instead of editing the balance directly.'] },
        checks: [{ q: 'What is the main purpose of encapsulation?', options: ['Make code run faster', 'Keep data and its rules together and controlled', 'Remove the need for classes', 'Avoid using methods'], answer: 1, why: 'Encapsulation bundles data with the code that manages it and controls access.' }] }
    ],
    summary: ['A class is a blueprint; an object is an instance.', 'The constructor sets initial attributes.', 'Methods and encapsulation keep an object’s data consistent.']
  });

  T.register('uni-cs-processes', {
    intro: 'Operating systems run many tasks at once. Processes and threads are how they organise that work.',
    objectives: ['Define a process and a thread.', 'Describe the main process states.', 'Explain why the OS schedules processes.'],
    sections: [
      { id: 's1', title: 'Programs and processes', body: [
        'A program is a file of instructions stored on disk. A process is a program that is running, together with its memory, open files and current state.',
        'Opening the same program twice creates two separate processes.'],
        terms: [{ term: 'Process', meaning: 'A running instance of a program with its own memory space.' }, { term: 'Program', meaning: 'A passive set of instructions stored on disk.' }],
        checks: [{ q: 'What is a process?', options: ['A file on disk', 'A running instance of a program', 'A type of memory chip', 'A network protocol'], answer: 1, why: 'A process is a program in execution.' }] },
      { id: 's2', title: 'Threads', body: [
        'A thread is the smallest unit of execution inside a process. A process can contain several threads that share the same memory, so they can cooperate easily, but they must be careful not to change shared data at the same time.'],
        example: { title: 'A web browser', problem: 'How might a browser use threads?', steps: ['One thread draws the page on screen.', 'Another thread downloads images from the network.', 'Both share the same process, so the page stays responsive while downloads continue.'] },
        terms: [{ term: 'Thread', meaning: 'A unit of execution within a process; threads in one process share memory.' }],
        checks: [{ q: 'What do threads of the same process share?', options: ['Nothing', 'The same memory space', 'A separate CPU each', 'Different programs'], answer: 1, why: 'Threads inside one process share its memory and resources.' }] },
      { id: 's3', title: 'Process states and scheduling', body: [
        'A process moves between states: new, ready (waiting for the CPU), running, waiting (blocked for input or output) and terminated. The scheduler decides which ready process runs next and for how long, which makes one CPU appear to run many programs at once.'],
        example: { title: 'Following one process', problem: 'A process asks to read a file from disk. What happens?', steps: ['It was running; it asks for disk data and moves to the waiting state.', 'The scheduler gives the CPU to another ready process.', 'When the disk finishes, the first process returns to ready, then runs again.'] },
        checks: [{ q: 'A process is waiting for disk input. Which state is it in?', options: ['Running', 'Ready', 'Waiting', 'New'], answer: 2, why: 'Blocked on input or output means the waiting state.' }] }
    ],
    summary: ['A process is a running program; threads live inside processes.', 'Processes move between ready, running and waiting.', 'The scheduler shares CPU time between them.']
  });

  // ---------- UNIVERSITY: AI ----------
  T.register('uni-ai-perceptron', {
    intro: 'The perceptron is the simplest artificial neuron and the starting point for neural networks.',
    objectives: ['Compute a perceptron’s output.', 'Describe the perceptron learning rule.', 'Explain why a single perceptron cannot solve XOR.'],
    sections: [
      { id: 's1', title: 'How a perceptron decides', body: [
        'A perceptron multiplies each input by a weight, adds the results and a bias, and then applies a threshold. If the total is above zero it outputs 1, otherwise 0.'],
        terms: [{ term: 'Weight', meaning: 'A number that sets how much an input matters.' }, { term: 'Bias', meaning: 'A number added to shift the decision threshold.' }],
        example: { title: 'An AND gate', problem: 'Weights w1 = 1, w2 = 1 and bias = −1.5. Find the output for inputs (1, 1) and (1, 0).', steps: ['For (1, 1): 1×1 + 1×1 − 1.5 = 0.5, which is above 0, so output 1.', 'For (1, 0): 1×1 + 0×1 − 1.5 = −0.5, below 0, so output 0.', 'This matches the AND rule.'] },
        checks: [{ q: 'Weights 2 and 2, bias −3, inputs (1, 1). What is the output?', options: ['0', '1', '−1', '4'], answer: 1, why: '2 + 2 − 3 = 1, which is above 0, so the output is 1.' }] },
      { id: 's2', title: 'Learning from mistakes', body: [
        'The perceptron learns by adjusting weights after each wrong answer: new weight = old weight + learning rate × (target − output) × input. If the output was too low, weights on active inputs go up; if too high, they go down.'],
        example: { title: 'One update', problem: 'Learning rate 0.1, input x = 1, target 1, output 0. How does the weight change?', steps: ['Error = target − output = 1 − 0 = 1.', 'Change = 0.1 × 1 × 1 = 0.1.', 'The weight increases by 0.1.'] },
        checks: [{ q: 'When does the perceptron change its weights?', options: ['Only when its output is wrong', 'After every correct answer', 'Never', 'Only at the start'], answer: 0, why: 'If target equals output, the error is zero and nothing changes.' }] },
      { id: 's3', title: 'Limits of one perceptron', body: [
        'A single perceptron can only separate data with a straight line, called linear separability. The XOR function cannot be separated by one line, so one perceptron fails. Stacking neurons in layers solves this and leads to multilayer neural networks.'],
        checks: [{ q: 'Why can one perceptron not learn XOR?', options: ['XOR is not linearly separable', 'XOR has too many inputs', 'Weights cannot be negative', 'Bias must be zero'], answer: 0, why: 'No single straight line can separate XOR’s outputs.' }] }
    ],
    summary: ['Output = threshold of (weighted sum + bias).', 'Weights are updated only on mistakes.', 'One perceptron handles only linearly separable problems.']
  });

  T.register('uni-ai-classification', {
    intro: 'Classification models learn to put items into categories, such as spam or not spam.',
    objectives: ['Explain supervised classification.', 'Describe training and test data.', 'Calculate accuracy, precision and recall.'],
    sections: [
      { id: 's1', title: 'What classification is', body: [
        'In supervised learning, a model learns from examples that already have labels. In classification, the label is a category, for example spam or not spam, or a type of crop disease.'],
        terms: [{ term: 'Label', meaning: 'The correct category attached to a training example.' }, { term: 'Feature', meaning: 'A measurable property used as input to the model.' }],
        checks: [{ q: 'Which task is classification?', options: ['Predicting tomorrow’s temperature', 'Deciding whether an M-Pesa message is fraud or genuine', 'Estimating a house price', 'Forecasting rainfall in mm'], answer: 1, why: 'Fraud or genuine is a category. The others predict numbers.' }] },
      { id: 's2', title: 'Training and testing', body: [
        'Data is split into training data, used to fit the model, and test data, used to measure how well it works on examples it has never seen. Testing on training data would hide overfitting, where a model memorises instead of learning patterns.'],
        terms: [{ term: 'Overfitting', meaning: 'When a model performs well on training data but poorly on new data.' }],
        checks: [{ q: 'Why do we keep separate test data?', options: ['To train faster', 'To measure performance on unseen data', 'To increase the number of features', 'To remove labels'], answer: 1, why: 'Unseen data shows whether the model truly generalises.' }] },
      { id: 's3', title: 'Accuracy, precision and recall', body: [
        'Accuracy is the share of all predictions that are correct. Precision is the share of predicted positives that are truly positive. Recall is the share of real positives that the model finds.'],
        example: { title: 'Spam filter', problem: 'Of 100 emails, 20 are spam. The filter flags 25 as spam, and 15 of those really are spam. Find precision and recall.', steps: ['Precision = 15 / 25 = 0.60.', 'Recall = 15 / 20 = 0.75.', 'The filter finds most spam but also flags some good emails.'] },
        checks: [{ q: 'A model flags 10 emails as spam; 8 are really spam. What is its precision?', options: ['0.2', '0.8', '8', '1.25'], answer: 1, why: 'Precision = correct positives ÷ predicted positives = 8 ÷ 10 = 0.8.' }] }
    ],
    summary: ['Classification predicts categories from labelled examples.', 'Always test on unseen data.', 'Precision and recall describe different kinds of mistakes.']
  });

  // ---------- UNIVERSITY: BUSINESS ----------
  T.register('uni-bus-balance-sheet', {
    intro: 'A balance sheet is a snapshot of what a business owns, owes and what is left for the owners.',
    objectives: ['State the accounting equation.', 'Separate assets, liabilities and equity.', 'Prepare a simple balance sheet.'],
    sections: [
      { id: 's1', title: 'The accounting equation', body: [
        'Every balance sheet follows one rule: Assets = Liabilities + Equity. Assets are what the business owns. Liabilities are what it owes to others. Equity is the owners’ share, what remains after liabilities are subtracted from assets.'],
        terms: [{ term: 'Asset', meaning: 'A resource the business owns that has value.' }, { term: 'Liability', meaning: 'An amount the business owes.' }, { term: 'Equity', meaning: 'Assets minus liabilities; the owners’ stake.' }],
        checks: [{ q: 'Which equation is correct?', options: ['Assets = Liabilities − Equity', 'Assets = Liabilities + Equity', 'Equity = Assets + Liabilities', 'Liabilities = Assets + Equity'], answer: 1, why: 'The accounting equation is Assets = Liabilities + Equity.' }] },
      { id: 's2', title: 'Current and non-current items', body: [
        'Current assets, such as cash and stock, will be used or turned into cash within a year. Non-current assets, such as equipment and buildings, last longer. Liabilities are split in the same way: short-term bills versus long-term loans.'],
        checks: [{ q: 'Which is a current asset?', options: ['A delivery van', 'Cash in the till', 'A shop building', 'A 5-year loan'], answer: 1, why: 'Cash is expected to be used or collected within one year.' }] },
      { id: 's3', title: 'Preparing a simple balance sheet', body: [
        'List assets, then liabilities, then equity, and confirm that the two sides match.'],
        example: { title: 'A small shop', problem: 'A shop has cash KSh 50,000, stock KSh 150,000 and equipment KSh 300,000. It owes a bank loan of KSh 200,000. Find the owner’s equity.', steps: ['Total assets = 50,000 + 150,000 + 300,000 = KSh 500,000.', 'Liabilities = KSh 200,000.', 'Equity = 500,000 − 200,000 = KSh 300,000.', 'Check: 200,000 + 300,000 = 500,000, so the sheet balances.'] },
        checks: [{ q: 'A business has assets of KSh 800,000 and liabilities of KSh 350,000. What is its equity?', options: ['KSh 1,150,000', 'KSh 450,000', 'KSh 350,000', 'KSh 800,000'], answer: 1, why: 'Equity = 800,000 − 350,000 = KSh 450,000.' }] }
    ],
    summary: ['Assets = Liabilities + Equity.', 'Current items are used within a year; non-current items last longer.', 'Equity is what is left for the owners.']
  });

  // ---------- PROFESSIONAL ----------
  T.register('prof-gd-hierarchy', {
    intro: 'Visual hierarchy guides the viewer’s eye so the most important message is seen first.',
    objectives: ['Explain visual hierarchy.', 'Use size, weight, colour, contrast and space to create it.', 'Review a design for hierarchy problems.'],
    sections: [
      { id: 's1', title: 'Why hierarchy matters', body: [
        'People scan a design before they read it. Hierarchy tells them where to look first, second and third. Without it, every element competes for attention and the message is lost.'],
        terms: [{ term: 'Visual hierarchy', meaning: 'The arrangement of elements to show their order of importance.' }, { term: 'Focal point', meaning: 'The element that draws the eye first.' }],
        checks: [{ q: 'What is the goal of visual hierarchy?', options: ['Use as many fonts as possible', 'Show the order of importance so the eye knows where to go', 'Make everything the same size', 'Fill all empty space'], answer: 1, why: 'Hierarchy directs attention in a deliberate order.' }] },
      { id: 's2', title: 'Tools of hierarchy', body: [
        'Size: bigger elements read as more important. Weight: bold text stands out from regular text. Colour and contrast: a bright or high-contrast element pops against a quiet background. Space: generous white space around an element isolates it and raises its importance. Position: items at the top or left are usually read first.'],
        checks: [{ q: 'Which change makes a headline more dominant?', options: ['Make it smaller', 'Make it larger and bold', 'Give it the same style as the body text', 'Remove the space around it'], answer: 1, why: 'Larger size and heavier weight raise importance.' }] },
      { id: 's3', title: 'Applying it: a poster', body: [
        'Decide the single most important message and make that the focal point. Then rank the rest.'],
        example: { title: 'Event poster', problem: 'Rank the elements of a youth talent show poster.', steps: ['Level 1: the event name, very large and bold.', 'Level 2: date, time and venue, medium size.', 'Level 3: organiser details and ticket price, smaller text.', 'Add space around the title and keep to two typefaces so the order is clear at a glance.'] },
        checks: [{ q: 'On a poster, which information usually gets the largest size?', options: ['Contact email', 'The main event title or message', 'Copyright notice', 'Sponsor fine print'], answer: 1, why: 'The key message should be the focal point.' }] }
    ],
    summary: ['Hierarchy tells the eye where to look first.', 'Use size, weight, colour, contrast, space and position.', 'Decide the main message first, then rank everything else.']
  });

  T.register('prof-dm-intent', {
    intro: 'Search intent is the reason behind a search. Matching it is the key to content that ranks and converts.',
    objectives: ['Name the four types of search intent.', 'Classify keywords by intent.', 'Match content to intent.'],
    sections: [
      { id: 's1', title: 'The four types of intent', body: [
        'Informational: the person wants to learn something. Navigational: they want to reach a specific site. Commercial investigation: they are comparing options before buying. Transactional: they are ready to buy or sign up.'],
        terms: [{ term: 'Search intent', meaning: 'The goal a person has when typing a search.' }],
        checks: [{ q: 'A user searches “best budget smartphones Kenya 2026”. What is the intent?', options: ['Navigational', 'Commercial investigation', 'Transactional only', 'Informational only'], answer: 1, why: 'They are comparing options before deciding what to buy.' }] },
      { id: 's2', title: 'Classifying keywords', body: [
        'Look at the words used. “How to”, “what is” and “guide” signal learning. A brand name signals navigation. “Best”, “review” and “vs” signal comparison. “Buy”, “price” and “order” signal readiness to purchase.'],
        example: { title: 'Sort these keywords', problem: 'Classify each search about a design tool.', steps: ['“how to make a logo for free” – informational.', '“Canva login” – navigational.', '“best logo makers compared” – commercial investigation.', '“buy Canva Pro subscription” – transactional.'] },
        checks: [{ q: '“Buy running shoes online Nairobi” is which intent?', options: ['Informational', 'Navigational', 'Transactional', 'None'], answer: 2, why: 'The word “buy” shows the person is ready to purchase.' }] },
      { id: 's3', title: 'Matching content to intent', body: [
        'A how-to guide suits informational searches, a landing page suits transactional ones, and a comparison article suits commercial investigation. Content that does not match the intent will not satisfy the searcher, even if it is well written.'],
        checks: [{ q: 'Which content best fits “how to start a blog”?', options: ['A product checkout page', 'A step-by-step guide', 'A login page', 'A price list'], answer: 1, why: 'Informational searches are best served by a clear guide.' }] }
    ],
    summary: ['There are four intents: informational, navigational, commercial and transactional.', 'Keyword wording reveals intent.', 'Pick the content type that fits the intent.']
  });

  T.register('prof-cyber-auth', {
    intro: 'Authentication proves that someone is who they claim to be. Learn how it works and how to strengthen it.',
    objectives: ['Name the three authentication factors.', 'Explain multi-factor authentication.', 'Describe good password practice.'],
    sections: [
      { id: 's1', title: 'The three factors', body: [
        'Something you know, such as a password or PIN. Something you have, such as a phone, a bank card or a security key. Something you are, such as a fingerprint or face. A system gets stronger when it combines factors from different groups.'],
        terms: [{ term: 'Authentication', meaning: 'Verifying that a user is who they claim to be.' }],
        checks: [{ q: 'A fingerprint belongs to which factor?', options: ['Something you know', 'Something you have', 'Something you are', 'Something you did'], answer: 2, why: 'Biometrics are something you are.' }] },
      { id: 's2', title: 'Multi-factor authentication', body: [
        'Multi-factor authentication (MFA) needs two or more different factors. A stolen password alone is then not enough to get in. Codes from an authenticator app or a hardware key are stronger than codes sent by SMS, which can be intercepted or redirected through SIM swap fraud.'],
        example: { title: 'Logging in with MFA', problem: 'You enter your password, then a 6-digit code from your authenticator app. Which factors are used?', steps: ['Password: something you know.', 'Authenticator app on your phone: something you have.', 'Two different factors means this is genuine MFA.'] },
        checks: [{ q: 'Which login is multi-factor?', options: ['Password and security question', 'Password and a code from your phone app', 'Two different passwords', 'PIN only'], answer: 1, why: 'A password (know) plus a phone code (have) uses two different factors.' }] },
      { id: 's3', title: 'Good password practice', body: [
        'Use long passwords or passphrases, and a different one for every account. A password manager can store them. Never share one-time codes with anyone: no genuine bank or service will ask for them. Systems should store passwords as salted hashes, never as plain text.'],
        terms: [{ term: 'Hash', meaning: 'A one-way scrambled form of a password that is stored instead of the password itself.' }],
        checks: [{ q: 'Someone phones claiming to be your bank and asks for the code just sent to you. What should you do?', options: ['Read it out quickly', 'Refuse and end the call; they may be a fraudster', 'Send it by SMS', 'Post it online'], answer: 1, why: 'One-time codes must never be shared, because they are the way into your account.' }] }
    ],
    summary: ['Know, have, are: the three factors.', 'MFA combines different factors.', 'Use unique long passwords and never share one-time codes.']
  });
})();
