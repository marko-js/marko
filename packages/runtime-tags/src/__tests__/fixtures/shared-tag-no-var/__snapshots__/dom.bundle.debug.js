// tags/tracker.marko
const $template$1 = "<span>tracked</span>";
const $walks$1 = "b";
_shared_ready("__tests__/tags/tracker.marko_0_#shared#0/shared");
const $shared_content__setup__script = _script("__tests__/tags/tracker.marko_1", ($scope) => console.log("tracking"));
const $shared_content__setup = $shared_content__setup__script;
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/tracker.marko_0_#shared#0/shared", 0, 0, 0, $shared_content__setup);
const $setup$1 = $shared;
var tracker_default = /*@__PURE__*/ _template("__tests__/tags/tracker.marko", $template$1, "b", $setup$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<!><button>show</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&%b b`)("b", "b");
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/2", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("b"), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/4", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/3"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$setup$1($scope["#childScope/1"]);
	$show($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
