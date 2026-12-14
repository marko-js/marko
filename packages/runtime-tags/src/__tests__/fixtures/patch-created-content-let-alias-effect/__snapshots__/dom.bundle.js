// template.marko
const $wrap_content__text__script = _script("a0", ($scope) => $scope.a.textContent = $scope._._.g);
const $wrap_content__text = /*@__PURE__*/ _closure_get(7, $wrap_content__text__script, "a1", ($scope) => $scope._._);
const $text = /*@__PURE__*/ _fill_let("a5", 6, /* @__PURE__ */ _closure($wrap_content__text));
const $setup__script = _script("a4", ($scope) => _on($scope.a, "click", function() {
	$text($scope, $scope.g + "!");
}));
