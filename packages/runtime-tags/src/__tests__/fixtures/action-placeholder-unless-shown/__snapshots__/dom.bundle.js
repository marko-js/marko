// template.marko
const $await_content2__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content2 = _content("a9", "<i>new placeholder</i>");
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content = _content("a7", "<i>placeholder</i>");
const $await_content2 = /*@__PURE__*/ _await_content(0, "<u> </u>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $try_content2__value = /*@__PURE__*/ _closure_get(21, ($scope) => $try_content2__await_promise($scope, $scope._._.g), ($scope) => $scope._._, "a8");
const $try_content2__setup = ($scope) => {
	$try_content2__value($scope);
	$await_content2($scope);
};
const $if_content__setup = /* @__PURE__ */ _try(0, "<!><!><!>", "b%", $try_content2__setup, $placeholder_content2);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(21, ($scope) => $try_content__await_promise($scope, $scope._.g), 0, "a6");
const $value = /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($try_content__value, $try_content2__value));
const $if = /*@__PURE__*/ _if(5, "<!><!><!>", "b%", $if_content__setup);
const $more = /*@__PURE__*/ _let(7, ($scope) => $if($scope, $scope.h ? 0 : 1));
const $label = /*@__PURE__*/ _draft(8, ($scope) => _text($scope.a, $scope.i));
const $pattern4 = _action(/*@__PURE__*/ _let(11, ($scope) => $quiet($scope, $scope.l[0])), ($scope) => $scope.k, 0, "a3");
const $pattern5 = _action(/*@__PURE__*/ _let(14, ($scope) => $passed($scope, $scope.o[0])), ($scope) => $scope.n, 0, "a4");
const $pattern6 = _action(/*@__PURE__*/ _let(19, ($scope) => $load($scope, $scope.t[0])), ($scope) => $scope.s, 0, "a5");
const $quiet__script = _script("a11", ($scope) => _on($scope.c, "click", $scope.m));
const $quiet = /*@__PURE__*/ _const(12, $quiet__script);
const $actions = ($scope, actions) => $actions_passed($scope, actions.passed);
const $passed = /*@__PURE__*/ _const(15, ($scope) => $actions($scope, { passed: $scope.p }));
const $actions_passed__script = _script("a10", ($scope) => _on($scope.d, "click", $scope.r));
const $actions_passed = /*@__PURE__*/ _const(17, $actions_passed__script);
const $load__script = _script("a12", ($scope) => _on($scope.b, "click", $scope.u));
const $load = /*@__PURE__*/ _const(20, $load__script);
const $quietFn2 = ($scope) => function() {
	return $value($scope, new Promise((resolve) => {
		globalThis.settle = resolve;
	}));
};
const $passedFn2 = ($scope) => function() {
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
_resumed.a1 = $passedFn2;
_resumed.a2 = $loadFn2;
