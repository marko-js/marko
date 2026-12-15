// template.marko
const $placeholder_content = _content$1("a5", "waiting");
const $await_content__title__script = _script_patch("a1 ^^g", ($scope) => console.log($scope._._.g()));
const $await_content__n = /*@__PURE__*/ _closure_get(10, ($scope) => _text($scope.b, $scope._._.h), "a3", ($scope) => $scope._._);
const $n = /*@__PURE__*/ _fill_let("a7", 7, /* @__PURE__ */ _closure($await_content__n));
const $setup__script = _script("a6", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.h + 1);
}));
const $title = ($scope) => function() {
	return $scope.e;
};
_bind_resume("a0 e", $title);
