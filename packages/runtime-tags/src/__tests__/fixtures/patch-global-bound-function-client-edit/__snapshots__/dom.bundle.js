// tags/code-block.marko
const $input_text__OR__highlight = /*@__PURE__*/ _or(8, ($scope) => _html($scope, $scope.h($scope.f), "a"), "b2");
const $input_text = /*@__PURE__*/ _const(5, $input_text__OR__highlight);
const $highlight = ($scope) => function(text) {
	return text.replace($scope.d, (m) => `<b class=${$scope.$.theme}>${m}</b>`);
};
_bind_global("b0 d", $highlight, "theme");

// template.marko
const $text = /*@__PURE__*/ _fill_let("a1", 2, ($scope) => $input_text($scope.b, $scope.c));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$scope.$.theme = "client";
	$text($scope, "xa");
}));
