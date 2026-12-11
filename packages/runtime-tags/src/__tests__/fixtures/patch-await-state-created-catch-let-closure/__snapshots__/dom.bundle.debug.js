// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__input_label__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_label) : $scope._.input_label), "__tests__/template.marko_3_input_label#0:4_input_fail#0:5/setup");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/7", $try_content__input_label__OR__input_fail, "__tests__/template.marko_3_input_label#0:4/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/8", $try_content__input_label__OR__input_fail, "__tests__/template.marko_3_input_fail#0:5/subscribe");
const $await_content__q = /*@__PURE__*/ _fill_let("__tests__/template.marko_2_q#5/fill", "q/5", ($scope) => _text($scope["#text/1"], $scope.q));
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/7", ($scope) => $await_content__q($scope, $scope._._.input_label), "__tests__/template.marko_2_input_label#0:4/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#4/subscribers", 0);
const $await_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__q($scope, $scope.q + "!");
}));
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/2"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button class=inc><!>:<!></button>", " D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/9", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:6/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = _fill_let_resume("__tests__/template.marko_0_p#6/fill", "p/6", $p__closure);
const $input_promise = $p;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
	$input_fail($scope, input.fail);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
