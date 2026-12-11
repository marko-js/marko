// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!><!>";
const $walks = " b b%b%c";
function boom(msg) {
	throw new Error(msg);
}
const $if_content2__setup = ($scope) => _text($scope["#text/0"], boom("client"));
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill_let_resume("__tests__/template.marko_4_open#1/fill", "open/1", ($scope) => $if_content__if($scope, $scope.open ? 0 : 1));
const $if_content__setup = ($scope) => $if_content__open($scope, true);
const $try_content__input_label__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : $scope._.input_label), "__tests__/template.marko_3_input_label#0:8_input_fail#0:9/setup");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/12", $try_content__input_label__OR__input_fail, "__tests__/template.marko_3_input_label#0:8/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/13", $try_content__input_label__OR__input_fail, "__tests__/template.marko_3_input_fail#0:9/subscribe");
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/12", ($scope) => _text($scope["#text/0"], $scope._._.input_label), "__tests__/template.marko_2_input_label#0:8/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#8/subscribers", 0);
const $await_content__setup__script = _script("__tests__/template.marko_2", ($scope) => globalThis.effectRuns = (globalThis.effectRuns || 0) + 1);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/14", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:10/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#10/fill", "p/10", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#11/fill", "resolve/11", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $try = /*@__PURE__*/ _try("#text/3", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
});
function $setup($scope) {
	$resolve($scope);
	$try($scope);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $input_reject = ($scope, input_reject) => $if($scope, input_reject ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_reject($scope, input.reject);
	$input_label($scope, input.label);
	$input_fail($scope, input.fail);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
