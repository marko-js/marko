// tags/barrel.marko
const $template$1 = "<p>Barrel</p>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var barrel_default = /*@__PURE__*/ _template("__tests__/tags/barrel.marko", $template$1, "b");

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$1, $template$2);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)("b", $walks$2);
function $setup($scope) {
	$setup$2($scope["#childScope/1"]);
	$input_start($scope["#childScope/1"], 1);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $count = /*@__PURE__*/ _let("count/5", ($scope) => _text($scope["#text/1"], $scope.count));
const $input_start = $count;
const $setup__script = _script("__tests__/tags/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_start($scope, input.start);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template, $walks, $setup, $input);
