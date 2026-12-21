// template.marko
const $await_content__$params = ($scope, value) => _text($scope.a, value);
const $placeholder_content = _content("a2", "LOADING...");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__clickCount = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content__await_promise($scope, resolveAfter($scope._.c)), 0, "a1");
const $clickCount = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__clickCount));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$clickCount($scope, +$scope.c + 1);
}));
