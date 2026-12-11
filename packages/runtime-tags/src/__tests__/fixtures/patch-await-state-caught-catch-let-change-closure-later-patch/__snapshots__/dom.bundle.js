// template.marko
const $await_content__draft = /*@__PURE__*/ _fill_let_change("a3", 7, ($scope) => _text($scope.d, $scope.h));
const $await_content__input_label = /*@__PURE__*/ _closure_get(11, ($scope) => {
	_text($scope.b, $scope._._.g);
	$await_content__draft($scope, $scope._._.g, $valueChange($scope));
}, "a2", ($scope) => $scope._._, "a11", 0);
const $await_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$await_content__draft($scope, $scope.h + "!");
}));
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__saved($scope);
	$await_content__setup__script($scope);
};
const $await_content__saved = /*@__PURE__*/ _closure_get(14, ($scope) => _text($scope.e, $scope._._.k), "a4", ($scope) => $scope._._);
const $await_content__$params = ($scope, x) => _text($scope.c, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<button class=edit><!>:<!></button><i><!>|<!></i>", " D%c%lD%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(13, ($scope) => $catch_content__await_promise($scope, $scope._.i), "a5");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a9", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a12", 8, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a13", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $saved = /*@__PURE__*/ _fill_let("a14", 10, /* @__PURE__ */ _closure($await_content__saved));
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
const $valueChange = ($scope) => function(v) {
	$saved($scope._._, v);
};
_resumed.a0 = $valueChange;
