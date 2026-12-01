---
title: "Expert Systems"
description: "Expert system components, inference, architectures, characteristics and limitations."
sidebar:
  order: 5
---

*IT 3113 – KBS | Theory | Source: KBS 5, slides 1–42.*

## 1. Introduction

An **expert system** is a set of programs that manipulates encoded knowledge to solve problems in a specialized domain, normally requiring human expertise. Expert systems emerged as university research systems in the early 1970s and became commercial products and research tools.

- Knowledge comes from experts, texts, journal articles and databases.
- Knowledge is encoded for inference, continually tested and refined.
- Domains: law, chemistry, biology, engineering, manufacturing, aerospace, military operations and finance.

## 2. Components of an expert system

The architecture on slide 5 includes:

| Component | Purpose |
|---|---|
| I/O interface | Communicates with the user through menus or restricted language, prompts and specialized vocabulary. |
| Knowledge base | Stores domain facts and rules. |
| Editor | Adds, deletes outdated and modifies rules. |
| Inference engine | Applies knowledge to inputs and derives conclusions. |
| Working memory | Holds current facts and intermediate results. |
| Explanation module | Explains how or why the system reasons. |
| Case history file | Stores case history. |
| Learning module | Supports learning and knowledge refinement. |

Simplified architecture (slide 5):

```text
User <--> I/O interface <--> Inference engine <--> Working memory
                |                    |
        Explanation module      Knowledge base
                                      |
                               Editor / Learning module
                         (Case history file also included)
```

Building a knowledge base requires careful planning, accounting and organization of knowledge structures, followed by thorough **validation and verification**. These operations remain difficult.

## 3. Inference process

The inference engine accepts user inputs and answers to questions. It repeatedly performs the **match–select–execute cycle**:

1. **Match:** compare working memory with facts and rules in the knowledge base. Place matching rules in the **conflict set**.
2. **Select:** choose one rule from the conflict set. Possible criteria: most recent use, condition specificity (number of conjuncts on the left), smallest rule number.
3. **Execute:** perform the right-hand side (action) of the chosen rule.
4. Repeat until no new rules can enter the conflict set, or the search is stopped.

Execution can add facts to working memory, request more information from the user or stop the search.

### Explanation: HOW vs WHY

| Query | Explanation |
|---|---|
| HOW? | Trace and display the chain of rules fired to reach a conclusion. |
| WHY? | Explain why requested information is necessary for the next reasoning step. |

Explanations help users assess reasoning and increase confidence.

## 4. Features of expert systems

- Use **knowledge rather than data**, often heuristic (experience-based) rather than algorithmic.
- Knowledge is separate from the control program: update knowledge without recompiling control code.
- An **expert system shell** is a reusable control program that can be loaded with different knowledge bases.
- Explain conclusions and requests for information.
- Use symbolic representations (rules, networks, frames) and symbolic computation.
- Use **meta-knowledge**: knowledge about their own capabilities and knowledge limits.

## 5. Expert system architectures

### Rule-based architecture

Most common architecture in the lecture. Knowledge is encoded as **production rules**:

```text
IF condition_1 AND condition_2 AND condition_3
THEN action
```

The left-hand side is the **antecedent/condition**; the right-hand side is the **conclusion/action**. Each rule represents a small chunk of domain knowledge. Rules can form inference chains. Matching facts support the conditions, allowing the conclusion to be accepted.

Lecture example: IF temperature is greater than 200 degrees AND water level is low THEN open the safety valve (illustrative rule, not operating guidance).

| Forward chaining | Backward chaining |
|---|---|
| Starts with known facts. | Starts with a goal. |
| Fires rules whose premises are satisfied. | Works backward through rules into subgoals. |
| Adds conclusions to known facts. | Checks facts needed to prove the goal. |
| Data-driven reasoning. | Goal-driven reasoning. |

Example (illustration): Given A, A → B and B → C, forward chaining derives B then C. Backward chaining starts at C, requires B, then checks A.

Rule selection involves matching current facts against domain knowledge or rule variables and choosing candidates by criteria. Inference can be interactive: users supply required inputs.

### Semantic network architecture

- Hierarchical graph of objects and relationships; class members inherit characteristics.
- Inheritance is a form of **default reasoning**, reducing repeated storage and supporting inference.
- Not a common standalone representation for standard expert systems in the lecture; used in natural language, computer vision or combined representations.
- **CASNET (Causal Associational Network):** Rutgers University system for glaucoma diagnosis and treatment recommendations; traverses plausible cause–effect paths.

### Frame architecture

- Frames group related knowledge: object/concept name, attributes, values and optional procedures.
- Information is stored in **slots and slot facets**. Frames are commonly linked as a network.
- Example: **PIP (Present Illness Program)**, developed at MIT.

### Decision tree architecture

- Stores knowledge in a top-to-bottom tree.
- Initial/intermediate nodes are attributes; branches are attribute values or groups of values; terminal (leaf) nodes identify objects.
- Choose discriminating attributes; group permissible values into separable sets.
- Construct using a tree-building editor or learning module. Add nodes/branches when further discrimination is needed.

### Blackboard system architecture

Uses **opportunistic reasoning**: forward or backward direction may be chosen dynamically at each stage.

| Component | Role |
|---|---|
| Blackboard | Central global repository containing input, hypotheses/partial solutions and final solution; may be hierarchical. |
| Knowledge sources (KSs) | Independent specialized modules read relevant blackboard data and write partial results back; communicate through the blackboard. |
| Control component (scheduler/monitor) | Monitors changes and selects a ready knowledge source using heuristics or predefined strategy. |

### Neural network architecture

A network of simple processing elements (nodes), modeled on neurons. Knowledge is distributed through connections and **weighted links**. Weights enhance or inhibit inputs; the node sums them. In the lecture's threshold model, the node produces output when the sum exceeds threshold T.

```text
x₁ --w₁--\
x₂ --w₂---> [Weighted sum] --> [Threshold T] --> Output
x₃ --w₃--/
```

Weighted sum = Σ(wᵢ × xᵢ). Output is passed to other nodes or used as a response.

## 6. Characteristics and modern expert systems

Traditional desired characteristics: **high performance, understandable interaction, reliability and high responsiveness**.

| Modern characteristic | Meaning |
|---|---|
| Hybrid intelligence | Combines symbolic rules with ML/deep learning. |
| Big data integration | Real-time databases, IoT sensors and APIs. |
| Improved knowledge acquisition | ML extracts knowledge and refines rules, addressing the acquisition bottleneck. |
| Enhanced user interfaces | NLP and graphical interfaces for non-experts. |
| Explainable AI (XAI) | Transparency, trust and accountability, especially in healthcare and finance. |
| Scalability and adaptability | Cloud access and ability to handle changing environments. |

## 7. Need, advantages and limitations

**Need:** large knowledge storage, efficiency with correct updated knowledge, combined domain expertise, consistency unaffected by human emotions/fatigue, consideration of available facts, and security (listed as a desired benefit in the lecture).

**Advantages:** reproducibility, fewer mistakes with correct knowledge, fast responses, use in risky environments, steady performance.

**Limitations:** incorrect knowledge can produce wrong responses; limited human-like creativity; high implementation and maintenance costs; difficult knowledge acquisition; separate domain-specific systems needed.

:::note
The lecture describes high security, memory capacity and reliability as benefits. These are not unconditional guarantees: actual performance depends on implementation and knowledge quality.
:::

## 8. Possible examination questions

1. Define an expert system and draw its components.
2. Explain the match–select–execute cycle and conflict set.
3. Compare forward and backward chaining with an example.
4. Distinguish HOW and WHY queries.
5. Explain expert system shells and meta-knowledge.
6. Describe all six expert system architectures and the components of a blackboard system.
7. Explain modern characteristics, advantages and limitations of expert systems.

## 9. Quick revision summary

- Expert system = specialized knowledge + inference engine + user interaction.
- Match → conflict set → select → execute → repeat.
- HOW explains the rule chain; WHY explains a request.
- Rule-based, semantic network, frame, decision tree, blackboard and neural network architectures.
- Shell = reusable control program; meta-knowledge = knowledge about knowledge.
- Correct knowledge, verification and maintenance are essential.
