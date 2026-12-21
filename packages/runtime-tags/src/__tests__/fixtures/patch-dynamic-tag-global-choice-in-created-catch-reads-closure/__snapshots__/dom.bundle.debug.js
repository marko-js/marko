// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $globalppWrap_content = _content_resume("__tests__/template.marko/content#4", "<em>x</em>");
const $Wrap_content__label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/label#3", "label/7", ($scope) => _attr($scope["#div/0"], "data-label", $scope._.label));
const $Wrap_content__setup = $Wrap_content__label;
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $Wrap_content__$params = ($scope, $params3) => $Wrap_content__dynamicTag($scope, $params3[0].content);
const $Wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<div class=wrap><!></div>", " D%", $Wrap_content__setup, $Wrap_content__$params);
const $catch_content__label__closure = /*@__PURE__*/ _closure($Wrap_content__label);
const $catch_content__label = /*@__PURE__*/ _const("label", $catch_content__label__closure);
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $globalppWrap_content);
const $catch_content__Wrap__$global_p = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_p#6", /*@__PURE__*/ _global_or(6, ($scope) => $catch_content__dynamicTag($scope, _debug_global_read($scope.$global, "p") ? "p" : $scope.Wrap)), "p");
const $catch_content__Wrap = /*@__PURE__*/ _const("Wrap", $catch_content__Wrap__$global_p);
const $catch_content__setup = ($scope) => $catch_content__Wrap($scope, { content: $Wrap_content($scope) });
const $catch_content__$params = ($scope, err) => $catch_content__label($scope, err?.message + "!");
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $try_content__input_early = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_early#0", "input_early/4", ($scope) => _text($scope["#text/0"], $scope._.input_early ? boom("early") : "ok"));
const $try_content__setup = $try_content__input_early;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_early($scope, input.early);
const $input_early__closure = /*@__PURE__*/ _closure($try_content__input_early);
const $input_early = /*@__PURE__*/ _const("input_early", $input_early__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
