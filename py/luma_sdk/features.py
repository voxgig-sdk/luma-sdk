# Luma SDK feature factory

from luma_sdk.feature.base_feature import LumaBaseFeature
from luma_sdk.feature.debug_feature import LumaDebugFeature
from luma_sdk.feature.idempotency_feature import LumaIdempotencyFeature
from luma_sdk.feature.metrics_feature import LumaMetricsFeature
from luma_sdk.feature.paging_feature import LumaPagingFeature
from luma_sdk.feature.ratelimit_feature import LumaRatelimitFeature
from luma_sdk.feature.retry_feature import LumaRetryFeature
from luma_sdk.feature.secrets_feature import LumaSecretsFeature
from luma_sdk.feature.test_feature import LumaTestFeature
from luma_sdk.feature.timeout_feature import LumaTimeoutFeature


_FEATURES = {
    "base": lambda: LumaBaseFeature(),
    "debug": lambda: LumaDebugFeature(),
    "idempotency": lambda: LumaIdempotencyFeature(),
    "metrics": lambda: LumaMetricsFeature(),
    "paging": lambda: LumaPagingFeature(),
    "ratelimit": lambda: LumaRatelimitFeature(),
    "retry": lambda: LumaRetryFeature(),
    "secrets": lambda: LumaSecretsFeature(),
    "test": lambda: LumaTestFeature(),
    "timeout": lambda: LumaTimeoutFeature(),
}


def _make_feature(name):
    factory = _FEATURES.get(name)
    if factory is not None:
        return factory()
    return _FEATURES["base"]()


# True when this SDK was generated with the named feature class - the
# constructor's tolerance for extend-carried features reads this (an
# active name with no generated class must not become a BaseFeature
# stray when an extend instance carries it).
def _has_feature(name):
    return name in _FEATURES
