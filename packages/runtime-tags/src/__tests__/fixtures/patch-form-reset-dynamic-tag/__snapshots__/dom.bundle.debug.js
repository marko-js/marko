// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputasform_content__input_plain = /*@__PURE__*/ _closure_get("input_plain/5", ($scope) => _attr_input_value_default($scope, "#input/0", $scope._.input_plain), "__tests__/template.marko_1_input_plain#0:4/subscribe", 0, "__tests__/template.marko_0_input_plain#4/subscribers", 0);
const $inputasform_content__setup = $inputasform_content__input_plain;
const $inputasform_content = /*@__PURE__*/ _content("__tests__/template.marko_1*content", "<input name=plain>", " ", $inputasform_content__setup);
_content_closures_resume($inputasform_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputasform_content);
const $input_as = ($scope, input_as) => $dynamicTag($scope, input_as || "form", ($_) => ({
	method: "POST",
	action: "/save"
}));
const $input = ($scope, input) => {
	$input_as($scope, input.as);
	$input_plain($scope, input.plain);
};
const $input_plain__closure = /*@__PURE__*/ _closure($inputasform_content__input_plain);
const $input_plain = /*@__PURE__*/ _const("input_plain", $input_plain__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
