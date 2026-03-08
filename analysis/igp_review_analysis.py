"""
IGP Play Store Review Analysis
- Fetches reviews from last 3 months
- Vectorizes with TF-IDF
- Clusters with KMeans
- Outputs user segments with representative reviews
"""

import pandas as pd
from datetime import datetime, timedelta
from google_play_scraper import reviews, Sort
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.cluster import KMeans
from sklearn.preprocessing import normalize
from sklearn.decomposition import TruncatedSVD
import re
import sys
import warnings
warnings.filterwarnings("ignore")
sys.stdout.reconfigure(encoding="utf-8")

APP_ID = "com.igp.android"
CUTOFF_DATE = datetime.now() - timedelta(days=90)
N_CLUSTERS = 5

# ─────────────────────────────────────────────
# 1. FETCH REVIEWS
# ─────────────────────────────────────────────
print("\n[1/5] Fetching reviews from Play Store...")

all_reviews = []
continuation_token = None

while True:
    result, continuation_token = reviews(
        APP_ID,
        lang="en",
        country="in",
        sort=Sort.NEWEST,
        count=200,
        continuation_token=continuation_token
    )
    if not result:
        break

    # Filter to last 3 months
    batch = [r for r in result if r["at"] >= CUTOFF_DATE]
    all_reviews.extend(batch)

    # If oldest review in batch is already before cutoff, stop
    if result[-1]["at"] < CUTOFF_DATE:
        break

    if continuation_token is None:
        break

df = pd.DataFrame(all_reviews)[["userName", "score", "content", "at", "thumbsUpCount"]]
df = df.dropna(subset=["content"])
df = df[df["content"].str.strip().str.len() > 10]
df["at"] = pd.to_datetime(df["at"])

print(f"    → {len(df)} reviews fetched (last 90 days)")
print(f"    → Date range: {df['at'].min().date()} to {df['at'].max().date()}")
print(f"    → Average rating: {df['score'].mean():.2f} / 5.0")

# ─────────────────────────────────────────────
# 2. PREPROCESS TEXT
# ─────────────────────────────────────────────
print("\n[2/5] Preprocessing text...")

def clean(text):
    text = text.lower()
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text

df["clean"] = df["content"].apply(clean)

# ─────────────────────────────────────────────
# 3. TF-IDF VECTORIZATION + SVD REDUCTION
# ─────────────────────────────────────────────
print("\n[3/5] Vectorizing with TF-IDF + SVD...")

vectorizer = TfidfVectorizer(
    max_features=3000,
    ngram_range=(1, 2),
    stop_words="english",
    min_df=2,
    max_df=0.85
)
X = vectorizer.fit_transform(df["clean"])

# Reduce to 50 dims for better clustering
svd = TruncatedSVD(n_components=50, random_state=42)
X_reduced = svd.fit_transform(X)
X_norm = normalize(X_reduced)

print(f"    → Matrix shape: {X.shape} → reduced to {X_norm.shape}")

# ─────────────────────────────────────────────
# 4. KMEANS CLUSTERING
# ─────────────────────────────────────────────
print(f"\n[4/5] Clustering into {N_CLUSTERS} segments...")

km = KMeans(n_clusters=N_CLUSTERS, random_state=42, n_init=15, max_iter=300)
df["cluster"] = km.fit_predict(X_norm)

# ─────────────────────────────────────────────
# 5. SEGMENT ANALYSIS
# ─────────────────────────────────────────────
print("\n[5/5] Analyzing segments...\n")

# Top keywords per cluster (from cluster centroid in original TF-IDF space)
cluster_centers_orig = km.cluster_centers_ @ svd.components_  # back to TF-IDF space
feature_names = vectorizer.get_feature_names_out()

SEGMENT_DIVIDER = "=" * 65

results = []
for cluster_id in range(N_CLUSTERS):
    cluster_df = df[df["cluster"] == cluster_id]
    n = len(cluster_df)
    avg_rating = cluster_df["score"].mean()
    pct = n / len(df) * 100

    # Top keywords
    center = cluster_centers_orig[cluster_id]
    top_idx = center.argsort()[::-1][:12]
    top_keywords = [feature_names[i] for i in top_idx]

    # Top 3 most helpful reviews
    top_reviews = (
        cluster_df.sort_values("thumbsUpCount", ascending=False)
        .head(3)["content"]
        .tolist()
    )

    # Rating distribution
    rating_dist = cluster_df["score"].value_counts().sort_index()

    results.append({
        "id": cluster_id,
        "n": n,
        "pct": pct,
        "avg_rating": avg_rating,
        "keywords": top_keywords,
        "top_reviews": top_reviews,
        "rating_dist": rating_dist,
    })

# Sort segments by size
results.sort(key=lambda x: x["n"], reverse=True)

print(SEGMENT_DIVIDER)
print(" IGP PLAY STORE — USER SEGMENTS (Last 90 Days)")
print(SEGMENT_DIVIDER)

for i, seg in enumerate(results):
    label_guess = ""
    keywords_str = ", ".join(seg["keywords"][:8])

    print(f"\n SEGMENT {i+1}  |  {seg['n']} reviews ({seg['pct']:.1f}%)  |  Avg Rating: {seg['avg_rating']:.1f} ★")
    print(f" Keywords : {keywords_str}")
    print(f" Rating breakdown: " + "  ".join([f"{k}★={v}" for k, v in seg["rating_dist"].items()]))
    print(f"\n Top Reviews:")
    for j, rev in enumerate(seg["top_reviews"], 1):
        snippet = rev[:180].replace("\n", " ")
        print(f"   {j}. \"{snippet}{'...' if len(rev) > 180 else ''}\"")

print(f"\n{SEGMENT_DIVIDER}")
print(" SUMMARY TABLE")
print(SEGMENT_DIVIDER)
print(f"{'Seg':<5} {'Reviews':<10} {'Share':<10} {'Avg Rating':<12} {'Top Keywords'}")
print("-" * 65)
for i, seg in enumerate(results):
    print(f"  {i+1:<4} {seg['n']:<10} {seg['pct']:.1f}%{'':<5} {seg['avg_rating']:.2f} ★{'':<5} {', '.join(seg['keywords'][:4])}")

print(f"\nTotal reviews analyzed: {len(df)}")
print(f"Date range: {df['at'].min().date()} → {df['at'].max().date()}")

# Save CSV
out_path = "analysis/igp_reviews_clustered.csv"
df[["userName", "score", "content", "at", "thumbsUpCount", "cluster"]].to_csv(out_path, index=False)
print(f"\nFull data saved → {out_path}")
