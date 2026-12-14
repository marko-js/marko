// tags/custom-tag.marko
const $template$1 = "<div><!></div><p> </p>";
const $walks$1 = "D%lD l";
const $setup$1 = ($_) => {};
const $input_thing_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_thing = ($scope, input_thing) => {
	_text($scope["#text/1"], input_thing?.x);
	$dynamicTag($scope, input_thing);
};
const $input$1 = ($scope, input) => $input_thing($scope, input.thing);
var custom_tag_default = /*@__PURE__*/ _template("__tests__/tags/custom-tag.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $setup = ($_) => {};
const $thing_content__input_name = /*@__PURE__*/ _closure_get("input_name/5", ($scope) => _text($scope["#text/0"], $scope._.input_name), "__tests__/template.marko_1_input_name#0:4/subscribe", 0, "__tests__/template.marko_0_input_name#4/subscribers", 0);
const $thing_content__setup = $thing_content__input_name;
const $thing_content = /*@__PURE__*/ _content("__tests__/template.marko_1*content", "Hello <!>", "b%", $thing_content__setup);
const $input_y = ($scope, input_y) => $input_thing($scope["#childScope/0"], attrTag({
	x: input_y,
	content: $thing_content($scope)
}));
const $input = ($scope, input) => {
	$input_y($scope, input.y);
	$input_name($scope, input.name);
};
const $input_name__closure = /*@__PURE__*/ _closure($thing_content__input_name);
const $input_name = /*@__PURE__*/ _const("input_name", $input_name__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
