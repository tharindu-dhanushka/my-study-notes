---
title: "Structured Knowledge"
description: "Semantic networks, property inheritance, partitioned nets, frames and scripts."
sidebar:
  order: 4
---

*IT 3113 – KBS | Theory | Source: KBS 4, slides 1–45.*

## 1. Why structure knowledge?

Independent clauses work well for simple facts and small knowledge bases. Adding facts and searching clauses with chaining or resolution is straightforward. Large, complex knowledge bases make acquisition, comprehension, use and maintenance difficult. Real-world objects have many properties and complex interactions, so knowledge needs organization.

Three techniques: **semantic nets**, **frames** and **scripts**.

## 2. Semantic networks

A **semantic network** is a directed graph with labeled nodes and arcs. It groups related knowledge and pictorially represents objects, attributes and relationships.

- **Nodes:** usually objects or nouns (square or oval shapes).
- **Arcs:** directed labeled relations; normally from the first argument to the subsequent argument.
- No universally accepted syntax or semantics; each system chooses domain primitives and connection rules.
- Language includes letters, digits, relational symbols, set/membership symbols, nodes and directed arcs.

### Common arc relations

`IS_A`, `MEMBER_OF`, `SUBSET_OF`, `AKO` (a-kind-of), `HAS_PARTS`, `INSTANCE_OF`, `AGENT`, `ATTRIBUTES`, `SHAPED_LIKE`.

Other arcs represent modality (time, manner, mood), linguistic cases (theme, source, goal), connectives, quantifiers, set relations, attributes and quantities (ordinal/count).

Examples from slides 8 and 10:

```text
Tweety --a_kind_of--> Bird --can--> Fly
   |                    |
 colour              has_parts
   ↓                    ↓
 Yellow                Wings

Bob --owns--> House
```

### IS_A and property inheritance

`IS_A` represents object type or subtype: Bill is a student, a tree is a plant. It expresses generalization/specialization, subset/superset, AKO and conceptual containment.

**Property inheritance** is a form of inference in which lower nodes acquire properties from ancestor nodes unless contrary information exists. Explicit local values override inherited ones. Shared properties are attached at the highest applicable node, reducing duplication.

```text
Mouse --is_a--> Rodent --is_a--> Mammal
                                 |   |
                          has_parts  drinks
                                 ↓   ↓
                                Fur  Milk
```

Mouse inherits mammal properties through rodent (slide 14).

Practice: `Mango --is_a--> Fruit`, `Mango --taste--> Sweet`, `Mango --colour--> Yellow`. Draw similar networks for a dog, bird, coconut tree and laptop.

## 3. The case for case

Binary relations connect two arguments. For relations with more arguments, represent the event as its own node with labeled participant arcs.

Example from slide 18: John gave the book to Mary.

```text
                  Give
                    ↑ is_a
John <--donor-- g1 --recipient--> Mary
                 |  \--tense--> Past
            gift/object
                 ↓
                 b1 --is_a--> Book
```

`g1` is the specific giving event. Its participants are donor, recipient and gift/object. The event can also store time, location, etc.

### Complex scenario (slides 20–21)

Arjith is a third-year IT student at University of Vavuniya, stays in the hostel, sits for KBS examination today at LH1 and will have lunch at the canteen.

```text
Arjith --is_a--> Student
Arjith --level--> Third year
Arjith --major_in--> IT
Arjith --in--> University of Vavuniya
Hostel --belongs_to--> University of Vavuniya
S1 --is_a--> Stay; --agent--> Arjith; --location--> Hostel
S2 --is_a--> Sit; --agent--> Arjith; --location--> LH1
S2 --module--> KBS; --purpose--> Exam; --day--> Today
S2 --time--> Present
H1 --is_a--> Have; --agent--> Arjith; --object--> Lunch
H1 --location--> Canteen
```

Each event has its own identity. Practice with “Mathan plays football at the school ground” or “A doctor treats patients in a hospital.”

## 4. Partitioned semantic nets

**Partitioned semantic nets** represent quantified sentences using hierarchical spaces. Each space corresponds to the scope of one or more variables. The lecture uses a general statement node (`GS`, `g1`) linked to the quantified variables and a `form` space containing the event relations.

| Sentence | Quantification / scope |
|---|---|
| The dog bites the mail carrier | Specific dog and carrier; no universal quantifier |
| Every dog has bitten a mail carrier | Universal dog; a carrier may differ for each dog |
| Every dog in town has bitten the constable | Universal town dog; specific constable |
| Every dog has bitten every mail carrier | Both dog and carrier universally quantified |

Text schematic of slide 24 (scope explanation):

```text
Outer space: GS, Dog, Bite, Mail Carrier
General statement g1 --is_a--> GS
 g1 --∀--> d1
 g1 --form--> [inner space:
   d1 --is_a--> Dog
   b1 --is_a--> Bite
   mc1 --is_a--> Mail Carrier
   b1 --assailant--> d1
   b1 --victim--> mc1
   b1 --tense--> Past
 ]
```

Equivalent predicate reading: `∀x (Dog(x) → ∃y (MailCarrier(y) ∧ Bitten(x,y)))` (supplementary notation for understanding scope).

Practice: all birds can fly; every student has a book; every teacher teaches some subject; everyone likes someone; someone helps everyone. Pay attention to quantifier order and whether a witness is shared or dependent.

## 5. Frames

A **frame** is a data structure in a knowledge base representing a stereotypical object, concept or situation. Knowledge about an object/event is stored together in memory as a unit.

### Core components

| Component | Meaning | Example |
|---|---|---|
| Frame name | Identifies concept | Car |
| Slots | Attributes, like database fields | Manufacturer, colour |
| Facets (fillers) | Values, constraints or information for a slot | Ford, default, range |

### Types of facets

| Facet | Function |
|---|---|
| Value | Direct slot value |
| Default | Used if no specific value is given |
| Range | Acceptable values or data types |
| If-needed (demon) | Computes or retrieves a missing required value |
| If-added / if-changed (demon) | Runs an action when a value is added or changed |

Example (slide 32): `MY_CAR` has a-kind-of Car, manufacturer Ford, colour Silver, model Focus, gas-mileage default `fget`, range `Ifneeded`, fuel-capacity 18. The lecture does not specify units for fuel-capacity.

### Hierarchical organization and inheritance

- **Class frame:** general concept with shared attributes.
- **Subclass frame:** specialized class.
- **Instance frame:** specific example of a class.
- Lower frames inherit slots and default values from higher frames. This saves space and supports inference.

Lecture example (slide 34):

| Frame | Slots / values |
|---|---|
| Person (class) | Category Human; Name, Age, Gender, Occupation unknown; Lives_in City |
| Student (subclass) | Is_a Person; Occupation Learner; Studies Subjects; Has_ID Student_ID |
| Teacher (subclass) | Is_a Person; Occupation Educator; Teaches Subjects; Salary |
| John (instance) | Instance-of Student; Name John Smith; Age 23; Studies IT; Has_ID 2021/IT/100; Lives_in Vavuniya |

```text
Person
├── Student
│   └── John (instance)
└── Teacher
```

### Role in expert systems and reasoning

- **Structured representation:** manageable logical units make maintenance easier.
- **Contextual reasoning:** activate a relevant frame, e.g. Hotel Booking with location, check-in-date, number-of-guests slots.
- **Inference:** inherit default values or trigger if-needed procedures to fill missing slots.

Practice frame (derived from slide 36):

| Event class slot | Teaching event instance |
|---|---|
| Type | Teaching |
| Actor | Lecturer |
| Object | Subject |
| Time | Lecture time |
| Place | Classroom |

Also practice creating course, lecture and lecturer frames for the Department of Physical Science.

## 6. Scripts

A **script** is a structured knowledge representation schema for a stereotypical sequence of events in a context. It helps predict what happens next and infer omitted events. Unlike frames that focus on objects/concepts, scripts focus on events.

Example: John went to a restaurant, ordered a burger, paid and left. A restaurant script suggests that John was seated, received a menu, the burger was prepared and served, and he ate before paying.

### Key components

| Component | Meaning |
|---|---|
| Entry conditions | Conditions required before events occur |
| Props | Typical objects used |
| Roles | Actors and their functions |
| Scenes | Temporally and causally ordered sub-events |
| Results | Conditions true after events finish |
| Tracks | Variations of the scenario |

### Sample script: successful bank withdrawal (slide 41)

- Track: successful withdrawal.
- Entry condition: customer does not have money (lecture wording; referring to cash needed).
- Props: bag, pen, withdrawal slip, cash, ID card, passbook.
- Roles: cashier, customer.
- Result: customer has more cash.

| Scene | Actions |
|---|---|
| 1. Enter bank | Park vehicle, wash hands, enter bank |
| 2. Withdraw money | Fill slip; give slip, ID and passbook to cashier; cashier verifies, counts and hands over cash and documents; customer counts cash |
| 3. Getaway | Collect vehicle and leave |

### Reasoning with scripts

1. Create a partially filled script for the current situation.
2. Recall a matching script from memory.
3. Use script name, entry conditions or keywords as indexes.
4. Fill slots using inherited and default values satisfying conditions.

Uses: **prediction** (customer will order food), **filling in gaps** (infer ordered/ate/paid when a story only mentions visiting a restaurant and leaving a tip), **ambiguity resolution** in natural language (a chair is not an expected food in an eating scene).

## 7. Comparison

| Feature | Semantic nets | Frames | Scripts |
|---|---|---|---|
| Main focus | Objects and relationships | Object/concept properties | Sequential events |
| Representation | Labeled directed graph | Slots and facets | Roles, props and scenes |
| Reasoning | Property inheritance | Inheritance, defaults, demons | Prediction and gap filling |
| Example | Mouse is a mammal through rodent | Student frame | Bank withdrawal |

Frames mainly represent static knowledge; scripts represent dynamic sequential knowledge. A script can be seen as a specialized frame whose slots contain structured sequences of actions.

## 8. Possible examination questions

1. Explain why structured knowledge is necessary for large knowledge bases.
2. Define semantic network, IS_A relation and property inheritance. Draw a network for the mouse example.
3. Represent “John gave the book to Mary” using case relations.
4. Draw a partitioned semantic net for “Every dog has bitten every mail carrier.”
5. Define frame, slot, facet and demon. Compare class and instance frames.
6. Create a course or lecturer frame.
7. Define script and explain its six components using bank withdrawal.
8. Write scripts for grocery shopping, watching a movie and eating at a restaurant.
9. Compare frames and scripts.

## 9. Quick revision summary

- Semantic net = directed labeled nodes and arcs.
- IS_A supports inheritance; local values override defaults.
- Event nodes support relationships involving multiple participants.
- Partitioned nets represent quantifier scope.
- Frame = name + slots + facets; demons are procedural attachments.
- Script = entry conditions + props + roles + scenes + results + tracks.
- Frames describe things; scripts describe predictable processes.
