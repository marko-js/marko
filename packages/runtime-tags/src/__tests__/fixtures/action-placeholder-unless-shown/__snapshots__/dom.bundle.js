// template.marko
const $await_content2__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content2 = _content("a7", "<i>new placeholder</i>");
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content = _content("a5", "<i>placeholder</i>");
const $await_content2 = /*@__PURE__*/ _await_content(0, "<u> </u>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $try_content2__value = /*@__PURE__*/ _closure_get(13, ($scope) => $try_content2__await_promise($scope, $scope._._.f), ($scope) => $scope._._, "a6");
const $try_content2__setup = ($scope) => {
	$try_content2__value($scope);
	$await_content2($scope);
};
const $if_content__setup = /* @__PURE__ */ _try(0, "<!><!><!>", "b%", $try_content2__setup, $placeholder_content2);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(13, ($scope) => $try_content__await_promise($scope, $scope._.f), 0, "a4");
const $value = /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($try_content__value, $try_content2__value));
const $if = /*@__PURE__*/ _if(4, "<!><!><!>", "b%", $if_content__setup);
const $more = /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $label = /*@__PURE__*/ _draft(7, ($scope) => _text($scope.a, $scope.h));
const $quiet__script = _script("a9", ($scope) => _on($scope.b, "click", $scope.k));
const $quiet = _action(/*@__PURE__*/ _let(10, $quiet__script), 10, ($scope) => $scope.j, 0, "a2");
const $load__script = _script("a8", ($scope) => _on($scope.c, "click", $scope.m));
const $load = _action(/*@__PURE__*/ _let(12, $load__script), 12, ($scope) => $scope.l, 0, "a3");
const $quietFn2 = ($scope) => function() {
	return $value($scope, new Promise((resolve) => {
		globalThis.settle = resolve;
	}));
};
const $loadFn2 = ($scope) => function() {
	$label($scope, "loading");
	$more($scope, true);
	return $value($scope, new Promise((resolve) => {
		globalThis.settle = resolve;
	}));
};
_resumed.a0 = $quietFn2;
_resumed.a1 = $loadFn2;
