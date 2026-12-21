// template.marko
const $await_content__$params = ($scope, text) => _text($scope.a, text);
const $placeholder_content = _content("a4", "loading");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(4, ($scope) => $try_content__await_promise($scope, $scope._.c), 0, "a2");
const $try_content__setup__script = _script("a1", ($scope) => {
	_on($scope.b, "click", function() {
		$count($scope._, +$scope._.d + 1);
	});
	console.log("ready");
});
const $try_content__count = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.c, $scope._.d), 0, "a3");
const $value = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__value));
const $count = /*@__PURE__*/ _let(3, /* @__PURE__ */ _closure($try_content__count));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$value($scope, rejectAfter(/* @__PURE__ */ new Error("client"), 2));
}));
