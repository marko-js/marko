// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $catch_content__setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko_2_$global_label#0:7", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $catch_content__setup = $catch_content__setup__$global_label;
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<b>caught <!></b>", "Db%", $catch_content__setup);
const $try_content__input_fail__OR__input_msg = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_msg) : "ok"), "__tests__/template.marko_1_input_fail#0:3_input_msg#0:4/setup");
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/5", $try_content__input_fail__OR__input_msg, "__tests__/template.marko_1_input_fail#0:3/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_msg($scope);
};
const $try_content__input_msg = /*@__PURE__*/ _closure_get("input_msg/6", $try_content__input_fail__OR__input_msg, "__tests__/template.marko_1_input_msg#0:4/subscribe");
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_fail($scope, input.fail);
	$input_msg($scope, input.msg);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_msg__closure = /*@__PURE__*/ _closure($try_content__input_msg);
const $input_msg = /*@__PURE__*/ _const("input_msg", $input_msg__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
