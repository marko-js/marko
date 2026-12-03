// tags/counter.marko
const $template$1 = "<button class=inc> </button>";
const $walks$1 = " D l";
const $shared_content__count = /*@__PURE__*/ _let("count/0", ($scope) => _return($scope, $scope.count));
const $shared_content__setup__script = _script("__tests__/tags/counter.marko_1", ($scope) => {
	console.log("mounted");
	onAbort($scope, 0, () => console.log("aborted"));
});
const $shared_content__setup = ($scope) => {
	$signalReset($scope, 0);
	_return_change($scope, $valueChange($scope));
	$shared_content__count($scope, 0);
	$shared_content__setup__script($scope);
};
const $shared = /*@__PURE__*/ _shared("#shared/2", "__tests__/tags/counter.marko_0_#shared#2/shared", ($_) => $count, 0, 0, $shared_content__setup);
const $count = _shared_var_resume("__tests__/tags/counter.marko_0_count#4/var", /*@__PURE__*/ _const("count", ($scope) => _text($scope["#text/1"], $scope.count)), "#shared/2");
const $setup__script$1 = _script("__tests__/tags/counter.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	_var_change($scope["BranchScopes:#shared/2"], +$scope.count + 1, "count");
}));
function $setup$1($scope) {
	$shared($scope);
	$setup__script$1($scope);
}
const $valueChange = ($scope) => function(next) {
	$shared_content__count($scope, next);
};
_resumed["__tests__/tags/counter.marko_1/valueChange"] = $valueChange;
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$1, $walks$1, $setup$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}& b`)($walks$1);
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/3", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$show($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
