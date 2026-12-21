// template.marko
function fail() {
	throw new Error("local");
}
const $catch_content__$params = ($scope, error) => _text($scope.a, error?.message);
const $catch_content = _content$1("a4", "<p> </p>", "D ", 0, $catch_content__$params);
const $try_content__input_label__OR__count = /*@__PURE__*/ _or_setup("a7", 2, ($scope) => _text($scope.a, $scope._.h === 1 ? fail() : $scope._.f));
const $try_content__count = /*@__PURE__*/ _closure_get_setup("a3", 10, $try_content__input_label__OR__count);
const $count__closure = /*@__PURE__*/ _closure($try_content__count);
const $count = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$count__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
