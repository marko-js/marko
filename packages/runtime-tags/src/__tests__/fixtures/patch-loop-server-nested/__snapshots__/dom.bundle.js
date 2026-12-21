// template.marko
const $for_content2__item = /*@__PURE__*/ _for_closure(0, ($scope) => _text($scope.a, $scope._.c), 7);
const $for_content2__setup = $for_content2__item;
const $for_content2__$params = ($scope, s) => _text($scope.b, s);
const $for_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<li><!><!></li>", "D%b%", $for_content2__setup, $for_content2__$params);
const $for_content__input_list = /*@__PURE__*/ _register("a2", /*@__PURE__*/ _for_closure(0, ($scope) => $for_content__for($scope, [$scope._.e]), 6));
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", $for_content__input_list, /* @__PURE__ */ _const(2, $for_content2__item));
const $items = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $for($scope, [$scope.f])));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$items($scope, [...$scope.f, "b"]);
}));
