import pandas as pd
from sklearn.model_selection import train_test_split


def split_features(
    frame: pd.DataFrame,
    test_size: float,
    seed: int,
) -> tuple[pd.DataFrame, pd.DataFrame, pd.Series, pd.Series]:
    features = frame[["x1", "x2"]]
    target = frame["target"]
    return train_test_split(
        features, target, test_size=test_size, random_state=seed, stratify=target
    )
