---
title: "Data Mining and Machine Learning"
description: "Data mining workflow, data splits, learning types, applications, advantages and challenges."
sidebar:
  order: 7
---

*IT 3113 – KBS | Theory | Source: KBS 7, slides 1–25.*

## 1. Introduction

**Data mining** is the process of analysing hidden patterns in data from different perspectives and turning them into useful information. Data may be assembled in common repositories such as data warehouses. The aim is efficient analysis and better business decisions, including reduced costs and increased revenue.

**Machine learning (ML)** is a subset of AI that enables machines to learn automatically and improve from experience without being explicitly programmed for each outcome.

The machine learning diagram on slide 3:

```text
Data → Training the machine → Building a model → Predicting outcome
```

## 2. Data mining process

Slide 4 illustrates selection, preprocessing, transformation, mining and interpretation/evaluation leading from raw data to knowledge. Slide 5 gives the detailed stages:

| Stage | Purpose |
|---|---|
| Data cleaning (cleansing) | Remove noise and irrelevant data. |
| Data integration | Combine multiple, often heterogeneous, data sources. |
| Data selection | Retrieve data relevant to the analysis. |
| Data transformation (consolidation) | Convert selected data into forms appropriate for mining. |
| Data mining | Apply techniques to extract potentially useful patterns. |
| Pattern evaluation | Identify interesting patterns using given measures. |
| Knowledge representation | Visually present discovered knowledge to users for interpretation. |

## 3. Categories of data

| Type | Structure | Illustrative example |
|---|---|---|
| Structured | Fixed, predefined format, typically rows and columns; easy to store/process. | Relational database table |
| Unstructured | No predefined format or tabular structure; harder for traditional methods to search and analyse. | Free-form text or images |
| Semi-structured | No strict table structure but has tags, markers or organizational rules. | XML or JSON |

## 4. Data splits

| Set | Purpose |
|---|---|
| Training set | Initial data used for learning and building a model. |
| Validation set | Evaluates model capability as parameters vary; supports model selection/tuning. |
| Test set | Evaluates the trained model using separate data. |

Keep the test set separate from training and tuning. The lecture does not specify a required split percentage.

## 5. Need and steps of machine learning

Need (slide 8): increasing data generation, uncovering patterns and trends, improving decision-making and solving complex problems.

Steps (slide 9):

1. Define objective.
2. Gather data.
3. Prepare data.
4. Explore data.
5. Build a model.
6. Evaluate model.
7. Make predictions.

## 6. Supervised learning

**Supervised learning** learns the association between input samples and corresponding outputs from **labeled data** (correct output provided for each input). The trained model predicts outputs for unseen inputs.

Algorithms: linear regression, K-nearest neighbour (KNN), decision trees and Naïve Bayes.

| Classification | Regression |
|---|---|
| Predicts categorical output labels. | Predicts continuous numeric values. |
| Each response belongs to a class. | Learns input–output association for numeric values. |
| Example: shape identification (slide 11). | Illustrative example: house price prediction. |

```text
Labeled input + labels → Training → ML model
Unseen test input → ML model → Predicted label/value
```

## 7. Unsupervised learning

**Unsupervised learning** discovers patterns and structures from **unlabeled data**, without provided correct outputs or human supervision during learning. Algorithms include K-means clustering and hierarchical clustering.

- **Clustering:** discover inherent groupings in data. Lecture example: group customers by purchasing behaviour.
- **Association:** discover rules describing relationships in data. Lecture example: people who buy X tend to buy Y.

Slide 14 illustrates unlabeled shapes grouped into similar shapes rather than classified using provided labels.

## 8. Semi-supervised learning

Combines supervised and unsupervised learning using a **small amount of labeled data and a large amount of unlabeled data**.

The lecture describes grouping nearby data points that are likely to share a label and assigning clusters to predefined categories. Example (slide 17): partially labeled fruit images are used to predict the class of an unlabeled apple.

## 9. Reinforcement learning

An **agent** (software entity) learns by interacting with an **environment**, taking actions and monitoring their consequences. Good actions receive positive feedback; bad actions receive negative feedback in the lecture's simplified description.

```text
Agent --action--> Environment
Agent <--state and reward-- Environment
```

The agent learns from experience, similar to the way animals learn from consequences (slides 18–19).

## 10. Comparison of learning types

| Feature | Supervised | Unsupervised | Semi-supervised | Reinforcement |
|---|---|---|---|---|
| Input | Labeled | Unlabeled | Labeled + unlabeled | Environment interactions (no predefined dataset in slide 20) |
| Supervision | External | None | Partial/external | Reward feedback |
| Purpose | Predict outcomes | Discover patterns | Improve learning with limited labels | Learn series of actions/outcomes |
| Main examples | Classification, regression | Clustering, association | Partially labeled fruit | Trial-and-error agent |

:::note[Lecture comparison]
Slide 20 lists computational complexity as simple (supervised), complex (unsupervised and reinforcement), and dependent on the method (semi-supervised). It describes supervised accuracy as higher, semi-supervised/unsupervised as lesser and reinforcement as good for trial-and-error situations. These are the lecture's broad generalizations, not universal rankings: actual accuracy and complexity depend on the task, data and algorithm.
:::

## 11. Applications

Speech recognition, natural language processing, customer service, computer vision, driverless cars, recommendation engines and robotic process automation.

## 12. Advantages and disadvantages

| Advantage | Explanation |
|---|---|
| Automation | Repetitive tasks save human time/energy; chatbots can reduce waiting time. |
| User experience and decision-making | Analyse large datasets, preferences and past behaviour to recommend products. |
| Wide applicability | Improves productivity across many fields. |
| Continuous improvement | Learning and updates can improve accuracy and efficiency. |

| Disadvantage | Explanation |
|---|---|
| Data acquisition | Collecting relevant, unbiased, high-quality data is difficult. |
| Inaccurate results | Outputs may lack credibility or accuracy. |
| Chances of error | Incorrect or biased data/algorithms can cause errors. |
| Maintenance | Models require monitoring and maintenance to remain effective. |

## 13. Challenges and limitations

### Challenges

- **Data privacy:** collect only necessary personal data, balancing data use and protection.
- **Impact on jobs:** automation may replace data entry/customer service roles while creating data scientist and ML engineer roles.
- **Bias and discrimination:** prevent inappropriate use of sensitive attributes such as race and gender.
- **Ethical consideration:** assess impacts on individuals, society and sectors.

### Limitations (slide 25)

Dependence on data quality; limited applicability; dependence on experts; limited interpretability; lack of transparency; high computational cost; lack of creativity and intuition.

## 14. Possible examination questions

1. Define data mining and machine learning, and explain their relationship.
2. Draw and explain the data mining process.
3. Compare structured, unstructured and semi-structured data.
4. Differentiate training, validation and test sets.
5. List the steps of machine learning and explain why ML is needed.
6. Compare supervised, unsupervised, semi-supervised and reinforcement learning with examples.
7. Distinguish classification and regression, and clustering and association.
8. Explain applications, advantages, disadvantages, challenges and limitations of ML.

## 15. Quick revision summary

- Data mining discovers patterns; ML learns from experience.
- Clean → integrate → select → transform → mine → evaluate → represent.
- Train = learn; validation = tune; test = evaluate trained model.
- Supervised = labeled; unsupervised = unlabeled; semi-supervised = mixed; reinforcement = rewards.
- Classification = categories; regression = continuous values.
- Clustering = groups; association = relationships.
- Data quality, privacy, bias, maintenance and interpretability matter.
