// template.marko
function check(fail) {
	if (fail) throw new Error("down");
}
const $catch_content = _content("a3", "Unavailable");
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => _text($scope.a, $scope._._.e), ($scope) => $scope._._, "a6", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => _text($scope.b, check($scope._._.f)), ($scope) => $scope._._, "a7", 0);
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<p><!><!></p>", "D%b%", $try_content__setup, 0, $catch_content));
const $open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.g);
}));
