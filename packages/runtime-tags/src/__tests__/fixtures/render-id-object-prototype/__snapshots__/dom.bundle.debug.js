// template.marko
const $template = "<div> </div>";
const $walks = "D l";
function $setup($scope) {
	_html($scope, counter_default.render({ $global: { renderId: "constructor" } }).toString(), "#text/0");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", $setup);

// counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $count = /*@__PURE__*/ _let("count/2", ($scope) => _text($scope["#text/1"], $scope.count));
const $setup__script = _script("__tests__/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
var counter_default = /*@__PURE__*/ _template("__tests__/counter.marko", $template, $walks, $setup);
