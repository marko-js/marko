// tags/wrapper.marko
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $catch_content__input_fallback = /*@__PURE__*/ _closure_get(6, ($scope) => $catch_content__dynamicTag($scope, $scope._.d), "b0", 0, "b4", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_fallback($scope);
	$catch_content__input_content($scope);
};
const $catch_content__dynamicTag2 = /*@__PURE__*/ _dynamic_tag(1);
const $catch_content__input_content = /*@__PURE__*/ _closure_get(7, ($scope) => $catch_content__dynamicTag2($scope, $scope._.e), "b1", 0, "b5", 0);
const $catch_content = _content$1("b3", "<!><!><!><!>", "b%b%", $catch_content__setup);

// template.marko
const $fallback_content = _content$1("a2", "<em> </em>", "D ", /* @__PURE__ */ _fill_global("a0", ($scope) => _text($scope.a, $scope.$.label), "label"));
const $wrapper_content = _content$1("a3", "<b> </b>", "D ", /* @__PURE__ */ _fill_global("a1", ($scope) => _text($scope.a, $scope.$.label), "label"));
