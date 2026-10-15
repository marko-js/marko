// tags/a.marko
const $template$5 = "<div>A <!></div>";
const $walks$5 = "Db%l";
const $setup$5 = ($_) => {};
const $input_x$1 = ($scope, input_x) => _text($scope["#text/0"], input_x);
const $input$1 = ($scope, input) => $input_x$1($scope, input.x);
var a_default = /*@__PURE__*/ _template("__tests__/tags/a.marko", $template$5, $walks$5, 0, $input$1);

// tags/cycle.marko
const $template$4 = "";
const $walks$4 = "";
const $setup$4 = ($_) => {};
var cycle_default = /*@__PURE__*/ _template("__tests__/tags/cycle.marko", "", "");

// tags/b.marko
const $template$3 = "<span>B <!></span>";
const $walks$3 = "Db%l";
const $setup$3 = ($_) => {};
const $input_x = ($scope, input_x) => _text($scope["#text/0"], input_x);
const $input = ($scope, input) => $input_x($scope, input.x);
var b_default = /*@__PURE__*/ _template("__tests__/tags/b.marko", $template$3, $walks$3, 0, $input);

// tags/more.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
var more_default = /*@__PURE__*/ _template("__tests__/tags/more.marko", "", "");

// tags/barrel.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
var barrel_default = /*@__PURE__*/ _template("__tests__/tags/barrel.marko", "", "");

// template.marko
const $template = "<!><!><button></button>";
const $walks = "b%b b";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $useB = /*@__PURE__*/ _let("useB/2", ($scope) => $dynamicTag($scope, $scope.useB ? b_default : a_default, ($_) => ({ x: 1 })));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$useB($scope, !$scope.useB);
}));
function $setup($scope) {
	$useB($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
