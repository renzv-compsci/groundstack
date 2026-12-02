import argparse
import json
from pathlib import Path

import joblib
import yaml
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, roc_auc_score

from ml_app.data import make_synthetic
from ml_app.features import split_features


def train(config_path: Path) -> dict[str, float]:
    config = yaml.safe_load(config_path.read_text(encoding="utf-8"))
    frame = make_synthetic(
        n_samples=int(config["n_samples"]),
        seed=int(config["seed"]),
    )
    x_train, x_test, y_train, y_test = split_features(
        frame,
        test_size=float(config["test_size"]),
        seed=int(config["seed"]),
    )
    model = LogisticRegression(
        C=float(config["model"]["C"]),
        max_iter=int(config["model"]["max_iter"]),
    )
    model.fit(x_train, y_train)
    predictions = model.predict(x_test)
    probabilities = model.predict_proba(x_test)[:, 1]
    metrics = {
        "accuracy": float(accuracy_score(y_test, predictions)),
        "roc_auc": float(roc_auc_score(y_test, probabilities)),
    }
    model_path = Path(config["model_path"])
    output_dir = Path(config["output_dir"])
    model_path.parent.mkdir(parents=True, exist_ok=True)
    output_dir.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, model_path)
    (output_dir / "metrics.json").write_text(json.dumps(metrics, indent=2) + "\n", encoding="utf-8")
    return metrics


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", type=Path, default=Path("configs/baseline.yaml"))
    args = parser.parse_args()
    metrics = train(args.config)
    print(json.dumps(metrics, indent=2))


if __name__ == "__main__":
    main()
