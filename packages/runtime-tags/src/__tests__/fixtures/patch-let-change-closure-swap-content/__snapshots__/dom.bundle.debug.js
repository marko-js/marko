// tags/frame.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var frame_default = /*@__PURE__*/ _template("__tests__/tags/frame.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=mode>mode</button><p>A <!> B <!></p>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` bDb%c%l/${_w0}&`)("D%l");
const $if_content__count = /*@__PURE__*/ _fill_let_change("__tests__/template.marko/fill/count#9", "count/2", ($scope) => _text($scope["#text/1"], $scope.count));
const $if_content__handler = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/handler#6", "handler/12", ($scope) => $if_content__count($scope, 0, $scope._._.handler), ($scope) => $scope._._);
const $if_content__setup__script = _script("__tests__/template.marko/effect#5", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__count($scope, +$scope.count + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__handler($scope);
	$if_content__setup__script($scope);
};
const $frame_content__if = /*@__PURE__*/ _if("#text/0", "<button class=inc> </button>", " D ", $if_content__setup);
const $frame_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#4", "input_show/11", ($scope) => $frame_content__if($scope, $scope._.input_show ? 0 : 1));
const $frame_content__setup = $frame_content__input_show;
const $frame_content = /*@__PURE__*/ _content("__tests__/template.marko/content#3", "<!><!><!>", "b%", $frame_content__setup);
const $handler3__closure = /*@__PURE__*/ _closure($if_content__handler);
const $handler3 = /*@__PURE__*/ _const("handler", $handler3__closure);
const $mode = /*@__PURE__*/ _fill("__tests__/template.marko/fill/mode#7", /*@__PURE__*/ _fill_let("mode/7", ($scope) => $handler3($scope, $scope.mode === "a" ? $handler($scope) : $handler2($scope))));
const $lastA = _let("lastA/8", ($scope) => _text($scope["#text/1"], $scope.lastA));
const $lastB = _let("lastB/9", ($scope) => _text($scope["#text/2"], $scope.lastB));
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$mode($scope, "b");
}));
function $setup($scope) {
	$input_content_direct($scope["#childScope/3"], $frame_content($scope));
	$mode($scope, "a");
	$lastA($scope, 0);
	$lastB($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_show($scope, input.show);
const $input_show__closure = /*@__PURE__*/ _closure($frame_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $handler2 = ($scope) => (n) => {
	$lastB($scope, n);
};
const $handler = ($scope) => (n) => {
	$lastA($scope, n);
};
_resumed["__tests__/template.marko/fn/$handler2#1"] = $handler2;
_resumed["__tests__/template.marko/fn/$handler#0"] = $handler;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
