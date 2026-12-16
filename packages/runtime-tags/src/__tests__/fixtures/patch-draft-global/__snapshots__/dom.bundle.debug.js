// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $setup__$global_data = /*@__PURE__*/ _fill_global_path("__tests__/template.marko_0_$global_data#4", ($scope) => $input_value($scope["#childScope/0"], $scope.$global.data.count), "data", "count");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$setup__$global_data($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/counter.marko
const $template = "<p>Global <!> Input <!></p><a href=/next>Next</a>";
const $walks = "Db%c%l b";
const $fromGlobal = /*@__PURE__*/ _fill_draft("__tests__/tags/counter.marko_0_fromGlobal#6/fill", "fromGlobal/6", ($scope) => _text($scope["#text/0"], $scope.fromGlobal));
const $setup__$global_data = /*@__PURE__*/ _fill_global_path("__tests__/tags/counter.marko_0_$global_data#5", ($scope) => $fromGlobal($scope, $scope.$global.data.count), "data", "count");
const $setup__script = _script("__tests__/tags/counter.marko_0", ($scope) => _on($scope["#a/2"], "click", function() {
	$fromGlobal($scope, 9);
	$fromInput($scope, 9);
}));
function $setup($scope) {
	$setup__$global_data($scope);
	$setup__script($scope);
}
const $fromInput = /*@__PURE__*/ _fill_draft("__tests__/tags/counter.marko_0_fromInput#8/fill", "fromInput/8", ($scope) => _text($scope["#text/1"], $scope.fromInput));
const $input_value = $fromInput;
const $input = ($scope, input) => $input_value($scope, input.value);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template, $walks, $setup, $input);
