// template.marko
const $await_content2__$params = ($scope, v) => _text($scope.a, v);
const $catch_content2__err_message = /*@__PURE__*/ _const(4, /* @__PURE__ */ _fill_global("a10", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope.a, $scope.$.label + " " + $scope.e)), "label"));
const $await_content2 = /*@__PURE__*/ _await_content(1, "<i> </i>", "D ");
const $catch_content2__await_promise = /*@__PURE__*/ _await_promise(1, $await_content2__$params);
const $catch_content2__setup__$global_p = /*@__PURE__*/ _fill_global("a11", ($scope) => $catch_content2__await_promise($scope, $scope.$.p), "p");
const $catch_content2__setup = ($scope) => {
	$await_content2($scope);
	$catch_content2__setup__$global_p($scope);
};
const $catch_content2__$params = ($scope, err) => $catch_content2__err_message($scope, err?.message);
const $catch_content2 = _content$1("a4", "<b> </b><!><!>", "D l%", $catch_content2__setup, $catch_content2__$params);
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $catch_content__err_message = /*@__PURE__*/ _const(4, /* @__PURE__ */ _fill_global("a7", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope.a, $scope.$.label + " " + $scope.e)), "label"));
const $await_content = /*@__PURE__*/ _await_content(1, "<i> </i>", "D ");
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content__$params);
const $catch_content__setup__$global_p = /*@__PURE__*/ _fill_global("a8", ($scope) => $catch_content__await_promise($scope, $scope.$.p), "p");
const $catch_content__setup = ($scope) => {
	$await_content($scope);
	$catch_content__setup__$global_p($scope);
};
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("a3", "<b> </b><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $setup__script = _script("a0", ($scope) => document.body.dataset.ready = "1");
