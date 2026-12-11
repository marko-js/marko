// template.marko
const $template = "<button class=break>break</button><!><!>";
const $walks = " b%c";
function boom(msg) {
	throw new Error(msg);
}
const $await_content__err_message = /*@__PURE__*/ _closure_get("err_message/13", ($scope) => _text($scope["#text/0"], $scope._.err_message), "__tests__/template.marko_3_err_message#2:4/subscribe");
const $await_content__setup = $await_content__err_message;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/11", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_2_p#0:7/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($await_content__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const("err_message", ($scope) => {
	_text($scope["#text/0"], $scope.err_message);
	$catch_content__err_message__closure($scope);
});
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<i> </i><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $try_content__input_fail__OR__input_label__OR__broken = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.broken ? boom("client") : $scope._.input_fail ? boom($scope._.input_label) : "ok"), "__tests__/template.marko_1_input_fail#0:5_input_label#0:6_broken#0:8/setup", 2);
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/9", $try_content__input_fail__OR__input_label__OR__broken, "__tests__/template.marko_1_input_fail#0:5/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_label($scope);
	$try_content__broken($scope);
};
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/10", $try_content__input_fail__OR__input_label__OR__broken, "__tests__/template.marko_1_input_label#0:6/subscribe");
const $try_content__broken = /*@__PURE__*/ _closure_get("broken/12", $try_content__input_fail__OR__input_label__OR__broken, "__tests__/template.marko_1_broken#0:8/subscribe");
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = _fill_let_resume("__tests__/template.marko_0_p#7/fill", "p/7", $p__closure);
const $input_promise = $p;
const $broken__closure = /*@__PURE__*/ _closure($try_content__broken);
const $broken = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_broken#8/fill", "broken/8", $broken__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$broken($scope, true);
}));
function $setup($scope) {
	$broken($scope, false);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_fail($scope, input.fail);
	$input_label($scope, input.label);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
