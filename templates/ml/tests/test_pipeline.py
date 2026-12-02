from pathlib import Path

import yaml
from sklearn.linear_model import LogisticRegression

from ml_app.data import make_synthetic
from ml_app.features import split_features
from ml_app.train import train


def test_synthetic_data_has_expected_columns() -> None:
    frame = make_synthetic(n_samples=50, seed=1)
    assert list(frame.columns) == ["x1", "x2", "target"]
    assert len(frame) == 50


def test_split_is_reproducible() -> None:
    frame = make_synthetic(n_samples=40, seed=2)
    first = split_features(frame, test_size=0.25, seed=2)
    second = split_features(frame, test_size=0.25, seed=2)
    assert first[0].equals(second[0])


def test_model_trains() -> None:
    frame = make_synthetic(n_samples=40, seed=3)
    x_train, _, y_train, _ = split_features(frame, test_size=0.25, seed=3)
    model = LogisticRegression(max_iter=200)
    model.fit(x_train, y_train)
    assert len(model.coef_) == 1


def test_baseline_config_runs(tmp_path: Path) -> None:
    config = yaml.safe_load(Path("configs/baseline.yaml").read_text(encoding="utf-8"))
    config["model_path"] = str(tmp_path / "model.joblib")
    config["output_dir"] = str(tmp_path / "outputs")
    config_path = tmp_path / "config.yaml"
    config_path.write_text(yaml.safe_dump(config), encoding="utf-8")
    metrics = train(config_path)
    assert 0.0 <= metrics["accuracy"] <= 1.0
    assert 0.0 <= metrics["roc_auc"] <= 1.0
