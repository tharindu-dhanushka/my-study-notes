---
title: "Resolution"
description: "Resolution theorem proving, unification, clause conversion and worked proofs."
sidebar:
  order: 3
---

*IT 3113 – KBS | Theory | Source: KBS 3, slides 1–30.*

## 1. Introduction

**Resolution** is a theorem-proving technique based on **proof by contradiction**. It proves a conclusion from given statements by adding the negation of the conclusion and deriving a contradiction. Resolution operates on CNF or clausal form; **unification** is a key concept.

## 2. Key terminology

| Term | Meaning |
|---|---|
| Literal | Atomic formula or its negation |
| Parent clauses | Two clauses selected for resolution |
| Complementary literals | Opposite-sign literals whose atoms can be unified |
| Unification | Finding substitutions that make expressions match |
| Resolvent | Clause obtained by eliminating one complementary pair and applying substitutions |
| Empty clause (Nil or □) | Contradiction; successful refutation |

General resolution rule:

```text
A ∨ L       B ∨ ¬L
------------------
      A ∨ B
```

For predicates, apply the unifying substitution to the remaining literals too. Example: `¬Student(X) ∨ Learner(X)` and `Student(john)` unify with `X = john` and produce `Learner(john)`.

## 3. Resolution algorithm (slides 3–4)

1. Convert facts into predicate logic and then clausal form.
2. Negate the goal, convert it to clauses and add them to the knowledge base.
3. Select two parent clauses with complementary unifiable literals.
4. Apply substitutions and remove only one complementary pair. Combine remaining literals into the resolvent.
5. If the resolvent is empty, the contradiction proves the original goal. Otherwise add it to the available clauses and repeat.
6. Stop when contradiction is found, no progress is possible, or the predetermined effort limit is reached.

Failure to find Nil within a limited search does not by itself prove the goal false.

## 4. Worked example: Mala is eligible for ADS (slides 5–9)

Facts: Mala is 32, intelligent, good in mathematics and planning but not music. Kamali is 23, shrewd, good in English and history but not mathematics. Anyone intelligent and good in planning OR shrewd and good in mathematics is eligible for ADS.

### Clauses

```text
1. age(mala,32)
2. intelligent(mala)
3. age(kamali,23)
4. shrewd(kamali)
5. good_in(mala,mathematics)
6. good_in(mala,planning)
7. ¬good_in(mala,music)
8. good_in(kamali,english)
9. good_in(kamali,history)
10. ¬good_in(kamali,mathematics)
11. ¬intelligent(X) ∨ ¬good_in(X,planning) ∨ eligible_for(X,ADS)
12. ¬shrewd(X) ∨ ¬good_in(X,mathematics) ∨ eligible_for(X,ADS)
```

The rule has form `(A ∧ B) ∨ (C ∧ D) → E`. Remove implication and apply De Morgan and distribution to get `(¬A ∨ ¬B ∨ E) ∧ (¬C ∨ ¬D ∨ E)`.

### Resolution proof

Negate goal: clause 13 = `¬eligible_for(mala,ADS)`.

| Parent clauses | Resolvent |
|---|---|
| 13, 11 (X = mala) | 14: `¬intelligent(mala) ∨ ¬good_in(mala,planning)` |
| 14, 2 | 15: `¬good_in(mala,planning)` |
| 15, 6 | Nil |

```text
(13) + (11)
      ↓
     (14) + (2)
            ↓
           (15) + (6)
                  ↓
                 Nil
```

Therefore Mala is eligible for ADS. Not every given fact is necessary for the proof.

## 5. Worked exercise 1: John is happy (slides 10–17)

Anyone passing history and winning the lottery is happy. Anyone who studies or is lucky passes all exams. John did not study but is lucky. Lucky people win the lottery.

```text
1. ¬pass(X,history) ∨ ¬win(X,lottery) ∨ happy(X)
2. ¬study(X) ∨ pass(X,Y)
3. ¬lucky(X) ∨ pass(X,Y)
4. ¬study(john)
5. lucky(john)
6. ¬lucky(X) ∨ win(X,lottery)
7. ¬happy(john)                  [negated goal]
```

| Parents | Resolvent |
|---|---|
| 7, 1 | 8: `¬pass(john,history) ∨ ¬win(john,lottery)` |
| 8, 6 | 9: `¬pass(john,history) ∨ ¬lucky(john)` |
| 9, 3 (X = john, Y = history) | 10: `¬lucky(john)` |
| 10, 5 | Nil |

Duplicate literals can be collapsed. The lecture proof leaves X in some intermediate lines; the instantiated form above makes the substitutions explicit.

## 6. Worked exercise 2: John and Mary (slides 18–26)

Facts: anyone Mary loves is a football star; students who do not pass do not play; John is a student; students who do not study do not pass; people who do not play are not football stars.

```text
1. ¬loves(mary,X) ∨ football_star(X)
2. ¬student(X) ∨ pass(X) ∨ ¬play(X)
3. student(john)
4. ¬student(X) ∨ study(X) ∨ ¬pass(X)
5. play(X) ∨ ¬football_star(X)
```

Goal: `¬study(john) → ¬loves(mary,john)`.

Negation: `¬study(john) ∧ loves(mary,john)`. Split into 6 = `¬study(john)` and 7 = `loves(mary,john)`.

| Parents | Resolvent |
|---|---|
| 6, 4 | 8: `¬student(john) ∨ ¬pass(john)` |
| 8, 2 | 9: `¬student(john) ∨ ¬play(john)` |
| 9, 5 | 10: `¬student(john) ∨ ¬football_star(john)` |
| 10, 1 | 11: `¬student(john) ∨ ¬loves(mary,john)` |
| 11, 3 | 12: `¬loves(mary,john)` |
| 12, 7 | Nil |

## 7. Remaining lecture exercises (slides 27–30)

- **Anna likes tea:** Anna likes all drinks; anything drunk without poisoning is a drink; Bob drinks tea and is alive; Clara drinks everything Bob drinks. The intended proof needs alive to imply not poisoned in the relevant sense, which is not explicitly supplied. State this assumption rather than silently adding a fact.
- **Alice is happy:** travelling abroad and learning skills imply happiness; saving money or sponsorship allows travel; Alice is sponsored but did not save; sponsored people learn skills. Proof chain: sponsored → travels and learns → happy. For a resolution proof, negate happy and resolve backward through both rules to `¬sponsored(alice)`, then resolve with sponsorship.
- **Emma is wealthy:** starting a business and earning profit imply wealth; hard work or luck allows starting a business; Emma is lucky but did not work hard; luck implies profit. Same pattern: lucky → business and profit → wealthy.
- **Kavya is not an artist:** artists paint every picture; anyone painting a picture is creative; anyone studying law is not creative; enrolled people either study or teach their course; Kavya enrolls in law; sunset is a picture. As written, enrollment does not establish studying rather than teaching. The conclusion needs an additional premise excluding the teaching alternative. Do not claim Nil without it.

## 8. Possible examination questions

1. Define resolution, unification, complementary literals and resolvent.
2. Explain the resolution algorithm and why the goal is negated.
3. Convert the ADS eligibility rule into clauses and prove Mala's eligibility.
4. Prove John is happy using a resolution graph.
5. Negate a conditional goal and prove the John/Mary example.
6. Solve Alice and Emma exercises using numbered clauses.

## 9. Quick revision summary

- Convert facts to clauses, negate goal, unify, resolve and repeat.
- Remove one complementary pair per resolution step.
- Apply substitutions consistently; keep unrelated remaining literals.
- Nil means contradiction and establishes the original goal.
- A missing premise cannot be replaced by an unsupported assumption.
