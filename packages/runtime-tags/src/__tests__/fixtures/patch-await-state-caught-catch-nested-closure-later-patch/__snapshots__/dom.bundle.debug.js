// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><button class=settle2>settle inner</button><!><!>";
const $walks = " b b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__input_label__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : $scope._.input_label), "__tests__/template.marko_4_input_label#0:7_input_fail#0:8/setup");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/13", $try_content__input_label__OR__input_fail, "__tests__/template.marko_4_input_label#0:7/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/14", $try_content__input_label__OR__input_fail, "__tests__/template.marko_4_input_fail#0:8/subscribe");
const $await_content2__input_label = /*@__PURE__*/ _closure_get("input_label/13", ($scope) => _text($scope["#text/0"], $scope._._._.input_label), "__tests__/template.marko_3_input_label#0:7/subscribe", ($scope) => $scope._._._, "__tests__/template.marko_0_input_label#7/subscribers", 1);
const $await_content2__setup = $await_content2__input_label;
const $await_content2__$params = ($scope, y) => _text($scope["#text/1"], y);
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/13", ($scope) => _text($scope["#text/0"], $scope._._.input_label), "__tests__/template.marko_2_input_label#0:7/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#7/subscribers", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__p($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/2", "<b><!>:<!></b>", "D%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content2__$params);
const $await_content__p = /*@__PURE__*/ _closure_get("p2/16", ($scope) => $await_content__await_promise($scope, $scope._._.p2), "__tests__/template.marko_2_p2#0:10/subscribe", ($scope) => $scope._._);
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<i><!>:<!></i><!><!>", "D%c%l%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/15", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:9/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#9/fill", "p/9", $p__closure);
const $p2__closure = /*@__PURE__*/ _closure($await_content__p);
const $p2 = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p2#10/fill", "p2/10", $p2__closure);
const $input_promise = ($scope, input_promise) => {
	$p($scope, input_promise);
	$p2($scope, input_promise);
};
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#11/fill", "resolve/11", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $resolve2 = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve2#12/fill", "resolve2/12", ($scope) => _attr($scope["#button/2"], "disabled", !$scope.resolve2));
const $try = /*@__PURE__*/ _try("#text/3", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
		$p2($scope, new Promise((r) => {
			$resolve2($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
	_on($scope["#button/2"], "click", function() {
		$scope.resolve2("inner");
	});
});
function $setup($scope) {
	$resolve($scope);
	$resolve2($scope);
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
