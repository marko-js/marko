// template.marko
const $placeholder_content = _content$1("a14", "<i>loading</i>");
const $await_content2__$params = ($scope, y) => _text($scope.b, y);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $if_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $if_content__await_promise($scope, $scope._._.j), "a7", ($scope) => $scope._._);
const $await_content__input_label = /*@__PURE__*/ _closure_get(11, ($scope) => _text($scope.a, $scope._._._.g), "a0", ($scope) => $scope._._._, "a16", 0);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $catch_content__await_promise($scope, $scope._._.j), "a1", ($scope) => $scope._._);
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a5", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a17", 9, /* @__PURE__ */ _closure($catch_content__p, $if_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a18", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $setup__script = _script("a15", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
