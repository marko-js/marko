// tags/show-await.marko
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $await_content__shown = _let(5, ($scope) => $await_content__dynamicTag($scope, $scope.f));
const $await_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$await_content__shown($scope, void 0);
}));
const $await_content__$params = ($scope, x) => _text($scope.c, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $showawait_content = _content$1("a0", "<em>static</em>");
const $if_content__p = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.g), "a4");
const $p = /*@__PURE__*/ _fill_let("a3", 6, $if_content__p);
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
