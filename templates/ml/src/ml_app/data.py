import numpy as np
import pandas as pd


def make_synthetic(n_samples: int = 200, seed: int = 7) -> pd.DataFrame:
    """Create a small synthetic classification dataset."""
    rng = np.random.default_rng(seed)
    x1 = rng.normal(size=n_samples)
    x2 = rng.normal(size=n_samples)
    logit = 1.2 * x1 - 0.8 * x2
    probability = 1.0 / (1.0 + np.exp(-logit))
    target = rng.binomial(1, probability)
    return pd.DataFrame({"x1": x1, "x2": x2, "target": target})
