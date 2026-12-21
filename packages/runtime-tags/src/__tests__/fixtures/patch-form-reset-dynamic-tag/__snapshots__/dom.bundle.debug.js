// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputasform_content__input_plain = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_plain#1", "input_plain/5", ($scope) => _attr_input_value_default($scope, "#input/0", $scope._.input_plain), 0, "__tests__/template.marko/subscribers/input_plain#2", 0);
const $inputasform_content__setup = $inputasform_content__input_plain;
const $inputasform_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<input name=plain>", " ", $inputasform_content__setup);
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
