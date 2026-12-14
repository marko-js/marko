// tags/show-await.marko
const $if_content__x = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.d), "b0");
const $await_content__if = /*@__PURE__*/ _if(1, "<b><!>!</b>", "D%", $if_content__x);
const $await_content__$params = /* @__PURE__ */ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	$await_content__if($scope, $scope.d ? 0 : 1);
	$if_content__x($scope);
});
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.g), "a3");
const $p = /*@__PURE__*/ _fill_let("a2", 6, $if_content__p);
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
