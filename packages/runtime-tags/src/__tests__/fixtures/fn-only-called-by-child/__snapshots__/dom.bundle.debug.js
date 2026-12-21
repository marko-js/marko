// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)(" b");
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $input_onRead($scope["#childScope/0"], () => "v:" + $scope.input_title));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/reader.marko
const $template = "<button class=call>call</button>";
const $walks = " b";
const $r = /*@__PURE__*/ _const("r");
const $input_onRead = ($scope, input_onRead) => $r($scope, input_onRead());
const $setup__script = _script("__tests__/tags/reader.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = $scope.r;
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_onRead($scope, input.onRead);
var reader_default = /*@__PURE__*/ _template("__tests__/tags/reader.marko", $template, " b", $setup, $input);
