// tags/child.marko
const $for_content__input_b__OR__item = /*@__PURE__*/ _or_setup("b5", 3, ($scope) => _text($scope.a, $scope._.f + $scope.c));
const $for_content__input_b = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _for_closure(1, $for_content__input_b__OR__item, 8));
const $for_content__setup = $for_content__input_b;
const $for_content__$params = /* @__PURE__ */ _const(2, $for_content__input_b__OR__item);
const $if_content__input_b = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.f)));
const $if = /*@__PURE__*/ _if(0, "<i> </i>", "D ", $if_content__input_b);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(7, ($scope) => $if($scope, $scope.h ? 0 : 1)));
const $setup__script$1 = _script("b0", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.h);
}));
const $for = /*@__PURE__*/ _for_of_unkeyed(1, "<p> </p>", "D ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input_b = /*@__PURE__*/ _const(5, ($scope) => {
	$if_content__input_b($scope);
	$for_content__input_b($scope);
});

// template.marko
const $if_content__list = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_items($scope.a, $scope._.g)));
const $if_content__b = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_b($scope.a, $scope._.h)));
const $list = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, $if_content__list));
const $b = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(7, $if_content__b));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.b, "click", function() {
		$list($scope, $scope.g.concat("r"));
	});
	_on($scope.c, "click", function() {
		$b($scope, $scope.h + "!");
	});
});
