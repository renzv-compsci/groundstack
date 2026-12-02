import argparse
import json
from pathlib import Path

import joblib
import yaml
from sklearn.metrics import accuracy_score, roc_auc_score

from ml_app.data import make_synthetic
from ml_app.features import split_features


def evaluate(config_path: Path) -> dict[str, float]:
    config = yaml.safe_load(config_path.read_text(encoding="utf-8"))
    frame = make_synthetic(
        n_samples=int(config["n_samples"]),
        seed=int(config["seed"]),
    )
    _, x_test, _, y_test = split_features(
        frame,
        test_size=float(config["test_size"]),
        seed=int(config["seed"]),
    )
    model = joblib.load(config["model_path"])
    predictions = model.predict(x_test)
    probabilities = model.predict_proba(x_test)[:, 1]
    return {
        "accuracy": float(accuracy_score(y_test, predictions)),
        "roc_auc": float(roc_auc_score(y_test, probabilities)),
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", type=Path, default=Path("configs/baseline.yaml"))
    args = parser.parse_args()
    print(json.dumps(evaluate(args.config), indent=2))


if __name__ == "__main__":
    main()
