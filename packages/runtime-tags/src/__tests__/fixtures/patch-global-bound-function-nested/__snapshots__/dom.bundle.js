// tags/code-block.marko
const $input_text__OR__highlight = /*@__PURE__*/ _or(7, ($scope) => _html($scope, $scope.g($scope.f), "a"), "b9");
const $highlight2__script = _script_patch("b8 g", ($scope) => console.log($scope.g("x")));
const $theme2__script = _script_patch("b7 i", ($scope) => console.log($scope.i()));
const $locale2__script = _script_patch("b6 j", ($scope) => console.log($scope.j()));
const $input_text = /*@__PURE__*/ _const(5, $input_text__OR__highlight);
const $highlight = ($scope) => function(text) {
	return text.replace($scope.d, (m) => `<b class=${$scope.$.user.theme}>${m}</b>`);
};
const $theme = ($scope) => function() {
	return $scope.$.user.theme;
};
const $locale = ($scope) => function() {
	return $scope.$.locale;
};
_bind_global("b0 d", $highlight, "user", "theme", _global_path);
_bind_global("b1", $theme, "user", "theme", _global_path);
_bind_global("b2", $locale, "locale");

// template.marko
const $text = /*@__PURE__*/ _fill_let("a1", 2, ($scope) => $input_text($scope.b, $scope.c));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$text($scope, "xa");
}));
