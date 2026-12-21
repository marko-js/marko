// tags/card.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag$1;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = "<button>toggle</button><!><!><!>";
const $walks = " b%b%c";
const $nativebCard_content = _content_resume("__tests__/template.marko/content#1", "body");
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2", $nativebCard_content);
const $native = /*@__PURE__*/ _let("native/6", ($scope) => $dynamicTag($scope, $scope.native ? "b" : card_default));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$native($scope, !$scope.native);
}));
function $setup($scope) {
	$await_content($scope);
	$native($scope, true);
	$setup__script($scope);
}
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<span> </span>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $input_p = $await_promise;
const $input = ($scope, input) => $input_p($scope, input.p);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
