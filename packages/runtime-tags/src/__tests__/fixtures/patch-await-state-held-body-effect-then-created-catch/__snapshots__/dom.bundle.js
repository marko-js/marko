// template.marko
const $catch_content2__input_label__script = _script_patch("a7 ^h", ($scope) => console.log("catch effect", $scope._.h));
const $catch_content2__input_label = /*@__PURE__*/ _closure_get(12, ($scope) => {
	_text($scope.a, $scope._.h);
	$catch_content2__input_label__script($scope);
}, "a8", 0, "a12", 2);
const $catch_content2 = _content$1("a10", "<b> </b>", "D ", $catch_content2__input_label);
const $await_content__input_label__script = _script_patch("a0 ^^h", ($scope) => console.log("body effect", $scope._._.h));
const $await_content__input_label = /*@__PURE__*/ _closure_get(12, ($scope) => {
	_text($scope.a, $scope._._.h);
	$await_content__input_label__script($scope);
}, "a1", ($scope) => $scope._._, "a12", 0);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<i><!>:<!></i>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(15, ($scope) => $catch_content__await_promise($scope, $scope._.k), "a2");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a6", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a13", 10, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a14", 11, ($scope) => _attr($scope.b, "disabled", !$scope.l));
const $setup__script = _script("a11", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.l("settled");
	});
});
