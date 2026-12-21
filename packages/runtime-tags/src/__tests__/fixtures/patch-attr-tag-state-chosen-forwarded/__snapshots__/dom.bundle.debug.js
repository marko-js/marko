// tags/inner.marko
const $template$2 = "<span><!></span>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_thing_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_thing$1 = $dynamicTag;
const $input$2 = ($scope, input) => $input_thing$1($scope, input.thing);
var inner_default = /*@__PURE__*/ _template("__tests__/tags/inner.marko", $template$2, "D%l", 0, $input$2);

// tags/custom-tag.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("D%l");
const $setup$1 = ($_) => {};
const $input_thing = ($scope, input_thing) => $input_thing$1($scope["#childScope/0"], input_thing);
const $input$1 = ($scope, input) => $input_thing($scope, input.thing);
var custom_tag_default = /*@__PURE__*/ _template("__tests__/tags/custom-tag.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $thing_content2 = /*@__PURE__*/ _content("__tests__/template.marko/content#3", "Goodbye");
const $thing_content__input_name = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_name#2", "input_name/6", ($scope) => _text($scope["#text/0"], $scope._.input_name), 0, "__tests__/template.marko/subscribers/input_name#5", 0);
const $thing_content__setup = $thing_content__input_name;
const $thing_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "Hello <!>", "b%", $thing_content__setup);
const $on = /*@__PURE__*/ _fill("__tests__/template.marko/fill/on#4", /*@__PURE__*/ _fill_let("on/5", ($scope) => {
	let $thing;
	if ($scope.on) {
		$thing = attrTag({ content: $thing_content($scope) });
	} else {
		$thing = attrTag({ content: $thing_content2($scope) });
	}
	$input_thing($scope["#childScope/1"], $thing);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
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
