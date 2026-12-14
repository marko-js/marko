// template.marko
let $load_Outer_tag_input_p = /*@__PURE__*/ _load_signal(($_) => import("./v:outer.marko.input_p.mjs"), "_b");
const $p = /*@__PURE__*/ _fill_let("c1", 10, ($scope) => $load_Outer_tag_input_p($scope.e, $scope.k));
const $resolve = /*@__PURE__*/ _fill_let("c2", 11, ($scope) => _attr($scope.b, "disabled", !$scope.l));
const $setup__script = _script("c0", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.l("settled");
	});
});

// outer.marko
const $if_content__input_label = /*@__PURE__*/ _closure_get(8, ($scope) => $input_label($scope.a, $scope._._._.f), "b0", ($scope) => $scope._._._, "b13", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_label($scope);
	$if_content__x._($scope);
	$setup($scope.a);
};
const $if_content__x = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_x($scope.a, $scope._.c), "b1");
const $await_content__if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $if_content__setup);
const $await_content__input_fail = /*@__PURE__*/ _closure_get(7, ($scope) => $await_content__if($scope, $scope._._.e ? 0 : 1), "b6", ($scope) => $scope._._, "b12", 0);
const $await_content__setup = $await_content__input_fail;
const $await_content__$params = /* @__PURE__ */ _const(2, $if_content__x);
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__input_p = /*@__PURE__*/ _closure_get(6, ($scope) => $catch_content__await_promise($scope, $scope._.d), "b7", 0, "b11", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_p($scope);
	$await_content($scope);
};
const $catch_content = _content("b5", "<!><!><!>", "b%", $catch_content__setup);
const $input_p__closure = /*@__PURE__*/ _closure($catch_content__input_p);
const $input_p = /*@__PURE__*/ _const(3, $input_p__closure);

// child.marko
const $template = "<b><!>:<!></b>";
const $walks = " D%c%l";
const $draft__script = _script("a0", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log($scope.h);
});
const $draft = /*@__PURE__*/ _fill_let("a2", 7, ($scope) => {
	_text($scope.b, $scope.h);
	$draft__script($scope);
});
const $input_label = $draft;
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$draft($scope, $scope.h + "!");
}));
const $setup = $setup__script;
const $input_x = ($scope, input_x) => _text($scope.c, input_x);
