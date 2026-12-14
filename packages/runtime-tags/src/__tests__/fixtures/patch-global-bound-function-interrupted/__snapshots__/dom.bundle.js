// lazy.marko
const $input_text__OR__highlight = /*@__PURE__*/ _or(7, ($scope) => _html($scope, $scope.g($scope.f), "a"), "a2");
const $input_text = /*@__PURE__*/ _const(5, $input_text__OR__highlight);
const $highlight = ($scope) => function(text) {
	return text.replace($scope.d, (m) => `<b class=${$scope.$.user.theme}>${m}</b>`);
};
_bind_global("a0 d", $highlight, "user", "theme", _global_path);

// template.marko
const $placeholder_content = _content$1("b2", "waiting");
const $await_content__text = /*@__PURE__*/ _closure_get(7, ($scope) => $input_text($scope.a, $scope._._.f), "b0", ($scope) => $scope._._);
const $text = /*@__PURE__*/ _fill_let("b4", 5, /* @__PURE__ */ _closure($await_content__text));
const $setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$text($scope, "xa");
}));
