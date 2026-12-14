// tags/custom-tag.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_thing_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_thing = $dynamicTag;
const $input$1 = ($scope, input) => $input_thing($scope, input.thing);
var custom_tag_default = /*@__PURE__*/ _template("__tests__/tags/custom-tag.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D%l");
const $thing_content2 = /*@__PURE__*/ _content("__tests__/template.marko_2*content", "Goodbye");
const $thing_content__input_name = /*@__PURE__*/ _closure_get("input_name/6", ($scope) => _text($scope["#text/0"], $scope._.input_name), "__tests__/template.marko_1_input_name#0:4/subscribe", 0, "__tests__/template.marko_0_input_name#4/subscribers", 0);
const $thing_content__setup = $thing_content__input_name;
const $thing_content = /*@__PURE__*/ _content("__tests__/template.marko_1*content", "Hello <!>", "b%", $thing_content__setup);
const $on = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_on#5/fill", "on/5", ($scope) => {
	let $thing;
	if ($scope.on) {
		$thing = attrTag({ content: $thing_content($scope) });
	} else {
		$thing = attrTag({ content: $thing_content2($scope) });
	}
	$input_thing($scope["#childScope/1"], $thing);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup($scope) {
	$on($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_name($scope, input.name);
const $input_name__closure = /*@__PURE__*/ _closure($thing_content__input_name);
const $input_name = /*@__PURE__*/ _const("input_name", $input_name__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
