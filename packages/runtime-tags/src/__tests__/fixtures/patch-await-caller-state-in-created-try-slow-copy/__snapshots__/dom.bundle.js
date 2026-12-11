// tags/show-await.marko
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $placeholder_content = _content$1("a1", "loading");
const $try_content__p = /*@__PURE__*/ _closure_get(7, ($scope) => $input_promise($scope.a, $scope._._.g), "a0", ($scope) => $scope._._);
const $p = /*@__PURE__*/ _fill_let("a5", 6, /* @__PURE__ */ _closure($try_content__p));
const $setup__script = _script("a4", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
