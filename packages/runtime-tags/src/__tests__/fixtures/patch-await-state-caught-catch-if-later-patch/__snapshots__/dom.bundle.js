// template.marko
const $await_content__input_label = /*@__PURE__*/ _closure_get(12, ($scope) => _text($scope.a, $scope._._._.h), "a0", ($scope) => $scope._._._, "a12", 0);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $if_content__await_promise($scope, $scope._._.j), "a1", ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__p($scope);
	$await_content($scope);
};
const $catch_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $catch_content__input_show = /*@__PURE__*/ _closure_get(11, ($scope) => $catch_content__if($scope, $scope._.g ? 0 : 1), "a6", 0, "a11", 0);
const $catch_content = _content$1("a5", "<!><!><!>", "b%", $catch_content__input_show);
const $p = /*@__PURE__*/ _fill_let("a13", 9, /* @__PURE__ */ _closure($if_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a14", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $setup__script = _script("a10", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
