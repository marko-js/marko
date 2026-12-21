// tags/child.marko
const $for_content__input_b__OR__item = /*@__PURE__*/ _or_setup("b4", 3, ($scope) => _text($scope.a, $scope._.f + $scope.c));
const $for_content__input_b = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _for_closure(1, $for_content__input_b__OR__item, 7));
const $for_content__setup = $for_content__input_b;
const $for_content__$params = /* @__PURE__ */ _const(2, $for_content__input_b__OR__item);
const $if_content__input_b = /*@__PURE__*/ _register("b1", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.f)));
const $if = /*@__PURE__*/ _if(0, "<i> </i>", "D ", $if_content__input_b);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $for = /*@__PURE__*/ _for_of_unkeyed(1, "<p> </p>", "D ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);

// template.marko
const $list = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(9, ($scope) => $input_items($scope.a, $scope.j)));
const $show = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(10, ($scope) => $input_show($scope.a, $scope.k)));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.c, "click", function() {
		$list($scope, $scope.j.concat("r"));
	});
	_on($scope.d, "click", function() {
		$show($scope, !$scope.k);
	});
});
