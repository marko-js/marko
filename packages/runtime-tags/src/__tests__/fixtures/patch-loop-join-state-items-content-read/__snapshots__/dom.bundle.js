// tags/child.marko
const $for_content__input_b__OR__item = /*@__PURE__*/ _or_setup("b6", 3, ($scope) => _text($scope.a, $scope._.e + $scope.c));
const $for_content__input_b = /*@__PURE__*/ _register("b5", /*@__PURE__*/ _for_closure(1, $for_content__input_b__OR__item, 10));
const $for_content__setup = $for_content__input_b;
const $for_content__$params = /* @__PURE__ */ _const(2, $for_content__input_b__OR__item);
const $frag_content__input_b = /*@__PURE__*/ _closure_get_setup("b1", 10, ($scope) => _text($scope.a, $scope._.e), 0, "b3", 0);
const $frag_content = _content$1("b0", "<i> </i>", "D ", $frag_content__input_b);
const $input_mode__OR__frag_content = /*@__PURE__*/ _or_setup("b2", 9, ($scope) => _attr_content($scope, "a", $scope.f ? $scope.i : null));
const $input_mode = /*@__PURE__*/ _const(5, $input_mode__OR__frag_content);
const $for = /*@__PURE__*/ _for_of_unkeyed(1, "<p> </p>", "D ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);

// template.marko
const $list = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_items($scope.a, $scope.g)));
const $m = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(7, ($scope) => $input_mode($scope.a, $scope.h)));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.b, "click", function() {
		$list($scope, $scope.g.concat("r"));
	});
	_on($scope.c, "click", function() {
		$m($scope, !$scope.h);
	});
});
