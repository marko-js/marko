// counter.marko
const $template$1 = "<button class=counter> </button>";
const $walks$1 = " D l";
const $count = /*@__PURE__*/ _let("count/2", ($scope) => _text($scope["#text/1"], $scope.count));
const $setup__script$1 = _script("__tests__/counter.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$count($scope, +$scope.count + 1);
	});
	onAbort($scope, 0, () => console.log("destroyed"));
});
function $setup$1($scope) {
	$signalReset($scope, 0);
	$count($scope, 0);
	$setup__script$1($scope);
}
var counter_default = /*@__PURE__*/ _template("__tests__/counter.marko", $template$1, $walks$1, $setup$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<div> </div><section>${_w0}</section><button id=start>Start</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D lD/${_w0}&l b`)($walks$1);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	const child = window.M.child;
	initEmbedded(Object.keys(child.e)[0]);
}));
function $setup($scope) {
	_html($scope, counter_default.render({ $global: { renderId: "child" } }).toString(), "#text/0");
	$setup$1($scope["#childScope/1"]);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
