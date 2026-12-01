---
title: "Predicate Logic"
description: "Predicates, quantifiers, translation and conversion to clausal form."
sidebar:
  order: 2
---

*IT 3113 – KBS | Theory | Source: KBS 2, slides 1–43.*

## 1. Why predicate logic?

Propositional logic cannot represent every assertion or relationship. For example, “X is greater than 1” has no fixed truth value until X is specified.

A **predicate** is a verb phrase template that describes an object's property or a relationship among objects. Examples: `is_blue(car)`, `is_blue(sky)`, `is_blue(cover)`.

A predicate with free variables becomes a proposition when values are assigned or the variables are quantified. The **universe of discourse** is the set of objects of interest (domain of variables), such as integers, real numbers, cars in a parking lot or students in a classroom.

## 2. Components of predicate expressions

| Component | Meaning | Example |
|---|---|---|
| Constant | Specific object | `john`, `sri_lanka` |
| Variable | Unspecified object | `X`, `Y` |
| Predicate | Property or relation; true/false | `Student(X)`, `Teaches(X,Y)` |
| Function | Maps objects to another object | `MotherOf(X)` |
| Connective | Combines formulas | ¬, ∧, ∨, →, ↔ |
| Quantifier | Generalizes over objects | ∀, ∃ |

A unary predicate has one argument; higher-arity predicates express relationships between multiple objects.

## 3. Quantifiers

| Universal | Existential |
|---|---|
| `∀X P(X)` | `∃X P(X)` |
| For all / each / every X | At least one X |
| All cars have wheels (domain: cars) | Someone loves you (domain: living creatures) |

### Standard quantifier–connective pairing

- All P are Q: `∀X (P(X) → Q(X))`.
- Some P are Q: `∃X (P(X) ∧ Q(X))`.

`∀X (Man(X) ∧ Mortal(X))` incorrectly says everything is a man and mortal. `∃X (Student(X) → Hardworking(X))` may be true merely because a non-student exists. Use implication for the universal restriction and conjunction for the existential restriction.

### Special cases

| Sentence | Formula |
|---|---|
| No X is Y | `∀x (X(x) → ¬Y(x))` |
| Not all X are Y | `¬∀x (X(x) → Y(x)) ≡ ∃x (X(x) ∧ ¬Y(x))` |
| Only X are Y | `∀x (Y(x) → X(x))` |
| P unless Q | `¬Q → P` |
| The only X is a | `∀x (X(x) → x = a)` (lecture form; to assert existence also include `X(a)`) |

**Order and scope:** quantifiers nearest the atomic formula are applied first. `∃Y ∀X P(X,Y)` means there is one Y for which P holds for every X. Do not swap mixed quantifiers indiscriminately.

## 4. Translating natural language

1. Identify objects (constants or variables).
2. Identify properties and relations (predicates).
3. Identify quantifier words: all, every, any, no; some, a certain, at least one.
4. Assemble a WFF with correct scope and pairing.

| Sentence | Predicate logic |
|---|---|
| Mathan is a man | `Man(mathan)` |
| All men are mortal | `∀X (Man(X) → Mortal(X))` |
| Some students are hardworking | `∃X (Student(X) ∧ Hardworking(X))` |
| John teaches Mary | `Teaches(john,mary)` |
| Every lecturer has a student | `∀X (Lecturer(X) → ∃Y (Student(Y) ∧ Has(X,Y)))` |
| No bird can swim | `∀X (Bird(X) → ¬Swim(X))` |
| Only students may enter the lab | `∀X (Enter(X,lab) → Student(X))` |
| John's mother is a doctor | `Doctor(MotherOf(john))` |

### Practice translations (derived from lecture exercises)

| Sentence | Formula |
|---|---|
| John gives the book to Mary | `Gives(john,book,mary)` |
| Some lecturers are researchers | `∃X (Lecturer(X) ∧ Researcher(X))` |
| No student who cheats passes | `∀X ((Student(X) ∧ Cheats(X)) → ¬Passes(X))` |
| John likes everyone who likes Mary | `∀X (Likes(X,mary) → Likes(john,X))` |
| Rajah is a student but does not study | `Student(rajah) ∧ ¬Studies(rajah)` |
| Ramya is neither pretty nor intelligent | `¬Pretty(ramya) ∧ ¬Intelligent(ramya)` |
| Everyone has a mother | `∀X (Person(X) → ∃Y MotherOf(Y,X))` |
| Sita hates everything Ravanan likes | `∀X (Likes(ravanan,X) → Hates(sita,X))` |
| There is a course every department student must take | `∃Y (Course(Y) ∧ ∀X (DepartmentStudent(X) → MustTake(X,Y)))` |

## 5. Clausal form

Resolution provers and Prolog-style inference require a uniform clause structure rather than arbitrary nested formulas. A clause is a disjunction of literals; a clause set represents their conjunction. (General CNF clauses are not all executable Prolog rules.)

### Seven-step conversion pipeline

| Step | Action |
|---|---|
| 1 | Represent sentence in predicate logic |
| 2 | Remove implication and biconditional |
| 3 | Move negation inward |
| 4 | Skolemization: remove existential quantifiers |
| 5 | Move universal quantifiers outward |
| 6 | Convert to CNF |
| 7 | Drop universal quantifiers and split into clauses |

### Step 2–3: equivalences

- `P → Q ≡ ¬P ∨ Q`
- `P ↔ Q ≡ (¬P ∨ Q) ∧ (¬Q ∨ P)`
- `¬¬P ≡ P`
- `¬(P ∧ Q) ≡ ¬P ∨ ¬Q`
- `¬(P ∨ Q) ≡ ¬P ∧ ¬Q`
- `¬∀x P(x) ≡ ∃x ¬P(x)`
- `¬∃x P(x) ≡ ∀x ¬P(x)`

Negations must apply only to atomic predicates.

### Step 4: Skolemization

Replace existential variables with fresh witnesses:

- Outside universal scope: new **Skolem constant**, e.g. `∃x P(x)` becomes `P(c1)`.
- Inside universal scope: new **Skolem function** depending on the universally quantified variables, e.g. `∀x ∃y P(x,y)` becomes `∀x P(x,f(x))`.

Lecture example: `∀x (Person(x) → ∃y MotherOf(y,x))` becomes `∀x (¬Person(x) ∨ MotherOf(m(x),x))`.

Skolemization preserves satisfiability for resolution; it is not ordinary logical equivalence in the original vocabulary.

### Steps 5–7

Move remaining universal quantifiers to the front (rename variables if needed to avoid capture). Distribute OR over AND: `P ∨ (Q ∧ R) ≡ (P ∨ Q) ∧ (P ∨ R)`. Drop universal quantifiers because clause variables are implicitly universal. Split at top-level AND.

## 6. Worked example (final lecture slide)

Every student who does not study fails some exam.

```text
1. ∀x (Student(x) ∧ ¬Studies(x) → ∃y (Exam(y) ∧ Fails(x,y)))
2. ∀x (¬(Student(x) ∧ ¬Studies(x)) ∨ ∃y (Exam(y) ∧ Fails(x,y)))
3. ∀x ((¬Student(x) ∨ Studies(x)) ∨ ∃y (Exam(y) ∧ Fails(x,y)))
4. ∀x ((¬Student(x) ∨ Studies(x)) ∨ (Exam(e(x)) ∧ Fails(x,e(x))))
5. Universal quantifier already at front.
6. ∀x [(¬Student(x) ∨ Studies(x) ∨ Exam(e(x)))
       ∧ (¬Student(x) ∨ Studies(x) ∨ Fails(x,e(x))) ]
7. Clauses:
   ¬Student(x) ∨ Studies(x) ∨ Exam(e(x))
   ¬Student(x) ∨ Studies(x) ∨ Fails(x,e(x))
```

The same Skolem function `e(x)` appears in both clauses because both refer to the same exam witness.

## 7. Possible examination questions

1. Explain why predicate logic is more expressive than propositional logic.
2. Define universe of discourse, predicate, constant and function.
3. Compare universal and existential quantifiers with examples.
4. Translate “Only postgraduate students may access the research lab” and “Every employee has a manager.”
5. Explain Skolem constants versus Skolem functions.
6. List the seven steps and convert the final lecture example into clauses.

## 8. Quick revision summary

- ∀ = every; ∃ = at least one. Scope and order matter.
- All P are Q uses implication; some P are Q uses conjunction.
- Negating a quantifier swaps ∀ and ∃ and negates its scope.
- Remove arrows, push negations inward, Skolemize, move universals, distribute, split.
- Remaining clause variables are implicitly universal.
