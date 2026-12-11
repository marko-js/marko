// template.marko
const $await_content__input_label = /*@__PURE__*/ _closure_get(12, ($scope) => _text($scope.b, $scope._._._.h), "a0", ($scope) => $scope._._._, "a13", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__item($scope);
};
const $await_content__item = /*@__PURE__*/ _closure_get(15, ($scope) => _text($scope.a, $scope._.c), "a1");
const $await_content__$params = ($scope, x) => _text($scope.c, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<b><!>:<!>:<!></b>", "D%c%c%", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $for_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $for_content__await_promise($scope, $scope._._.j), "a2", ($scope) => $scope._._);
const $for_content__setup = ($scope) => {
	$for_content__p($scope);
	$await_content($scope);
};
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", $for_content__setup, /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($await_content__item)));
const $catch_content__input_items = /*@__PURE__*/ _closure_get(11, ($scope) => $catch_content__for($scope, [$scope._.g]), "a7", 0, "a12", 0);
const $catch_content = _content$1("a6", "<!><!><!>", "b%", $catch_content__input_items);
const $p = /*@__PURE__*/ _fill_let("a14", 9, /* @__PURE__ */ _closure($for_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a15", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $setup__script = _script("a11", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
