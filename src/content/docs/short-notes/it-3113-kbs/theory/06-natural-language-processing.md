---
title: "Introduction to Natural Language Processing"
description: "NLP phases, NLU and NLG, text representation, embeddings, models and applications."
sidebar:
  order: 6
---

*IT 3113 – KBS | Theory | Source: KBS 6, slides 1–40.*

## 1. Introduction and terminology

**Natural Language Processing (NLP)** enables machines to understand, analyse, manipulate, interpret and generate human language. It is part of AI and overlaps with machine learning (ML) and deep learning (DL), as illustrated on slide 2.

| Term | Meaning |
|---|---|
| Phonology | Systematic organization of sounds. |
| Morphology | Construction of words from primitive meaningful units. |
| Morpheme | Primitive unit of meaning in a language. |
| Syntax | Arrangement and structural roles of words in phrases and sentences. |
| Semantics | Meaning of words and combinations of words. |
| Pragmatics | Interpretation of sentences in different situations. |
| Discourse | Effect of preceding sentences on interpretation of the next sentence. |
| World knowledge | General knowledge about the world. |

## 2. Phases of NLP

The five phases shown in slide 5:

1. **Lexical analysis:** analyse words and lexical units.
2. **Syntactic analysis:** analyse grammatical structure.
3. **Semantic analysis:** determine meaning.
4. **Discourse integration:** connect meaning across sentences.
5. **Pragmatic analysis:** interpret meaning in context and situation.

## 3. Components of NLP

| NLU (Natural Language Understanding) | NLG (Natural Language Generation) |
|---|---|
| Understands and analyses human language. | Converts computerized data into natural language. |
| Maps input into a useful representation. | Produces language through text planning, sentence planning and text realization. |
| Used in business applications. | Generates understandable text. |

### NLU pipeline (slide 7)

1. Sentence segmentation: break text into sentences.
2. Word tokenization: split sentences into words/punctuation tokens.
3. Part-of-speech (POS) tagging: assign noun, verb, etc.
4. Lemmatization: convert words to their base/root form.
5. Stop word removal: remove common words such as “the” and “a”.
6. Dependency parsing: build syntactic relationships among words.
7. Named entity recognition (NER): identify entities such as people, places and dates.
8. Coreference resolution: identify expressions referring to the same entity.

### NLG pipeline (slide 8)

```text
Content determination → Data interpretation → Document planning
→ Sentence aggregation → Grammaticalization → Language implementation
```

## 4. Text representation mechanisms

Computers process numbers, while people use natural language. Text must be represented using **frequencies, probabilities or vectors**.

Three categories: feature extraction, static word embedding and contextualized word embedding.

### One-hot encoding

Each word in a fixed vocabulary is represented by a fixed-length vector with a single 1 and all remaining entries 0. Example adapted from slide 12:

| Word | I | ate | an | apple | and | played | the | piano |
|---|---|---|---|---|---|---|---|---|
| I | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| apple | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| piano | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |

Limitations: fixed vocabulary; loses semantic and syntactic information; cannot express relatedness between words.

### Bag-of-Words (BoW)

Represents the occurrence of vocabulary words within documents. Two main steps:

1. Prepare the vocabulary.
2. Find occurrences of each vocabulary word in each document.

The term-document matrix (slide 15) is a vector-space representation. Illustrative example:

| Term | D1: apple apple banana | D2: banana orange |
|---|---:|---:|
| apple | 2 | 0 |
| banana | 1 | 1 |
| orange | 0 | 1 |

The counts do not preserve word order.

### TF-IDF (Term Frequency–Inverse Document Frequency)

Assigns importance to discriminative words by multiplying term frequency and inverse document frequency.

```text
TF(t,d) = count of term t in document d / total words in d
IDF(t,D) = log(N / df(t))
TF-IDF(t,d,D) = TF(t,d) × IDF(t,D)
```

- N = total number of documents in corpus D.
- df(t) = number of documents containing term t.
- A common term across all documents has IDF = 0 in this unsmoothed formula.

Worked example following slide 17 (base-10 logarithm): “blue” occurs once in a two-word document and appears in one of four documents. TF = 1/2 = 0.5; IDF = log₁₀(4/1) ≈ 0.602; TF-IDF ≈ **0.301**. Rank words using their scores.

## 5. Static word embeddings

Static embeddings represent a word with a learned vector that remains the same across contexts. The lecture covers Word2Vec, GloVe and FastText.

### Word2Vec

Two architectures shown on slide 19:

| CBOW (Continuous Bag of Words) | Skip-Gram |
|---|---|
| Predicts the target word using surrounding context words. | Predicts surrounding context words using a target word. |

```text
Context: this, hotel, very, good → CBOW → is
Target: is → Skip-Gram → this, hotel, very, good
```

### GloVe

Uses word **co-occurrence** statistics directly. Prepare a co-occurrence matrix and extract meaning from co-occurrence probabilities. The probability ratio P(k given i) / P(k given j) is high when k is more related to i, low when more related to j, and near 1 when similarly related to both or neither.

Lecture example (slides 20–21), i = ice, j = steam:

| k | Probability ratio (approx.) | Interpretation |
|---|---:|---|
| solid | 8.9 | More related to ice |
| gas | 0.085 | More related to steam |
| water | 1.36 | Related to both |
| fashion | 0.96 | Similarly weak relationship |

### FastText

Improves skip-gram vectors using the internal structure of words: **character n-grams**. Example from slide 22, using boundary markers around `eating`:

| n | Character n-grams |
|---|---|
| 3 | `<ea`, `eat`, `ati`, `tin`, `ing`, `ng>` |
| 4 | `<eat`, `eati`, `atin`, `ting`, `ing>` |
| 5 | `<eati`, `eatin`, `ating`, `ting>` |
| 6 | `<eatin`, `eating`, `ating>` |

## 6. Contextualized word embeddings

A contextualized representation depends on the context of a word, unlike a fixed static embedding.

### ELMo (Embeddings from Language Models)

- Uses deep bidirectional LSTM (Long Short-Term Memory) and produces task-specific representations.
- Character-level CNN converts words into raw vectors.
- First bidirectional language model (biLM) layer processes vectors in both directions: forward sees preceding words, backward sees following words.
- Combine forward/backward information into intermediate vectors, feed to next biLM layer.
- Final ELMo representation is a weighted sum of raw and intermediate vectors (slides 25–26).

### ULMFiT (Universal Language Model Fine-Tuning)

Pre-trains a language model on a large general-domain corpus and fine-tunes it for a target task.

1. General-domain LM pre-training.
2. Target task LM fine-tuning: discriminative fine-tuning and slanted triangular learning rates.
3. Target task classifier fine-tuning: concat pooling and gradual unfreezing.

### BERT (Bidirectional Encoder Representations from Transformers)

Transformer-based architecture with pre-training and fine-tuning.

| Property | BERT Base | BERT Large |
|---|---:|---:|
| Layers | 12 | 24 |
| Hidden size | 768 | 1024 |
| Self-attention heads | 12 | 16 |
| Parameters | 110M | 340M |

Input embedding = **token embedding + position embedding + segment embedding**.

- Token: learned from WordPiece vocabulary.
- Position: word/token position in the sentence.
- Segment: distinguishes first and second sentences in paired inputs.
- Pre-training tasks: masked language modelling and next sentence prediction.
- Fine-tuning tasks: question answering and sentence classification.

### GPT (Generative Pre-trained Transformer)

Slides 32–33 show a **decoder-only** language model with token and positional embeddings, multi-head masked self-attention and feed-forward neural networks. It is pre-trained on unlabeled textual corpora.

```text
Raw text → Tokenization → Token embeddings + Position embeddings
→ Decoder blocks (masked self-attention + feed-forward network)
→ Output tokens
```

Why GPT embeddings are powerful (slide 34):

- Context resolves ambiguity: bat (animal) vs bat (sports).
- Self-attention captures long-range dependencies.
- Similar concepts have similar vectors (doctor, nurse, hospital).
- Training on massive datasets contributes world knowledge.

The word embedding diagram on slide 35 shows related words clustered in vector space.

## 7. NLP workflow and NLP at present

Slide 36 workflow: text input/data collection → preprocessing → representation → feature selection → model selection/training → deployment/inference → evaluation/optimization → iteration/improvement.

Slide 37 modern pipeline:

1. Raw data (e.g. web scraping).
2. Text preprocessing (cleaning).
3. Tokenization (sub-word methods).
4. Text representation (embeddings).
5. Language models (pre-trained models, LLMs).
6. Target tasks (zero-shot, few-shot, fine-tuning).
7. Model evaluation (evaluation metrics).

## 8. Challenges, libraries and applications

| Challenge | Meaning |
|---|---|
| Precision and ambiguity | Interpret context to reduce ambiguous meanings. |
| Tone and inflection | Detect sarcasm and emotional cues. |
| Evolving language | Adapt to new words and slang. |
| Dialects and accents | Handle regional speech variations. |
| Bias in data | Reduce unfair outcomes from biased data. |
| Informal language | Understand slang and informal phrasing. |

Libraries shown on slide 39: NLTK, Stanford NLP, Gensim, spaCy, Hugging Face (logo), TextBlob.

Applications: speech recognition, machine translation, chatbots, text summarisation, sentiment analysis, information retrieval and information extraction.

## 9. Possible examination questions

1. Define NLP and explain its five phases and main terminology.
2. Compare NLU and NLG and explain their pipelines.
3. Explain one-hot encoding, BoW and TF-IDF with examples.
4. Calculate TF-IDF for a term in a given corpus.
5. Compare CBOW and Skip-Gram; explain GloVe ratios and FastText n-grams.
6. Distinguish static and contextualized embeddings.
7. Explain ELMo, ULMFiT, BERT and GPT architectures and training.
8. List NLP applications and challenges.

## 10. Quick revision summary

- NLU understands; NLG generates.
- Lexical → syntactic → semantic → discourse → pragmatic analysis.
- One-hot = one active dimension; BoW = counts; TF-IDF = importance.
- Word2Vec: context prediction; GloVe: co-occurrence; FastText: character n-grams.
- ELMo: bidirectional LSTM; ULMFiT: transfer learning; BERT: encoder; GPT: decoder-only.
- Context, ambiguity, bias and language variation are major challenges.
