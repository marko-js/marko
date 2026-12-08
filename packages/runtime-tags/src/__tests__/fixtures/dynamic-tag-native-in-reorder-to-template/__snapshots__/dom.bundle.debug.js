// tags/card.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $nativebCard_content__v = /*@__PURE__*/ _closure_get("v/8", ($scope) => _text($scope["#text/0"], $scope._.v), 0, "__tests__/template.marko_4_v#2:2/subscribe");
const $nativebCard_content__setup = $nativebCard_content__v;
const $nativebCard_content = _content_resume("__tests__/template.marko_4*content", " ", " ", $nativebCard_content__setup);
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "loading");
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $nativebCard_content);
const $await_content__native = /*@__PURE__*/ _closure_get("native/7", ($scope) => $await_content__dynamicTag($scope, $scope._._.native ? "b" : card_default), ($scope) => $scope._._, "__tests__/template.marko_2_native#0:5/subscribe");
const $await_content__setup = $await_content__native;
const $await_content__v__closure = /*@__PURE__*/ _closure($nativebCard_content__v);
const $await_content__v = /*@__PURE__*/ _const("v", $await_content__v__closure);
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_p = /*@__PURE__*/ _closure_get("input_p/6", ($scope) => $try_content__await_promise($scope, $scope._.input_p), 0, "__tests__/template.marko_1_input_p#0:4/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_p($scope);
	$await_content($scope);
};
const $native__closure = /*@__PURE__*/ _closure($await_content__native);
const $native = /*@__PURE__*/ _let("native/5", $native__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$native($scope, !$scope.native);
}));
function $setup($scope) {
	$native($scope, true);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_p($scope, input.p);
const $input_p__closure = /*@__PURE__*/ _closure($try_content__input_p);
const $input_p = /*@__PURE__*/ _const("input_p", $input_p__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
