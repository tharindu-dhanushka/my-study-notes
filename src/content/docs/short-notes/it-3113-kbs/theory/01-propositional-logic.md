---
title: "Propositional Logic"
description: "Propositions, truth tables, logical equivalence, CNF and DNF."
sidebar:
  order: 1
---

*IT 3113 – KBS | Theory | Source: KBS 1, slides 1–24.*

## 1. Introduction

**Propositional logic** is formal logic that represents knowledge using propositions. AI systems use it to store and manipulate facts.

Applications: knowledge representation, automated reasoning, problem solving and planning, decision making, natural language processing, game theory and multi-agent systems.

## 2. Propositions

- **Proposition:** a statement that is either true or false, but not both.
- **Atomic proposition:** a simple proposition that cannot be divided into simpler statements.
- **Compound proposition:** atomic propositions combined using logical connectives.
- **Truth table:** lists the truth values for every possible assignment of elementary propositions.

Examples: `10 > 15` is a false proposition; “It is sunny today” is a proposition. Commands, questions and exclamations are not propositions.

Let P = it is raining; Q = the road is wet. `P ∧ Q` means both statements hold.

## 3. Logical connectives and truth tables

| Connective | Symbol | When true |
|---|---|---|
| Disjunction (OR) | ∨ | At least one operand true |
| Conjunction (AND) | ∧ | Both true |
| Negation (NOT) | ¬ | Operand false |
| Conditional | → | Except when antecedent true and consequent false |
| Biconditional (IFF) | ↔ | Both operands have the same truth value |

| P | Q | ¬P | P ∨ Q | P ∧ Q | P → Q | P ↔ Q |
|---|---|---|---|---|---|---|
| T | T | F | T | T | T | T |
| T | F | F | T | F | F | F |
| F | T | T | T | F | T | F |
| F | F | T | F | F | T | T |

Examples: server or backup online (OR); server online and database connected (AND); server not online (NOT); if it rains then the road is wet (conditional); website accessible iff server online (biconditional).

## 4. Classification of formulas

| Type | Definition | Example |
|---|---|---|
| Tautology | True for every interpretation | `P ∨ ¬P` |
| Contradiction | False for every interpretation | `P ∧ ¬P` |
| Contingency | True for some and false for others | `P ∧ Q` |

## 5. Well-formed formula (WFF)

A **WFF** obeys the syntax of logic. Truth symbols T/F and propositional variables are WFFs. Negation of a WFF, combinations of WFFs using connectives, and properly parenthesized WFFs are also WFFs. Variables are represented by uppercase letters in the lecture.

## 6. Logical equivalence

**A ≡ B** means A and B have identical truth values for every assignment. They are interchangeable. For example, the truth table above shows that `¬P ∨ Q ≡ P → Q` (T, F, T, T). Also `¬P ≡ ¬P ∨ (Q ∧ ¬Q)` because `Q ∧ ¬Q ≡ F`.

### Basic equivalence rules

| Rule | Equivalence |
|---|---|
| Double negation | `¬¬P ≡ P` |
| Identity | `P ∨ F ≡ P`; `P ∧ T ≡ P` |
| Domination | `P ∨ T ≡ T`; `P ∧ F ≡ F` |
| Idempotent | `P ∨ P ≡ P`; `P ∧ P ≡ P` |
| Complement | `P ∨ ¬P ≡ T`; `P ∧ ¬P ≡ F` |
| Commutative | `P ∨ Q ≡ Q ∨ P`; `P ∧ Q ≡ Q ∧ P` |
| Associative | `(P ∨ Q) ∨ R ≡ P ∨ (Q ∨ R)`; similarly for ∧ |
| Implication | `P → Q ≡ ¬P ∨ Q` |
| Contrapositive | `P → Q ≡ ¬Q → ¬P` |
| Biconditional | `P ↔ Q ≡ (P → Q) ∧ (Q → P) ≡ (P ∧ Q) ∨ (¬P ∧ ¬Q)` |
| De Morgan | `¬(P ∧ Q) ≡ ¬P ∨ ¬Q`; `¬(P ∨ Q) ≡ ¬P ∧ ¬Q` |
| Distributive | `P ∨ (Q ∧ R) ≡ (P ∨ Q) ∧ (P ∨ R)`; `P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R)` |

### Worked simplifications (slides 19–20)

1. `¬(P ∧ Q) ∨ (P ∧ Q) ≡ T` (complement).
2. `(P ∨ Q) ∧ (P ∨ ¬Q) ≡ P ∨ (Q ∧ ¬Q) ≡ P`.
3. `(P ∧ Q) ∨ (P ∧ ¬Q) ≡ P ∧ (Q ∨ ¬Q) ≡ P`.
4. `(P → Q) ∧ (P → ¬Q) ≡ (¬P ∨ Q) ∧ (¬P ∨ ¬Q) ≡ ¬P`.
5. `(P ∧ Q) ∨ (¬P ∧ Q) ∨ (P ∧ ¬Q) ≡ Q ∨ (P ∧ ¬Q) ≡ P ∨ Q`.

## 7. Normal forms

A **literal** is an atomic proposition or its negation.

| CNF | DNF |
|---|---|
| Conjunctive Normal Form | Disjunctive Normal Form |
| AND of clauses (OR of literals) | OR of terms (AND of literals) |
| `(P ∨ ¬Q) ∧ (¬P ∨ R)` | `(P ∧ ¬Q) ∨ (¬P ∧ R)` |

Remove implications, move negations inward and distribute OR over AND for CNF or AND over OR for DNF.

Practice solutions derived from slide 23:

| Formula | CNF | DNF |
|---|---|---|
| `¬(P ∧ Q) ∨ R` | `¬P ∨ ¬Q ∨ R` | `¬P ∨ ¬Q ∨ R` |
| `(P ∨ Q) → R` | `(¬P ∨ R) ∧ (¬Q ∨ R)` | `(¬P ∧ ¬Q) ∨ R` |
| `P ∧ (Q ∨ (R ∧ ¬P))` | `P ∧ Q` | `P ∧ Q` |
| `¬(P → (Q ∨ R))` | `P ∧ ¬Q ∧ ¬R` | `P ∧ ¬Q ∧ ¬R` |

## 8. Limitations

Cannot directly express all, some or none over objects; limited expressive power; treats statements as wholes without accessing their internal properties.

## 9. Possible examination questions

1. Define proposition, atomic proposition and compound proposition with examples.
2. Construct truth tables for all five connectives.
3. Distinguish tautology, contradiction and contingency.
4. Prove `P → Q ≡ ¬P ∨ Q` using a truth table.
5. Simplify the five lecture expressions and convert formulas to CNF and DNF.
6. Explain limitations of propositional logic.

## 10. Quick revision summary

- Proposition = true or false; WFF = syntactically valid formula.
- Conditional is false only for T → F; IFF is true for equal truth values.
- Equivalence means identical truth tables.
- CNF = AND of ORs; DNF = OR of ANDs.
- Memorize De Morgan, implication and distribution rules.
