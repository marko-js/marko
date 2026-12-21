// template.marko
function boom(message) {
	throw new Error(message);
}
const $if_content3__setup = ($scope) => _text($scope.a, boom("client"));
const $if_content2__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content3__setup);
const $if_content2__x = _fill("a7", /*@__PURE__*/ _let(1, ($scope) => $if_content2__if($scope, $scope.b ? 0 : 1)));
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 10, ($scope) => _text($scope.a, $scope._._.h), ($scope) => $scope._._, "a5", 0);
const $await_content = /*@__PURE__*/ _await_content(0, "<span> </span>", "D ", $await_content__input_label);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0);
const $if_content__input_outer = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__await_promise($scope, $scope._.g)));
const $if_content__setup = ($scope) => {
	$if_content__input_outer._($scope);
	$await_content($scope);
};
const $if2 = /*@__PURE__*/ _if(2, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(8, ($scope) => $if2($scope, $scope.i ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.i);
}));
