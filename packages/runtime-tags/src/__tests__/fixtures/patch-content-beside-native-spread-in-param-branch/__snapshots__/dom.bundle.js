// tags/wrap.marko
const $input__script = _script("c0", ($scope) => _attrs_script($scope, "a"));

// tags/outer.marko
const $wrap_content__input_value = /*@__PURE__*/ _closure_get_setup("b1", 5, ($scope) => _text($scope.a, $scope._.e), 0, "b2", 0);
const $wrap_content = _content$1("b0", " ", " ", $wrap_content__input_value);
const $input_value__closure = /*@__PURE__*/ _closure($wrap_content__input_value);
const $input_value = /*@__PURE__*/ _const(4, $input_value__closure);

// template.marko
const $input_value__OR__x = /*@__PURE__*/ _or_setup("a2", 7, ($scope) => $input_value($scope.a, $scope.e + $scope.g));
const $x = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, $input_value__OR__x));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$x($scope, +$scope.g + 1);
}));
