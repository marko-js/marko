// tags/sprites.marko
const $template$1 = "<!><svg class=icon><use href=#dot></use></svg>";
const $walks$1 = "c";
_shared_ready("__tests__/tags/sprites.marko_0_#shared#0/shared");
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/sprites.marko_0_#shared#0/shared", 0, "<svg hidden><symbol id=dot viewBox=\"0 0 2 2\"><circle cx=1 cy=1 r=1></circle></symbol></svg>");
const $setup$1 = $shared;
var sprites_default = /*@__PURE__*/ _template("__tests__/tags/sprites.marko", $template$1, "c", $setup$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!><button>show</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&%b b`)("c", "c");
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)("c"), $if_content__setup);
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
