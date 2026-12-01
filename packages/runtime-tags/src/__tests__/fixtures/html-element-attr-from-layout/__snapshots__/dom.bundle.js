// tags/layout.marko
const $input_lang = ($scope, input_lang) => _attr($scope.a, "lang", input_lang);

// template.marko
const $layout_content__lang = /*@__PURE__*/ _closure_get(2, ($scope) => _text($scope.b, $scope._.b), 0, "a1");
const $layout_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$lang($scope._, "fr");
}));
const $lang__closure = /*@__PURE__*/ _closure($layout_content__lang);
const $lang = /*@__PURE__*/ _let(1, ($scope) => {
	$input_lang($scope.a, $scope.b);
	$lang__closure($scope);
});
