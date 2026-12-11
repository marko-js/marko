// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $placeholder_content = _content_resume("__tests__/template.marko_7*content", "<i>loading</i>");
const $await_content2__input_label = /*@__PURE__*/ _closure_get("input_label/11", ($scope) => _text($scope["#text/0"], $scope._._._.input_label), "__tests__/template.marko_6_input_label#0:6/subscribe", ($scope) => $scope._._._, "__tests__/template.marko_0_input_label#6/subscribers", 2);
const $await_content2__setup = $await_content2__input_label;
const $await_content2__$params = ($scope, y) => _text($scope["#text/1"], y);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<s><!>:<!></s>", "D%c%", $await_content2__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $if_content__p = /*@__PURE__*/ _closure_get("p/14", ($scope) => $if_content__await_promise($scope, $scope._._.p), "__tests__/template.marko_5_p#0:9/subscribe", ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__p($scope);
	$await_content2($scope);
};
const $try_content2__input_label__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._._.input_fail ? boom("x") : $scope._._.input_label), "__tests__/template.marko_4_input_label#0:6_input_fail#0:7/setup");
const $try_content2__input_label = /*@__PURE__*/ _closure_get("input_label/11", $try_content2__input_label__OR__input_fail, "__tests__/template.marko_4_input_label#0:6/subscribe", ($scope) => $scope._._);
const $try_content2__setup = ($scope) => {
	$try_content2__input_label($scope);
	$try_content2__input_fail($scope);
};
const $try_content2__input_fail = /*@__PURE__*/ _closure_get("input_fail/12", $try_content2__input_label__OR__input_fail, "__tests__/template.marko_4_input_fail#0:7/subscribe", ($scope) => $scope._._);
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/11", ($scope) => _text($scope["#text/0"], $scope._._._.input_label), "__tests__/template.marko_3_input_label#0:6/subscribe", ($scope) => $scope._._._, "__tests__/template.marko_0_input_label#6/subscribers", 0);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/14", ($scope) => $catch_content__await_promise($scope, $scope._._.p), "__tests__/template.marko_2_p#0:9/subscribe", ($scope) => $scope._._);
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<!><!><!>", "b%", $catch_content__setup);
const $try_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get("input_show/13", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1), "__tests__/template.marko_1_input_show#0:8/subscribe");
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content);
const $try_content__setup = ($scope) => {
	$try_content__input_show($scope);
	$try_content__try($scope);
};
const $p__closure = /*@__PURE__*/ _closure($catch_content__p, $if_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#9/fill", "p/9", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#10/fill", "resolve/10", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!><!>", "b%b%", $try_content__setup, $placeholder_content);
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
	$input_show($scope, input.show);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $try_content2__input_label, $await_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content2__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
