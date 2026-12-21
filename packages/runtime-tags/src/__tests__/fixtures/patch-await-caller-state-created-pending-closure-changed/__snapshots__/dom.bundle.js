// tags/show-await.marko
const $await_content__m = _let(6, ($scope) => _text($scope.b, $scope.g));
const $await_content__input_c = /*@__PURE__*/ _closure_get_setup("b0", 6, ($scope) => {
	_text($scope.c, $scope._.e);
	$await_content__m($scope, $scope._.e);
});
const $await_content__$params = ($scope, x) => _text($scope.d, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;
const $input_c__closure = /*@__PURE__*/ _closure($await_content__input_c);
const $input_c = /*@__PURE__*/ _const(4, $input_c__closure);

// template.marko
const $if_content__p = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(4, 0, ($scope) => $input_promise($scope.a, $scope._.k)));
const $if_content__c = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(4, 0, ($scope) => $input_c($scope.a, $scope._.m)));
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(10, $if_content__p));
const $resolve = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(11, ($scope) => _attr($scope.b, "disabled", !$scope.l)));
const $c = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(12, ($scope) => {
	_text($scope.d, $scope.m);
	$if_content__c($scope);
}));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.l("settled");
	});
	_on($scope.c, "click", function() {
		$c($scope, $scope.m + "+");
	});
});
