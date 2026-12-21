// template.marko
const $for_content2__o = /*@__PURE__*/ _for_closure(0, ($scope) => _text($scope.a, $scope._.c), 5);
const $for_content2__setup = $for_content2__o;
const $for_content2__$params = ($scope, i) => _text($scope.b, i);
const $for_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<div><!><!></div>", "D%b%", $for_content2__setup, $for_content2__$params);
const $for_content__inner = /*@__PURE__*/ _for_closure(0, ($scope) => $for_content__for($scope, [$scope._.d]), 4);
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", $for_content__inner, /* @__PURE__ */ _const(2, $for_content2__o));
const $outer = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $for($scope, [$scope.c])));
const $inner = _fill("a2", /*@__PURE__*/ _let(3, $for_content__inner));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$outer($scope, [...$scope.c, "b"]);
}));
