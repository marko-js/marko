// tags/b.marko
const $template$3 = "<span>B <!></span>";
const $walks$3 = "Db%l";
const $setup$3 = ($_) => {};
const $input_start = ($scope, input_start) => _text($scope["#text/0"], input_start);
const $input = ($scope, input) => $input_start($scope, input.start);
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
const $template = $template$4;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$4);
function $setup($scope) {
	$setup$4($scope["#childScope/0"]);
	$input_start$1($scope["#childScope/0"], 1);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/c.marko
const $template = "<button>C <!></button>";
const $walks = " Db%l";
const $count = /*@__PURE__*/ _let("count/5", ($scope) => _text($scope["#text/1"], $scope.count));
const $input_start = $count;
const $setup__script = _script("__tests__/tags/c.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_start($scope, input.start);
var c_default = /*@__PURE__*/ _template("__tests__/tags/c.marko", $template, $walks, $setup, $input);
