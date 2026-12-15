// template.marko
function fail() {
	throw new Error("local");
}
const $catch_content__$params = ($scope, error) => _text($scope.a, error?.message);
const $catch_content = _content$1("a4", "<p> </p>", "D ", 0, $catch_content__$params);
const $try_content__input_label__OR__count = /*@__PURE__*/ _or(2, ($scope) => _text($scope.a, $scope._.h === 1 ? fail() : $scope._.f), "a2");
const $try_content__count = /*@__PURE__*/ _closure_get(10, $try_content__input_label__OR__count, "a3");
const $count__closure = /*@__PURE__*/ _closure($try_content__count);
const $count = /*@__PURE__*/ _fill_let("a7", 7, ($scope) => {
	_text($scope.b, $scope.h);
	$count__closure($scope);
});
const $setup__script = _script("a6", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
