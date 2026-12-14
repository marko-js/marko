// tags/custom-tag.marko
const $template$1 = "<!><!><div> </div>";
const $walks$1 = "b%bD l";
const $setup$1 = ($_) => {};
const $content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $content = $dynamicTag;
const $x = ($scope, x) => _text($scope["#text/1"], x);
const $input$1 = ($scope, input) => $thing2($scope, input.thing);
const $thing2 = ($scope, $thing) => {
	$x($scope, $thing.x);
	$content($scope, $thing.content);
};
var custom_tag_default = /*@__PURE__*/ _template("__tests__/tags/custom-tag.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1);
const $setup = ($_) => {};
const $thing_content2 = /*@__PURE__*/ _content("__tests__/template.marko_2*content", "Goodbye");
const $thing_content__input_name = /*@__PURE__*/ _closure_get("input_name/5", ($scope) => _text($scope["#text/0"], $scope._.input_name), "__tests__/template.marko_1_input_name#0:4/subscribe", 0, "__tests__/template.marko_0_input_name#4/subscribers", 0);
const $thing_content__setup = $thing_content__input_name;
const $thing_content = /*@__PURE__*/ _content("__tests__/template.marko_1*content", "Hello <!>", "b%", $thing_content__setup);
const $input_x = /*@__PURE__*/ _const("input_x", ($scope) => {
	let $thing;
	if ($scope.input_x) {
		$thing = attrTag({
			x: 1,
			content: $thing_content($scope)
		});
	} else {
		$thing = attrTag({
			x: 2,
			content: $thing_content2($scope)
		});
	}
	$thing2($scope["#childScope/0"], $thing);
});
const $input = ($scope, input) => {
	$input_x($scope, input.x);
	$input_name($scope, input.name);
};
const $input_name__closure = /*@__PURE__*/ _closure($thing_content__input_name);
const $input_name = /*@__PURE__*/ _const("input_name", $input_name__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
