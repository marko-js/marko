// tags/card.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag$1;
const $input = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, "D%l", 0, $input);

// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $nativebCard_content = _content_resume("__tests__/template.marko/content#1", "body");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $nativebCard_content);
const $native = /*@__PURE__*/ _let("native/2", ($scope) => $dynamicTag($scope, $scope.native ? "b" : card_default));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$native($scope, !$scope.native);
}));
function $setup($scope) {
	$native($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
