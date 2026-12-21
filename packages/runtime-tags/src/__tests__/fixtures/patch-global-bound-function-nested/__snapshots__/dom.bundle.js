// tags/code-block.marko
const $input_text__OR__highlight = /*@__PURE__*/ _or_setup("b9", 7, ($scope) => _html($scope, $scope.g($scope.f), "a"));
const $highlight2__script = _script_patch(_filled_id("b5 g"), ($scope) => console.log($scope.g("x")));
const $theme2__script = _script_patch(_filled_id("b4 i"), ($scope) => console.log($scope.i()));
const $locale2__script = _script_patch(_filled_id("b3 j"), ($scope) => console.log($scope.j()));
const $input_text = /*@__PURE__*/ _const(5, $input_text__OR__highlight);
const $highlight = _bind_global(/*@__PURE__*/ _global_path(_filled_id("b0 d")), ($scope) => function(text) {
	return text.replace($scope.d, (m) => `<b class=${$scope.$.user.theme}>${m}</b>`);
}, "user", "theme", 0);
const $theme = _bind_global(/*@__PURE__*/ _global_path("b1"), ($scope) => function() {
	return $scope.$.user.theme;
}, "user", "theme", 0);
const $locale = _bind_global("b2", ($scope) => function() {
	return $scope.$.locale;
}, "locale");

// template.marko
const $text = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $input_text($scope.b, $scope.c)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$text($scope, "xa");
}));
