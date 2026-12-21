// tags/code-block.marko
const $input_text__OR__highlight = /*@__PURE__*/ _or_setup("b2", 8, ($scope) => _html($scope, $scope.h($scope.f), "a"));
const $input_text = /*@__PURE__*/ _const(5, $input_text__OR__highlight);
const $highlight = _bind_global(_filled_id("b0 d"), ($scope) => function(text) {
	return text.replace($scope.d, (m) => `<b class=${$scope.$.theme}>${m}</b>`);
}, "theme");

// template.marko
const $text = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $input_text($scope.b, $scope.c)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$scope.$.theme = "client";
	$text($scope, "xa");
}));
