// tags/label.marko
const $template$2 = "<em> </em>";
const $walks$2 = "D l";
const $setup$2 = ($_) => {};
const $input_text = ($scope, input_text) => _text($scope["#text/0"], input_text);
const $input = ($scope, input) => $input_text($scope, input.text);
var label_default = /*@__PURE__*/ _template("__tests__/tags/label.marko", $template$2, "D l", 0, $input);

// tags/rows.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $for_content__setup__$global_brand = /*@__PURE__*/ _fill_global_for("__tests__/tags/rows.marko/global/$global_brand#1", "#text/0", ($scope) => $input_text($scope["#childScope/0"], $scope.$global.brand + $scope["#LoopKey"]), "brand");
const $for_content__setup = $for_content__setup__$global_brand;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $for_content__setup);
function $setup$1($scope) {
	$for($scope, [[1, 2]]);
}
var rows_default = /*@__PURE__*/ _template("__tests__/tags/rows.marko", $template$1, "b%c", $setup$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=toggle>toggle</button>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&%c`)("b%c");
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/3", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
