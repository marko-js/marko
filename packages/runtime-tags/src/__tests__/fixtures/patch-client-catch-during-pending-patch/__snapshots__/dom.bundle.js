// template.marko
const $await_content2__$params = ($scope, w) => _text($scope.a, w);
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a6", "<b> </b>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content$1("a5", "Loading");
const $try_content__await_promise2 = /*@__PURE__*/ _await_promise(1, $await_content2__$params);
const $try_content__input_second__OR__attempt = /*@__PURE__*/ _or(2, ($scope) => $try_content__await_promise2($scope, $scope._.j === 1 ? $scope._.i : Promise.reject(/* @__PURE__ */ new Error("nope"))), "a3");
const $try_content__attempt = /*@__PURE__*/ _closure_get(13, $try_content__input_second__OR__attempt, "a4");
const $attempt__closure = /*@__PURE__*/ _closure($try_content__attempt);
const $attempt = /*@__PURE__*/ _fill_let("a9", 9, ($scope) => {
	_text($scope.b, $scope.j);
	$attempt__closure($scope);
});
const $setup__script = _script("a8", ($scope) => _on($scope.a, "click", function() {
	$attempt($scope, +$scope.j + 1);
}));
