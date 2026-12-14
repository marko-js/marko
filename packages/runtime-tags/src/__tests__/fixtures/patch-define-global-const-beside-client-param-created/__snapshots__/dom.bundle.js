// template.marko
const $catch_content = _content$1("a3", "x");
const $if_content__x = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $Row_content__tag_input_x($scope.a, $scope._.f), "a10");
const $try_content__filters_label__OR__x = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._._.d + $scope._.d), "a2");
const $try_content__x = /*@__PURE__*/ _closure_get(8, $try_content__filters_label__OR__x, "a1");
const $Row_content__tag_input_x = /*@__PURE__*/ _const(3, /* @__PURE__ */ _closure($try_content__x));
const $x = /*@__PURE__*/ _fill_let("a9", 5, $if_content__x);
const $setup__script = _script("a8", ($scope) => _on($scope.b, "click", function() {
	$x($scope, $scope.f + "!");
}));
