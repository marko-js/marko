// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $catch_content__setup__$global_label__script = _fill_global_script("__tests__/template.marko_2_$global_label#0:6", ($scope) => _debug_el_read($scope["#b/0"]).title = String($scope.$global.label), "label");
const $catch_content__setup__$global_label = $catch_content__setup__$global_label__script;
const $catch_content__setup = $catch_content__setup__$global_label;
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<b>caught</b>", " ", $catch_content__setup);
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/4", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : "ok"), "__tests__/template.marko_1_input_fail#0:3/subscribe");
const $try_content__setup = $try_content__input_fail;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_fail($scope, input.fail);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
