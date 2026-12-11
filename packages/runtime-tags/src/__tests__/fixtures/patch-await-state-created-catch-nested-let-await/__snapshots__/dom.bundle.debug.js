// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__input_label__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : $scope._.input_label), "__tests__/template.marko_4_input_label#0:6_input_fail#0:7/setup");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/10", $try_content__input_label__OR__input_fail, "__tests__/template.marko_4_input_label#0:6/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/11", $try_content__input_label__OR__input_fail, "__tests__/template.marko_4_input_fail#0:7/subscribe");
const $await_content2__input_label = /*@__PURE__*/ _closure_get("input_label/10", ($scope) => _text($scope["#text/0"], $scope._._._.input_label), "__tests__/template.marko_3_input_label#0:6/subscribe", ($scope) => $scope._._._, "__tests__/template.marko_0_input_label#6/subscribers", 1);
const $await_content2__setup = ($scope) => {
	$await_content2__input_label($scope);
	$await_content2__x($scope);
};
const $await_content2__x = /*@__PURE__*/ _closure_get("x/13", ($scope) => _text($scope["#text/2"], $scope._.x), "__tests__/template.marko_3_x#2:2/subscribe");
const $await_content2__$params = ($scope, y) => _text($scope["#text/1"], y);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<i><!>:<!>:<!></i>", "D%c%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__q = _fill_let_resume("__tests__/template.marko_2_q#3/fill", "q/3", ($scope) => $await_content__await_promise($scope, $scope.q));
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/10", ($scope) => $await_content__q($scope, $scope._._.input_label), "__tests__/template.marko_2_input_label#0:6/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#6/subscribers", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content2($scope);
};
const $await_content__x__closure = /*@__PURE__*/ _closure($await_content2__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__closure);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/12", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:8/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#8/fill", "p/8", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#9/fill", "resolve/9", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $try = /*@__PURE__*/ _try("#text/2", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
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
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
	$input_fail($scope, input.fail);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $await_content2__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
