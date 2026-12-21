// tags/show-count.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup$2 = ($_) => {};
const $input_value = ($scope, input_value) => _text($scope["#text/0"], input_value);
const $input$2 = ($scope, input) => $input_value($scope, input.value);
var show_count_default = /*@__PURE__*/ _template("__tests__/tags/show-count.marko", $template$2, "D l", 0, $input$2);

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
const $if_content__if = /*@__PURE__*/ _if("#text/1", "<b>zero</b>");
const $if_content__count__script = _script("__tests__/template.marko/effect/count#6", ($scope) => document.body.dataset.count = String($scope.count));
const $if_content__count = /*@__PURE__*/ _fill_let_change("__tests__/template.marko/fill/count#11", "count/5", ($scope) => {
	$input_value($scope["#childScope/0"], $scope.count);
	_text($scope["#text/3"], $scope.count);
	$if_content__if($scope, $scope.count === 0 ? 0 : 1);
	$if_content__count__script($scope);
});
const $if_content__input_start__OR__handler = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_start+handler#13", 4, ($scope) => $if_content__count($scope, $scope._._.input_start, $scope._._.handler));
const $if_content__input_start = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_start#7", "input_start/13", $if_content__input_start__OR__handler, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_start#12", 0);
const $if_content__setup__script = _script("__tests__/template.marko/effect#5", ($scope) => _on($scope["#button/2"], "click", function() {
	$if_content__count($scope, +$scope.count + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_start($scope);
	$if_content__handler($scope);
	$if_content__setup__script($scope);
};
const $if_content__handler = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/handler#8", "handler/14", $if_content__input_start__OR__handler, ($scope) => $scope._._);
const $frame_content__if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<!><button class=inc> </button>`)($template$2), /*@__PURE__*/ ((_w0) => `/${_w0}&%b D l`)("D l"), $if_content__setup);
const $frame_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#4", "input_show/12", ($scope) => $frame_content__if($scope, $scope._.input_show ? 0 : 1));
const $frame_content__setup = $frame_content__input_show;
const $frame_content = /*@__PURE__*/ _content("__tests__/template.marko/content#3", "<!><!><!>", "b%", $frame_content__setup);
const $handler3__closure = /*@__PURE__*/ _closure($if_content__handler);
const $handler3 = /*@__PURE__*/ _const("handler", $handler3__closure);
const $mode = /*@__PURE__*/ _fill("__tests__/template.marko/fill/mode#9", /*@__PURE__*/ _fill_let("mode/8", ($scope) => $handler3($scope, $scope.mode === "a" ? $handler($scope) : $handler2($scope))));
const $lastA = _let("lastA/9", ($scope) => _text($scope["#text/1"], $scope.lastA));
const $lastB = _let("lastB/10", ($scope) => _text($scope["#text/2"], $scope.lastB));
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
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_show__closure = /*@__PURE__*/ _closure($frame_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_start__closure = /*@__PURE__*/ _closure($if_content__input_start);
const $input_start = /*@__PURE__*/ _const("input_start", $input_start__closure);
const $handler2 = ($scope) => (n) => {
	$lastB($scope, n);
};
const $handler = ($scope) => (n) => {
	$lastA($scope, n);
};
_resumed["__tests__/template.marko/fn/$handler2#1"] = $handler2;
_resumed["__tests__/template.marko/fn/$handler#0"] = $handler;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
