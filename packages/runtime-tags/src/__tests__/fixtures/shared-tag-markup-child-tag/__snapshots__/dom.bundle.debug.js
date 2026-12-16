// tags/counter.marko
const $template$2 = "<button class=count> </button>";
const $walks$2 = " D l";
const $count = /*@__PURE__*/ _let("count/2", ($scope) => _text($scope["#text/1"], $scope.count));
const $setup__script$1 = _script("__tests__/tags/counter.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup$2($scope) {
	$count($scope, 0);
	$setup__script$1($scope);
}
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$2, $walks$2, $setup$2);

// tags/panel.marko
const $template$1 = "<!><!>";
const $walks$1 = "c";
_shared_ready("__tests__/tags/panel.marko_0_#shared#0/shared");
const $shared_content__setup = ($scope) => $setup$2($scope["#childScope/0"]);
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/panel.marko_0_#shared#0/shared", 0, /*@__PURE__*/ ((_w0) => `<aside>${_w0}</aside>`)($template$2), /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$2), $shared_content__setup);
const $setup$1 = $shared;
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "c", $setup$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main><!>${_w0}<button class=toggle>toggle</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D%b/${_w0}& l`)("c");
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("c"), $if_content__setup);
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
