// template.marko
function fail(message) {
	throw new Error(message);
}
const $catch_content__edits = /*@__PURE__*/ _fill("a9", /*@__PURE__*/ _let(6, ($scope) => _text($scope.c, $scope.g)));
const $catch_content__setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$catch_content__edits($scope, +$scope.g + 1);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__edits($scope, 0);
	$catch_content__setup__script($scope);
};
const $catch_content__$params = ($scope, error) => _text($scope.b, error?.message);
const $catch_content = _content$1("a4", "<button class=edit><!>:<!></button>", " D%c%", $catch_content__setup, $catch_content__$params);
const $try_content__input_error__OR__input_label__OR__count = /*@__PURE__*/ _or_setup("a8", 1, ($scope) => _text($scope.a, $scope._.f ? fail($scope._.f) : $scope._.h === 1 ? fail("client") : $scope._.g), 2);
const $try_content__count = /*@__PURE__*/ _closure_get_setup("a3", 10, $try_content__input_error__OR__input_label__OR__count);
const $count__closure = /*@__PURE__*/ _closure($try_content__count);
const $count = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$count__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
