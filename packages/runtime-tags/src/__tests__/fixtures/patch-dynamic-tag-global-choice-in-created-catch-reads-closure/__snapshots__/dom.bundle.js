// template.marko
const $globalppWrap_content = _content$1("a4", "<em>x</em>");
const $Wrap_content__label = /*@__PURE__*/ _closure_get_setup("a3", 7, ($scope) => _attr($scope.a, "data-label", $scope._.e));
const $Wrap_content__setup = $Wrap_content__label;
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $Wrap_content__$params = ($scope, $params3) => $Wrap_content__dynamicTag($scope, $params3[0].content);
const $Wrap_content = /*@__PURE__*/ _content$1("a2", "<div class=wrap><!></div>", " D%", $Wrap_content__setup, $Wrap_content__$params);
const $catch_content__label = /*@__PURE__*/ _const(4, /* @__PURE__ */ _closure($Wrap_content__label));
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0, $globalppWrap_content);
const $catch_content__Wrap = /*@__PURE__*/ _const(5, /* @__PURE__ */ _fill_global("a6", /*@__PURE__*/ _global_or(6, ($scope) => $catch_content__dynamicTag($scope, $scope.$.p ? "p" : $scope.f)), "p"));
const $catch_content__setup = ($scope) => $catch_content__Wrap($scope, { content: $Wrap_content($scope) });
const $catch_content__$params = ($scope, err) => $catch_content__label($scope, err?.message + "!");
const $catch_content = _content$1("a1", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
