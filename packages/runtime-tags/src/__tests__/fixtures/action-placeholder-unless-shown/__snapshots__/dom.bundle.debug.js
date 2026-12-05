// template.marko
const $template = "<p> </p><button>load</button><button>quiet</button><button>passed</button><!><!><!>";
const $walks = "D l b b b%b%c";
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content2 = _content_resume("__tests__/template.marko_6*content", "<i>new placeholder</i>");
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko_4*content", "<i>placeholder</i>");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<u> </u>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content2__value = /*@__PURE__*/ _closure_get("value/21", ($scope) => $try_content2__await_promise($scope, $scope._._.value), ($scope) => $scope._._, "__tests__/template.marko_3_value#0:6/subscribe");
const $try_content2__setup = ($scope) => {
	$try_content2__value($scope);
	$await_content2($scope);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, $placeholder_content2);
const $if_content__setup = $if_content__try;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get("value/21", ($scope) => $try_content__await_promise($scope, $scope._.value), 0, "__tests__/template.marko_1_value#0:6/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__value($scope);
	$await_content($scope);
};
const $value__closure = /*@__PURE__*/ _closure($try_content__value, $try_content2__value);
const $value = /*@__PURE__*/ _let("value/6", $value__closure);
const $if = /*@__PURE__*/ _if("#text/5", "<!><!><!>", "b%", $if_content__setup);
const $more = /*@__PURE__*/ _let("more/7", ($scope) => $if($scope, $scope.more ? 0 : 1));
const $label = /*@__PURE__*/ _draft("label/8", ($scope) => _text($scope["#text/0"], $scope.label));
const $pattern4 = _action_resume(/*@__PURE__*/ _let("$pattern/11", ($scope) => $quiet($scope, $scope.$pattern[0])), ($scope) => $scope.$quietFn, 0, "__tests__/template.marko_0_$pattern#11/action");
const $quietFn3 = /*@__PURE__*/ _const("$quietFn", ($scope) => $pattern4($scope, $scope.$quietFn));
const $pattern5 = _action_resume(/*@__PURE__*/ _let("$pattern2/14", ($scope) => $passed($scope, $scope.$pattern2[0])), ($scope) => $scope.$passedFn, 0, "__tests__/template.marko_0_$pattern2#14/action");
const $passedFn3 = /*@__PURE__*/ _const("$passedFn", ($scope) => $pattern5($scope, $scope.$passedFn));
const $pattern6 = _action_resume(/*@__PURE__*/ _let("$pattern3/19", ($scope) => $load($scope, $scope.$pattern3[0])), ($scope) => $scope.$loadFn, 0, "__tests__/template.marko_0_$pattern3#19/action");
const $loadFn3 = /*@__PURE__*/ _const("$loadFn", ($scope) => $pattern6($scope, $scope.$loadFn));
const $try = /*@__PURE__*/ _try("#text/4", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
function $setup($scope) {
	$value($scope, "first");
	$more($scope, false);
	$label($scope, "idle");
	$quietFn3($scope, $quietFn2($scope));
	$passedFn3($scope, $passedFn2($scope));
	$loadFn3($scope, $loadFn2($scope));
	$try($scope);
}
const $quiet__script = _script("__tests__/template.marko_0_quiet#12", ($scope) => _on($scope["#button/2"], "click", $scope.quiet));
const $quiet = /*@__PURE__*/ _const("quiet", $quiet__script);
const $actions = ($scope, actions) => $actions_passed($scope, actions.passed);
const $passed = /*@__PURE__*/ _const("passed", ($scope) => $actions($scope, { passed: $scope.passed }));
const $actions_passed__script = _script("__tests__/template.marko_0_actions_passed#17", ($scope) => _on($scope["#button/3"], "click", $scope.actions_passed));
const $actions_passed = /*@__PURE__*/ _const("actions_passed", $actions_passed__script);
const $load__script = _script("__tests__/template.marko_0_load#20", ($scope) => _on($scope["#button/1"], "click", $scope.load));
const $load = /*@__PURE__*/ _const("load", $load__script);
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
_resumed["__tests__/template.marko_0/quietFn2"] = $quietFn2;
_resumed["__tests__/template.marko_0/passedFn2"] = $passedFn2;
_resumed["__tests__/template.marko_0/loadFn2"] = $loadFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
