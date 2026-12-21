// tags/kid.marko
const $if_content__value__script = _script("b0", ($scope) => console.log("child", $scope._.f));
const $if_content__value = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => {
	_text($scope.b, $scope._.f);
	$if_content__value__script($scope);
}));
const $if_content__setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$value($scope._, $scope._.f + "!");
}));
const $value = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(5, $if_content__value));

// template.marko
function fail() {
	throw new Error("local");
}
const $catch_content = _content$1("a4", "broken");
const $try_content__input_label__OR__n = /*@__PURE__*/ _or_setup("a7", 2, ($scope) => _text($scope.a, $scope._.h === 1 ? fail() : $scope._.f));
const $try_content__n = /*@__PURE__*/ _closure_get_setup("a3", 10, $try_content__input_label__OR__n);
const $n__closure = /*@__PURE__*/ _closure($try_content__n);
const $n = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$n__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.h + 1);
}));
