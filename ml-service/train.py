"""
Train and compare scam-job classifiers, then save the best one.

Usage:
    python train.py                       # uses data/fake_job_postings.csv
    python train.py --data path/to.csv
"""
import argparse
import json
from pathlib import Path

import joblib
import matplotlib
import pandas as pd

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
from sklearn.calibration import CalibratedClassifierCV  # noqa: E402
from sklearn.ensemble import RandomForestClassifier  # noqa: E402
from sklearn.feature_extraction.text import TfidfVectorizer  # noqa: E402
from sklearn.linear_model import LogisticRegression  # noqa: E402
from sklearn.metrics import (  # noqa: E402
    ConfusionMatrixDisplay,
    average_precision_score,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
    roc_auc_score,
)
from sklearn.model_selection import train_test_split  # noqa: E402
from sklearn.naive_bayes import ComplementNB  # noqa: E402
from sklearn.pipeline import Pipeline  # noqa: E402
from sklearn.svm import LinearSVC  # noqa: E402

from text_utils import clean_text  # noqa: E402

TEXT_COLUMNS = ["title", "company_profile", "description", "requirements", "benefits"]
BASE = Path(__file__).parent
MODEL_DIR = BASE / "model"
REPORT_DIR = BASE / "reports"


def load(path: Path) -> pd.DataFrame:
    df = pd.read_csv(path)
    df[TEXT_COLUMNS] = df[TEXT_COLUMNS].fillna("")
    df["text"] = df[TEXT_COLUMNS].agg(" ".join, axis=1).map(clean_text)
    df = df[df["text"].str.len() > 20].drop_duplicates(subset="text")
    return df[["text", "fraudulent"]].reset_index(drop=True)


def tfidf():
    return TfidfVectorizer(
        ngram_range=(1, 2),
        min_df=3,
        max_features=60000,
        sublinear_tf=True,
        stop_words="english",
    )


def candidates():
    return {
        "Logistic Regression": Pipeline(
            [("tfidf", tfidf()), ("clf", LogisticRegression(max_iter=2000, class_weight="balanced", C=4))]
        ),
        "Linear SVM (calibrated)": Pipeline(
            [
                ("tfidf", tfidf()),
                ("clf", CalibratedClassifierCV(LinearSVC(class_weight="balanced"), cv=3)),
            ]
        ),
        "Complement Naive Bayes": Pipeline([("tfidf", tfidf()), ("clf", ComplementNB(alpha=0.3))]),
        "Random Forest": Pipeline(
            [
                ("tfidf", tfidf()),
                (
                    "clf",
                    RandomForestClassifier(
                        n_estimators=200, class_weight="balanced_subsample", n_jobs=-1, random_state=42
                    ),
                ),
            ]
        ),
    }


def evaluate(model, X_test, y_test):
    proba = model.predict_proba(X_test)[:, 1]
    pred = (proba >= 0.5).astype(int)
    return {
        "precision": round(precision_score(y_test, pred, zero_division=0), 4),
        "recall": round(recall_score(y_test, pred), 4),
        "f1": round(f1_score(y_test, pred), 4),
        "roc_auc": round(roc_auc_score(y_test, proba), 4),
        "pr_auc": round(average_precision_score(y_test, proba), 4),
    }, pred


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", default=str(BASE / "data" / "fake_job_postings.csv"))
    args = parser.parse_args()

    MODEL_DIR.mkdir(exist_ok=True)
    REPORT_DIR.mkdir(exist_ok=True)

    df = load(Path(args.data))
    print(f"Rows after cleaning: {len(df)}  |  fraud: {int(df.fraudulent.sum())}  ({df.fraudulent.mean():.1%})")

    X_train, X_test, y_train, y_test = train_test_split(
        df["text"], df["fraudulent"], test_size=0.2, stratify=df["fraudulent"], random_state=42
    )

    rows, fitted, preds = [], {}, {}
    for name, model in candidates().items():
        print(f"Training {name}...")
        model.fit(X_train, y_train)
        metrics, pred = evaluate(model, X_test, y_test)
        rows.append({"model": name, **metrics})
        fitted[name], preds[name] = model, pred
        print("   ", metrics)

    table = pd.DataFrame(rows).sort_values("f1", ascending=False).reset_index(drop=True)
    table.to_csv(REPORT_DIR / "model_comparison.csv", index=False)
    print("\n", table.to_string(index=False))

    best_name = table.loc[0, "model"]
    best = fitted[best_name]
    cm = confusion_matrix(y_test, preds[best_name])

    fig, ax = plt.subplots(figsize=(5, 4.4))
    ConfusionMatrixDisplay(cm, display_labels=["Real", "Fake"]).plot(ax=ax, cmap="Blues", colorbar=False)
    ax.set_title(f"Confusion matrix: {best_name}")
    fig.tight_layout()
    fig.savefig(REPORT_DIR / "confusion_matrix.png", dpi=150)

    joblib.dump(best, MODEL_DIR / "model.joblib", compress=3)
    summary = {
        "best_model": best_name,
        "train_rows": int(len(X_train)),
        "test_rows": int(len(X_test)),
        "test_metrics": table.loc[0, ["precision", "recall", "f1", "roc_auc", "pr_auc"]].to_dict(),
        "confusion_matrix": {"tn": int(cm[0, 0]), "fp": int(cm[0, 1]), "fn": int(cm[1, 0]), "tp": int(cm[1, 1])},
        "all_models": rows,
    }
    (REPORT_DIR / "metrics.json").write_text(json.dumps(summary, indent=2))
    print(f"\nBest model: {best_name}. Saved to {MODEL_DIR / 'model.joblib'}")


if __name__ == "__main__":
    main()
