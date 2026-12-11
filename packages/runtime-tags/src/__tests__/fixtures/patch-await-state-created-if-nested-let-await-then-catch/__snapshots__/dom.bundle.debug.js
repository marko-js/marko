// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!><!>";
const $walks = " b b%b%c";
function boom(msg) {
	throw new Error(msg);
}
const $await_content3__x = /*@__PURE__*/ _closure_get("x/15", ($scope) => _text($scope["#text/1"], $scope._.x), "__tests__/template.marko_6_x#2:2/subscribe");
const $await_content3__setup = $await_content3__x;
const $await_content3__$params = ($scope, y) => _text($scope["#text/0"], y);
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/13", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : "ok"), "__tests__/template.marko_5_input_fail#0:9/subscribe");
const $try_content__setup = $try_content__input_fail;
const $await_content2__m = _let("m/4", ($scope) => _text($scope["#text/0"], $scope.m));
const $await_content2__input_label = /*@__PURE__*/ _closure_get("input_label/12", ($scope) => $await_content2__m($scope, $scope._._.input_label), "__tests__/template.marko_4_input_label#0:8/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#8/subscribers", 1);
const $await_content2__setup = $await_content2__input_label;
const $await_content2__$params = ($scope, z) => _text($scope["#text/1"], z);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<b><!>:<!></b>", "D%c%", $await_content2__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/14", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_3_p#0:10/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content2($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_3*content", "<!><!><!>", "b%", $catch_content__setup);
const $await_content3 = /*@__PURE__*/ _await_content("#text/0", "<i><!>:<!></i>", "D%c%", $await_content3__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content3__$params);
const $await_content__q = _fill_let_resume("__tests__/template.marko_2_q#3/fill", "q/3", ($scope) => $await_content__await_promise($scope, $scope.q));
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/12", ($scope) => $await_content__q($scope, $scope._._.input_label), "__tests__/template.marko_2_input_label#0:8/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#8/subscribers", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content3($scope);
};
const $await_content__x__closure = /*@__PURE__*/ _closure($await_content3__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__closure);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__p = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:10/setup");
const $if_content__setup = ($scope) => {
	$if_content__p._($scope);
	$await_content($scope);
};
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#10/fill", "p/10", ($scope) => {
	$if_content__p($scope);
	$p__closure($scope);
});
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
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_label($scope, input.label);
	$input_fail($scope, input.fail);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $await_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
