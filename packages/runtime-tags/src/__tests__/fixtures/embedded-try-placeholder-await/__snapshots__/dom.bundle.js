// template.marko
const $placeholder_content = _content("a2", "loading");
const $try_content__value = /*@__PURE__*/ _closure_get(3, ($scope) => _text($scope.a, $scope._.c), 0, "a1");
const $value = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__value));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$value($scope, +$scope.c + 1);
}));
