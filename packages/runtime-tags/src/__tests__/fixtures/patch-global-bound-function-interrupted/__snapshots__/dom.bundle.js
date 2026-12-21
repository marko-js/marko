// lazy.marko
const $input_text__OR__highlight = /*@__PURE__*/ _or_setup("a2", 7, ($scope) => _html($scope, $scope.g($scope.f), "a"));
const $input_text = /*@__PURE__*/ _const(5, $input_text__OR__highlight);
const $highlight = _bind_global(/*@__PURE__*/ _global_path(_filled_id("a0 d")), ($scope) => function(text) {
	return text.replace($scope.d, (m) => `<b class=${$scope.$.user.theme}>${m}</b>`);
}, "user", "theme", 0);

// template.marko
const $placeholder_content = _content$1("b3", "waiting");
const $await_content__text = /*@__PURE__*/ _closure_get_setup("b2", 7, ($scope) => $input_text($scope.a, $scope._._.f), ($scope) => $scope._._);
const $text = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($await_content__text)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$text($scope, "xa");
}));
