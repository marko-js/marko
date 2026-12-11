// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $await_content__l = /*@__PURE__*/ _closure_get("l/14", ($scope) => _text($scope["#text/0"], $scope._._.l), "__tests__/template.marko_4_l#1:1/subscribe", ($scope) => $scope._._, "__tests__/template.marko_1_l#1/subscribers", 0);
const $await_content__setup = $await_content__l;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/13", ($scope) => $catch_content__await_promise($scope, $scope._._.p), "__tests__/template.marko_3_p#0:9/subscribe", ($scope) => $scope._._);
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_3*content", "<!><!><!>", "b%", $catch_content__setup);
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/12", ($scope) => _text($scope["#text/0"], $scope._._.input_fail ? boom("x") : "ok"), "__tests__/template.marko_2_input_fail#0:8/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_fail#8/subscribers", 0);
const $try_content__setup = $try_content__input_fail;
const $if_content__l__closure = /*@__PURE__*/ _closure($await_content__l);
const $if_content__l = /*@__PURE__*/ _const("l", $if_content__l__closure);
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__l($scope, $scope._.input_label + "!"), "__tests__/template.marko_1_input_label#0:7/setup");
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__try($scope);
};
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#9/fill", "p/9", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#10/fill", "resolve/10", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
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
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_label($scope, input.label);
	$input_fail($scope, input.fail);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
