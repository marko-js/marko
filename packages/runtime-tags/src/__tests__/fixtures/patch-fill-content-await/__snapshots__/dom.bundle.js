// template.marko
const $await_content__$params = ($scope, value) => _text($scope.a, value);
const $frame_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $frame_content__input_second__OR__input_first__OR__showSecond = /*@__PURE__*/ _or(1, ($scope) => $frame_content__await_promise($scope, $scope._.g ? $scope._.e : $scope._.f), "a2", 2);
const $frame_content__showSecond = /*@__PURE__*/ _closure_get(9, $frame_content__input_second__OR__input_first__OR__showSecond, "a3");
const $showSecond = /*@__PURE__*/ _fill_let("a6", 6, /* @__PURE__ */ _closure($frame_content__showSecond));
const $setup__script = _script("a5", ($scope) => _on($scope.b, "click", function() {
	$showSecond($scope, !$scope.g);
}));
