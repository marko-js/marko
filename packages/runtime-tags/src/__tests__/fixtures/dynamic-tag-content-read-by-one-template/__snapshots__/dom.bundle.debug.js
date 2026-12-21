// tags/a.marko
const $template$2 = "<div>A <!></div>";
const $walks$2 = "Db%l";
const $setup$2 = ($_) => {};
const $input_x = ($scope, input_x) => _text($scope["#text/0"], input_x);
const $input$1 = ($scope, input) => $input_x($scope, input.x);
var a_default = /*@__PURE__*/ _template("__tests__/tags/a.marko", $template$2, $walks$2, 0, $input$1);

// tags/b.marko
const $template$1 = "<span>B <!></span>";
const $walks$1 = "Db%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag$1;
const $input = ($scope, input) => $input_content($scope, input.content);
var b_default = /*@__PURE__*/ _template("__tests__/tags/b.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = "<!><!><button></button>";
const $walks = "b%b b";
const $useBBA_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "Hello");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $useBBA_content);
const $useB = /*@__PURE__*/ _let("useB/2", ($scope) => $dynamicTag($scope, $scope.useB ? b_default : a_default, ($_) => ({ x: 1 })));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$useB($scope, !$scope.useB);
}));
function $setup($scope) {
	$useB($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
