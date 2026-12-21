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
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&%c`)("D%l");
const $thing_content4 = /*@__PURE__*/ _content("__tests__/template.marko/content#5", "Bye");
const $thing_content3 = /*@__PURE__*/ _content("__tests__/template.marko/content#4", "Goodbye");
const $thing_content2 = /*@__PURE__*/ _content("__tests__/template.marko/content#3", "Hello");
const $thing_content__input_name = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_name#2", "input_name/9", ($scope) => _text($scope["#text/0"], $scope._._.input_name), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_name#8", 0);
const $thing_content__setup = $thing_content__input_name;
const $thing_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "Hi <!>", "b%", $thing_content__setup);
const $if_content__input_x = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_x#7", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => {
	let $thing2;
	if ($scope._.input_x) {
		$thing2 = attrTag({ content: $thing_content($scope) });
	} else {
		$thing2 = attrTag({ content: $thing_content4($scope) });
	}
	$input_thing($scope["#childScope/0"], $thing2);
}));
const $if_content__setup = $if_content__input_x;
const $if = /*@__PURE__*/ _if("#text/2", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content__setup);
const $on = /*@__PURE__*/ _fill("__tests__/template.marko/fill/on#6", /*@__PURE__*/ _fill_let("on/7", ($scope) => {
	let $thing;
	if ($scope.on) {
		$thing = attrTag({ content: $thing_content2($scope) });
	} else {
		$thing = attrTag({ content: $thing_content3($scope) });
	}
	$input_thing($scope["#childScope/1"], $thing);
	$if($scope, $scope.on ? 0 : 1);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup($scope) {
	$on($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_x($scope, input.x);
	$input_name($scope, input.name);
};
const $input_x = /*@__PURE__*/ _const("input_x", $if_content__input_x);
const $input_name__closure = /*@__PURE__*/ _closure($thing_content__input_name);
const $input_name = /*@__PURE__*/ _const("input_name", $input_name__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
