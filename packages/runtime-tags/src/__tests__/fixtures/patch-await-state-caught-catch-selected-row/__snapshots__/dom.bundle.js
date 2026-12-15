// template.marko
const $for_content__input_label = /*@__PURE__*/ _for_selector(0, 6, ($scope) => {
	_attr_class_item($scope.a, "on", $scope._._._.g === $scope.M);
	_text($scope.b, $scope._._._.g === $scope.M ? "on" : "off");
}, "a0", ($scope) => $scope._._);
const $for_content__setup = ($scope) => {
	$for_content__input_label._($scope);
	_attr($scope.a, "data-k", $scope.M);
};
const $await_content__input_label = /*@__PURE__*/ _closure_get(10, $for_content__input_label, "a5", ($scope) => $scope._._, "a11", 0);
const $await_content__for = /*@__PURE__*/ _for_of(0, "<i> </i>", " D ", $for_content__setup);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__for($scope, [[{ id: "L" }, { id: "M" }], "id"]);
};
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0);
const $catch_content__p = /*@__PURE__*/ _closure_get(12, ($scope) => $catch_content__await_promise($scope, $scope._.i), "a6");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a4", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a12", 8, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a13", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $setup__script = _script("a10", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
});
