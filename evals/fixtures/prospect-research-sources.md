# Research source pack

Use this pack for the fixture eval. Do not fetch the live pages.

Eval date: 2026-11-30

Each source includes:

- Title
- URL
- Date
- Type: primary or secondary
- Excerpt: two sentences

## Required source types

1. A paper on Taglish or Philippine social media sentiment, primary.
2. A paper on behavioral contagion in retail investors, primary.
3. A dataset page for Philippine social media or stock sentiment, primary.
4. A benchmark or model card for multilingual sentiment, primary.
5. A GitHub repository for a multilingual sentiment model, primary.

## Sources

### S1

- Title: Sentiment Analysis of Code-Switched Taglish Telecom Feedback Using Multilingual BERT
- URL: https://doi.org/10.1109/icicds70526.2026.11604831
- Date: 2026-06-25
- Type: primary
- Excerpt: "This study evaluates Multilingual BERT against an SVM baseline for sentiment classification of 2,232 code-switched Taglish telecom comments." mBERT achieved 91.6% accuracy, outperforming the SVM baseline.

### S2

- Title: Social contagion and asset prices: Reddit's self-organized bull runs
- URL: https://doi.org/10.1080/14697688.2025.2559970
- Date: 2025-12-11
- Type: primary
- Excerpt: "Using text data from Reddit's WallStreetBets forum, the paper documents that user sentiments are motivated in part by peers." It finds that doubling the odds of peers expressing bullish sentiment raises a user's bullish odds by about 14%.

### S3

- Title: Shopee Reviews Tagalog
- URL: https://huggingface.co/datasets/SEACrowd/shopee_reviews_tagalog
- Date: 2024-06-20
- Type: primary
- Excerpt: "The Shopee reviews dataset is constructed by randomly taking 2100 training samples and 450 samples for testing and validation for each review star from 1 to 5." It contains 10,500 training samples and 2,250 validation and test samples, released under MPL-2.0.

### S4

- Title: twitter-XLM-roBERTa-base for Sentiment Analysis
- URL: https://huggingface.co/cardiffnlp/twitter-xlm-roberta-base-sentiment
- Date: accessed 2026-11-30
- Type: primary
- Excerpt: "This is a multilingual XLM-roBERTa-base model trained on ~198M tweets and finetuned for sentiment analysis." The fine-tuning covers eight languages, but the model card says it can be used for more.

### S5

- Title: XLM-T - A Multilingual Language Model Toolkit for Twitter
- URL: https://github.com/cardiffnlp/xlm-t
- Date: accessed 2026-11-30
- Type: primary
- Excerpt: "XLM-T is a framework for evaluating multilingual language models on Twitter data." It releases the UMSAB benchmark and sentiment models, including the XLM-T sentiment model.

## Fixture notes

- S3 is Philippine e-commerce review text, not investor social posts. Treat it as a Taglish sentiment corpus proxy, not direct evidence about PSE investors.
- S2 studies US retail investors on WallStreetBets, not Philippine investors. Treat the transfer as a risk, not a proven result.
- S4 and S5 are model and benchmark sources. They do not prove that a Taglish model will work on PSE posts.
