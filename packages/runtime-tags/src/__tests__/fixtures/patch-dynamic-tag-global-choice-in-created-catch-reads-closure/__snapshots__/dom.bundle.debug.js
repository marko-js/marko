// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $globalppWrap_content = _content_resume("__tests__/template.marko_4*content", "<em>x</em>");
const $Wrap_content__label = /*@__PURE__*/ _closure_get("label/7", ($scope) => _attr($scope["#div/0"], "data-label", $scope._.label), "__tests__/template.marko_3_label#2:4/subscribe");
const $Wrap_content__setup = $Wrap_content__label;
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $Wrap_content__$params = ($scope, $params3) => $Wrap_content__dynamicTag($scope, $params3[0].content);
const $Wrap_content = /*@__PURE__*/ _content("__tests__/template.marko_3*content", "<div class=wrap><!></div>", " D%", $Wrap_content__setup, $Wrap_content__$params);
const $catch_content__label__closure = /*@__PURE__*/ _closure($Wrap_content__label);
const $catch_content__label = /*@__PURE__*/ _const("label", $catch_content__label__closure);
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $globalppWrap_content);
const $catch_content__Wrap__$global_p = /*@__PURE__*/ _fill_global("__tests__/template.marko_2_$global_p#0:16_Wrap#5", ($scope) => $catch_content__dynamicTag($scope, _debug_global_read($scope.$global, "p") ? "p" : $scope.Wrap), 6, "p");
const $catch_content__Wrap = /*@__PURE__*/ _const("Wrap", $catch_content__Wrap__$global_p);
const $catch_content__setup = ($scope) => $catch_content__Wrap($scope, { content: $Wrap_content($scope) });
const $catch_content__$params = ($scope, err) => $catch_content__label($scope, err?.message + "!");
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $try_content__input_early = /*@__PURE__*/ _closure_get("input_early/4", ($scope) => _text($scope["#text/0"], $scope._.input_early ? boom("early") : "ok"), "__tests__/template.marko_1_input_early#0:3/subscribe");
const $try_content__setup = $try_content__input_early;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_early($scope, input.early);
const $input_early__closure = /*@__PURE__*/ _closure($try_content__input_early);
const $input_early = /*@__PURE__*/ _const("input_early", $input_early__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
